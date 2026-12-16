/**
 * Multi-tenant SAML 2.0 Service Provider with @node-saml/node-saml 5.2 and Express 5.
 *
 * Production notes:
 * - Replace InMemoryCacheProvider and pendingLogins with a shared store (Redis) so every app
 *   instance sees the same login state. The cache must implement consumeAsync and
 *   saveIfAbsentAsync atomically (GETDEL, SET NX PX).
 * - Load CONNECTIONS from your database and keys from a secrets manager.
 * - Behind a TLS-terminating proxy, set app.set("trust proxy", <your proxy>) so secure cookies work.
 */
import crypto from "node:crypto";
import path from "node:path";
import express, { type Response } from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import {
  InMemoryCacheProvider,
  SAML,
  ValidateInResponseTo,
  type CacheProvider,
  type Profile,
} from "@node-saml/node-saml";

type Connection = {
  idpEntityId: string;
  idpSsoUrl: string;
  idpSigningCerts: string[]; // one PEM, or two during a rotation
  allowIdpInitiated: boolean;
  emailDomains: Set<string>;
  groupRoles: Record<string, string>;
};
type PendingLogin = { requestId: string; returnTo: string; expiresAt: number };

const SP_HOST = process.env.SP_HOST ?? "app.example.com";
const STATE_COOKIE = "saml_state";
const LOGIN_TTL_MS = 10 * 60 * 1000;

export const CONNECTIONS: Record<string, Connection> = {
  acme: {
    idpEntityId: "http://www.okta.com/exk1a2b3c4",
    idpSsoUrl: "https://example.okta.com/app/example_app/exk1a2b3c4/sso/saml",
    idpSigningCerts: [process.env.ACME_IDP_CERT ?? ""],
    allowIdpInitiated: false,
    emailDomains: new Set(["acme.com"]),
    groupRoles: { "app-admins": "admin", "app-users": "member" },
  },
};

// One cache per IdP connection, never shared between IdPs: node-saml keeps outstanding
// request IDs and seen assertion IDs in it.
const caches = new Map<string, CacheProvider>();
const pendingLogins = new Map<string, PendingLogin>();
const users = new Map<string, { id: string; email: string; roles: string[] }>();

function samlFor(tenant: string, requestId?: string): SAML | undefined {
  const conn = Object.hasOwn(CONNECTIONS, tenant) ? CONNECTIONS[tenant] : undefined;
  if (!conn) return undefined;
  let cache = caches.get(tenant);
  if (!cache) {
    cache = new InMemoryCacheProvider({ keyExpirationPeriodMs: LOGIN_TTL_MS });
    caches.set(tenant, cache);
  }
  const base = `https://${SP_HOST}/saml/${tenant}`;
  return new SAML({
    issuer: base, // SP entity ID
    callbackUrl: `${base}/acs`, // ACS URL: must equal the response's Destination and Recipient
    entryPoint: conn.idpSsoUrl,
    idpIssuer: conn.idpEntityId,
    idpCert: conn.idpSigningCerts,
    audience: base,
    identifierFormat: "urn:oasis:names:tc:SAML:2.0:nameid-format:persistent",
    wantAssertionsSigned: true,
    wantAuthnResponseSigned: true, // Okta signs the Response when Response = Signed
    signatureAlgorithm: "sha256", // used when signing requests; the default is SHA-1
    digestAlgorithm: "sha256",
    acceptedClockSkewMs: 120_000, // default 0
    validateInResponseTo: conn.allowIdpInitiated ? ValidateInResponseTo.ifPresent : ValidateInResponseTo.always,
    requestIdExpirationPeriodMs: LOGIN_TTL_MS,
    rejectReplayedAssertions: true, // default false in 5.x
    cacheProvider: cache,
    disableRequestedAuthnContext: true, // let the IdP's sign-in policy decide on MFA
    ...(requestId ? { generateUniqueId: () => requestId } : {}),
  });
}

/** Allow only same-origin relative paths, so RelayState can't redirect off-site. */
function safeReturnPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/";
  }
  return value;
}

// node-saml 5.2 accepts SHA-1 signatures and documents with a DOCTYPE, so refuse both up front.
const DEPRECATED_ALGORITHMS = [
  "http://www.w3.org/2000/09/xmldsig#rsa-sha1",
  "http://www.w3.org/2000/09/xmldsig#dsa-sha1",
  "http://www.w3.org/2000/09/xmldsig#sha1",
];
function precheckFailure(samlResponse: string): string | null {
  const xml = Buffer.from(samlResponse, "base64").toString("utf8");
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) return "DOCTYPE or ENTITY declaration";
  if (DEPRECATED_ALGORITHMS.some((alg) => xml.includes(alg))) return "SHA-1 signature or digest";
  return null;
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function deny(res: Response, tenant: string, reason: string) {
  const ref = crypto.randomUUID().slice(0, 12);
  console.warn(JSON.stringify({ event: "saml_login_denied", tenant, ref, reason }));
  return res.status(403).send(`Sign-in failed. Contact support with reference ${ref}.`);
}

function values(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  return v === undefined || v === null ? [] : [String(v)];
}

function jitProvision(tenant: string, profile: Profile) {
  const conn = CONNECTIONS[tenant];
  const email = (values(profile.email)[0] ?? "").trim().toLowerCase();
  const domain = email.includes("@") ? email.split("@").pop()! : "";
  if (!profile.nameID || !conn.emailDomains.has(domain)) {
    throw new Error("missing NameID, or email outside the tenant's verified domains");
  }
  const roles = [...new Set(values(profile.groups).flatMap((g) => (Object.hasOwn(conn.groupRoles, g) ? [conn.groupRoles[g]] : [])))].sort();
  if (roles.length === 0) throw new Error("no group maps to a role");
  const key = `${tenant}:${profile.nameID}`;
  const user = { ...(users.get(key) ?? { id: crypto.randomUUID() }), email, roles };
  users.set(key, user);
  return user;
}

export const app = express();
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET ?? crypto.randomBytes(32).toString("hex"),
    resave: false,
    saveUninitialized: false,
    cookie: { secure: true, httpOnly: true, sameSite: "lax", maxAge: 8 * 60 * 60 * 1000 },
  }),
);

app.get("/saml/:tenant/metadata", (req, res) => {
  const saml = samlFor(req.params.tenant);
  if (!saml) return res.sendStatus(404);
  res.type("application/samlmetadata+xml").send(saml.generateServiceProviderMetadata(null, process.env.SP_SIGNING_CERT ?? null));
});

app.get("/saml/:tenant/login", async (req, res) => {
  const tenant = req.params.tenant;
  const requestId = `_${crypto.randomBytes(20).toString("hex")}`;
  const saml = samlFor(tenant, requestId);
  if (!saml) return res.sendStatus(404);
  const state = crypto.randomBytes(32).toString("base64url");
  pendingLogins.set(state, { requestId, returnTo: safeReturnPath(req.query.next), expiresAt: Date.now() + LOGIN_TTL_MS });
  // SameSite=None so the browser sends this cookie on the IdP's cross-site POST to the ACS.
  res.cookie(STATE_COOKIE, state, { httpOnly: true, secure: true, sameSite: "none", maxAge: LOGIN_TTL_MS, path: `/saml/${tenant}` });
  res.redirect(await saml.getAuthorizeUrlAsync(state, {})); // RelayState carries only the opaque state
});

app.post("/saml/:tenant/acs", express.urlencoded({ extended: false, limit: "512kb" }), async (req, res) => {
  const tenant = req.params.tenant;
  const saml = samlFor(tenant);
  if (!saml) return res.sendStatus(404);
  const conn = CONNECTIONS[tenant];

  const relayState = typeof req.body?.RelayState === "string" ? req.body.RelayState : "";
  const cookieState = typeof req.cookies?.[STATE_COOKIE] === "string" ? req.cookies[STATE_COOKIE] : "";
  let pending: PendingLogin | undefined;
  if (relayState && cookieState && safeEqual(relayState, cookieState)) {
    pending = pendingLogins.get(relayState);
    pendingLogins.delete(relayState);
    if (pending && pending.expiresAt < Date.now()) pending = undefined;
  }
  if (!pending && !conn.allowIdpInitiated) {
    return deny(res, tenant, "no matching SP-initiated login for this browser (unsolicited, expired or reused)");
  }

  const samlResponse = String(req.body?.SAMLResponse ?? "");
  const precheck = precheckFailure(samlResponse);
  if (precheck) return deny(res, tenant, precheck);

  let profile: Profile | null;
  try {
    ({ profile } = await saml.validatePostResponseAsync({ SAMLResponse: samlResponse }));
  } catch (err) {
    return deny(res, tenant, `validation failed: ${(err as Error).message}`);
  }
  if (!profile) return deny(res, tenant, "response carried no assertion");
  // Tie the response to this browser's own request, not just to any outstanding request.
  if (pending && profile.inResponseTo !== pending.requestId) {
    return deny(res, tenant, "InResponseTo does not match this browser's request");
  }
  if (!pending && profile.inResponseTo) return deny(res, tenant, "solicited response arrived without its login state");

  let user: ReturnType<typeof jitProvision>;
  try {
    user = jitProvision(tenant, profile);
  } catch (err) {
    return deny(res, tenant, (err as Error).message);
  }

  req.session.regenerate((err) => {
    if (err) return deny(res, tenant, "session error");
    Object.assign(req.session, { userId: user.id, tenant, roles: user.roles, nameID: profile.nameID, sessionIndex: profile.sessionIndex });
    console.info(JSON.stringify({ event: "saml_login_ok", tenant, user: user.id, sessionIndex: profile.sessionIndex }));
    res.clearCookie(STATE_COOKIE, { path: `/saml/${tenant}` });
    res.redirect(pending ? pending.returnTo : safeReturnPath(relayState));
  });
});

if (process.argv[1] && path.basename(process.argv[1]) === "sp_app.ts") {
  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`SAML SP listening on ${port}`));
}

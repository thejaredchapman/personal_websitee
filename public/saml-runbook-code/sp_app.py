"""Multi-tenant SAML 2.0 Service Provider with python3-saml 1.16 and Flask 3.

One connection per tenant. SP-initiated login is the default; IdP-initiated
login is accepted only for connections that allow it.

Production notes:
- Replace TTLStore with Redis (SET NX PX for add_if_absent, GETDEL for pop)
  so that every app instance shares login state and the replay cache.
- Load CONNECTIONS from your database and private keys from a secrets manager.
- Behind a TLS-terminating proxy, wrap the app in werkzeug's ProxyFix so that
  request.scheme and request.host match the public ACS URL.
"""
from __future__ import annotations

import logging
import os
import secrets
import threading
import time
import uuid
from urllib.parse import urlsplit

from flask import Flask, Response, abort, redirect, request, session
from onelogin.saml2.auth import OneLogin_Saml2_Auth
from onelogin.saml2.constants import OneLogin_Saml2_Constants as C
from onelogin.saml2.settings import OneLogin_Saml2_Settings

# python3-saml allows 300 s of clock drift by default; this runbook uses 120 s.
# It applies only to the Conditions window. The subject confirmation's
# NotOnOrAfter gets no slack either way (see the factory-settings table).
C.ALLOWED_CLOCK_DRIFT = 120

log = logging.getLogger("saml")
SP_HOST = os.environ.get("SP_HOST", "app.example.com")
STATE_COOKIE = "saml_state"
LOGIN_TTL_SECONDS = 600

# One record per tenant. idp_signing_certs holds one PEM, or two during a rotation.
CONNECTIONS: dict[str, dict] = {
    "acme": {
        "idp_entity_id": "http://www.okta.com/exk1a2b3c4",
        "idp_sso_url": "https://example.okta.com/app/example_app/exk1a2b3c4/sso/saml",
        "idp_signing_certs": [os.environ.get("ACME_IDP_CERT", "")],
        "allow_idp_initiated": False,
        "email_domains": {"acme.com"},
        "group_roles": {"app-admins": "admin", "app-users": "member"},
    },
}


class TTLStore:
    """In-process stand-in for Redis. Not shared across processes."""

    def __init__(self) -> None:
        self._data: dict[str, tuple[float, object]] = {}
        self._lock = threading.Lock()

    def put(self, key: str, value: object, ttl: float) -> None:
        with self._lock:
            self._data[key] = (time.time() + ttl, value)

    def pop(self, key: str) -> object | None:
        with self._lock:
            expires, value = self._data.pop(key, (0.0, None))
        return value if expires > time.time() else None

    def add_if_absent(self, key: str, expires_at: float) -> bool:
        with self._lock:
            current = self._data.get(key)
            if current and current[0] > time.time():
                return False
            self._data[key] = (expires_at, True)
            return True


PENDING_LOGINS = TTLStore()  # state -> {"request_id", "return_to"}
SEEN_ASSERTIONS = TTLStore()  # "tenant:assertion_id" -> True, until the assertion expires
USERS: dict[tuple[str, str], dict] = {}  # (tenant, NameID) -> user record

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY") or secrets.token_hex(32)
app.config.update(SESSION_COOKIE_SECURE=True, SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
                  MAX_CONTENT_LENGTH=512 * 1024)  # 413 for oversized POSTs, before any XML parsing


def saml_settings(tenant: str) -> dict:
    conn = CONNECTIONS[tenant]
    base = f"https://{SP_HOST}/saml/{tenant}"
    return {
        "strict": True,  # never False in production
        "debug": False,
        "sp": {
            "entityId": base,
            "assertionConsumerService": {"url": f"{base}/acs", "binding": C.BINDING_HTTP_POST},
            "NameIDFormat": C.NAMEID_PERSISTENT,
            # Only needed when signing AuthnRequests or decrypting assertions:
            "x509cert": os.environ.get("SP_SIGNING_CERT", ""),
            "privateKey": os.environ.get("SP_SIGNING_KEY", ""),
        },
        "idp": {
            "entityId": conn["idp_entity_id"],
            "singleSignOnService": {"url": conn["idp_sso_url"], "binding": C.BINDING_HTTP_REDIRECT},
            "x509certMulti": {"signing": conn["idp_signing_certs"]},
        },
        "security": {
            "authnRequestsSigned": False,  # True when the IdP app has Signed Requests on
            "wantAssertionsSigned": True,  # default False: always set it
            "wantMessagesSigned": True,  # Okta signs the Response when Response = Signed
            "wantNameId": True,
            "wantAttributeStatement": True,
            "rejectDeprecatedAlgorithm": True,  # default False in 1.16.0: rejects SHA-1
            "signatureAlgorithm": C.RSA_SHA256,
            "digestAlgorithm": C.SHA256,
            "requestedAuthnContext": False,  # let the IdP's sign-in policy decide on MFA
        },
    }


def prepare_request() -> dict:
    return {
        "https": "on" if request.scheme == "https" else "off",
        "http_host": request.host,
        "script_name": request.path,
        "get_data": request.args.copy(),
        "post_data": request.form.copy(),
    }


def safe_return_path(value: str | None) -> str:
    """Allow only same-origin relative paths, so RelayState can't redirect off-site."""
    if not value or not value.startswith("/") or value.startswith("//") or "\\" in value:
        return "/"
    parts = urlsplit(value)
    return value if not parts.scheme and not parts.netloc else "/"


def deny(reason: str, tenant: str) -> Response:
    ref = uuid.uuid4().hex[:12]
    log.warning("saml_login_denied tenant=%s ref=%s reason=%s", tenant, ref, reason)
    return Response(f"Sign-in failed. Contact support with reference {ref}.", status=403)


def jit_provision(tenant: str, name_id: str, attrs: dict[str, list[str]]) -> dict:
    conn = CONNECTIONS[tenant]
    email = (attrs.get("email") or [""])[0].strip().lower()
    domain = email.rsplit("@", 1)[-1] if "@" in email else ""
    if not name_id or domain not in conn["email_domains"]:
        raise PermissionError("missing NameID, or email outside the tenant's verified domains")
    roles = sorted({conn["group_roles"][g] for g in attrs.get("groups", []) if g in conn["group_roles"]})
    if not roles:
        raise PermissionError("no group maps to a role")
    user = USERS.get((tenant, name_id)) or {"id": uuid.uuid4().hex}
    user.update(
        email=email,
        first_name=(attrs.get("firstName") or [""])[0],
        last_name=(attrs.get("lastName") or [""])[0],
        roles=roles,
    )
    USERS[(tenant, name_id)] = user
    return user


@app.get("/saml/<tenant>/metadata")
def metadata(tenant: str):
    if tenant not in CONNECTIONS:
        abort(404)
    settings = OneLogin_Saml2_Settings(saml_settings(tenant), sp_validation_only=True)
    xml = settings.get_sp_metadata()
    errors = settings.validate_metadata(xml)
    if errors:
        abort(500, ", ".join(errors))
    return Response(xml, mimetype="application/samlmetadata+xml")


@app.get("/saml/<tenant>/login")
def login(tenant: str):
    if tenant not in CONNECTIONS:
        abort(404)
    auth = OneLogin_Saml2_Auth(prepare_request(), saml_settings(tenant))
    state = secrets.token_urlsafe(32)
    sso_url = auth.login(return_to=state)  # RelayState carries only the opaque state value
    PENDING_LOGINS.put(
        state,
        {"request_id": auth.get_last_request_id(), "return_to": safe_return_path(request.args.get("next"))},
        LOGIN_TTL_SECONDS,
    )
    resp = redirect(sso_url)
    # SameSite=None so the browser sends this cookie on the IdP's cross-site POST to the ACS.
    resp.set_cookie(STATE_COOKIE, state, max_age=LOGIN_TTL_SECONDS, secure=True, httponly=True,
                    samesite="None", path=f"/saml/{tenant}")
    return resp


@app.post("/saml/<tenant>/acs")
def acs(tenant: str):
    conn = CONNECTIONS.get(tenant)
    if conn is None:
        abort(404)

    relay_state = request.form.get("RelayState", "")
    cookie_state = request.cookies.get(STATE_COOKIE, "")
    pending = None
    if relay_state and cookie_state and secrets.compare_digest(relay_state, cookie_state):
        pending = PENDING_LOGINS.pop(relay_state)
    if pending is None and not conn["allow_idp_initiated"]:
        return deny("no matching SP-initiated login for this browser (unsolicited, expired or reused)", tenant)

    auth = OneLogin_Saml2_Auth(prepare_request(), saml_settings(tenant))
    try:
        auth.process_response(request_id=pending["request_id"] if pending else None)
    except Exception as exc:  # e.g. DTDForbidden for a DOCTYPE, or unparseable XML
        return deny(f"malformed response: {exc.__class__.__name__}", tenant)
    if auth.get_errors() or not auth.is_authenticated():
        return deny(f"validation failed: {auth.get_last_error_reason()}", tenant)

    # python3-saml skips the InResponseTo check when the Response has none, so enforce it here.
    in_response_to = auth.get_last_response_in_response_to()
    if pending and in_response_to != pending["request_id"]:
        return deny("InResponseTo missing or does not match this browser's request", tenant)
    if not pending and in_response_to:
        return deny("solicited response arrived without its login state", tenant)

    # Replay protection: an assertion ID is accepted once, until it expires.
    expires_at = (auth.get_last_assertion_not_on_or_after() or time.time() + 300) + C.ALLOWED_CLOCK_DRIFT
    if not SEEN_ASSERTIONS.add_if_absent(f"{tenant}:{auth.get_last_assertion_id()}", expires_at):
        return deny("assertion replayed", tenant)

    try:
        user = jit_provision(tenant, auth.get_nameid(), auth.get_attributes())
    except PermissionError as exc:
        return deny(str(exc), tenant)

    session.clear()  # new session on every login (no session fixation)
    session.update(user_id=user["id"], tenant=tenant, roles=user["roles"],
                   saml_session_index=auth.get_session_index())
    log.info("saml_login_ok tenant=%s user=%s assertion=%s", tenant, user["id"], auth.get_last_assertion_id())
    target = pending["return_to"] if pending else safe_return_path(relay_state)
    resp = redirect(target)
    resp.delete_cookie(STATE_COOKIE, path=f"/saml/{tenant}")
    return resp

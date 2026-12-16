#!/usr/bin/env python3
"""Report days until expiry for every certificate in SAML metadata or PEM files.

Usage:   python3 check_saml_certs.py connections.json [--warn-days 30]
Config:  [{"name": "acme-okta", "metadata_url": "https://example.okta.com/app/exk1a2b3c4/sso/saml/metadata"},
          {"name": "sp-signing", "pem_file": "/etc/saml/sp-signing.crt"}]
Exit:    0 all fine, 1 a certificate expires within --warn-days, 2 a source could not be read.
Needs:   pip install cryptography
"""
import argparse
import base64
import datetime as dt
import json
import re
import sys
import urllib.request

from cryptography import x509
from cryptography.hazmat.primitives import hashes

CERT_RE = re.compile(r"<(?:\w+:)?X509Certificate>\s*([A-Za-z0-9+/=\s]+?)\s*</(?:\w+:)?X509Certificate>")


def certs_from_source(src: dict) -> list[x509.Certificate]:
    if "pem_file" in src:
        with open(src["pem_file"], "rb") as f:
            return x509.load_pem_x509_certificates(f.read())
    if "metadata_file" in src:
        with open(src["metadata_file"], encoding="utf-8") as f:
            xml = f.read()
    else:
        url = src["metadata_url"]
        if not url.lower().startswith("https://"):  # refuse http://, file:// and other schemes
            raise ValueError(f"metadata_url must use https: {url}")
        with urllib.request.urlopen(url, timeout=15) as r:
            xml = r.read().decode("utf-8")
    # Regex instead of an XML parser: we only need the base64 blobs, and it avoids entity tricks.
    blobs = {re.sub(r"\s+", "", b) for b in CERT_RE.findall(xml)}
    return [x509.load_der_x509_certificate(base64.b64decode(b)) for b in sorted(blobs)]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("--warn-days", type=int, default=30)
    args = ap.parse_args()
    now = dt.datetime.now(dt.timezone.utc)
    status = 0
    with open(args.config, encoding="utf-8") as f:
        sources = json.load(f)
    for src in sources:
        try:
            certs = certs_from_source(src)
        except Exception as exc:  # report and keep checking the rest
            print(f"ERROR  {src['name']}: {exc}")
            status = max(status, 2)
            continue
        for cert in certs:
            days = (cert.not_valid_after_utc - now).days
            fp = cert.fingerprint(hashes.SHA256()).hex(":").upper()
            flag = "EXPIRED" if days < 0 else "WARN" if days < args.warn_days else "OK"
            if flag != "OK":
                status = max(status, 1)
            print(f"{flag:7} {src['name']}: {days} days left, expires {cert.not_valid_after_utc:%Y-%m-%d}, "
                  f"subject {cert.subject.rfc4514_string()}, sha256 {fp[:23]}...")
    return status


if __name__ == "__main__":
    sys.exit(main())

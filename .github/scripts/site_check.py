"""Weekly check of caloriaapp.com. Posts a summary to Discord.

Runs from the repository root (GitHub Actions checkout), standard library only.
Exit code 1 when any check fails, so the GitHub run is also marked failed.
"""

from __future__ import annotations

import hashlib
import json
import os
import socket
import ssl
import sys
import time
import urllib.error
import urllib.request
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://caloriaapp.com"
HOST = "caloriaapp.com"
USER_AGENT = "CaloriaSiteCheck/1.0"
TIMEOUT_SECONDS = 20
SLOW_SECONDS = 3.0
CERT_WARN_DAYS = 14
SUPPORT_EMAIL = "usacaloriaapp@proton.me"
PAGES = [
    "/",
    "/about.html",
    "/contact.html",
    "/politica-de-privacidad.html",
    "/terminos-de-uso.html",
    "/eliminar-cuenta.html",
]
# Files compared byte-for-byte with the repository, to catch a stuck deploy.
DEPLOY_FILES = ["index.html", "js/i18n.js", "404.html"]
REDIRECTS = {
    "http://caloriaapp.com/": SITE,
    "https://www.caloriaapp.com/": SITE,
    "/delete-account": "/eliminar-cuenta.html",
    "/privacy": "/politica-de-privacidad.html",
}


@dataclass(frozen=True)
class Result:
    name: str
    ok: bool
    detail: str = ""


@dataclass(frozen=True)
class Response:
    status: int
    body: bytes
    location: str
    seconds: float


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # noqa: ANN002, ANN003
        return None


_OPENER = urllib.request.build_opener(_NoRedirect)


def fetch(url: str) -> Response:
    full = url if url.startswith("http") else SITE + url
    request = urllib.request.Request(full, headers={"User-Agent": USER_AGENT})
    start = time.monotonic()
    try:
        with _OPENER.open(request, timeout=TIMEOUT_SECONDS) as resp:
            body = resp.read()
            return Response(resp.status, body, resp.headers.get("Location", ""), time.monotonic() - start)
    except urllib.error.HTTPError as err:
        return Response(err.code, err.read(), err.headers.get("Location", ""), time.monotonic() - start)


def check(name: str, func) -> Result:  # noqa: ANN001
    try:
        return func()
    except Exception as err:  # a failed request is a failed check, never a crash
        return Result(name, False, f"{type(err).__name__}: {err}")


def check_page(path: str) -> Result:
    resp = fetch(path)
    if resp.status != 200:
        return Result(f"Page {path}", False, f"status {resp.status}")
    if b"Calor" not in resp.body:
        return Result(f"Page {path}", False, "page content looks wrong")
    if resp.seconds > SLOW_SECONDS:
        return Result(f"Page {path}", False, f"slow: {resp.seconds:.1f}s")
    return Result(f"Page {path}", True, f"{resp.seconds:.1f}s")


def check_not_found() -> Result:
    resp = fetch("/this-page-should-not-exist-check")
    return Result("Unknown address shows 'page not found'", resp.status == 404, f"status {resp.status}")


def check_redirect(source: str, target: str) -> Result:
    resp = fetch(source)
    location = resp.location.rstrip("/")
    expected = target.rstrip("/")
    ok = resp.status in (301, 302, 308) and (location == expected or location == SITE + expected)
    return Result(f"Redirect {source}", ok, f"status {resp.status} -> {resp.location or 'none'}")


def check_app_links() -> Result:
    local = json.loads(Path(".well-known/assetlinks.json").read_text())
    resp = fetch("/.well-known/assetlinks.json")
    if resp.status != 200:
        return Result("Android app links file", False, f"status {resp.status}")
    return Result("Android app links file", json.loads(resp.body) == local, "matches repository")


def check_apple_links() -> Result:
    resp = fetch("/.well-known/apple-app-site-association")
    if resp.status != 200:
        return Result("iPhone app links file", False, f"status {resp.status}")
    json.loads(resp.body)
    return Result("iPhone app links file", True, "valid")


def check_support_email() -> Result:
    resp = fetch("/contact.html")
    return Result("Support email on contact page", SUPPORT_EMAIL.encode() in resp.body, SUPPORT_EMAIL)


def check_deploy() -> Result:
    stale = []
    for name in DEPLOY_FILES:
        live = fetch("/" + name)
        local = Path(name).read_bytes()
        if live.status != 200 or hashlib.sha256(live.body).digest() != hashlib.sha256(local).digest():
            stale.append(name)
    if stale:
        return Result("Live site matches latest version on GitHub", False, "out of date: " + ", ".join(stale))
    return Result("Live site matches latest version on GitHub", True)


def check_certificate() -> Result:
    context = ssl.create_default_context()
    with socket.create_connection((HOST, 443), timeout=TIMEOUT_SECONDS) as sock:
        with context.wrap_socket(sock, server_hostname=HOST) as tls:
            expires = ssl.cert_time_to_seconds(tls.getpeercert()["notAfter"])
    days = int((expires - time.time()) // 86400)
    return Result("Security certificate (https)", days >= CERT_WARN_DAYS, f"expires in {days} days")


def run_checks() -> list[Result]:
    checks = [(f"Page {p}", lambda p=p: check_page(p)) for p in PAGES]
    checks += [(f"Redirect {s}", lambda s=s, t=t: check_redirect(s, t)) for s, t in REDIRECTS.items()]
    checks += [
        ("Unknown address shows 'page not found'", check_not_found),
        ("Android app links file", check_app_links),
        ("iPhone app links file", check_apple_links),
        ("Support email on contact page", check_support_email),
        ("Live site matches latest version on GitHub", check_deploy),
        ("Security certificate (https)", check_certificate),
    ]
    return [check(name, func) for name, func in checks]


def discord_message(results: list[Result]) -> dict:
    failed = [r for r in results if not r.ok]
    lines = [f"{'✅' if r.ok else '❌'} {r.name}" + (f" — {r.detail}" if r.detail else "") for r in results]
    run_url = ""
    if os.environ.get("GITHUB_RUN_ID"):
        run_url = f"{os.environ['GITHUB_SERVER_URL']}/{os.environ['GITHUB_REPOSITORY']}/actions/runs/{os.environ['GITHUB_RUN_ID']}"
    title = "caloriaapp.com: all good" if not failed else f"caloriaapp.com: {len(failed)} problem(s) found"
    return {
        "username": "Calor.IA website check",
        "embeds": [
            {
                "title": title,
                "url": run_url or SITE,
                "description": "\n".join(lines)[:4000],
                "color": 0x2E7D32 if not failed else 0xC62828,
                "timestamp": datetime.now(timezone.utc).isoformat(),
            }
        ],
    }


def post_to_discord(webhook: str, payload: dict) -> None:
    request = urllib.request.Request(
        webhook,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json", "User-Agent": USER_AGENT},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as resp:
        if resp.status not in (200, 204):
            raise RuntimeError(f"Discord answered {resp.status}")


def main() -> int:
    results = run_checks()
    for r in results:
        print(f"{'PASS' if r.ok else 'FAIL'}  {r.name}  {r.detail}")
    webhook = os.environ.get("DISCORD_WEBHOOK_URL", "").strip()
    if webhook:
        post_to_discord(webhook, discord_message(results))
        print("Sent to Discord.")
    else:
        print("DISCORD_WEBHOOK_URL not set; nothing sent.")
    return 0 if all(r.ok for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())

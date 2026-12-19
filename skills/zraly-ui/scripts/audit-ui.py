# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright>=1.50,<2"]
# ///
"""Measure a rendered UI. Findings require visual review."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="Authorized HTTP(S) URL or local HTML path")
    parser.add_argument("--scope", default="body", help="Unique CSS selector")
    parser.add_argument("--width", type=int, action="append")
    parser.add_argument("--height", type=int, default=900)
    parser.add_argument("--ready", help="CSS selector visible once data has loaded")
    parser.add_argument("--executable", help="Existing Chromium executable")
    args = parser.parse_args()
    widths = args.width or [390, 1440]
    if min(*widths, args.height) <= 0:
        parser.error("Viewport dimensions must be positive")
    url = args.url
    if urlsplit(url).scheme not in {"http", "https"}:
        url = Path(url).resolve(strict=True).as_uri()
    audit = Path(__file__).with_name("audit-ui.js").read_text(encoding="utf-8")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=args.executable)
        for width in widths:
            page = browser.new_page(viewport={"width": width, "height": args.height})
            failures = []
            page.on("requestfailed", lambda request: failures.append(request.resource_type))
            page.on("response", lambda response: failures.append(response.status)
                    if response.status >= 400 else None)
            response = page.goto(url, wait_until="load")
            if response and not response.ok:
                parser.error(f"Page returned HTTP {response.status}")
            if args.ready:
                page.locator(args.ready).wait_for(state="visible")
            page.evaluate("document.fonts.ready.then(() => true)")
            report = page.evaluate(audit, args.scope)
            print(json.dumps({**report, "failedResources": failures}))
            page.close()
        browser.close()


if __name__ == "__main__":
    main()

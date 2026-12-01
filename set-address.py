#!/usr/bin/env python3
"""Fill in your real web address everywhere it is needed.

Usage:   python3 set-address.py https://yourname.github.io/umah50/
It updates index.html (canonical, og:url, og:image, twitter:image) and script.js (siteUrl).
"""
import re, sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
    sys.exit("Give your full address, e.g. python3 set-address.py https://yourname.github.io/umah50/")
base = sys.argv[1].rstrip("/")
here = pathlib.Path(__file__).parent
h = here / "index.html"
h.write_text(h.read_text(encoding="utf-8").replace("{{SITE_URL}}", base), encoding="utf-8")
j = here / "script.js"
j.write_text(re.sub(r"siteUrl: '[^']*'", f"siteUrl: '{base}/'", j.read_text(encoding="utf-8"), count=1), encoding="utf-8")
print("Done. Address set to", base)

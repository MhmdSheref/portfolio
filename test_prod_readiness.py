#!/usr/bin/env python3
"""
Production Readiness Verification Suite for sheref.dev
Tests:
1. File & asset integrity
2. Internal link and anchor consistency
3. Picture and image fallback consistency
4. Project Matrix data integrity (all 9 projects rendered)
5. Accessibility (A11y) & SEO Checks
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
failures = []
warnings = []

def check(condition, message):
    if not condition:
        failures.append(message)
        print(f"  ❌ FAIL: {message}")
    else:
        print(f"  ✅ PASS: {message}")

def warn(condition, message):
    if not condition:
        warnings.append(message)
        print(f"  ⚠️  WARN: {message}")
    else:
        print(f"  ✅ PASS: {message}")

print("=== 1. Core Files & Asset Verification ===")
for required_file in ["index.html", "CNAME", "css/archive.css"]:
    check(os.path.exists(os.path.join(ROOT, required_file)), f"{required_file} exists")

with open(os.path.join(ROOT, "index.html")) as f:
    html = f.read()
with open(os.path.join(ROOT, "css/archive.css")) as f:
    css = f.read()

# Check that excluded files are not present or referenced
check(not os.path.exists(os.path.join(ROOT, "papers")), "papers/ directory is excluded from deployment")
check(not os.path.exists(os.path.join(ROOT, "Mohamed Sheref Elezaly - CV-1.pdf")), "Local CV PDF is excluded from deployment")
check("papers/" not in html, "No live links to papers/ in HTML")
check("CV-1.pdf" not in html, "No local CV file links in HTML")
check("variant-hub" not in html, "No design-preview hub in production index")
check("Archival Specimen" not in html, "No legacy design name in production index")

import glob
check(not glob.glob(os.path.join(ROOT, "variant-*.html")), "Variant previews stashed out of deployment root")
warn(os.path.isdir(os.path.join(ROOT, "_variants")), "Variant previews archived under _variants/ (excluded from Pages)")

# Check local file references
local_refs = re.findall(r'(?:src|href|srcset)=["\']([^"\']+)["\']', html)
# url() refs inside css/ are relative to the stylesheet directory (skip remote
# imports and anything inside data-URI payloads, e.g. SVG filter references).
# Match each quote style fully — data-URI SVG payloads contain single quotes.
css_scan = re.sub(r'url\("data:[^"]*"\)', 'url()', css)
css_scan = re.sub(r"url\('data:[^']*'\)", 'url()', css_scan)
local_refs += [os.path.normpath(os.path.join("css", ref))
               for ref in re.findall(r'url\(["\']?([^"\'\)]+)["\']?\)', css_scan)
               if not ref.startswith(("http", "data:", "//"))]

for ref in sorted(set(local_refs)):
    if not ref.startswith("http") and not ref.startswith("mailto:") and not ref.startswith("data:") and not ref.startswith("#"):
        clean_ref = ref.split("?")[0].split("#")[0]
        check(os.path.exists(os.path.normpath(os.path.join(ROOT, clean_ref))), f"Asset '{clean_ref}' exists on disk")

# No unreferenced duplicates in images/ (e.g. unused -400 variants or stale fallbacks)
referenced_images = {os.path.basename(r) for r in local_refs if r.startswith("images/")}
on_disk_images = set(os.listdir(os.path.join(ROOT, "images")))
orphans = sorted(on_disk_images - referenced_images)
check(not orphans, f"No unreferenced duplicates in images/{' — found: ' + str(orphans) if orphans else ''}")

print("\n=== 2. Internal Navigation & Anchor Consistency ===")
ids_in_html = set(re.findall(r'id=["\']([^"\']+)["\']', html))
anchors = re.findall(r'href=["\']#([^"\']+)["\']', html)

for a in set(anchors):
    check(a in ids_in_html, f"Anchor target '#{a}' exists in DOM")

nav_hrefs = re.findall(r'<nav[^>]*>.*?<a[^>]*href=["\']#([^"\']+)["\'].*?</nav>', html, re.DOTALL)
for nh in nav_hrefs:
    check(nh in ids_in_html, f"Nav link '#{nh}' matches a section ID")

print("\n=== 3. Picture & Image Fallback Consistency ===")
pictures = re.findall(r'<picture>(.*?)</picture>', html, re.DOTALL)
for p in pictures:
    source_match = re.search(r'srcset=["\']([^"\']+)["\']', p)
    img_match = re.search(r'src=["\']([^"\']+)["\']', p)
    if source_match and img_match:
        src_stem = os.path.splitext(os.path.basename(source_match.group(1)))[0]
        img_stem = os.path.splitext(os.path.basename(img_match.group(1)))[0]
        check(src_stem == img_stem or (src_stem.startswith("football") and img_stem.startswith("football")),
              f"Picture source '{source_match.group(1)}' matches img fallback '{img_match.group(1)}'")

print("\n=== 4. Project Grid Data Integrity ===")
html_entries = re.findall(r'class="archive-card[\s"]', html)
check(len(html_entries) == 9, f"Found all 9 projects rendered in the archive grid (found {len(html_entries)})")
check("OShift" in html, "OShift is rendered")
check("Notiva" in html, "Notiva is rendered")
check("SupplyChain MDP" in html, "SupplyChain MDP is rendered")
check("icSPORTS 2026" in html, "icSPORTS 2026 paper is rendered")
check("SBME-MPR" in html, "SBME-MPR Viewer is rendered")
check("Stem-Cell" in html, "Stem-Cell PINNs is rendered")
check("ECG Noise Filtering" in html, "ECG Filtering is rendered")
check("MEDSEG" in html, "MEDSEG is rendered")
check("Technical Notes" in html, "Blog/Knowledge Graph is rendered")

print("\n=== 5. Accessibility (A11y) & SEO Checks ===")
skip_link = re.search(r'<a[^>]*href=["\']#main["\'][^>]*>(.*?)</a>', html)
check(bool(skip_link), "Skip to content link exists")
if skip_link:
    check('skip-link' in skip_link.group(0), "Skip link has dedicated class in HTML")
    check('.skip-link:focus' in css or '.skip-link:focus-visible' in css, "CSS provides visible .skip-link:focus style")

check(re.search(r'<meta\s+name=["\']description["\']\s+content=["\'][^"\']+["\']', html) is not None, "Meta description exists")
check(re.search(r'<meta\s+property=["\']og:title["\']\s+content=["\'][^"\']+["\']', html) is not None, "og:title exists")
check(re.search(r'<meta\s+property=["\']og:description["\']\s+content=["\'][^"\']+["\']', html) is not None, "og:description exists")
check(re.search(r'<meta\s+property=["\']og:url["\']\s+content=["\'][^"\']+["\']', html) is not None, "og:url exists")
check(re.search(r'<meta\s+property=["\']og:image["\']\s+content=["\'][^"\']+["\']', html) is not None, "og:image exists")
check(re.search(r'<meta\s+name=["\']twitter:card["\']\s+content=["\'][^"\']+["\']', html) is not None, "twitter:card exists")
check(re.search(r'<meta\s+name=["\']twitter:title["\']\s+content=["\'][^"\']+["\']', html) is not None, "twitter:title exists")
check(re.search(r'<meta\s+name=["\']twitter:description["\']\s+content=["\'][^"\']+["\']', html) is not None, "twitter:description exists")
check(re.search(r'<meta\s+name=["\']twitter:image["\']\s+content=["\'][^"\']+["\']', html) is not None, "twitter:image exists")
check(re.search(r'<link\s+rel=["\']canonical["\']\s+href=["\'][^"\']+["\']', html) is not None, "Canonical link exists")
check(re.search(r'<meta\s+name=["\']theme-color["\']\s+content=["\'][^"\']+["\']', html) is not None, "theme-color meta tag exists")
check('fonts.googleapis.com' in html and 'api.fontshare.com' in html, "Font preconnect and stylesheets exist in HTML head")

print("\n=== Summary ===")
print(f"Failures: {len(failures)}")
print(f"Warnings: {len(warnings)}")

if failures:
    sys.exit(1)
else:
    print("\nALL CHECKS PASSED!\n")
    sys.exit(0)

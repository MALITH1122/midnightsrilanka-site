#!/usr/bin/env python3
"""Generate /blog/<slug>/index.html share pages with per-post og tags.
Crawlers (X, Telegram, WhatsApp) don't run JS, so each post needs a static page.
Run from repo root after adding a post to blog/posts/index.json:  python3 tools/gen_share.py
Hidden posts (not yet public) are skipped via HIDDEN = {slug: ISO time it goes public}."""
import json, html, os, datetime
SITE="https://midnightsrilanka.xyz"
HIDDEN={"quiz-series-guide":"2026-12-11T19:30:00+05:30"}
now=datetime.datetime.now(datetime.timezone.utc)
for p in json.load(open("blog/posts/index.json")):
    s=p["slug"]
    if s in HIDDEN and now<datetime.datetime.fromisoformat(HIDDEN[s]):
        print("skip (hidden):",s); continue
    t=html.escape(p["title"],quote=True)+" | Midnight Sri Lanka"
    d=html.escape(p.get("summary",""),quote=True)
    img=SITE+(p.get("cover") or "/assets/og.jpg")
    url=f"{SITE}/blog/{s}/"
    out=f'''<!doctype html>
<html lang="si"><head><meta charset="utf-8">
<title>{t}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Midnight Sri Lanka">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{img}">
<script>location.replace("/blog/?p={s}")</script>
</head><body style="background:#000;color:#fff;font-family:sans-serif;padding:24px"><p><a style="color:#9aa6ff" href="/blog/?p={s}">Read: {html.escape(p["title"])}</a></p></body></html>
'''
    os.makedirs(f"blog/{s}",exist_ok=True)
    open(f"blog/{s}/index.html","w").write(out); print("wrote",f"blog/{s}/")

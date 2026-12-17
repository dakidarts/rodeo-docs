<p align="center">
  <img src="assets/logo.svg" width="96" height="96" alt="RODEO logo">
</p>

<h1 align="center">RODEO Documentation</h1>

<p align="center"><strong>The public manual for the RODEO Django 5.2 artist platform.</strong><br>
Artist site, content &amp; banner studios, media library on S3 + CloudFront, commerce, services, email studio, six languages and three distributions.</p>

<p align="center">
  <a href="https://rodeo.dakidarts.com"><img alt="Docs" src="https://img.shields.io/badge/docs-rodeo.dakidarts.com-d0f53a?style=for-the-badge&labelColor=0b0b0b"></a>
  <a href="https://demo-rodeo.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/live-demo-ff5826?style=for-the-badge&labelColor=0b0b0b"></a>
  <a href="https://dakidarts.com/shop/rodeo"><img alt="Buy" src="https://img.shields.io/badge/buy-dakidarts.com-0b0b0b?style=for-the-badge&labelColor=d0f53a"></a>
</p>
<p align="center">
  <img alt="Django 5.2" src="https://img.shields.io/badge/Django-5.2-092E20?style=flat-square&logo=django&logoColor=white">
  <img alt="Python 3.11+" src="https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white">
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-d0f53a?style=flat-square&labelColor=0b0b0b">
  <img alt="Tests" src="https://img.shields.io/badge/tests-300%2B%20passing-9be564?style=flat-square">
  <img alt="Translations" src="https://img.shields.io/badge/i18n-EN%20FR%20ES%20DE%20PT%20AR-ff3d7f?style=flat-square">
  <img alt="Distributions" src="https://img.shields.io/badge/distributions-3-ff5826?style=flat-square">
</p>

<p align="center">
  <a href="https://rodeo.dakidarts.com"><img src="assets/shots/home.jpg" alt="RODEO Documentation — live preview" width="100%"></a>
</p>

## Inside these docs

| Start here | Studio | Run &amp; ship |
| --- | --- | --- |
| [Overview](overview.html) · what ships | [Content Studio](content-studio.html) · left-rail tools, SEO and revisions | [Deployment](deployment.html) · VPS, Gunicorn, Nginx, media CDN |
| [Installation](installation.html) · setup in minutes | [Media &amp; banners](media-studio.html) · S3 + CloudFront sync, telemetry drawer, Banner Studio | [Licensing](licensing.html) · Dakidarts LicenseHub and editions |
| [Configuration](configuration.html) · settings and env vars | [Email &amp; newsletter](email-studio.html) · rich WYSIWYG templates and campaigns | [Updates](updates.html) · releases and upgrades |
| [Features](features.html) · the whole inventory | [Commerce](commerce.html) · shop, checkout, providers and downloads | [Operations](operations.html) · analytics, account centre, support |
| [Reference](reference.html) · commands, env, webhooks | [Services](services.html) · proposals, invoices, deliverables | [Testing](testing.html) · release gates |
| [Distribution](distribution.html) · dakidarts, codester, demo | | |

## Gallery

<table>
<tr>
<td width="50%"><a href="content-studio.html"><img src="assets/shots/content-studio.jpg" alt="Content Studio with left-rail tools and live preview"></a><br><sub><b>Content Studio</b> · left-rail sections, theme, history and page settings</sub></td>
<td width="50%"><a href="content-studio.html"><img src="assets/shots/content-studio-seo.jpg" alt="SEO & sharing panel with live search preview"></a><br><sub><b>SEO &amp; sharing</b> · live preview, canonical URL, social image, noindex and sitemap</sub></td>
</tr>
<tr>
<td><a href="email-studio.html"><img src="assets/shots/email-templates.jpg" alt="Email Studio template library with live preview cards"></a><br><sub><b>Email templates</b> · every transactional and notification email, with live preview cards</sub></td>
<td><a href="email-studio.html"><img src="assets/shots/email-studio.jpg" alt="Email Studio rich WYSIWYG editor"></a><br><sub><b>Email Studio</b> · rich blocks, media library picker and live preview</sub></td>
</tr>
<tr>
<td><a href="media-studio.html"><img src="assets/shots/space-media-drawer.jpg" alt="Media library right-side telemetry drawer"></a><br><sub><b>Media library</b> · telemetry drawer with crops, variants, usages and activity</sub></td>
<td><a href="media-studio.html"><img src="assets/shots/banner-studio.jpg" alt="Banner Studio editor with popup, image and video templates"></a><br><sub><b>Banner Studio</b> · popup, image and video templates with live preview</sub></td>
</tr>
<tr>
<td><a href="operations.html"><img src="assets/shots/space-overview.jpg" alt="Space overview dashboard"></a><br><sub><b>Space console</b> · overview, analytics and commerce KPIs</sub></td>
<td><a href="operations.html"><img src="assets/shots/account-centre.jpg" alt="Account centre with profile photo and left navigation"></a><br><sub><b>Account centre</b> · profile photo, identity card and left-rail navigation</sub></td>
</tr>
</table>

## What's in the platform

- **Content Studio** — schema-driven visual editor with a persistent left rail (Sections, Theme, SEO &amp; sharing, History, Page settings), live device preview, drafts, revisions, locks and 60+ sections.
- **SEO end-to-end** — SEO title/description with counters and live search preview, canonical URL, social image from the media library, noindex, sitemap and require-login controls, localized title/SEO fields, rendered into meta, Open Graph, Twitter and sitemap output.
- **Media on S3 + CloudFront** — encrypted runtime credentials (or env fallback), CDN-only mode, generated WebP variants on the same CDN path, local-to-CDN sync with cache invalidation, soft-delete trash, usage registry and a rich right-side drawer.
- **Banner Studio** — 12 announcement bar, inline image/video and popup templates with live preview cards, scheduling, priority, targeting, popup delay/frequency and primary/secondary CTA tracking.
- **Email Studio** — rich WYSIWYG templates for every transactional and notification email plus marketing campaigns, media library images, seeded editable defaults and live previews.
- **Commerce &amp; services** — Stripe, PayPal and Flutterwave checkout with verified webhooks, entitlements and account centre; inquiries, engagements, proposals, invoices, deliverables and contracts.
- **Six languages, dark &amp; light** — manual translations for EN, FR, ES, DE, PT and Arabic (RTL), with zero untranslated UI strings.

## Preview locally

The site is fully static HTML, CSS and JavaScript — no build step is needed to read it.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

Generated in the application repository by:

```bash
.venv/bin/python scripts/capture_docs.py --base-url http://127.0.0.1:8790
.venv/bin/python scripts/build_documentation.py
```

Screenshots in `assets/shots/` are captured from the running application. The live manual is served at **[rodeo.dakidarts.com](https://rodeo.dakidarts.com)** and the demo runs at **[demo-rodeo.dakidarts.com](https://demo-rodeo.dakidarts.com)**.

---

<p align="center"><sub>&copy; 2026 Dakidarts&#174;. RODEO and the RODEO mark are part of the RODEO platform distributions.</sub></p>

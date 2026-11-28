# Orbital 4K Network (`orbital-4k-network-site`)

Public showcase website for the **Orbital 4K Network** multi-channel 4K YouTube studio collective — covering 4K Sci-Fi & Xianxia Cinema, Institutional Finance & Business Forensics, Frontier Tech & Local AI, Longevity & Mysteries, and Original 4K Chinese & Cantopop Music.

## Deployment
- **Cloudflare Pages (Recommended · Unlimited Bandwidth)**: Connect this repo → Build command: *(empty)* → Build output directory: `public`.
- **GitHub Pages (Automatic)**: Included `.github/workflows/deploy-pages.yml` deploys `public/` automatically on every push to `main`.

## Architecture
- `public/index.html`, `public/styles.css`, `public/app.js`: Zero-dependency, bilingual (`EN / 繁體中文`) static web app.
- `public/data/network_manifest.json`: Auto-synced public catalog of active channels, 4K releases, Mega-Movies, 1-hour mixes, and paired 4K Shorts.
- `channel_overrides.json`: Brand name, domain, universe taxonomy, and per-channel editorial metadata.

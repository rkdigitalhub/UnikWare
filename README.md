# UnikWare Website

Static website for [UnikWare](https://unikware.in) — a product-led technology company building digital products and delivering mentor-led learning.

**Positioning:** Technology that builds. Learning that empowers.

## Stack

- HTML5, vanilla CSS, vanilla JavaScript (no build step required)
- [Web3Forms](https://web3forms.com) for contact form delivery
- GitHub Pages hosting (`CNAME` → `unikware.in`)

## Site map

| Route | Page |
|---|---|
| `/` | Homepage |
| `/products/` | Products overview |
| `/products/uniknexus/` | UnikNexus — campus community ecosystem |
| `/products/uniklearn/` | UnikLearn — learning platform + Learn Infinity |
| `/products/unikquest/` | UnikQuest — survey & feedback platform |
| `/products/unikclinic/` | UnikClinic — clinic & patient workflows (concept) |
| `/services/` | Services |
| `/about/` | About Us |
| `/privacy-policy.html` | Privacy Policy |
| `/terms-and-conditions.html` | Terms & Conditions |

## Project structure

```
├── index.html                  # Homepage
├── products/                   # Products hub + product landing pages
│   ├── index.html
│   ├── uniknexus/index.html
│   ├── uniklearn/index.html
│   ├── unikquest/index.html
│   └── unikclinic/index.html
├── services/index.html
├── about/index.html
├── privacy-policy.html
├── terms-and-conditions.html
├── assets/
│   ├── css/
│   │   ├── style.css           # Design system (tokens, components, pages)
│   │   └── legal.css           # Legal page layout
│   ├── js/
│   │   ├── theme-init.js       # Theme flash prevention (load in <head>)
│   │   ├── config.example.js   # Config template
│   │   ├── config.js           # Local secrets (gitignored)
│   │   ├── common.js           # Nav, theme toggle, dropdown, animations
│   │   └── contact.js          # Contact form (homepage only)
│   └── images/
├── .github/workflows/          # CI + deploy
├── CNAME
├── robots.txt
└── sitemap.xml
```

## Design system

`style.css` defines CSS custom properties for colour, spacing, radii and shadows, with automatic dark-mode variants via `[data-theme="dark"]`.

**Product accents** are scoped with `data-accent` on `<body>`:

| Product | `data-accent` | Accent |
|---|---|---|
| UnikNexus | `nexus` | Indigo |
| UnikLearn | `learn` | Emerald |
| UnikQuest | `quest` | Amber |
| UnikClinic | `clinic` | Cyan |

All internal links are root-relative (`/products/...`), which requires the site to be served from the domain root — true both on GitHub Pages with the `CNAME` and for a local static server run from the repo root.

## Local development

1. Clone the repository.
2. Copy the config template and add your Web3Forms access key:

   ```bash
   cp assets/js/config.example.js assets/js/config.js
   ```

   Edit `assets/js/config.js` and replace `YOUR_ACCESS_KEY` with your key from [web3forms.com](https://web3forms.com).

3. Serve the site locally (any static server works — must be run from the repo root):

   ```bash
   npx --yes serve .
   ```

4. Open `http://localhost:3000` (or the port shown by your server).

If `config.js` is missing or the key is unset, the contact form falls back to opening a `mailto:` link.

## Deployment (GitHub Pages)

### Recommended: GitHub Actions

1. In your GitHub repo, go to **Settings → Secrets and variables → Actions**.
2. Add a secret named `WEB3FORMS_ACCESS_KEY` with your Web3Forms key.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Push to `main` — the deploy workflow builds `config.js` from the secret and publishes the site.

### Manual deploy

If you deploy by pushing files directly, create `assets/js/config.js` on the server before publishing. **Do not commit this file.**

## Security notes

- **Rotate your Web3Forms key** if it was ever committed to public source code.
- `config.js` is gitignored — only `config.example.js` belongs in the repo.
- Font Awesome is loaded from CDN with Subresource Integrity (SRI).

## CI

On every push/PR to `main`, CI validates HTML structure and checks that secrets are not committed.

## License

© 2026 UnikWare. All rights reserved.

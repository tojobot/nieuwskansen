# NieuwsKansen

Snelle MVP-landingspagina voor een Nederlands nieuwsconcept gericht op e-mailgroei, sponsoring, affiliates en premium briefing.

## Lokaal openen

Open `index.html` direct in een browser.

## Publiceren

### GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create nieuwskansen --public --source=. --remote=origin --push
```

### Cloudflare Pages

```bash
npx wrangler whoami
npx wrangler pages deploy . --project-name nieuwskansen
```

## Volgende verbeteringen

- Nieuwsbrief-koppeling (ConvertKit, Beehiiv, MailerLite)
- Echte CMS/feedlaag voor dagelijkse updates
- SEO-landingspagina's per thema
- Sponsorblok + analytics

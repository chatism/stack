# Stack by Chatism: an open dataset of the products apps are built on

[![Stack by Chatism: compare what apps are built on, with layers for payments, sign-in, hosting, databases, email and analytics](.github/poster.png)](https://chatism.app/stack/)

**[Stack by Chatism](https://chatism.app/stack/)** is a free directory that compares the products behind products: payment processors and merchants of record, authentication, hosting, databases, transactional email, analytics, sales tax and VAT tools, and more. This repository holds the open data behind it.

For each product it records features, plans, limits and prices, with a link to the vendor's own page behind each fact (pricing, docs, changelog or terms). Tax rules link to the tax authority or the law itself. A figure a vendor doesn't publish is left empty or marked as not published.

[![Licence: CC BY 4.0](https://img.shields.io/badge/licence-CC%20BY%204.0-blue.svg)](LICENSE)
[![check](https://github.com/chatism/stack/actions/workflows/check.yml/badge.svg)](https://github.com/chatism/stack/actions/workflows/check.yml)
[![Website](https://img.shields.io/badge/website-chatism.app%2Fstack-black.svg)](https://chatism.app/stack/)

**Browse it on the web:** [all products](https://chatism.app/stack/products/) · [comparisons](https://chatism.app/stack/compare/) · [use cases](https://chatism.app/stack/use-cases/) · [features](https://chatism.app/stack/features/) · [free tiers](https://chatism.app/stack/free-tiers/) · [calculators](https://chatism.app/stack/tools/) · [Build my stack](https://chatism.app/stack/build/) · [the Log](https://chatism.app/stack/log/)

## What's inside

The site built from these files has:

- **A page for every product**, with its features, plans and sources
- **An alternatives page for every product**, such as [Stripe alternatives](https://chatism.app/stack/payments/stripe/alternatives/) and [Vercel alternatives](https://chatism.app/stack/hosting/vercel/alternatives/)
- **Head-to-head comparisons**, such as [Stripe vs Paddle](https://chatism.app/stack/compare/stripe-vs-paddle/)
- **Feature pages**, such as which auth products support passkeys
- **Use-case pages**, such as [sign-in for a B2B SaaS](https://chatism.app/stack/use-cases/b2b-saas-sign-in/)
- **Calculators and finders** for payment fees, stack cost, free tiers, sales tax thresholds, and auth, email, newsletter and error monitoring pricing ([all tools](https://chatism.app/stack/tools/))
- **[Build my stack](https://chatism.app/stack/build/)**, which picks a product for each part of what you're building
- **[The Log](https://chatism.app/stack/log/)**, dated launches, shutdowns, acquisitions, and price, plan and law changes

## Categories

| Category | Some of the products compared |
| --- | --- |
| [Payments and merchant of record](https://chatism.app/stack/payments/) | Stripe, Paddle, Polar, Creem, PayPal, Chargebee |
| [Authentication](https://chatism.app/stack/auth/) | Clerk, Auth0, Supabase Auth, Firebase Authentication, Keycloak |
| [AI coding tools](https://chatism.app/stack/ai-coding/) | Claude Code, GitHub Copilot, OpenAI Codex, Lovable, Bolt.new |
| [Hosting and deployment](https://chatism.app/stack/hosting/) | Vercel, Netlify, Render, Railway, Fly.io, Heroku |
| [Databases](https://chatism.app/stack/databases/) | Supabase, Neon, PlanetScale, MongoDB Atlas, Convex |
| [Transactional email](https://chatism.app/stack/email/) | Resend, Postmark, SendGrid, Mailgun, Amazon SES |
| [Analytics](https://chatism.app/stack/analytics/) | PostHog, Plausible Analytics, Google Analytics 4, Mixpanel, Matomo |
| [Error monitoring](https://chatism.app/stack/errors/) | Sentry, Honeybadger, Rollbar, BugSnag, GlitchTip |
| [Sales tax and VAT](https://chatism.app/stack/sales-tax/) | Stripe Tax, Anrok, Avalara, TaxJar, Quaderno |
| [SOC 2 and security compliance](https://chatism.app/stack/compliance/) | Vanta, Drata, Secureframe, Sprinto |
| [Identity verification](https://chatism.app/stack/identity/) | Stripe Identity, Persona, Veriff, Sumsub, Jumio |
| [Newsletters](https://chatism.app/stack/newsletters/) | beehiiv, Kit, Substack, Ghost(Pro), Mailchimp |
| [Customer support and live chat](https://chatism.app/stack/support/) | Intercom, Zendesk, Help Scout, Crisp, Chatwoot |
| [Community platforms](https://chatism.app/stack/community/) | Discord, Discourse, Circle, Skool, Slack |
| [Forms and surveys](https://chatism.app/stack/forms/) | Typeform, Tally, Jotform, Fillout, Formbricks |
| [Landing pages and site builders](https://chatism.app/stack/site-builders/) | Framer, Webflow, Carrd, Wix, Squarespace |
| [Affiliate and referral software](https://chatism.app/stack/affiliate-software/) | Rewardful, Tolt, FirstPromoter, Dub Partners, Partnero |

## Comparisons

- Payments: [Stripe vs Paddle](https://chatism.app/stack/compare/stripe-vs-paddle/) · [Polar vs Paddle](https://chatism.app/stack/compare/polar-vs-paddle/) · [Paddle vs Lemon Squeezy](https://chatism.app/stack/compare/paddle-vs-lemon-squeezy/) · [Stripe vs Lemon Squeezy](https://chatism.app/stack/compare/stripe-vs-lemon-squeezy/)
- Authentication: [Clerk vs Auth0](https://chatism.app/stack/compare/clerk-vs-auth0/) · [Clerk vs Supabase Auth](https://chatism.app/stack/compare/clerk-vs-supabase-auth/) · [Auth0 vs Supabase Auth](https://chatism.app/stack/compare/auth0-vs-supabase-auth/)
- Hosting: [Vercel vs Netlify](https://chatism.app/stack/compare/vercel-vs-netlify/) · [Vercel vs Railway](https://chatism.app/stack/compare/vercel-vs-railway/) · [Render vs Railway](https://chatism.app/stack/compare/render-vs-railway/)
- Databases: [Supabase vs Neon](https://chatism.app/stack/compare/supabase-vs-neon/)
- Email: [Resend vs Postmark](https://chatism.app/stack/compare/resend-vs-postmark/) · [Resend vs Amazon SES](https://chatism.app/stack/compare/resend-vs-ses/)
- Analytics: [PostHog vs Plausible](https://chatism.app/stack/compare/posthog-vs-plausible/) · [Plausible vs Google Analytics 4](https://chatism.app/stack/compare/plausible-vs-google-analytics-4/)
- AI coding: [Claude Code vs OpenAI Codex](https://chatism.app/stack/compare/claude-code-vs-openai-codex/) · [Claude Code vs GitHub Copilot](https://chatism.app/stack/compare/claude-code-vs-github-copilot/) · [Lovable vs Bolt](https://chatism.app/stack/compare/lovable-vs-bolt/)
- More: [Sentry vs Honeybadger](https://chatism.app/stack/compare/sentry-vs-honeybadger/) · [Vanta vs Drata](https://chatism.app/stack/compare/vanta-vs-drata/) · [Stripe Tax vs Anrok](https://chatism.app/stack/compare/stripe-tax-vs-anrok/) · [beehiiv vs Substack](https://chatism.app/stack/compare/beehiiv-vs-substack/) · [Intercom vs Zendesk](https://chatism.app/stack/compare/intercom-vs-zendesk/) · [Framer vs Webflow](https://chatism.app/stack/compare/framer-vs-webflow/) · [Typeform vs Tally](https://chatism.app/stack/compare/typeform-vs-tally/)

Alternatives pages: [Stripe alternatives](https://chatism.app/stack/payments/stripe/alternatives/) · [Paddle alternatives](https://chatism.app/stack/payments/paddle/alternatives/) · [Vercel alternatives](https://chatism.app/stack/hosting/vercel/alternatives/) · [Auth0 alternatives](https://chatism.app/stack/auth/auth0/alternatives/) · [Clerk alternatives](https://chatism.app/stack/auth/clerk/alternatives/) · [Supabase alternatives](https://chatism.app/stack/databases/supabase/alternatives/) · [Google Analytics alternatives](https://chatism.app/stack/analytics/google-analytics-4/alternatives/) · [Substack alternatives](https://chatism.app/stack/newsletters/substack/alternatives/) · [Mailchimp alternatives](https://chatism.app/stack/newsletters/mailchimp/alternatives/)

[See every comparison](https://chatism.app/stack/compare/)

## The data

| File | What it holds |
| --- | --- |
| [`categories/`](categories/) | One file per category: its products, features, facts and use cases |
| [`payments.json`](payments.json), [`payment-fees.json`](payment-fees.json) | Payment processors, merchants of record and billing tools, and what each takes by seller country |
| [`pricing/`](pricing/) | Plans and overage rates behind the cost calculators for auth, email, newsletters and error monitoring |
| [`tax-thresholds.json`](tax-thresholds.json) | US sales tax thresholds, and VAT and GST rules in the EU and other countries |
| [`changes.json`](changes.json) | The Log: launches, shutdowns, acquisitions, plan and price changes |

[SCHEMA.md](SCHEMA.md) describes each format. [`checked_on`](SCHEMA.md) in each file is the day it was last read.

### Use it in your own project

```bash
# Every product in the authentication category, with its facts
curl -s https://raw.githubusercontent.com/chatism/stack/main/categories/auth.json | jq '.tools[] | {name, pricing_model}'

# Recent entries in the Log
curl -s https://raw.githubusercontent.com/chatism/stack/main/changes.json | jq '.[0:5]'
```

The same catalogue is also published as [catalog.json](https://chatism.app/stack/catalog.json), and AI agents can query it through the [Stack MCP server or skill](https://chatism.app/stack/agents/).

## Use the data

The data is licensed under [Creative Commons Attribution 4.0](LICENSE). Use it for anything, including commercial work, as long as you credit Stack by Chatism, link to https://chatism.app/stack/, and say if you changed it. For example:

> Data: [Stack by Chatism](https://chatism.app/stack/), CC BY 4.0.

If you use it in a paper or report, you can cite it as:

```bibtex
@misc{stackbychatism,
  title        = {Stack by Chatism: an open dataset of the products apps are built on},
  author       = {{Chatism}},
  howpublished = {\url{https://github.com/chatism/stack}},
  note         = {Licensed under CC BY 4.0}
}
```

Product names, trademarks and the vendor images linked from `shots` belong to their owners and aren't covered by that licence.

Vendors change their pages without notice. `checked_on` in each file is the day it was last read, so open the source before you rely on a figure.

## Contribute

Corrections, new products and Log entries are welcome, from users and from vendors.

- **Fix a fact:** [open a correction](https://github.com/chatism/stack/issues/new?template=correction.yml) with a link to the vendor's page, or edit the file and open a pull request.
- **Suggest a product:** [use the product form](https://github.com/chatism/stack/issues/new?template=product.yml).
- **Report a price or plan change:** [use the change form](https://github.com/chatism/stack/issues/new?template=change.yml).

[CONTRIBUTING.md](CONTRIBUTING.md) covers products, sources and wording, and [how products are chosen](https://chatism.app/stack/methodology/) has the full inclusion checks. Run `node check.mjs` after any edit (Node 22 or later); it also runs on every pull request. Nobody can pay to be listed, moved up or described differently.

## Follow Stack

- Website: [chatism.app/stack](https://chatism.app/stack/)
- X: [@stackbychatism](https://x.com/stackbychatism)
- Changes to the Log: [commit history of changes.json](https://github.com/chatism/stack/commits/main/changes.json)

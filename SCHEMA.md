# Data format

Every figure comes from the vendor's own pages (pricing, docs, legal, changelog), with the URL it came from. Nothing is
estimated or remembered: a figure a vendor doesn't publish is `null`, and a note says so.

Run `node check.mjs` after any edit. It needs Node 22 or later and nothing else. Every link starts with https:// and carries no
referral or tracking code.

## Categories

One file per category: `categories/<category-id>.json`.

```json
{
  "id": "auth",
  "name": "Authentication",
  "checked_on": "2026-12-19",
  "summary": "One plain sentence: what these tools do and what to look at when picking one, addressed to the reader as \"you\".",
  "columns": [{ "key": "free_tier", "label": "Free tier" }],
  "tools": [
    {
      "id": "clerk",
      "name": "Clerk",
      "website": "https://clerk.com",
      "domain": "clerk.com",
      "pricing_url": "https://clerk.com/pricing",
      "status": "active",
      "tagline": "What it is in at most 12 plain words, not marketing copy",
      "best_for": "One sentence starting from the reader's situation: \"You already use Stripe and want…\". Lead with what it does for them, not its price.",
      "pricing_model": "per monthly active user",
      "open_source": { "value": false, "repo": null, "license": null },
      "self_host": false,
      "facts": {
        "free_tier": { "text": "10,000 MAU", "value": 10000, "source": "https://clerk.com/pricing" }
      },
      "notes": ["Up to 4 short, verifiable sentences worth knowing (recent price changes, limits, gotchas)."],
      "sources": ["every URL used"]
    }
  ]
}
```

- `checked_on` on a product is optional: the day all of its facts were read, when that is later than the file's date, as for a product added afterwards.
- `status`: `active`, or `closing: <what and when>`, `acquired: <by whom, when>` where that changes what a buyer gets, or `beta: <what>` for a public beta anyone can use.
- `facts` has exactly one entry per column key. `text` is the short string shown in a table cell (at most ~40 characters). `value` is a number only where the column is naturally numeric (a price in USD a month, a count), else `null`. Where that number counts something other than the rest of the column (credits against dollars, per user against a flat fee), add `"unit": "credits"`, so comparisons don't rank the two. Where one paid plan covers products in several categories, give each of their `paid_from` facts the same `"shared": "Workers Paid"`, so the cost tools count its base fee once. `"repeat": 10` is what a second one of the same product adds a month. A fact the vendor doesn't publish: `{ "text": null, "value": null, "source": null }`, with the reason in `notes`. Only a `text` of "Not published" or "Not stated" can go without a `source`.
- Prices in USD a month unless the vendor only quotes another currency: then say the currency in `text`.
- Usual plain English; no hype words ("powerful", "seamless", "robust", "cutting-edge").
- `notes` and `text` are shown to readers: never describe your own checking ("not checked", "no page fetched"), never mention field names (`paid_from`, `free_tier`) or say a value "is null"; say what the vendor does or doesn't publish.

### Features and screenshots

Stack answers "which product has the feature I need" as well as "what does it cost", so each category lists its
features and each product says which it has.

Category level, beside `columns`:

```json
"features": [
  { "key": "passkeys", "label": "Passkeys", "group": "Sign-in", "about": "One plain sentence: what it lets you or your users do." }
]
```

- 10 to 16 features per category, in 3 to 5 groups, chosen for what decides a purchase, not every checkbox on a
  pricing page. `about` explains the feature to someone who hasn't used it; no vendor names in it.

Product level, beside `facts`:

```json
"features": {
  "passkeys": { "has": true, "from": "Free", "text": "On every plan", "source": "https://clerk.com/docs/..." }
},
"shots": [
  {
    "file": "auth/clerk-sign-in.webp", "width": 1600, "height": 1000,
    "alt": "What the image shows, for someone who can't see it",
    "caption": "At most 90 characters: what this shows, tied to a feature",
    "feature": "prebuilt_ui",
    "source": "https://clerk.com/docs/components/authentication/sign-in",
    "image": "https://the-original-image-url",
    "credit": "Clerk docs"
  }
]
```

- `features` has one entry per category feature key. `has` is `true`, `false`, or `null` when the vendor doesn't
  publish it either way. `from` is the cheapest plan that includes it (`"Free"`, `"Pro"`, `"Add-on"`,
  `"Enterprise"`, `"Self-hosted"`), or `null` when `has` isn't `true` or the vendor doesn't tie it to a plan. `text` is at most ~40 characters shown to
  readers ("Pro, $25 a month", "Add-on, $100 a month per connection"). `source` is the vendor page that says so.
- `shots` are 0 to 4 images the vendor itself published (docs, product pages, changelog, press kit, or its own
  repository), showing the product's real interface: no illustrations, logos, stock photos or people. Prefer images
  that show a listed feature. Record the page it appeared on (`source`) and the image's own URL (`image`). The image
  files aren't in this repository, so leave `shots` alone in a pull request and suggest an image in its description.
  The site credits and links every image to its source.

Use cases, beside `features`: 3 to 6 things people build that need a particular set of this category's features.

```json
"use_cases": [
  {
    "id": "b2b-saas-sign-in",
    "title": "Sign-in for a B2B SaaS",
    "question": "Which auth products give business customers their own workspace, SSO and directory sync?",
    "why": "Two or three plain sentences: why this kind of product needs these features.",
    "needs": ["organizations", "roles_permissions", "saml_sso", "directory_sync"]
  }
]
```

- `id` is unique across all categories, so lead with what is being built rather than a generic word. `needs` lists 2 to
  5 feature keys from this category. A use case is worth a page only if the products that cover it differ from the
  products that cover the next one.

Used by, beside `shots`:

```json
"used_by": [
  { "name": "Vercel", "source": "https://clerk.com/customers/vercel" }
]
```

- 0 to 6 companies a builder would recognise (well-known startups, public companies, household names), named by the
  vendor itself on its customers page, a case study, or its homepage, or by the company in its own engineering blog.
  `source` is that page. Names only: no logos. A name that only appears as an image counts if its `alt` text or the
  linked case study names it. Leave it empty rather than list companies nobody has heard of.

AI agents, beside `used_by`, on every product:

```json
"ai": {
  "mcp": { "has": true, "text": "Hosted, read-only", "source": "https://plausible.io/docs/mcp" },
  "docs": { "has": true, "text": "llms.txt", "source": "https://plausible.io/llms.txt" }
}
```

- `mcp` is an MCP server the vendor runs or publishes, and it has to cover this product, not only another one from the
  same vendor. A server for the vendor's whole API covers every product in that API. One that only searches the docs
  counts as "Docs search only", when the vendor's own pages mention it. A community server doesn't count, and neither
  does a product that only connects to other MCP servers.
  `text` says where it runs or what limits it ("Hosted", "Runs on your computer", "Docs search only", "Private beta").
  `source` is a page on the vendor's own site or in its own GitHub organisation.
- `docs` is documentation an AI can read: an `llms.txt` or `llms-full.txt`, or Markdown versions of the docs pages.
  `source` is that file, or one of those pages. `text` is "llms.txt", "Markdown docs", or "llms.txt for its website"
  when the file covers the vendor's website rather than its docs.
- `has` is `true`, `false` only when the vendor says there is none, or `null` when it doesn't publish it either way. With
  `null`, `text` and `source` are `null` too. Otherwise both are filled in, with `text` at most ~40 characters.

## Payments

`payments.json` holds the payments category. Its products carry `kind` (`psp` for a processor, `mor` for a merchant of
record, `billing` for a billing layer on top of a processor), with `card_fee` and `extra_fees` in place of `facts`. The
rest matches a category file.

`payment-fees.json` holds each product's fees by the country you sell from. Every bucket is the full rate: a percent of
the charge plus a fixed fee in the entry's currency. `bucket_definitions` says which cards each one covers.

## Prices by volume

`pricing/<category-id>.json` feeds the cost calculators. Each plan has a `monthly` price in USD, how much is `included`,
the `overage` rates past that, and the `max` it allows. `check` lists what the product costs at set volumes, worked out from
the vendor's page, so a changed plan is noticed when the figures stop matching.

## Sales tax and VAT

`tax-thresholds.json` has one entry per US state and DC in `us`, the EU rules in `eu`, and one entry per other country in
`countries`. `source` is one page from the tax authority or the law itself, with any others in `sources`. `saas` and `downloads` start with `yes`, `no`, `partial` or
`unconfirmed`, then ` — ` and the reason, or are `null` when nothing official says.

## The Log

`changes.json` lists dated changes, newest first.

```json
{
  "date": "2027-01-27",
  "category": "email",
  "tool": "mailersend",
  "text": "MailerSend will take SMS out of its plans and sell it as a separate add-on.",
  "source": "https://mailersend.com/newsroom/price-and-plans-changes",
  "tags": ["Plans"]
}
```

- `date` is the day the change takes effect. `tool` is a product `id`, or `null` for a law or a product that isn't listed.
- `tags` are any of `Price`, `Free tier`, `Plans`, `Launch`, `Acquisition`, `Shutdown`, `Law`, `Licence`.
- `text` gives the old figure and the new one when there is one, and stands on its own without the product page.

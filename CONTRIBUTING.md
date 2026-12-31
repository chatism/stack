# Contributing

Corrections, new products and Log entries are welcome, from users and from vendors.

## Fix a fact

1. Edit the file on GitHub, or [open a correction](https://github.com/chatism/stack/issues/new?template=correction.yml) if you'd rather not touch JSON.
2. Change the fact and its `source` together. The source is the vendor's own page: pricing, docs, changelog or terms. Somebody else's blog post, a forum answer or an AI summary doesn't count.
3. Leave `checked_on` as it is. It is the day every fact in the file, or on that product, was read.
4. Run `node check.mjs`. It runs on your pull request too.

Prices are in US dollars, billed monthly, unless the vendor only quotes something else. If your country sees a different price, say which country.

If the change happened on a known date, add it to `changes.json` as well.

## Suggest a product

[Use the product form](https://github.com/chatism/stack/issues/new?template=product.yml) before you write a full entry. These are the checks. A few established products are listed even though they miss at least one, but a new product needs to pass them all:

- You can buy it today. It's open to anyone, with a public pricing page or a documented way to get a quote. Waitlists and private betas wait.
- There is a named company behind it, or a known foundation or project for open source.
- It has a track record: at least 12 months in business, or named customers, funding, or 1,000 or more GitHub stars.
- Its public docs show what each feature does and which plan includes it.
- It does the job of its category, rather than touching it in passing.

Side projects with no company or known name behind them aren't listed. [How products are chosen](https://chatism.app/stack/methodology/) has the full checks.

## If you work for the vendor

Say so in the issue or pull request. It doesn't count against you, and it doesn't skip the checks. Nobody can pay to be listed, moved up or described differently.

## What gets closed

- Changes with no source, or a source that doesn't say what the change says.
- Marketing copy. Say what the product does, in plain words.
- Edits that make a competitor look worse without a page to back them up.
- Referral or affiliate links.
- The same product submitted again with nothing new.

## Licence

By opening a pull request you agree to publish your contribution under [CC BY 4.0](LICENSE).

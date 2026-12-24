# Stack

What builders use for payments, auth, hosting and more: features, plans, limits and changes, read from each vendor's own pages with a link to the page behind each fact. [Stack by Chatism](https://chatism.app/stack/) is built from these files.

| File | What it holds |
| --- | --- |
| `categories/` | One file per category: its products, features, facts and use cases |
| `payments.json`, `payment-fees.json` | Payment processors and merchants of record, and what each takes by seller country |
| `pricing/` | Plans and overage rates behind the cost calculators |
| `tax-thresholds.json` | US sales tax thresholds, and VAT and GST rules in the EU and other countries |
| `changes.json` | The Log: launches, shutdowns, acquisitions, plan and price changes |

[SCHEMA.md](SCHEMA.md) describes each format.

## Correct something

Found a fact that's out of date? [Open a correction](https://github.com/chatism/stack/issues/new?template=correction.yml) with a link to the vendor's page, or edit the file and open a pull request. [CONTRIBUTING.md](CONTRIBUTING.md) covers products, sources and wording.

## Use the data

The data is licensed under [Creative Commons Attribution 4.0](LICENSE). Use it for anything, including commercial work, with credit and a link to https://chatism.app/stack/, and say if you changed it.

Product names, trademarks and the vendor images linked from `shots` belong to their owners and aren't covered by that licence.

Vendors change their pages without notice. `checked_on` in each file is the day it was last read, so open the source before you rely on a figure.

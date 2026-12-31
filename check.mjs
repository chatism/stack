import { readdirSync, readFileSync } from "node:fs";

const here = (path) => new URL(path, import.meta.url);
const problems = [];
const warnings = [];
const say = (where, what) => { problems.push(`${where}: ${what}`); };
function read(file) {
  try {
    return JSON.parse(readFileSync(here(file), "utf8"));
  } catch (error) {
    console.error(`${file} isn't valid JSON: ${error.message}`);
    process.exit(1);
  }
}
const files = (folder) => readdirSync(here(folder)).filter((f) => f.endsWith(".json")).map((f) => `${folder}${f}`);

const TAGS = ["Price", "Free tier", "Plans", "Launch", "Acquisition", "Shutdown", "Law", "Licence"];
const STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" ");
const NUMBERS = new Set(["monthly", "yearly_monthly", "included", "max", "price", "per", "percent", "fixed", "fee", "fx", "billing", "up_to", "upTo", "sales", "transactions", "threshold", "resident_threshold", "width", "height"]);
const REFERRAL = /^(via|ref|aff|affiliate|partner|fpr|utm_.+)$/i;

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const has = (v) => typeof v === "string" && v.trim() !== "";
const day = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);
function list(value, where, what) {
  if (Array.isArray(value)) return value;
  say(where, `"${what}" has to be a list`);
  return [];
}
const rows = (value, where, what) => list(value, where, what).filter((v, i) => isObject(v) || say(where, `"${what}" entry ${i + 1} has to be an object`));
function group(value, where, what) {
  if (isObject(value)) return Object.entries(value).filter(([key, v]) => isObject(v) || say(where, `${what} "${key}" has to be an object`));
  say(where, `"${what}" has to be an object`);
  return [];
}
const text = (item, where, keys) => { for (const key of keys) if (!has(item?.[key])) say(where, `"${key}" is missing or isn't text`); };
const repeated = (values) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
const same = (where, what, wanted, found) => {
  for (const key of wanted.filter((k) => !found.includes(k))) say(where, `${what} "${key}" is missing`);
  for (const key of found.filter((k) => !wanted.includes(k))) say(where, `${what} "${key}" isn't in the category's list`);
};

function link(value) {
  if (!URL.canParse(value) || /\s/.test(value)) return "isn't a link";
  const url = new URL(value);
  if (url.protocol !== "https:") return "has to start with https://";
  if ([...url.searchParams.keys()].some((k) => REFERRAL.test(k))) return "is a referral or tracking link";
}
const isLink = (key) => /^(website|image|repo|source|sources|.+_(source|url))$/.test(key);

// The site prints these files, so every value is checked wherever it sits, not only in the fields listed below.
function values(value, where, key = "") {
  if (Array.isArray(value)) value.forEach((v, i) => values(v, `${where} ${v?.id ?? v?.state ?? v?.code ?? i + 1}`, key));
  else if (isObject(value)) for (const [k, v] of Object.entries(value)) values(v, `${where} ${k}`, k);
  else if (isLink(key)) {
    const wrong = value !== null && link(value);
    if (wrong) say(where, `"${value}" ${wrong}`);
  } else if (NUMBERS.has(key)) {
    if (value !== null && !(typeof value === "number" && value >= 0)) say(where, `"${value}" has to be a number, zero or more, or null`);
  } else if (typeof value === "string") {
    if (/<[a-z!/]/i.test(value)) say(where, `has an HTML tag: "${value}"`);
    if (key !== "key" && PROCESS.test(value)) say(where, `describes how it was checked. Say what the vendor publishes: "${value}"`);
    else if (key !== "alt" && UNSURE.test(value)) warnings.push(`${where}: "${value}"`);
  }
}
const PROCESS = /pages? (I |we )read\b|pages? opened\b|(automated|this|our) fetch(es)?\b|(could|did) not (be )?(re-?)?(read|load|open|resolve|confirm)|general knowledge|likely a page error|\b(paid_from|free_tier|yearly_monthly|check_null_reason)\b/i;
const UNSURE = /\bfetched\b|(from|for|to) this (location|visit)|\btoday\b|HTTP 40\d|not (been )?(re-)?(checked|confirmed|verified)|\binferred\b|search (results|snippets)|\bnull\b|structured data|machine-readable|price data|plan feed|\bwas served|appears? to be|reportedly|for a \w+ visitor|as far as the|\b(no|nothing|none|restriction)\b[^.;]*\bfound\b|per (the )?(FAQ|repository)|page's script|static page|price file|tiers? read\b|modelled as|conflicts\b|not named on|was not clear|value (is \$|here)/i;

function checkCategory(file, category) {
  const defined = rows(category.features, file, "features");
  const features = defined.map((f) => f.key);
  const tools = rows(category.tools, file, "tools");
  const uses = rows(category.use_cases, file, "use_cases");
  if (!day(category.checked_on)) say(file, `"checked_on" isn't a date`);
  for (const feature of defined) text(feature, `${file} ${feature.key}`, ["key", "label", "group", "about"]);
  for (const key of features) if (!/^[a-z0-9_]+$/.test(key)) say(file, `feature key "${key}" takes lowercase letters, numbers and underscores only`);
  for (const t of tools) if (t.checked_on !== undefined && !(day(t.checked_on) && t.checked_on > category.checked_on)) say(`${file} ${t.id}`, `"checked_on" has to be a date later than the file's`);
  for (const id of repeated(tools.map((t) => t.id))) say(file, `product id "${id}" is used twice`);
  for (const use of uses) {
    text(use, `${file} ${use.id}`, ["id", "title", "question", "why"]);
    for (const key of list(use.needs, `${file} ${use.id}`, "needs")) if (!features.includes(key)) say(`${file} ${use.id}`, `needs an unknown feature "${key}"`);
  }
  for (const tool of tools) {
    const where = `${file} ${tool.id}`;
    if (!/^[a-z0-9-]+$/.test(tool.id)) say(where, "the id takes lowercase letters, numbers and hyphens only");
    text(tool, where, ["name", "website", "best_for", ...(category.columns ? ["tagline", "pricing_model"] : ["kind"])]);
    if (!category.columns && !isObject(tool.card_fee)) say(where, "card_fee is missing");
    if (!/^(active|(closing|acquired|beta): .+)$/.test(tool.status)) say(where, `status is "active", or starts with "closing: ", "acquired: " or "beta: "`);
    if (typeof tool.open_source?.value !== "boolean") say(where, "open_source.value has to be true or false");
    if (!/^Your? /.test(tool.best_for)) say(where, `best_for has to start with "You" or "Your"`);
    if (!list(tool.notes, where, "notes").every(has)) say(where, "every note has to be text");
    if (category.columns) {
      same(where, "fact", category.columns.map((c) => c?.key), Object.keys(tool.facts ?? {}));
      for (const [key, fact] of group(tool.facts, where, "facts")) {
        if (fact.text !== null && !has(fact.text)) say(where, `fact "${key}" needs text, or null`);
        if (fact.text && !/^Not (published|stated)\b/.test(fact.text) && !fact.source) say(where, `fact "${key}" needs a source link`);
        if (![null, true, false].includes(fact.value) && !(typeof fact.value === "number" && fact.value >= 0)) say(where, `fact "${key}" has a value that isn't a number, true, false or null`);
      }
    }
    same(where, "feature", features, Object.keys(tool.features ?? {}));
    for (const [key, feature] of group(tool.features, where, "features")) {
      if (![true, false, null].includes(feature.has)) say(where, `feature "${key}" has to be true, false or null`);
      if (feature.has === true && !feature.source) say(where, `feature "${key}" needs a source link`);
      if (feature.has === true && !has(feature.from) && !has(feature.text)) say(where, `feature "${key}" needs the plan it comes with`);
    }
    same(where, "ai", ["mcp", "docs"], Object.keys(tool.ai ?? {}));
    for (const [key, fact] of group(tool.ai, where, "ai")) {
      if (![true, false, null].includes(fact.has)) say(where, `ai "${key}" has to be true, false or null`);
      if (fact.has === null ? fact.text !== null || fact.source !== null : !has(fact.text) || !has(fact.source)) say(where, `ai "${key}" needs text and a source link, or null for all three`);
    }
    for (const company of rows(tool.used_by, where, "used_by")) text(company, `${where} used by ${company?.name}`, ["name", "source"]);
    for (const shot of rows(tool.shots, where, "shots")) {
      text(shot, `${where} ${shot?.file}`, ["file", "alt", "caption", "source", "image", "credit"]);
      if (!/^[a-z0-9-]+\/[a-z0-9.-]+\.webp$/.test(shot?.file)) say(where, `"${shot?.file}" isn't an image name`);
    }
  }
}

const categories = new Map(files("categories/").map((f) => [f, read(f)]));
const payments = read("payments.json");
for (const [file, category] of categories) {
  if (file !== `categories/${category.id}.json`) say(file, `the file name and the id "${category.id}" differ`);
  text(category, file, ["name", "summary"]);
  if (!rows(category.columns, file, "columns").every((c) => has(c.key) && has(c.label))) say(file, "every column needs a key and a label");
  checkCategory(file, category);
}
checkCategory("payments.json", payments);

const products = new Map([...[...categories.values()].map((c) => [c.id, c.tools]), ["payments", payments.tools]].map(([id, tools]) => [id, (Array.isArray(tools) ? tools : []).map((t) => t?.id)]));
for (const id of repeated([...categories.values(), payments].flatMap((c) => (Array.isArray(c.use_cases) ? c.use_cases : []).map((u) => u?.id)))) say("use cases", `id "${id}" is used twice`);

const changes = rows(read("changes.json"), "changes.json", "the file");
changes.forEach((change, i) => {
  const where = `changes.json ${change.date} ${change.tool ?? change.category}`;
  text(change, where, ["text", "source"]);
  if (!day(change.date)) say(where, "date isn't a date");
  if (i && change.date > changes[i - 1].date) say(where, "entries go newest first");
  if (!products.has(change.category)) say(where, `unknown category "${change.category}"`);
  else if (change.tool && !products.get(change.category).includes(change.tool)) say(where, `"${change.tool}" isn't a product in ${change.category}`);
  if (!change.tags?.length || !list(change.tags, where, "tags").every((t) => TAGS.includes(t))) say(where, `tags are any of ${TAGS.join(", ")}`);
});

const pricing = files("pricing/").map((f) => [f, read(f)]);
for (const [file, prices] of pricing) {
  for (const [id, product] of group(prices.products, file, "products")) {
    if (!products.get(prices.category)?.includes(id)) say(`${file} ${id}`, `isn't a product in ${prices.category}`);
    text(product, `${file} ${id}`, ["source"]);
    if (!rows(product.plans, `${file} ${id}`, "plans").every((p) => has(p.name))) say(`${file} ${id}`, "every plan needs a name");
    for (const plan of product.plans ?? []) if (!("monthly" in (plan ?? {})) && !plan?.bands && !("one_time" in (plan ?? {}))) say(`${file} ${id} ${plan?.name}`, "has no monthly price or bands");
  }
}
const fees = read("payment-fees.json");
for (const [id, countries] of group(fees.products, "payment-fees.json", "products")) {
  if (!products.get("payments").includes(id)) say(`payment-fees.json ${id}`, "isn't a product in payments");
  for (const [country, fee] of group(countries, `payment-fees.json ${id}`, "countries")) {
    text(fee, `payment-fees.json ${id} ${country}`, ["source"]);
    if (fee.available && fee.buckets && !("domestic" in fee.buckets) && !("us" in fee.buckets)) say(`payment-fees.json ${id} ${country}`, `has no "domestic" bucket`);
    for (const [region, rate] of Object.entries(fee.buckets ?? {})) if (!Object.hasOwn(fees.bucket_definitions, region) || (rate !== null && typeof rate?.percent !== "number")) say(`payment-fees.json ${id} ${country}`, `bucket "${region}" isn't one in bucket_definitions with a percent and a fixed fee`);
  }
}
const tax = read("tax-thresholds.json");
const states = rows(tax.us, "tax-thresholds.json", "us");
same("tax-thresholds.json", "state", STATES, states.map((s) => s.state));
for (const code of repeated(states.map((s) => s.state))) say("tax-thresholds.json", `state "${code}" is used twice`);
for (const state of states) {
  const where = `tax-thresholds.json ${state.state}`;
  text(state, where, ["name", ...(state.sales === null ? [] : ["source"])]);
  for (const key of ["sales", "transactions"]) if (!(key in state)) say(where, `"${key}" is missing`);
  if (typeof tax.us_population?.pop?.[state.state] !== "number") say(where, "has no population in us_population");
  if (typeof state.sales_tax !== "boolean") say(where, "sales_tax has to be true or false");
  for (const key of ["saas", "downloads"]) if (state[key] !== null && !/^(yes|no|partial|unconfirmed)\b/.test(state[key])) say(where, `${key} starts with yes, no, partial or unconfirmed`);
}
if (!Object.keys(tax.eu?.rates ?? {}).length || typeof tax.eu.eu_seller_threshold_eur !== "number") say("tax-thresholds.json", `"eu" needs its rates and threshold`);
for (const country of rows(tax.countries, "tax-thresholds.json", "countries")) text(country, `tax-thresholds.json ${country.code}`, ["code", "name", "source"]);

for (const [file, value] of [...categories, ["payments.json", payments], ["changes.json", changes], ...pricing, ["payment-fees.json", fees], ["tax-thresholds.json", tax]]) values(value, file);

if (warnings.length) console.warn(`${warnings.length} to look at. If one describes how something was checked, say what the vendor publishes instead. If it describes the product, leave it.\n${warnings.map((w) => `  ${w}`).join("\n")}\n`);
if (problems.length) {
  console.error(`${problems.length} to fix. SCHEMA.md has the format.\n${problems.map((p) => `  ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`${[...products.values()].flat().length} products in ${products.size} categories and ${changes.length} changes, all fine.`);

#!/usr/bin/env node
// Validates public/searches.json and public/listings.json before a commit.
import fs from "node:fs";
const read = f => JSON.parse(fs.readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8"));
const errs = [];

// searches.json: the hunt list
const { searches } = read("searches.json");
const ids = new Set();
for (const [i, s] of (searches || []).entries()) {
  const at = `search ${i} (${s.id || "no id"})`;
  for (const k of ["id", "label", "make", "model", "ceiling", "active"]) if (s[k] == null || s[k] === "") errs.push(`${at}: missing ${k}`);
  if (!/^[a-z0-9-]+$/.test(s.id || "")) errs.push(`${at}: id must be lowercase letters, digits, dashes`);
  if (ids.has(s.id)) errs.push(`${at}: duplicate id`);
  ids.add(s.id);
  if (typeof s.ceiling !== "number" || s.ceiling <= 0) errs.push(`${at}: ceiling must be a positive number`);
  if (s.years && !(Array.isArray(s.years) && s.years.every(Number.isInteger))) errs.push(`${at}: years must be a list of whole years`);
}

// listings.json: what the agent found
const data = read("listings.json");
const SCORES = ["STANDOUT", "MATCH"], STATUS = ["active", "sold", "gone"];
const seen = new Set();
if (!Array.isArray(data.listings)) errs.push("listings must be an array");
for (const [i, l] of (data.listings || []).entries()) {
  const at = `listing ${i} (${l.url || "no url"})`;
  for (const k of ["found", "search", "year", "price", "source", "grade", "score", "url"]) if (l[k] == null || l[k] === "") errs.push(`${at}: missing ${k}`);
  // A listing may outlive its search (removed later); that is fine, the site files it under "Other".
  if (!SCORES.includes(l.score)) errs.push(`${at}: score must be ${SCORES.join(" or ")}`);
  if (l.status && !STATUS.includes(l.status)) errs.push(`${at}: status must be ${STATUS.join(", ")}`);
  if (typeof l.price !== "number") errs.push(`${at}: price must be a number`);
  if (!/^https:\/\//.test(l.url || "")) errs.push(`${at}: url must start with https://`);
  if (seen.has(l.url)) errs.push(`${at}: duplicate url`);
  seen.add(l.url);
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`ok: ${searches.length} searches (${searches.filter(s => s.active).length} active), ${data.listings.length} listings`);

#!/usr/bin/env node
// Validates public/listings.json before a commit: required fields, real URLs, no duplicate links.
import fs from "node:fs";
const f = new URL("../public/listings.json", import.meta.url);
const data = JSON.parse(fs.readFileSync(f, "utf8"));
const CARS = ["Mustang Mach 1", "Corvette Stingray", "Charger", "GTO", "Dart", "Camaro", "Challenger"];
const SCORES = ["STANDOUT", "MATCH"];
const GRADES = ["Restored driver", "Older restoration"];
const STATUS = ["active", "sold", "gone"];
const errs = [];
const seen = new Set();
if (!Array.isArray(data.listings)) errs.push("listings must be an array");
for (const [i, l] of (data.listings || []).entries()) {
  const at = `listing ${i} (${l.url || "no url"})`;
  for (const k of ["found", "year", "car", "price", "source", "grade", "score", "url"]) if (l[k] == null || l[k] === "") errs.push(`${at}: missing ${k}`);
  if (!CARS.includes(l.car)) errs.push(`${at}: car must be one of ${CARS.join(", ")}`);
  if (!SCORES.includes(l.score)) errs.push(`${at}: score must be ${SCORES.join(" or ")}`);
  if (!GRADES.includes(l.grade)) errs.push(`${at}: grade must be ${GRADES.join(" or ")}`);
  if (l.status && !STATUS.includes(l.status)) errs.push(`${at}: status must be ${STATUS.join(", ")}`);
  if (typeof l.price !== "number") errs.push(`${at}: price must be a number`);
  if (!/^https:\/\//.test(l.url || "")) errs.push(`${at}: url must start with https://`);
  if (seen.has(l.url)) errs.push(`${at}: duplicate url`);
  seen.add(l.url);
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`ok: ${data.listings.length} listings`);

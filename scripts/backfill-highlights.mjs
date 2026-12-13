#!/usr/bin/env node
// Fills the "highlights" field (card bullet points) on project documents that have none.
//
// Usage:
//   node scripts/backfill-highlights.mjs            # dry run, writes nothing
//   node scripts/backfill-highlights.mjs --apply    # writes the changes (needs SANITY_WRITE_TOKEN)
//
// Source of the bullets, per project:
//   - the first 3 items of its own functionalities.list, per locale, with leading emoji removed
//   - otherwise the highlights of the matching entry in scripts/data/projects.mjs (matched by repository)
// A document that already has highlights is never touched (setIfMissing).

import { createClient } from "@sanity/client";
import { projects as seedProjects, repoUrl } from "./data/projects.mjs";

const LOCALES = ["en", "es", "pt"];
const MAX_BULLETS = 3;
const apply = process.argv.includes("--apply");

const stripLeadingSymbols = (text) => text.replace(/^[^\p{L}\p{N}]+/u, "").trim();

const fromFunctionalities = (list) => {
  const result = {};
  for (const locale of LOCALES) {
    const items = (list?.[locale] ?? []).map(stripLeadingSymbols).filter(Boolean).slice(0, MAX_BULLETS);
    if (items.length === 0) return null;
    result[locale] = items;
  }
  return result;
};

const fromSeedData = (href, aliases = []) => {
  const wanted = new Set([href, ...aliases.map(repoUrl)].map((url) => String(url).toLowerCase().replace(/\/+$/, "")));
  const match = seedProjects.find((project) =>
    [project.repo, ...(project.repoAliases ?? [])].some((repo) => wanted.has(repoUrl(repo).toLowerCase())),
  );
  if (!match) return null;
  return Object.fromEntries(LOCALES.map((locale, i) => [locale, match.highlights[i]]));
};

const fail = (message) => {
  console.error(`Error: ${message}`);
  process.exit(1);
};

const main = async () => {
  const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_PROJECT_DATASET;
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!projectId) fail("set SANITY_PROJECT_ID.");
  if (!dataset) fail("set SANITY_DATASET.");
  if (apply && !token) fail("set SANITY_WRITE_TOKEN to use --apply.");

  const client = createClient({ projectId, dataset, apiVersion: "2025-08-01", token: token || undefined, useCdn: false });
  const documents = await client.fetch(
    `*[_type == "project" && !defined(highlights) && !(_id in path("drafts.**"))]{
      _id, "name": projectName.en, "href": viewCode.href, "list": functionalities.list
    }`,
  );

  const tx = client.transaction();
  let changes = 0;
  for (const doc of documents) {
    const highlights = fromFunctionalities(doc.list) ?? fromSeedData(doc.href);
    if (!highlights) {
      console.log(`skip    ${doc.name}: no functionalities list and no seed entry`);
      continue;
    }
    console.log(`patch   ${doc.name}: ${highlights.en.length} bullets`);
    for (const bullet of highlights.en) console.log(`          - ${bullet}`);
    tx.patch(doc._id, (p) => p.setIfMissing({ highlights }));
    changes += 1;
  }

  if (changes === 0) return console.log("Nothing to change.");
  if (!apply) return console.log(`\nDry run: ${changes} document(s) would change. Run again with --apply to write.`);
  await tx.commit();
  console.log(`\nUpdated ${changes} document(s).`);
};

main().catch((error) => fail(error.message));

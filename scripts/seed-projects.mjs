#!/usr/bin/env node
// Creates the missing project documents in Sanity.
//
// Usage:
//   node scripts/seed-projects.mjs                                  # dry run, writes nothing
//   (locally, add --env-file=.env.local before the script path to load a file)
//   node --env-file=.env.local scripts/seed-projects.mjs --apply    # writes the missing projects
//   node scripts/seed-projects.mjs --offline                        # validates the data, no network
//
// Environment:
//   SANITY_PROJECT_ID    falls back to NEXT_PUBLIC_SANITY_PROJECT_ID
//   SANITY_DATASET       falls back to NEXT_PUBLIC_SANITY_PROJECT_DATASET
//   SANITY_WRITE_TOKEN   token with Editor permission, required only with --apply

import { createClient } from "@sanity/client";
import { projects, repoUrl, SECTION_TITLES, VIEW_CODE_TEXT } from "./data/projects.mjs";

const API_VERSION = "2025-08-01";
const FIRST_DISPLAY_ORDER = 100;
const MAX_HIGHLIGHTS = 4;
const PROJECT_TYPES = ["website", "mobile", "web-app", "desktop", "api", "cli"];
const STATUSES = ["completed", "ongoing"];
const LOCALES = ["en", "es", "pt"];

const args = new Set(process.argv.slice(2));
const apply = args.has("--apply");
const offline = args.has("--offline");

const localized = (triple) => Object.fromEntries(LOCALES.map((locale, i) => [locale, triple[i]]));
const localizedList = (lists) => Object.fromEntries(LOCALES.map((locale, i) => [locale, lists[i]]));

const parseSkill = (raw) => {
  const highlighted = raw.startsWith("*");
  return { _type: "skill", name: highlighted ? raw.slice(1) : raw, highlighted };
};

const repoNames = (project) => [project.repo, ...(project.repoAliases ?? [])];

const toDocument = (project, index) => {
  const doc = {
    _id: `project-${project.slug}`,
    _type: "project",
    projectName: localized([project.name, project.name, project.name]),
    slug: { _type: "slug", current: project.slug },
    shortDescription: localized(project.short),
    highlights: localizedList(project.highlights),
    skills: project.skills.map((raw, i) => ({ _key: `skill-${i}`, ...parseSkill(raw) })),
    viewCode: { text: localized(VIEW_CODE_TEXT), href: repoUrl(project.repo) },
    functionalities: {
      title: localized(SECTION_TITLES.features),
      description: localized(project.features.description),
      list: localizedList(project.features.list),
    },
    challenges: {
      title: localized(SECTION_TITLES.challenges),
      description: localized(project.challenges.description),
      list: localizedList(project.challenges.list),
    },
    projectType: project.projectType,
    displayOrder: FIRST_DISPLAY_ORDER + index,
  };
  if (project.status) doc.status = project.status;
  if (project.demo) {
    doc.cta = {
      text: localized(["View demo", "Ver demo", "Ver demo"]),
      linkUrl: project.demo,
    };
  }
  return doc;
};

const validate = (project) => {
  const problems = [];
  const isFilled = (value) => typeof value === "string" && value.trim().length > 0;
  const checkTriple = (label, triple) => {
    if (!Array.isArray(triple) || triple.length !== LOCALES.length || !triple.every(isFilled)) {
      problems.push(`${label} needs ${LOCALES.length} non-empty texts (en, es, pt)`);
    }
  };
  const checkLists = (label, lists, { max } = {}) => {
    if (!Array.isArray(lists) || lists.length !== LOCALES.length) {
      problems.push(`${label} needs ${LOCALES.length} lists (en, es, pt)`);
      return;
    }
    if (!lists.every((list) => Array.isArray(list) && list.length > 0 && list.every(isFilled))) {
      problems.push(`${label} has an empty list or an empty item`);
    }
    if (new Set(lists.map((list) => list.length)).size !== 1) {
      problems.push(`${label} has a different item count per locale`);
    }
    if (max && lists.some((list) => list.length > max)) {
      problems.push(`${label} has more than ${max} items`);
    }
  };

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug ?? "")) problems.push("slug must be kebab-case");
  if (!isFilled(project.name)) problems.push("name is empty");
  if (!isFilled(project.repo)) problems.push("repo is empty");
  if (!PROJECT_TYPES.includes(project.projectType)) problems.push(`projectType must be one of ${PROJECT_TYPES.join(", ")}`);
  if (project.status && !STATUSES.includes(project.status)) problems.push(`status must be one of ${STATUSES.join(", ")}`);
  if (!Array.isArray(project.skills) || project.skills.length === 0) problems.push("skills is empty");
  checkTriple("short", project.short);
  checkLists("highlights", project.highlights, { max: MAX_HIGHLIGHTS });
  checkTriple("features.description", project.features?.description);
  checkLists("features.list", project.features?.list);
  checkTriple("challenges.description", project.challenges?.description);
  checkLists("challenges.list", project.challenges?.list);
  return problems;
};

const fail = (message) => {
  console.error(`Error: ${message}`);
  process.exit(1);
};

const validateAll = () => {
  const slugs = new Set();
  let failed = false;
  for (const project of projects) {
    const problems = validate(project);
    if (slugs.has(project.slug)) problems.push("duplicate slug in the data file");
    slugs.add(project.slug);
    if (problems.length > 0) {
      failed = true;
      console.error(`Invalid data for "${project.slug}":`);
      for (const problem of problems) console.error(`  - ${problem}`);
    }
  }
  if (failed) fail("fix the data file before running the seed.");
};

const readConfig = () => {
  const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_PROJECT_DATASET;
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!projectId) fail("set SANITY_PROJECT_ID (or NEXT_PUBLIC_SANITY_PROJECT_ID).");
  if (!dataset) fail("set SANITY_DATASET (or NEXT_PUBLIC_SANITY_PROJECT_DATASET).");
  if (apply && !token) fail("set SANITY_WRITE_TOKEN (Editor permission) to use --apply.");
  return { projectId, dataset, token };
};

const normalize = (value) => String(value ?? "").trim().toLowerCase();

const findExisting = (doc, existing, repos) => {
  const byId = existing.find((item) => item._id === doc._id || item._id === `drafts.${doc._id}`);
  if (byId) return `a document with _id ${byId._id} exists`;
  const bySlug = existing.find((item) => normalize(item.slug) === normalize(doc.slug.current));
  if (bySlug) return `slug "${doc.slug.current}" is used by ${bySlug._id}`;
  const byName = existing.find((item) => normalize(item.name) === normalize(doc.projectName.en));
  if (byName) return `name "${doc.projectName.en}" is used by ${byName._id}`;
  const wanted = repos.map((repo) => normalize(repoUrl(repo)));
  const byRepo = existing.find((item) => wanted.includes(normalize(item.repoUrl).replace(/\/+$/, "")));
  if (byRepo) return `repository ${byRepo.repoUrl} is used by ${byRepo._id} ("${byRepo.name}")`;
  return null;
};

const main = async () => {
  validateAll();
  const documents = projects.map(toDocument);

  if (offline) {
    console.log(`Data is valid: ${documents.length} projects, ${LOCALES.length} locales each. Nothing was sent.`);
    return;
  }

  const { projectId, dataset, token } = readConfig();
  const client = createClient({
    projectId,
    dataset,
    apiVersion: API_VERSION,
    token: token || undefined,
    useCdn: false,
  });

  const existing = await client.fetch(
    `*[_type == "project"]{ _id, "slug": slug.current, "name": projectName.en, "repoUrl": viewCode.href }`,
  );
  console.log(`Dataset "${dataset}" has ${existing.length} project document(s).`);

  const toCreate = [];
  for (const [index, doc] of documents.entries()) {
    const reason = findExisting(doc, existing, repoNames(projects[index]));
    if (reason) {
      console.log(`skip    ${doc.slug.current}: ${reason}`);
    } else {
      console.log(`create  ${doc.slug.current}`);
      toCreate.push(doc);
    }
  }

  if (toCreate.length === 0) {
    console.log("Nothing to create.");
    return;
  }
  if (!apply) {
    console.log(`\nDry run: ${toCreate.length} project(s) would be created. Run again with --apply to write them.`);
    return;
  }

  const transaction = toCreate.reduce((tx, doc) => tx.createIfNotExists(doc), client.transaction());
  const result = await transaction.commit();
  console.log(`\nCreated ${result.results.filter((r) => r.operation === "create").length} of ${toCreate.length} project(s).`);
};

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exit(1);
});

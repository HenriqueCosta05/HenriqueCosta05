// Marks the projects shown on the home page by default (`featured: true`).
// Dry run by default. Pass --apply to write.
import { createClient } from '@sanity/client';

const SLUGS = [
  'atelie-do-chocolate',
  'adf',
  'offline-messaging-poc',
  'replay-engine',
];
const apply = process.argv.includes('--apply');

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET,
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
});

const docs = await client.fetch(
  `*[_type == "project" && slug.current in $slugs && !(_id in path("drafts.**"))]{_id, "slug": slug.current, featured}`,
  { slugs: SLUGS },
);

for (const doc of docs) {
  if (doc.featured === true) {
    console.log(`skip   ${doc.slug} (already featured)`);
    continue;
  }
  console.log(`${apply ? 'update' : 'would update'} ${doc.slug}: featured ${doc.featured} -> true`);
  if (apply) await client.patch(doc._id).set({ featured: true }).commit();
}

const missing = SLUGS.filter((slug) => !docs.some((doc) => doc.slug === slug));
if (missing.length) console.log(`missing: ${missing.join(', ')}`);
if (!apply) console.log('Dry run. Pass --apply to write.');

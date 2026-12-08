#!/usr/bin/env node
/**
 * Upload the ORIGINAL catalog PDFs (byte-for-byte, never modified) to Vercel Blob
 * and record their URLs and sizes in data/catalogs.json.
 *
 * Usage (from the project root):
 *   npm run upload-catalogs                 # upload all catalogs listed in data/catalogs.json
 *   npm run upload-catalogs -- milestone    # upload one collection
 *   npm run upload-catalogs -- --dry-run    # only check files and refresh sizes, no upload
 *
 * Needs BLOB_READ_WRITE_TOKEN (in .env.local or the environment).
 *
 * Each file is stored under its clean name (fileName in catalogs.json), e.g.
 * rocoflex-milestone-collection-2027.pdf, with a 1-year cache and multipart upload.
 * The saved `url` is Vercel Blob's downloadUrl, which is served with
 * `Content-Disposition: attachment` so browsers download the PDF instead of opening it.
 *
 * Switching storage provider: upload the files elsewhere and replace the `url`
 * values in data/catalogs.json. Nothing else in the site needs to change.
 */
import { createReadStream } from "node:fs";
import { readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DATA = path.join(ROOT, "data", "catalogs.json");
const CATALOG_DIR = path.join(ROOT, "Catalogs");
const ONE_YEAR = 60 * 60 * 24 * 365;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const data = JSON.parse(await readFile(DATA, "utf8"));
const targets = data.catalogs.filter((c) => only.size === 0 || only.has(c.slug));
if (targets.length === 0) {
  console.error(`No catalogs match: ${[...only].join(", ")}`);
  process.exit(1);
}

let put;
if (!dryRun) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error(
      "BLOB_READ_WRITE_TOKEN is not set.\n" +
        "Create a public Blob store in the Vercel dashboard (Storage > Blob), then copy the token\n" +
        "into .env.local, or run `vercel env pull .env.local`. Use --dry-run to only check files.",
    );
    process.exit(1);
  }
  ({ put } = await import("@vercel/blob"));
}

for (const c of targets) {
  const file = path.join(CATALOG_DIR, c.sourceFile);
  let info;
  try {
    info = await stat(file);
  } catch {
    console.error(`✗ ${c.slug}: missing ${path.relative(ROOT, file)}`);
    process.exitCode = 1;
    continue;
  }
  c.sizeBytes = info.size;
  const mb = (info.size / 1024 / 1024).toFixed(1);

  if (dryRun) {
    console.log(`• ${c.slug}: ${c.sourceFile} (${mb} MB) -> ${c.fileName} [dry run]`);
    continue;
  }

  console.log(`↑ ${c.slug}: uploading ${c.sourceFile} (${mb} MB) as ${c.fileName}`);
  let lastPct = -10;
  const blob = await put(c.fileName, createReadStream(file), {
    access: "public",
    contentType: "application/pdf",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: ONE_YEAR,
    multipart: true,
    onUploadProgress: ({ percentage }) => {
      if (percentage - lastPct >= 10) {
        lastPct = percentage;
        process.stdout.write(`  ${Math.round(percentage)}%\n`);
      }
    },
  });
  c.url = blob.downloadUrl;
  c.uploadedAt = new Date().toISOString();
  console.log(`✓ ${c.slug}: ${blob.downloadUrl}`);
}

await writeFile(DATA, JSON.stringify(data, null, 2) + "\n");
console.log(`\nUpdated ${path.relative(ROOT, DATA)}`);

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const routes = { project: "projects", experience: "experiences", paper: "papers" };
const paths = Object.entries(routes).flatMap(([route, file]) => {
  const data = readFileSync(`src/lib/data/${file}.ts`, "utf8");
  const slugs = [...data.matchAll(/^ {4}slug: "(.+)"/gm)].map(([, slug]) => slug);
  assert.equal(slugs.length, [...data.matchAll(/^ {4}id: "/gm)].length, `${file} without slug`);
  return slugs.map((slug) => {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    return `/${route}/${slug}`;
  });
});

test("slugs are unique and in the sitemap", () => {
  assert.equal(new Set(paths).size, paths.length);
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  for (const path of paths) assert.ok(sitemap.includes(`${path}</loc>`), `${path}: run node generate-sitemap.js`);
});

test("old links redirect to pages that exist", () => {
  const { redirects } = JSON.parse(readFileSync("vercel.json", "utf8"));
  // the first one moves the old domain; "/:path*" would miss the home page there
  assert.equal(redirects[0].source, "/(.*)");
  for (const { destination } of redirects.slice(1)) assert.ok(paths.includes(destination), destination);
});

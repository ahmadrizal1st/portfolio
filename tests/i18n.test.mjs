import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(`src/lib/data/${name}.ts`, "utf8");

test("every entry has an Indonesian version", () => {
  const translated = read("id");
  for (const name of ["experiences", "projects", "certifications"]) {
    for (const [, id] of read(name).matchAll(/^ {4}id: "(.+)"/gm)) {
      assert.ok(translated.includes(`"${id}": {`), `${name} ${id}`);
    }
  }
});

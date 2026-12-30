import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { tools } from "../tools.mjs";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");

test("the page has one heading, one canonical address, a section per tool and no broken link", () => {
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, "h1");
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, "canonical");
  for (const { id } of tools) assert.ok(html.includes(`id="${id}"`), id);
  for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]*)"/g)) {
    if (href.startsWith("#")) assert.ok(html.includes(`id="${href.slice(1)}"`), href);
    else if (!href.startsWith("https://")) assert.ok(existsSync(new URL(`../dist/${href}`, import.meta.url)), href);
  }
});

test("no link leads to an admin address", () => {
  for (const name of ["uptime", "git", "containers", "notes", "chat"]) assert.ok(!html.includes(`//${name}.subzerodev.com`), name);
});

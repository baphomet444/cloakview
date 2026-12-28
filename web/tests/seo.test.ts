import { test } from "node:test";
import assert from "node:assert/strict";
import { windowsDocs, windowsPath } from "../src/content/windows.ts";

test("Windows metadata is concise, localized, and describes a beta rather than a released product", () => {
  for (const locale of ["en", "es"] as const) {
    const doc = windowsDocs[locale];
    assert.ok(doc.title.length <= 60);
    assert.ok(doc.description.length >= 100 && doc.description.length <= 165);
    assert.ok(doc.title.includes("Windows"));
    assert.match(doc.title, /beta/i);
    assert.match(doc.description, /waitlist|lista de espera/);
    assert.equal(windowsPath(locale), locale === "en" ? "/windows" : "/es/windows");
  }
});

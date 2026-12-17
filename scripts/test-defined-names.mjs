import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { compareDefinedNames } = createRequire(import.meta.url)(
  "../dist/defined-names-diff.cjs",
);
const name = (name, value, scope = null, hidden = false) => ({
  name,
  value,
  scope,
  hidden,
});

test("detects added, removed and modified workbook names", () => {
  const changes = compareDefinedNames(
    [name("Changed", "A1"), name("Gone", "1"), name("Same", "4")],
    [name("Changed", "A2"), name("New", "8"), name("Same", "4")],
  );
  assert.equal(changes.length, 3);
  assert.deepEqual(
    changes.map(({ name, kind }) => [name, kind]),
    [
      ["Changed", "modified"],
      ["Gone", "removed"],
      ["New", "added"],
    ],
  );
  assert.equal(changes[0].left.value, "A1");
  assert.equal(changes[0].right.value, "A2");
});

test("matches workbook and sheet scopes independently", () => {
  const changes = compareDefinedNames(
    [name("Rate", "1"), name("Rate", "5", "Sheet1")],
    [name("Rate", "2"), name("Rate", "5", "Sheet1")],
  );
  assert.equal(changes.length, 1);
  assert.equal(changes[0].scope, null);
  const moved = compareDefinedNames(
    [name("Rate", "1")],
    [name("Rate", "1", "Sheet1")],
  );
  assert.deepEqual(
    moved.map(({ scope, kind }) => [scope, kind]),
    [
      [null, "removed"],
      ["Sheet1", "added"],
    ],
  );
});

test("reports changes to the hidden flag", () => {
  const [change] = compareDefinedNames(
    [name("Rate", "1", null, false)],
    [name("Rate", "1", null, true)],
  );
  assert.equal(change.kind, "modified");
  assert.equal(change.left.hidden, false);
  assert.equal(change.right.hidden, true);
});

test("ignores ordering, even with repeated identical name identities", () => {
  const a = name("Rate", "1");
  const b = name("Rate", "2");
  assert.deepEqual(compareDefinedNames([a, b], [b, a]), []);
  assert.deepEqual(compareDefinedNames(), []);
});

test("swapping files reverses additions and removals", () => {
  const left = [name("OnlyLeft", "1")];
  const right = [name("OnlyRight", "1")];
  const reverse = compareDefinedNames(right, left);
  assert.equal(reverse.find((x) => x.name === "OnlyLeft").kind, "added");
  assert.equal(reverse.find((x) => x.name === "OnlyRight").kind, "removed");
});

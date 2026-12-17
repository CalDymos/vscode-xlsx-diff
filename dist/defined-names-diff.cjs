"use strict";

// Workbook-level identity is (scope, name), not the name alone.
// Keep exact spelling, as in the existing definedNamesChanged comparison.
function compareDefinedNames(left = [], right = []) {
  const groups = new Map();
  for (const [side, names] of [
    ["left", left],
    ["right", right],
  ]) {
    for (const entry of names) {
      const item = {
        name: entry.name,
        scope: entry.scope ?? null,
        value: entry.value,
        hidden: Boolean(entry.hidden),
      };
      const key = JSON.stringify([item.scope, item.name]);
      if (!groups.has(key)) {
        groups.set(key, {
          name: item.name,
          scope: item.scope,
          left: [],
          right: [],
        });
      }
      groups.get(key)[side].push(item);
    }
  }

  const changes = [];
  const sorted = [...groups.values()].sort(
    (a, b) =>
      (a.scope ?? "").localeCompare(b.scope ?? "") ||
      a.name.localeCompare(b.name),
  );
  for (const group of sorted) {
    // Match exact duplicates first so XML ordering is irrelevant.
    const unmatchedRight = [...group.right];
    const unmatchedLeft = group.left.filter((item) => {
      const index = unmatchedRight.findIndex(
        (other) => item.value === other.value && item.hidden === other.hidden,
      );
      if (index < 0) return true;
      unmatchedRight.splice(index, 1);
      return false;
    });
    const byValue = (a, b) =>
      a.value.localeCompare(b.value) || Number(a.hidden) - Number(b.hidden);
    unmatchedLeft.sort(byValue);
    unmatchedRight.sort(byValue);
    for (
      let i = 0;
      i < Math.max(unmatchedLeft.length, unmatchedRight.length);
      i++
    ) {
      const l = unmatchedLeft[i] ?? null;
      const r = unmatchedRight[i] ?? null;
      changes.push({
        name: group.name,
        scope: group.scope,
        kind: l && r ? "modified" : l ? "removed" : "added",
        left: l,
        right: r,
      });
    }
  }
  return changes;
}

module.exports = { compareDefinedNames };

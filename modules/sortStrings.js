function normalizeString(value) {
  return value.replace(/\s+/g, "");
}

function sortStrings(items, getString = (item) => item) {
  return [...items].sort((a, b) => {
    const first = normalizeString(getString(a));
    const second = normalizeString(getString(b));

    return first.localeCompare(second);
  });
}

module.exports = { sortStrings };

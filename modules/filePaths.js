const path = require("node:path");

const PROJECT_ROOT = path.resolve(__dirname, "..");

const SERVICE_ITEMS = new Set([
  "node_modules",
  ".git",
  ".gitignore",
  ".vscode",
  ".idea",
  ".env",
  ".env.example",
  ".env.production",
  ".env.development",
  ".env.domain",
  "package.json",
  "package-lock.json",
]);

function getPath(relativePath = ".") {
  return path.resolve(PROJECT_ROOT, relativePath);
}

function isServiceItem(name) {
  return SERVICE_ITEMS.has(name);
}

module.exports = {
  PROJECT_ROOT,
  getPath,
  isServiceItem,
};

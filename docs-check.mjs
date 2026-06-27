import { access } from "node:fs/promises";
import { constants } from "node:fs";

const requiredDocs = [
  "README.md",
  "OVERVIEW.md",
  "INSTALLATION.md",
  "CONFIGURATION.md",
  "ARCHITECTURE.md",
  "API.md",
  "DATABASE.md",
  "FEATURES.md",
  "USER_GUIDE.md",
  "ADMIN_GUIDE.md",
  "DEVELOPER_GUIDE.md",
  "DEPLOYMENT.md",
  "SECURITY.md",
  "TESTING.md",
  "CHANGELOG.md",
  "FAQ.md",
  "TROUBLESHOOTING.md",
  "ROADMAP.md"
];

const missing = [];

for (const doc of requiredDocs) {
  try {
    await access(`docs/${doc}`, constants.F_OK);
  } catch {
    missing.push(doc);
  }
}

if (missing.length > 0) {
  console.error("Missing required docs:");
  for (const doc of missing) {
    console.error(`- docs/${doc}`);
  }
  process.exit(1);
}

console.log("Documentation set is complete.");

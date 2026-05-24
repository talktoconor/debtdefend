/**
 * Utility script to verify sitemap coverage.
 * Lists all dynamically generated routes from landing pages and programmatic SEO pages.
 *
 * Run with: npx tsx scripts/generate-pages.ts
 */

import { landingPages } from "../src/data/landing-pages";
import { programmaticPages } from "../src/data/programmatic-pages";

console.log("=== DebtDefend Dynamic Routes ===\n");

console.log(`Landing Pages (${landingPages.length} total):`);
console.log("─".repeat(50));
for (const page of landingPages) {
  console.log(`  /lp/${page.slug}`);
}

console.log("");
console.log(`Programmatic SEO Pages (${programmaticPages.length} total):`);
console.log("─".repeat(50));

const debtTypePages = programmaticPages.filter(
  (p) => p.category === "debt-type"
);
const statePages = programmaticPages.filter((p) => p.category === "state-sol");
const collectorPages = programmaticPages.filter(
  (p) => p.category === "collector"
);

console.log(`\n  Debt Type x Scenario (${debtTypePages.length}):`);
for (const page of debtTypePages) {
  console.log(`    /collections/${page.slug}`);
}

console.log(`\n  State x Statute of Limitations (${statePages.length}):`);
for (const page of statePages) {
  console.log(`    /collections/${page.slug}`);
}

console.log(`\n  Collector x Response Type (${collectorPages.length}):`);
for (const page of collectorPages) {
  console.log(`    /collections/${page.slug}`);
}

console.log("");
console.log("─".repeat(50));
console.log(
  `Total dynamic routes: ${landingPages.length + programmaticPages.length}`
);
console.log("");
console.log("All routes for sitemap.xml:");
console.log("─".repeat(50));

const allRoutes = [
  ...landingPages.map((p) => `/lp/${p.slug}`),
  ...programmaticPages.map((p) => `/collections/${p.slug}`),
];

for (const route of allRoutes) {
  console.log(route);
}

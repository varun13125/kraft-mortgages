// Regression checks for canonical NAP, GSC duplicate blog consolidation,
// hash-suffixed slug filtering from sitemap.xml, and next.config.mjs redirects.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { importApp } from "../specialty/helpers/register-ts-paths.mjs";

const { BUSINESS } = await importApp("lib/seo/business-config.ts");
const {
  REDIRECTED_BLOG_SLUGS,
  isRedirectedOrDuplicateBlogSlug,
  generateSitemap,
} = await importApp("lib/seo/sitemap.ts");

const nextConfigText = readFileSync(
  new URL("../../next.config.mjs", import.meta.url),
  "utf8"
);

test("canonical NAP uses Unit 201 - 12830 80th Ave, V3W 3A8, primary office (604) 593-1550, and secondary AI/WhatsApp (604) 359-5993", () => {
  assert.equal(BUSINESS.address.streetAddress, "Unit 201 - 12830 80th Ave");
  assert.equal(BUSINESS.address.postalCode, "V3W 3A8");
  assert.equal(BUSINESS.telephone, "+1-604-593-1550");
  assert.equal(BUSINESS.secondaryPhone, "+1-604-359-5993");
});

test("duplicate, superseded, and hash-suffixed blog slugs are excluded from sitemap", () => {
  const redirectedSlugs = Object.keys(REDIRECTED_BLOG_SLUGS);
  assert.equal(redirectedSlugs.length, 14);

  const syntheticPosts = [
    ...redirectedSlugs.map((slug) => ({ slug, publishedAt: new Date("2026-10-01T00:00:00Z") })),
    { slug: "some-future-auto-post-deadbeef", publishedAt: new Date("2026-10-01T00:00:00Z") },
    { slug: "valid-canonical-mortgage-guide-2026", publishedAt: new Date("2026-10-01T00:00:00Z") },
  ];

  for (const slug of redirectedSlugs) {
    assert.equal(isRedirectedOrDuplicateBlogSlug(slug), true, `expected filtered: ${slug}`);
  }
  assert.equal(isRedirectedOrDuplicateBlogSlug("some-future-auto-post-deadbeef"), true);
  assert.equal(isRedirectedOrDuplicateBlogSlug("valid-canonical-mortgage-guide-2026"), false);

  const urls = generateSitemap(syntheticPosts).map((entry) => entry.url);
  assert.ok(urls.includes("https://www.kraftmortgages.ca/blog/valid-canonical-mortgage-guide-2026"));
  for (const slug of redirectedSlugs) {
    assert.ok(
      !urls.includes(`https://www.kraftmortgages.ca/blog/${slug}`),
      `redirected slug leaked into sitemap: ${slug}`
    );
  }
  assert.ok(!urls.includes("https://www.kraftmortgages.ca/blog/some-future-auto-post-deadbeef"));
});

test("every redirected blog slug has a matching redirect in next.config.mjs", () => {
  for (const [slug, destination] of Object.entries(REDIRECTED_BLOG_SLUGS)) {
    assert.ok(
      nextConfigText.includes(`source: '/blog/${slug}'`),
      `missing redirect source in next.config.mjs: /blog/${slug}`
    );
    assert.ok(
      nextConfigText.includes(`destination: '${destination}'`),
      `missing redirect destination in next.config.mjs: ${destination}`
    );
  }
  assert.ok(nextConfigText.includes("source: '/review'"), "missing /review redirect");
});

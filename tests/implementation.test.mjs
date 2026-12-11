import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const routeNames = ["", "about", "expertise", "treatments", "anatomy", "testimonials", "booking", "contact", "admin", "admin/login"];
for (const locale of ["en", "so"]) {
  test(`${locale} has every required route`, () => {
    for (const route of routeNames) {
      const path = `src/app/${locale}${route ? `/${route}` : ""}/page.jsx`;
      assert.ok(existsSync(path), `Missing ${path}`);
    }
  });
}

test("English and Somali resources include required public and operational copy", () => {
  const source = readFileSync("src/app/messages-utf8.ts", "utf8");
  for (const key of ["en:", "so:", "nav:", "bookingTitle:", "contactTitle:", "anatomyBlocked:", "privacyNotice:", "administration:"]) {
    assert.ok(source.includes(key), `Missing translation resource ${key}`);
  }
  assert.doesNotMatch(source, /\uFFFD|â€™|â€”/);
});

test("booking and contact forms stay disabled until secure storage is configured", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  assert.match(source, /className="form-card booking-form"/);
  assert.match(source, /className="form-card contact-form"/);
  assert.match(source, /<input required disabled/);
  assert.match(source, /<textarea disabled/);
  assert.match(source, /<button className="button" disabled/);
});

test("home and booking retain the approved Stitch layout without unverified clinic data", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /hero-location/);
  assert.match(source, /className="stats-strip"/);
  assert.match(source, /className="booking-summary"/);
  assert.match(source, /className="consultation-options"/);
  assert.match(source, /09:00 AM/);
  assert.match(source, /serviceOptions\.map/);
  assert.match(copy, /heroLocation:/);
  assert.match(copy, /verificationPending:/);
});

test("doctor profile preserves Stitch biography, credentials, and values sections", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /className="about-hero"/);
  assert.match(source, /className="journey-list"/);
  assert.match(source, /className="about-values"/);
  assert.match(source, /verificationPending/);
  for (const key of ["journeyTitle:", "clinicalPractice:", "education:", "certifications:", "valuesTitle:"]) {
    assert.ok(copy.includes(key), `Missing profile copy ${key}`);
  }
});

test("expertise page has the Stitch split introduction and eight translated specialty cards", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /className="expertise-intro"/);
  assert.match(source, /expertiseItems\.map/);
  assert.match(source, /expertiseImageAlt/);
  for (const specialty of ["Orthopaedics", "Trauma care", "Fracture care", "Knee conditions", "Hip conditions", "Shoulder care"]) {
    assert.ok(copy.includes(specialty), `Missing specialty: ${specialty}`);
  }
  assert.match(copy, /Confirm available services directly with the clinic/);
});

test("testimonials use the Stitch card layout without invented reviews or ratings", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /className="testimonial-grid"/);
  assert.match(source, /reviewTopics\.map/);
  assert.match(source, /--\/5/);
  assert.match(copy, /patient has given consent to publish it/);
  assert.match(copy, /Aqoonsiga bukaanka waa la qariyey/);
  assert.doesNotMatch(copy, /4\.5\/5|1,000\+/);
});

test("contact page follows the Stitch contact-form and location layout with placeholders", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /contact-layout/);
  assert.match(source, /className="contact-methods"/);
  assert.match(source, /className="map-placeholder"/);
  assert.match(source, /contactInfo/);
  assert.match(copy, /Verified clinic coordinates will be added here/);
  assert.match(copy, /Isku-duwayaasha goobta rugta ee la xaqiijiyey/);
});

test("admin dashboard and login are visually complete but stay read-only until auth exists", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /className="admin-layout"/);
  assert.match(source, /adminNavigation\.map/);
  assert.match(source, /adminMetrics\.map/);
  assert.match(source, /className="admin-records"/);
  assert.match(source, /type="password" disabled/);
  assert.match(source, /button" disabled>\{t\.loginTitle\}/);
  assert.match(copy, /Appointment records are unavailable until the secure database is configured/);
});

test("document language follows the active English or Somali route", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  assert.match(source, /document\.documentElement\.lang = locale/);
  assert.match(source, /\}, \[locale\]\)/);
});

test("public navigation and footer use the approved dark teal frame", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  assert.match(css, /\.topbar\{position:sticky;top:0;z-index:40;height:80px;background:#061a1b/);
  assert.match(css, /\.footer\{max-width:none;width:100%[^}]*background:#061a1b/);
  assert.match(css, /\.topbar \.nav-links\{background:#061a1b/);
  assert.match(css, /\.hero-copy\{min-width:0;width:calc\(100vw - 44px\);max-width:100%\}/);
  assert.match(css, /\.hero h1\{[^}]*white-space:normal;overflow-wrap:anywhere;word-break:break-word/);
});

test("anatomy image is a labeled reference and motion respects reduced preference", () => {
  const source = readFileSync("src/app/site-utf8.tsx", "utf8");
  const copy = readFileSync("src/app/messages-utf8.ts", "utf8");
  assert.match(source, /anatomy-stitch-reference\.png/);
  assert.match(source, /anatomyBlocked/);
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.match(source, /ScrollTrigger/);
  assert.doesNotMatch(source, /opacity:\s*0|clipPath:\s*"inset\(0 0 100%/);
  assert.match(source, /joint-hotspot/);
  assert.match(source, /setSelectedJoint\(joint\.id\)/);
  assert.match(source, /value="0" disabled/);
  assert.match(copy, /anatomyDisclaimer:/);
  assert.match(copy, /id: "Ankle"/);
  assert.ok(existsSync("public/anatomy-stitch-reference.png"));
});

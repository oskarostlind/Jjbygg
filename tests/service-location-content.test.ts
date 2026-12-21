/**
 * Datakontroller för tjänst×ort-sidorna (lib/service-location-content.ts):
 * unika kombinationer och titlar, längder på title/description, att varje
 * sida har eget innehåll av samma djup som de övriga, och att de nya sidorna
 * (2026-12-04) saknar belopp och kvadratmetergränser och täcker sina sökfraser.
 *
 * Körs med `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_LOCATION_PAGES, getServiceLocationPage } from "../lib/service-location-content.ts";

type Page = (typeof SERVICE_LOCATION_PAGES)[number];

function allText(page: Page): string {
  return [
    page.metaTitle,
    page.metaDescription,
    page.h1,
    page.lead,
    ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
    ...page.faq.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
}

function words(text: string): number {
  return text.split(/\s+/).filter((w) => /[A-Za-zÅÄÖåäö0-9]/.test(w)).length;
}

/** Sidorna som lades till 2026-12-04 och sökfraserna de ska täcka. */
const NEW_PAGES: { service: string; location: string; phrases: string[] }[] = [
  { service: "koksrenovering", location: "boden", phrases: ["köksrenovering", "byta köksluckor"] },
  { service: "koksrenovering", location: "lulea", phrases: ["köksrenovering", "byta köksluckor"] },
  { service: "totalrenovering", location: "boden", phrases: ["totalrenovering", "invändig renovering"] },
  { service: "totalrenovering", location: "lulea", phrases: ["totalrenovering", "invändig renovering"] },
  { service: "fasad-tillaggsisolering", location: "boden", phrases: ["fasadbyte", "fasadrenovering"] },
  { service: "fasad-tillaggsisolering", location: "lulea", phrases: ["fasadbyte", "fasadrenovering"] },
];

test("kombinationerna, titlarna, beskrivningarna och h1 är unika", () => {
  const keys = SERVICE_LOCATION_PAGES.map((p) => `${p.service}/${p.location}`);
  assert.equal(new Set(keys).size, keys.length, "dubbletter av tjänst×ort");
  for (const key of ["metaTitle", "metaDescription", "h1"] as const) {
    const values = SERVICE_LOCATION_PAGES.map((p) => p[key]);
    assert.equal(new Set(values).size, values.length, `dubbletter i ${key}`);
  }
});

test("title ≤ 60 tecken med \"| JJ Bygg\", description ≤ 155 tecken, ort i title och h1", () => {
  for (const page of SERVICE_LOCATION_PAGES) {
    const id = `${page.service}/${page.location}`;
    const ort = page.location === "lulea" ? "Luleå" : "Boden";
    assert.ok(page.metaTitle.length <= 60, `${id}: title ${page.metaTitle.length} tecken`);
    assert.ok(page.metaDescription.length <= 155, `${id}: description ${page.metaDescription.length} tecken`);
    assert.match(page.metaTitle, /\| JJ Bygg$/, `${id}: title ska sluta med "| JJ Bygg"`);
    assert.ok(page.metaTitle.includes(ort) && page.h1.includes(ort), `${id}: orten saknas i title eller h1`);
  }
});

test("varje sida har minst 300 ord, fyra avsnitt och två frågor, och inga utropstecken", () => {
  for (const page of SERVICE_LOCATION_PAGES) {
    const id = `${page.service}/${page.location}`;
    assert.ok(words(allText(page)) >= 300, `${id}: bara ${words(allText(page))} ord`);
    assert.ok(page.sections.length >= 4, `${id}: ${page.sections.length} avsnitt`);
    assert.ok(page.faq.length >= 2, `${id}: ${page.faq.length} frågor`);
    assert.doesNotMatch(allText(page), /!/, `${id}: utropstecken`);
  }
});

test("samma tjänst i Boden och Luleå har olika text (inte bara utbytt ortnamn)", () => {
  for (const page of SERVICE_LOCATION_PAGES.filter((p) => p.location === "boden")) {
    const other = getServiceLocationPage(page.service, "lulea");
    if (!other) continue;
    const norm = (p: Page) => new Set(p.sections.flatMap((s) => s.paragraphs).map((t) => t.replace(/Boden|Luleå/g, "")));
    const shared = Array.from(norm(page)).filter((t) => norm(other).has(t));
    assert.equal(shared.length, 0, `${page.service}: samma stycke på Boden- och Luleå-sidan`);
  }
});

test("de nya sidorna finns, täcker sina sökfraser och saknar belopp och kvadratmeter", () => {
  for (const { service, location, phrases } of NEW_PAGES) {
    const page = getServiceLocationPage(service, location);
    assert.ok(page, `${service}/${location} saknas`);
    const text = allText(page).toLowerCase();
    for (const phrase of phrases) assert.ok(text.includes(phrase), `${service}/${location}: saknar "${phrase}"`);
    // \b fungerar inte med å/ä/ö, därav uttryckliga bokstavsklasser (som i services-content.test.ts).
    assert.doesNotMatch(text, /(?<![a-zåäö])(kr|kronor|sek|tkr)(?![a-zåäö])|:-|timpris|\d{1,3}(\s\d{3})+/i, `${service}/${location}: belopp`);
    assert.doesNotMatch(text, /\d+\s*(kvm|kvadratmeter|m²|m2)\b/i, `${service}/${location}: kvadratmeter`);
    assert.doesNotMatch(text, /aggregaterating|betyg|garanti|certifi/i, `${service}/${location}: ej bekräftat påstående`);
  }
});

test("badrumsrenovering i Luleå tar upp badrumsdesign och planering", () => {
  const page = getServiceLocationPage("badrumsrenovering", "lulea");
  assert.ok(page);
  const text = allText(page).toLowerCase();
  assert.ok(text.includes("badrumsdesign"), "saknar badrumsdesign");
  assert.ok(text.includes("planering"), "saknar planering");
});

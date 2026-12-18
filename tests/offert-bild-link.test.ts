/** Signerade länkar till offertbilder (lib/offert-bild-link.ts) och mejlets HTML. */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  blobPathnameFromUrl,
  offertBildDisplayName,
  offertBildSecret,
  offertBildUrl,
  signOffertBild,
  verifyOffertBild,
} from "../lib/offert-bild-link.ts";
import { buildNotifieringHtml } from "../lib/email-html.ts";

const SECRET = Buffer.from("test-secret-som-ar-minst-trettiotva-tecken-lang");
const BLOB = "https://tjq7f1z0facvxjfd.private.blob.vercel-storage.com/offert/1797440580599-0-IMG_8288.jpeg";
const NAME = "1797440580599-0-IMG_8288.jpeg";
const SITE = "https://www.jjbyggboden.se";

test("signatur går att verifiera och är 43 tecken", () => {
  const sig = signOffertBild(NAME, SECRET);
  assert.equal(sig.length, 43);
  assert.ok(verifyOffertBild(NAME, sig, SECRET));
});

test("ändrad signatur, annat namn eller annan nyckel avvisas", () => {
  const sig = signOffertBild(NAME, SECRET);
  const flipped = (sig[0] === "A" ? "B" : "A") + sig.slice(1);
  assert.equal(verifyOffertBild(NAME, flipped, SECRET), false);
  assert.equal(verifyOffertBild("1797440580599-1-IMG_8288.jpeg", sig, SECRET), false);
  assert.equal(verifyOffertBild(NAME, sig, Buffer.from("annan-nyckel")), false);
  assert.equal(verifyOffertBild(NAME, sig.slice(1), SECRET), false);
  assert.equal(verifyOffertBild(NAME, "", SECRET), false);
});

test("sökvägar utanför offert/ och traversering avvisas", () => {
  for (const bad of ["../hemligt", "a/b.jpg", "..", ".", "bild med mellanslag.jpg", "%2e%2e"]) {
    assert.equal(verifyOffertBild(bad, signOffertBild(bad, SECRET), SECRET), false, bad);
  }
  assert.equal(blobPathnameFromUrl("https://x.private.blob.vercel-storage.com/annat/a.jpg"), null);
  assert.equal(blobPathnameFromUrl("https://x.private.blob.vercel-storage.com/offert/a%2Fb.jpg"), null);
  assert.equal(blobPathnameFromUrl("inte en url"), null);
});

test("Blob-URL blir signerad länk på sajten", () => {
  assert.equal(blobPathnameFromUrl(BLOB), `offert/${NAME}`);
  const url = offertBildUrl(BLOB, `${SITE}/`, SECRET);
  assert.equal(url, `${SITE}/api/offert-bild/${signOffertBild(NAME, SECRET)}/${NAME}`);
  assert.equal(offertBildDisplayName(BLOB), "IMG_8288.jpeg");
});

test("nyckel: OFFERT_BILD_SECRET, annars härledd ur Blob-token, annars null", () => {
  assert.deepEqual(offertBildSecret({ OFFERT_BILD_SECRET: "abc" }), Buffer.from("abc"));
  const a = offertBildSecret({ BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_x" });
  const b = offertBildSecret({ BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_x" });
  assert.ok(a && b && a.equals(b));
  assert.notDeepEqual(a, Buffer.from("vercel_blob_rw_x"));
  assert.equal(offertBildSecret({}), null);
  assert.equal(offertBildUrl(BLOB, SITE, null), null);
});

test("notismejlet escapar kundens text och länkar aldrig direkt till Blob", () => {
  const html = buildNotifieringHtml(
    {
      namn: `<script>alert("x")</script>`,
      epost: "a@b.se",
      typ: "badrum",
      beskrivning: `rad 1\nrad 2 <img src=x onerror='y'>`,
      rot: false,
      bildUrler: [BLOB],
    },
    SITE,
    SECRET
  );
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("rad 1<br/>rad 2"));
  assert.ok(html.includes(`${SITE}/api/offert-bild/`));
  assert.ok(!html.includes("blob.vercel-storage.com"));
});

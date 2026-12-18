/**
 * Signerade länkar till offertbilder i den privata Vercel Blob-butiken.
 *
 * Bilderna laddas upp med access "private", så Blob-URL:en ger alltid
 * "Forbidden" utan token. Notismejlet länkar i stället till
 * /api/offert-bild/<sig>/<namn>, som verifierar en HMAC-signatur och strömmar
 * bilden från Blob. Länken saknar utgångsdatum; den spärras genom att bilden
 * raderas eller att hemligheten byts (då slutar ALLA länkar fungera).
 *
 * Ren modul (bara node:crypto) så att den kan köras i node --test och skript.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const PREFIX = "offert/";
/** Samma form som sanitizeBlobFilename i submit-offert ger (plus tidsstämpel/index). */
const NAME_PATTERN = /^[A-Za-z0-9._-]{1,160}$/;
const SIG_LENGTH = 43; // base64url av 32 byte utan utfyllnad

let warnedFallback = false;

/**
 * OFFERT_BILD_SECRET om den finns, annars en nyckel härledd ur
 * BLOB_READ_WRITE_TOKEN (så att länkarna fungerar även innan variabeln satts).
 * null om ingen av dem finns.
 */
export function offertBildSecret(env: Record<string, string | undefined> = process.env): Buffer | null {
  const explicit = env.OFFERT_BILD_SECRET?.trim();
  if (explicit) return Buffer.from(explicit, "utf8");
  const blobToken = env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) return null;
  if (!warnedFallback) {
    warnedFallback = true;
    console.warn("offert-bild: OFFERT_BILD_SECRET saknas – härleder nyckel ur BLOB_READ_WRITE_TOKEN.");
  }
  return createHmac("sha256", blobToken).update("offert-bild-v1").digest();
}

/** Filnamnsdelen (utan "offert/") om namnet är giltigt, annars null. */
export function validOffertBildName(name: string): string | null {
  return NAME_PATTERN.test(name) && name !== "." && name !== ".." ? name : null;
}

/** "offert/123-0-IMG.jpeg" ur en Blob-URL. null om URL:en inte är en offertbild. */
export function blobPathnameFromUrl(url: string): string | null {
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(url).pathname.slice(1));
  } catch {
    return null;
  }
  if (!pathname.startsWith(PREFIX)) return null;
  return validOffertBildName(pathname.slice(PREFIX.length)) ? pathname : null;
}

export function signOffertBild(name: string, secret: Buffer): string {
  return createHmac("sha256", secret).update(`v1:${PREFIX}${name}`).digest("base64url");
}

export function verifyOffertBild(name: string, sig: string, secret: Buffer): boolean {
  if (!validOffertBildName(name) || sig.length !== SIG_LENGTH) return false;
  const expected = Buffer.from(signOffertBild(name, secret), "utf8");
  const given = Buffer.from(sig, "utf8");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Signerad publik länk till en offertbild, eller null om det inte går. */
export function offertBildUrl(
  blobUrl: string,
  baseUrl: string,
  secret: Buffer | null = offertBildSecret()
): string | null {
  if (!secret) return null;
  const pathname = blobPathnameFromUrl(blobUrl);
  if (!pathname) return null;
  const name = pathname.slice(PREFIX.length);
  return `${baseUrl.replace(/\/$/, "")}/api/offert-bild/${signOffertBild(name, secret)}/${name}`;
}

/** Visningsnamn utan tidsstämpel/index: "1797440580599-0-IMG_8288.jpeg" → "IMG_8288.jpeg". */
export function offertBildDisplayName(blobUrl: string): string {
  const pathname = blobPathnameFromUrl(blobUrl);
  const name = pathname ? pathname.slice(PREFIX.length) : "bild";
  return name.replace(/^\d+-\d+-/, "");
}

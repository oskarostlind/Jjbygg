/**
 * Signerade bildlänkar för redan inkomna offertförfrågningar.
 *
 * Mejl som redan skickats innehåller de privata Blob-URL:erna och går inte att
 * laga i efterhand. Det här skriptet läser förfrågningarna i Neon och skriver
 * ut fungerande länkar (via /api/offert-bild). Med --send skickas i stället ETT
 * sammanfattningsmejl med länkarna till info@jjbyggboden.se.
 *
 * Kräver produktionens miljövariabler (DATABASE_URL, BLOB_READ_WRITE_TOKEN och
 * OFFERT_BILD_SECRET om den är satt – annars blir signaturerna fel), t.ex.:
 *
 *   vercel env pull .env.production.local --environment=production
 *   node --env-file=.env.production.local scripts/offert-bildlankar.ts --since 2026-12-01
 *   node --env-file=.env.production.local scripts/offert-bildlankar.ts --since 2026-12-01 --send
 */
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";
import { bildListaHtml, escapeHtml } from "../lib/email-html.ts";
import { offertBildDisplayName, offertBildSecret, offertBildUrl } from "../lib/offert-bild-link.ts";

const SITE_URL = "https://www.jjbyggboden.se";
const TO = "info@jjbyggboden.se";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main(): Promise<void> {
  const since = arg("--since");
  if (!since || Number.isNaN(Date.parse(since))) {
    console.error("Ange --since YYYY-MM-DD");
    process.exit(1);
  }
  const send = process.argv.includes("--send");
  const secret = offertBildSecret();
  if (!secret) {
    console.error("Varken OFFERT_BILD_SECRET eller BLOB_READ_WRITE_TOKEN är satt.");
    process.exit(1);
  }

  const prisma = new PrismaClient();
  try {
    const rows = await prisma.offert.findMany({
      where: { skapadAt: { gte: new Date(since) }, NOT: { bildUrler: { isEmpty: true } } },
      orderBy: { skapadAt: "asc" },
      select: { namn: true, typ: true, skapadAt: true, bildUrler: true },
    });

    if (rows.length === 0) {
      console.log(`Inga förfrågningar med bilder sedan ${since}.`);
      return;
    }

    for (const row of rows) {
      console.log(`\n${row.skapadAt.toISOString().slice(0, 10)}  ${row.namn} – ${row.typ}`);
      for (const url of row.bildUrler) {
        console.log(`  ${offertBildDisplayName(url)}: ${offertBildUrl(url, SITE_URL, secret) ?? "(ogiltig URL)"}`);
      }
    }

    if (!send) {
      console.log(`\nTorrkörning: ${rows.length} förfrågningar. Lägg till --send för att mejla länkarna till ${TO}.`);
      return;
    }

    const html =
      `<h2>Bilder till tidigare offertförfrågningar</h2>` +
      `<p>Bildlänkarna i de tidigare notismejlen gick inte att öppna. Här är fungerande länkar.</p>` +
      rows
        .map(
          (row) =>
            `<h3>${row.skapadAt.toISOString().slice(0, 10)} – ${escapeHtml(row.namn)} (${escapeHtml(row.typ)})</h3>` +
            `<ul>${bildListaHtml(row.bildUrler, SITE_URL, secret)}</ul>`
        )
        .join("");

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL ?? `JJ Bygg & Entreprenad <${TO}>`,
      to: TO,
      subject: `Bildlänkar till ${rows.length} tidigare offertförfrågningar`,
      html,
    });
    if (error) throw new Error(error.message);
    console.log(`\nSkickat till ${TO}.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

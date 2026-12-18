/**
 * HTML för sajtens mejl (ren modul utan I/O så att den går att testa).
 * Allt som kunden skrivit escapas.
 */
import { offertBildDisplayName, offertBildUrl } from "./offert-bild-link.ts";

export type OffertEmailData = {
  namn: string;
  epost: string;
  telefon?: string;
  typ: string;
  beskrivning: string;
  budget?: string;
  rot: boolean;
  postnummer?: string;
  onskatStartdatum?: string;
  kundtyp?: string;
  /** Blob-URL:er (privata) – görs om till signerade länkar via sajten. */
  bildUrler: string[];
  /** Varifrån besökaren kom (referrer/UTM) – bara i notifieringen till Jesper. */
  kalla?: string;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(value: string | undefined): string {
  return value ? escapeHtml(value) : "–";
}

/** Tar bort radbrytningar (ämnesrader). */
export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/** <li>-lista med signerade bildlänkar. */
export function bildListaHtml(bildUrler: string[], baseUrl: string, secret?: Buffer | null): string {
  if (bildUrler.length === 0) return "<li>Inga bilder bifogade</li>";
  return bildUrler
    .map((blobUrl, i) => {
      const label = `Bild ${i + 1} – ${escapeHtml(offertBildDisplayName(blobUrl))}`;
      const url = secret === undefined ? offertBildUrl(blobUrl, baseUrl) : offertBildUrl(blobUrl, baseUrl, secret);
      return url
        ? `<li><a href="${escapeHtml(url)}">${label}</a></li>`
        : `<li>${label} (länk kunde inte skapas – se sitecms)</li>`;
    })
    .join("");
}

export function buildBekraftelseHtml(data: Pick<OffertEmailData, "namn">, siteUrl: string): string {
  return `
        <p>Hej ${escapeHtml(data.namn)},</p>
        <p>Tack för din förfrågan. Vi har mottagit din information och återkommer till dig så snart vi kan.</p>
        <p>Med vänliga hälsningar,<br/>JJ Bygg & Entreprenad AB</p>
        <p><a href="${escapeHtml(siteUrl)}">Besök vår webbplats</a></p>
      `;
}

export function buildNotifieringHtml(data: OffertEmailData, siteUrl: string, secret?: Buffer | null): string {
  const beskrivning = escapeHtml(data.beskrivning).replace(/\r?\n/g, "<br/>");
  return `
        <h2>Ny offertförfrågan</h2>
        <p><strong>Namn:</strong> ${escapeHtml(data.namn)}</p>
        <p><strong>E-post:</strong> ${escapeHtml(data.epost)}</p>
        <p><strong>Telefon:</strong> ${field(data.telefon)}</p>
        <p><strong>Typ av jobb:</strong> ${escapeHtml(data.typ)}</p>
        <p><strong>Kundtyp:</strong> ${field(data.kundtyp)}</p>
        <p><strong>Beskrivning:</strong><br/>${beskrivning}</p>
        <p><strong>Budget:</strong> ${field(data.budget)}</p>
        <p><strong>ROT-avdrag:</strong> ${data.rot ? "Ja" : "Nej"}</p>
        <p><strong>Postnummer:</strong> ${field(data.postnummer)}</p>
        <p><strong>Önskat startdatum:</strong> ${field(data.onskatStartdatum)}</p>
        <p><strong>Bilder:</strong></p>
        <ul>${bildListaHtml(data.bildUrler, siteUrl, secret)}</ul>
        <p style="color:#666;font-size:12px"><strong>Källa:</strong> ${escapeHtml(data.kalla ?? "okänd")}</p>
      `;
}

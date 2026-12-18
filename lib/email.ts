import { Resend } from "resend";
import { siteContent } from "@/lib/site-content";

const resend = new Resend(process.env.RESEND_API_KEY);

const CONTACT_EMAIL = siteContent.contact.email;

/** Avsändare för Resend (domän måste vara verifierad i Resend för produktion). */
const FROM_EMAIL =
  process.env.FROM_EMAIL ?? `JJ Bygg & Entreprenad <${CONTACT_EMAIL}>`;

/** Mottagare för notifieringsmail – alltid info@ (samma brevlåda Jesper har i telefonen). */
const ADMIN_EMAIL = CONTACT_EMAIL;

import { SITE_URL } from "@/lib/seo";
import { buildBekraftelseHtml, buildNotifieringHtml, oneLine, type OffertEmailData } from "@/lib/email-html";

export type { OffertEmailData };

export async function sendOffertBekraftelseToCustomer(
  data: OffertEmailData
): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.epost,
      subject: "Vi har tagit emot din förfrågan – JJ Bygg & Entreprenad AB",
      html: buildBekraftelseHtml(data, SITE_URL),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Kunde inte skicka e-post";
    return { ok: false, error: message };
  }
}

export async function sendOffertNotifieringToJesper(
  data: OffertEmailData
): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      replyTo: data.epost,
      subject: `Ny offertförfrågan från ${oneLine(data.namn)} – ${oneLine(data.typ)}`,
      html: buildNotifieringHtml(data, SITE_URL),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Kunde inte skicka e-post";
    return { ok: false, error: message };
  }
}

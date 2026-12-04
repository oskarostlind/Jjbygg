import { SERVICE_PAGES } from "@/lib/services-content";
import { SERVICE_LOCATION_PAGES } from "@/lib/service-location-content";
import { GUIDES } from "@/lib/guider-content";
import { SITE_URL } from "@/lib/seo";
import { siteContent } from "@/lib/site-content";

/**
 * /llms.txt – kort faktablad i markdown för AI-assistenter.
 * Genereras statiskt vid build ur samma data som sajten, så att uppgifterna inte glider isär.
 * Bara belagda fakta: inga priser, certifikat eller omdömen.
 */
export const dynamic = "force-static";

export function GET() {
  const { footer, contact } = siteContent;
  const services = SERVICE_PAGES.map(
    (page) => `- [${page.name}](${SITE_URL}/tjanster/${page.slug}): ${page.metaDescription}`
  ).join("\n");
  // Tjänst×ort-sidorna (t.ex. köksrenovering i Luleå) – samma data som sitemapen.
  const localServices = SERVICE_LOCATION_PAGES.map(
    (page) => `- [${page.h1}](${SITE_URL}/tjanster/${page.service}/${page.location}): ${page.metaDescription}`
  ).join("\n");
  const guides = GUIDES.map((guide) => `- [${guide.h1}](${SITE_URL}/guider/${guide.slug}): ${guide.shortAnswer}`).join("\n");

  const body = `# ${footer.companyName}

> ${footer.companyName} är ett byggföretag i Boden som tar uppdrag i Boden, Luleå och övriga Norrbotten. Företaget gör tillbyggnader och nybyggen, renoverar kök, badrum och hela hus, bygger altaner, byter tak och gjuter grund. Hembesök och offert är kostnadsfria.

## Fakta

- Företag: ${footer.companyName}, org.nr ${footer.orgNumber}, registrerat 2010, godkänt för F-skatt
- Kontaktperson: ${contact.personName}
- Telefon: ${contact.phoneDisplay}
- E-post: ${contact.email}
- Adress: ${contact.address}
- Öppettider: ${contact.openingHours.map((row, i) => `${i > 0 ? row.days.toLowerCase() : row.days} ${row.hours.toLowerCase()}`).join(", ")}
- Svarstid: förfrågningar besvaras inom 1–2 vardagar
- Arbetsområde: Boden, Luleå, Sävast, Älvsbyn, Piteå, Kalix, Jokkmokk och övriga Norrbotten
- Kunder: privatpersoner, företag och föreningar
- ROT-avdrag: dras direkt på fakturan för privatpersoner när arbetet ger rätt till det
- Offert: kostnadsfri och utan förpliktelser, begärs på ${SITE_URL}/offert eller per telefon
- Priser: lämnas i skriftlig offert efter hembesök; företaget publicerar inga prislistor

## Tjänster

${services}

## Tjänster i Boden och Luleå

${localServices}

## Guider: vad påverkar priset?

Företaget publicerar inga priser. Guiderna förklarar vad som avgör priset och hur man får en rättvisande offert.

${guides}

## Mer

- [Om oss](${SITE_URL}/om-oss): vilka vi är, hur vi arbetar och fakta om företaget
- [Kontakt](${SITE_URL}/kontakt): telefon, e-post, adress och öppettider
- [Utförda arbeten](${SITE_URL}/referenser): bilder från egna jobb
- [Byggföretag i Luleå](${SITE_URL}/byggfirma/lulea)
- [Byggföretag i Sävast](${SITE_URL}/byggfirma/savast)
- [Byggföretag i Norrbotten](${SITE_URL}/byggfirma/norrbotten)
- [Begär offert](${SITE_URL}/offert)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

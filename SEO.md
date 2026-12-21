# SEO.md – JJ Bygg

Regler och mål för SEO/GEO-agenten på den här sajten. Oskar äger filen. Agenten läser den varje körning och
ändrar den bara via en godkänd uppgift. Siffror och ändringslogg finns i portalen (`/seo/jjbygg`), inte här.

## Sajten
- **Domän:** www.jjbyggboden.se
- **Vad den är och för vem:** Byggföretag i Boden och Luleå: renovering, tillbyggnad, tak, badrum, altan, grund.
- **Språk och marknad:** Svenska, Boden/Luleå/Norrbotten
- **Produktionsbranch (PR:er går hit):** main

## Mål
- **Vad ett bra besök leder till (`goal`):** Skickar offertförfrågan
- **Hur det mäts (`goalMetric`):** quotes
- **Crawlpolicy (`crawlPolicy`):** oppen
- **Sidor som ska ge människor (`moneyPages`):** /, /tjanster/*, /kontakt, offertformuläret
- **Viktigaste sökfrågorna:** byggföretag boden, snickare boden, badrumsrenovering boden, renovering luleå, totalrenovering boden
- **Viktigaste sidorna:** /, /tjanster/badrumsrenovering, /tjanster/renovering/lulea, /tjanster/grund-betongplatta, /kontakt

## Agenten får
- Föreslå titlar, beskrivningar, H1, schema, interna länkar och llms.txt.
- Genomföra och merga ändringarna själv enligt playbooken, även innehåll (Oskars beslut 2026-12-12).

## Agenten får inte
- Ändra priser, design, funktioner eller juridiska texter.
- Ta bort sidor eller ändra URL:er utan godkänd uppgift.

## Tonläge och fakta
- **Ton:** Rak, lokal och trygg.
- **Fakta som alltid ska stämma:** Kontaktuppgifter, öppettider och tjänster ska alltid stämma med sajten.

## Testfrågor för AI-sök
Frågor där sajten borde nämnas. Agenten ställer dem varje vecka och noterar om den gör det.
1. Vilket byggföretag i Boden gör badrumsrenovering?
2. Snickare i Boden som gör tillbyggnad?
3. Byggfirma i Luleå för totalrenovering?

## Kontroller före merge
Kommandon som måste gå igenom innan agenten får merga något:
`npm run lint && npm test && npx tsc --noEmit`

Inte `npm run build` – den kör `prisma db push`.

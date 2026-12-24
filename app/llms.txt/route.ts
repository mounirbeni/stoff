import { brand } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";
import { DICTS, TRADES } from "@/lib/dict";

// Plain-text summary for AI assistants and answer engines (llms.txt convention)
export const dynamic = "force-static";

export function GET() {
  const d = DICTS.fr as Record<string, string>;
  const services = TRADES.map((tr) => `- ${d["trade_" + tr]} : ${d[`trade_${tr}_d`]}`).join("\n");
  const faq = [1, 2, 3, 4, 5, 6].map((i) => `### ${d[`faq${i}_q`]}\n${d[`faq${i}_a`]}`).join("\n\n");
  const body = `# ${brand.name}

> ${d.hero_sub}

- Site : ${SITE_URL}
- Adresse : Massira 3, Marrakech 40000, Maroc
- Zone d'intervention : Marrakech uniquement
${brand.phone ? `- Téléphone et WhatsApp : ${brand.phone}\n` : ""}- Devis gratuit : ${SITE_URL}/#contact

## Services
${services}

## Questions fréquentes
${faq}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

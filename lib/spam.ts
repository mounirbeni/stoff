/**
 * Advertising filter for the public request form.
 * Only phrases a client asking for repairs would not write: words such as "Google", "site"
 * (a building site in French) or "إعلان" alone stay allowed, since real clients use them.
 */
const PHRASES = [
  // English
  "seo", "backlink", "backlinks", "link building", "guest post", "google ranking", "google rankings", "search ranking", "search rankings",
  "rank higher", "rank on google", "first page of google", "top of google", "page 1 of google", "search engine", "search index", "searchregister",
  "organic traffic", "website traffic", "web traffic", "more traffic", "targeted traffic", "boost your website", "your website s visibility",
  "your online visibility", "online presence", "redesign your website", "website redesign", "web design", "web development", "website development",
  "digital marketing", "online marketing", "email marketing", "social media marketing", "marketing agency", "marketing services", "target keywords",
  "lead generation", "generate leads", "qualified leads", "buy followers", "instagram followers", "email list", "domain expiration", "domain registration",
  "register your domain", "business loan", "business funding", "crypto", "bitcoin", "forex", "casino", "viagra", "explainer video", "ai chatbot",
  // French
  "referencement naturel", "referencement google", "referencement seo", "referencement de votre site", "premiere page de google",
  "moteur de recherche", "moteurs de recherche", "trafic organique", "trafic qualifie", "visibilite en ligne", "visibilite sur google",
  "creation de site web", "creation de site internet", "creation de sites", "refonte de votre site", "agence web", "agence digitale", "agence de communication",
  "marketing digital", "marketing en ligne", "campagne publicitaire", "campagnes publicitaires", "generation de leads", "abonnes instagram", "pret personnel", "offre de pret",
  // Spanish
  "posicionamiento web", "posicionamiento seo", "posicionamiento en google", "motores de busqueda", "trafico organico", "diseno web", "marketing online",
  "agencia de marketing", "campana publicitaria", "seguidores de instagram",
  // Arabic
  "سيو", "محركات البحث", "محرك البحث", "تصدر نتائج", "نتائج جوجل", "تسويق رقمي", "التسويق الرقمي", "تسويق الكتروني", "التسويق الالكتروني",
  "خدمات التسويق", "حملة اعلانية", "حملات اعلانية", "اعلانات ممولة", "الاعلانات الممولة", "زيادة المتابعين", "زيادة متابعين", "شراء متابعين",
  "تصميم المواقع", "تصميم مواقع", "انشاء المواقع", "انشاء مواقع", "زيادة الزيارات", "ظهور موقعك", "العملات الرقمية",
];

/** Lower case, no accents or harakat, one form of alef, punctuation as single spaces. */
const norm = (s: string) =>
  ` ${s.normalize("NFKD").replace(/[\p{M}\p{Cf}ـ]/gu, "").toLowerCase().replace(/ى/g, "ي").replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
const WORDS = PHRASES.map(norm);

// A map link shows where the work is; any other link is advertising.
const MAP = /(?:https?:\/\/)?(?:maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.[a-z.]+|(?:www\.)?google\.[a-z.]+\/maps|(?:www\.)?waze\.com|maps\.apple\.com)\S*/gi;
const EMAIL = /\S+@\S+/g;
// Endings that are also words ("in", "es", "site") are left out: clients often forget the space after a full stop.
const LINK = /https?:\/\/|www\.|\b[a-z0-9-]{2,}\.(?:com|net|org|biz|io|live|online|xyz|dev|agency|ru|cn|pk|co\.uk)\b/i;

export function isAdvert({ texts, email }: { texts: (string | null)[]; email: string | null }) {
  const all = texts.filter(Boolean).join("\n");
  if (email && /@[^@]*stebouadi/i.test(email)) return true; // senders posing as our domain
  if (LINK.test(all.replace(MAP, " ").replace(EMAIL, " "))) return true;
  const n = norm(all);
  return WORDS.some((w) => n.includes(w));
}

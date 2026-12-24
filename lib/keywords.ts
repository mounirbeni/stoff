// Search keywords in the 4 site languages, for meta keywords and structured data.
// Kept hidden (not shown to visitors); one URL serves every language, so all lists are included.

const CITY = { fr: "Marrakech", en: "Marrakech", es: "Marrakech", ar: "مراكش" };

const FR = [
  "plombier", "plombier pas cher", "plombier urgence", "plombier 24h/24", "dépannage plomberie", "fuite d'eau", "recherche de fuite", "débouchage canalisation", "débouchage WC", "évacuation bouchée", "réparation chauffe-eau", "installation chauffe-eau", "chauffe-eau solaire", "chauffe-eau électrique", "chauffe-eau à gaz", "pompe à eau", "surpresseur", "robinetterie", "installation sanitaire", "salle de bain", "fontaine riad",
  "électricien", "électricien urgence", "dépannage électrique", "panne électrique", "court-circuit", "tableau électrique", "mise aux normes électrique", "installation électrique", "câblage", "éclairage", "prises et interrupteurs", "disjoncteur",
  "climatisation", "climatiseur", "installation climatisation", "réparation climatisation", "entretien climatisation", "recharge gaz climatiseur", "climatiseur split", "chauffage",
  "maintenance technique", "maintenance riad", "maintenance hôtel", "maintenance villa", "maintenance immeuble", "entretien maison", "dépannage", "technicien", "réparateur", "artisan", "homme à tout faire", "bricoleur",
  "nettoyage piscine", "entretien piscine", "traitement eau piscine", "réparation piscine", "nettoyage patio", "nettoyage riad",
  "rénovation", "rénovation riad", "rénovation appartement", "rénovation villa", "restauration riad", "travaux", "entreprise de travaux", "entreprise bâtiment",
  "zellige", "pose zellige", "carrelage", "carreleur", "tadelakt", "menuiserie", "menuisier", "bois de cèdre", "peinture", "peintre", "peinture à la chaux", "maçonnerie", "maçon", "plâtre", "staff", "ferronnerie", "ferronnier", "soudure",
  "devis gratuit", "intervention rapide", "Médina", "Guéliz", "Hivernage", "Massira", "Daoudiate", "Targa", "Palmeraie", "Agdal", "Sidi Ghanem", "M'hamid", "Azli", "Route de l'Ourika",
];
const EN = [
  "plumber", "emergency plumber", "cheap plumber", "24/7 plumber", "leak repair", "water leak", "blocked drain", "unblock toilet", "water heater repair", "boiler repair", "solar water heater", "water pump", "bathroom plumbing",
  "electrician", "emergency electrician", "electrical repair", "power outage", "fuse box", "rewiring", "lighting installation",
  "air conditioning", "AC repair", "AC installation", "AC maintenance", "air conditioner service", "heating",
  "handyman", "maintenance company", "riad maintenance", "hotel maintenance", "villa maintenance", "property maintenance", "repair services", "technician",
  "pool cleaning", "pool maintenance", "pool repair", "courtyard cleaning",
  "renovation", "riad renovation", "apartment renovation", "building contractor", "builder",
  "zellige tiles", "tiler", "tadelakt", "carpenter", "cedar wood", "painter", "painting and decorating", "mason", "plastering", "wrought iron", "welder",
  "free quote", "Medina", "Gueliz", "Hivernage", "Palmeraie",
];
const ES = [
  "fontanero", "fontanero urgente", "fontanero barato", "fontanería", "reparación de fugas", "fuga de agua", "desatascos", "calentador de agua", "termo eléctrico", "calentador solar", "bomba de agua",
  "electricista", "electricista urgente", "avería eléctrica", "cuadro eléctrico", "instalación eléctrica", "iluminación",
  "aire acondicionado", "reparación aire acondicionado", "instalación aire acondicionado", "mantenimiento aire acondicionado", "climatización", "calefacción",
  "manitas", "empresa de mantenimiento", "mantenimiento riad", "mantenimiento hotel", "mantenimiento villa", "reparaciones", "técnico",
  "limpieza de piscinas", "mantenimiento de piscinas", "limpieza de patios",
  "reformas", "reforma riad", "reforma de pisos", "empresa de reformas", "albañil", "albañilería",
  "zellige", "alicatado", "tadelakt", "carpintero", "madera de cedro", "pintor", "pintura", "yeso", "forja", "soldador",
  "presupuesto gratis",
];
const AR = [
  "سباك", "سباك مستعجل", "رصاص", "ترصيص", "بلومبي", "إصلاح تسرب الماء", "تسرب الماء", "كشف التسربات", "تسليك المجاري", "تسليك الواد الحار", "إصلاح سخان الماء", "تركيب سخان الماء", "سخان شمسي", "شوفو", "مضخة الماء", "تجهيزات الحمام",
  "كهربائي", "تريسيان", "كهربائي مستعجل", "إصلاح الكهرباء", "انقطاع الكهرباء", "عطل كهربائي", "لوحة الكهرباء", "تركيب الكهرباء", "الإنارة",
  "تكييف", "مكيف", "كليماتيزور", "تركيب المكيفات", "إصلاح المكيفات", "صيانة المكيفات", "شحن غاز المكيف", "تدفئة",
  "صيانة", "صيانة تقنية", "صيانة الرياض", "صيانة الفنادق", "صيانة الفيلات", "صيانة المنازل", "إصلاح الأعطال", "تقني", "معلم", "حرفي",
  "تنظيف المسابح", "صيانة المسابح", "معالجة ماء المسبح", "تنظيف الفناءات", "تنظيف الرياض",
  "تجديد", "ترميم", "ترميم الرياض", "تجديد الشقق", "تجديد الفيلات", "أشغال البناء", "مقاولة أشغال",
  "زليج", "تركيب الزليج", "زلايجي", "الزليج البلدي", "تدلاكت", "نجارة", "نجار", "خشب الأرز", "صباغة", "صباغ", "بناء", "بناي", "جبص", "الجبص المنقوش", "حدادة", "حداد", "لحام",
  "عرض سعر مجاني", "تدخل سريع", "المدينة القديمة", "جليز", "الحي الشتوي", "المسيرة", "الداوديات", "تاركة", "النخيل", "أكدال", "سيدي غانم", "المحاميد", "أزلي",
];

const withCity = (list: string[], city: string, sep = " ") => list.flatMap((k) => (k === city ? [k] : [k, `${k}${sep}${city}`]));

export const KEYWORDS: string[] = Array.from(new Set([
  "STE BOUADI", "Marrakech", "مراكش", "Marrakesh", "Maroc", "المغرب", "Morocco", "Marruecos",
  ...withCity(FR, "Marrakech", " à "),
  ...withCity(AR, CITY.ar, " "),
  ...withCity(EN, "Marrakech", " in "),
  ...withCity(ES, "Marrakech", " en "),
]));

export const TOPICS = { fr: FR, en: EN, es: ES, ar: AR };

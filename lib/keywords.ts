// Search keywords in the 4 site languages, for meta keywords and structured data.
// Kept hidden (not shown to visitors); one URL serves every language, so all lists are included.

const CITY = { fr: "Marrakech", en: "Marrakech", es: "Marrakech", ar: "مراكش" };

const FR = [
  "plombier près de moi", "électricien près de moi", "plombier disponible maintenant", "plombier dimanche", "plombier nuit", "dépannage urgent", "SOS plombier", "fuite chauffe-eau", "chauffe-eau ne chauffe plus", "chauffe-eau qui fuit", "détartrage chauffe-eau", "remplacement chauffe-eau", "ballon d'eau chaude", "pression d'eau faible", "réservoir d'eau", "citerne d'eau", "château d'eau", "pompe immergée", "station de pompage", "fosse septique", "canalisation", "tuyauterie", "remplacement robinet", "mitigeur", "chasse d'eau", "WC qui fuit", "lavabo", "douche italienne", "baignoire", "hammam", "jacuzzi", "fuite toiture", "étanchéité", "étanchéité terrasse", "infiltration d'eau", "humidité mur", "moisissure", "coupure de courant", "disjoncteur qui saute", "prise qui ne marche plus", "installation lumière", "spots LED", "lustre", "interphone", "visiophone", "caméra de surveillance", "alarme", "antenne parabolique", "onduleur", "groupe électrogène", "panneaux solaires", "énergie solaire", "borne de recharge", "climatiseur ne refroidit pas", "clim qui fuit", "nettoyage climatiseur", "installation clim inverter", "climatisation centrale", "gainable", "VMC", "ventilateur", "chauffage central", "chaudière", "pompe à chaleur", "entretien piscine hebdomadaire", "piscine verte", "eau de piscine trouble", "pompe de piscine", "filtre piscine", "électrolyseur", "chlore piscine", "rénovation piscine", "carrelage piscine", "fontaine", "bassin", "jardin", "arrosage automatique", "entretien riad", "gestion technique riad", "maison d'hôtes", "conciergerie", "syndic", "résidence", "immeuble", "bureau", "commerce", "restaurant", "café", "hôtel", "maison", "appartement", "villa", "dar", "ksar", "faux plafond", "placo", "plâtre sculpté", "gebs", "moucharabieh", "porte en bois", "fenêtre", "volets", "parquet", "cuisine équipée", "placard", "dressing", "peinture intérieure", "peinture extérieure", "ravalement de façade", "enduit", "béton ciré", "marbre", "granit", "terrazzo", "bejmat", "pavage", "dallage", "clôture", "portail", "grille de protection", "rampe d'escalier", "pergola", "serrurier", "vitrier", "climatisation riad", "travaux riad",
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
  "plumber near me", "electrician near me", "emergency repairs", "same day repair", "24 hour electrician", "hot water not working", "water heater leaking", "low water pressure", "water tank", "septic tank", "pipe repair", "tap replacement", "toilet repair", "shower installation", "hammam repair", "roof leak", "waterproofing", "damp walls", "mould", "power cut", "circuit breaker tripping", "socket repair", "LED lighting", "intercom", "CCTV installation", "satellite dish", "generator", "solar panels", "EV charger", "AC not cooling", "AC leaking", "AC cleaning", "inverter AC", "central air conditioning", "ventilation", "boiler service", "heat pump", "weekly pool service", "green pool", "pool pump repair", "pool filter", "pool tiles", "fountain repair", "garden irrigation", "riad management", "guesthouse maintenance", "property manager", "holiday rental maintenance", "Airbnb maintenance", "office maintenance", "restaurant maintenance", "false ceiling", "plaster carving", "wooden doors", "kitchen fitting", "wardrobes", "interior painting", "exterior painting", "facade renovation", "polished concrete", "marble", "terrazzo", "paving", "fence", "gate", "window grilles", "railings", "locksmith", "glazier", "home repairs", "house repairs", "fix it",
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
  "fontanero cerca de mí", "electricista cerca de mí", "reparaciones urgentes", "agua caliente no funciona", "calentador pierde agua", "poca presión de agua", "depósito de agua", "fosa séptica", "tuberías", "grifería", "reparación de inodoro", "ducha", "hammam", "goteras", "impermeabilización", "humedades", "corte de luz", "enchufes", "iluminación LED", "interfono", "cámaras de seguridad", "paneles solares", "generador", "aire acondicionado no enfría", "limpieza de aire acondicionado", "ventilación", "caldera", "bomba de calor", "piscina verde", "bomba de piscina", "filtro de piscina", "fuente", "riego", "mantenimiento de casas", "mantenimiento Airbnb", "administrador de fincas", "falso techo", "yesería", "puertas de madera", "cocinas", "armarios", "pintura interior", "pintura de fachadas", "mármol", "pavimento", "valla", "portón", "rejas", "barandillas", "cerrajero", "cristalero",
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
  "سباك قريب مني", "كهربائي قريب مني", "سباك متوفر الآن", "سباك ليلي", "إصلاح مستعجل", "تسرب سخان الماء", "السخان لا يسخن", "ضعف ضغط الماء", "خزان الماء", "صهريج الماء", "مضخة غاطسة", "حفرة الصرف", "القنوات", "الروبيني", "تبديل الروبيني", "الطواليط", "المرحاض", "المغسلة", "الدوش", "البانيو", "الحمام البلدي", "جاكوزي", "تسرب السطح", "العزل المائي", "عزل السطح", "الرطوبة في الحيطان", "انقطاع التيار", "الديجونكتور", "البريز", "تركيب الضوء", "الإنارة LED", "الثريا", "الأنترفون", "كاميرات المراقبة", "الإنذار", "البارابول", "المولد الكهربائي", "الألواح الشمسية", "الطاقة الشمسية", "المكيف لا يبرد", "تسرب ماء المكيف", "تنظيف المكيف", "المكيف المركزي", "التهوية", "المروحة", "التدفئة المركزية", "المضخة الحرارية", "ماء المسبح أخضر", "مضخة المسبح", "فلتر المسبح", "الكلور", "تبليط المسبح", "النافورة", "السقي", "الحديقة", "صيانة دار الضيافة", "الكونسيرج", "السانديك", "العمارة", "المكتب", "المحل", "المطعم", "المقهى", "الدار", "السقف المعلق", "الجبص البلدي", "المشربية", "الأبواب الخشبية", "النوافذ", "الباركي", "المطبخ", "الخزانة", "صباغة داخلية", "صباغة الواجهة", "الرخام", "الگرانيت", "البجماط", "التبليط", "السور", "البوابة", "الشباك الحديدي", "الدروج", "البرگولا", "صانع المفاتيح", "الزجاج", "معلم البني", "معلم الزليج", "معلم الجبص", "معلم الصباغة", "معلم الضو", "بلومبيي", "تريسيان مراكش", "كليما", "سخان الغاز", "بوطا", "ريباراسيون",
  "سباك", "سباك مستعجل", "رصاص", "ترصيص", "بلومبي", "إصلاح تسرب الماء", "تسرب الماء", "كشف التسربات", "تسليك المجاري", "تسليك الواد الحار", "إصلاح سخان الماء", "تركيب سخان الماء", "سخان شمسي", "شوفو", "مضخة الماء", "تجهيزات الحمام",
  "كهربائي", "تريسيان", "كهربائي مستعجل", "إصلاح الكهرباء", "انقطاع الكهرباء", "عطل كهربائي", "لوحة الكهرباء", "تركيب الكهرباء", "الإنارة",
  "تكييف", "مكيف", "كليماتيزور", "تركيب المكيفات", "إصلاح المكيفات", "صيانة المكيفات", "شحن غاز المكيف", "تدفئة",
  "صيانة", "صيانة تقنية", "صيانة الرياض", "صيانة الفنادق", "صيانة الفيلات", "صيانة المنازل", "إصلاح الأعطال", "تقني", "معلم", "حرفي",
  "تنظيف المسابح", "صيانة المسابح", "معالجة ماء المسبح", "تنظيف الفناءات", "تنظيف الرياض",
  "تجديد", "ترميم", "ترميم الرياض", "تجديد الشقق", "تجديد الفيلات", "أشغال البناء", "مقاولة أشغال",
  "زليج", "تركيب الزليج", "زلايجي", "الزليج البلدي", "تدلاكت", "نجارة", "نجار", "خشب الأرز", "صباغة", "صباغ", "بناء", "بناي", "جبص", "الجبص المنقوش", "حدادة", "حداد", "لحام",
  "عرض سعر مجاني", "تدخل سريع", "المدينة القديمة", "جليز", "الحي الشتوي", "المسيرة", "الداوديات", "تاركة", "النخيل", "أكدال", "سيدي غانم", "المحاميد", "أزلي",
];


// Moroccan Darija written in Latin letters, as people often type it
const DARIJA = [
  "plombier f marrakech", "triciane marrakech", "triciane", "trisyan", "plombi", "lmo3alim plombier", "m3alem bni", "m3alem zlij", "m3alem gebs", "sbbagh", "seba3", "klima marrakech", "chauffo", "chauffe-eau solaire marrakech", "reparation klima", "tasarob lma", "tsliq lwad l7ar", "debouchage marrakech",
];
const AREAS = ["Médina", "Guéliz", "Hivernage", "Massira 1", "Massira 2", "Massira 3", "Daoudiate", "Targa", "Palmeraie", "Agdal", "Sidi Ghanem", "M'hamid", "Azli", "Sidi Youssef Ben Ali", "Bab Doukkala", "Mouassine", "Kasbah", "Mellah", "Riad Zitoun", "Semlalia", "Majorelle", "Amerchich", "Issil", "Al Fadl", "Saâda", "Tamansourt", "Route de Fès", "Route de Casablanca", "Route d'Amizmiz", "Route de l'Ourika", "Tassoultante", "Chrifia", "Mhamid", "Izdihar", "Annakhil", "Bab Ighli", "Hay Hassani", "Hay Mohammadi", "Sidi Mimoun", "Arset El Bilk", "Jemaa el-Fna"];
const AREAS_AR = ["المدينة القديمة", "جليز", "الحي الشتوي", "المسيرة 1", "المسيرة 2", "المسيرة 3", "الداوديات", "تاركة", "النخيل", "أكدال", "سيدي غانم", "المحاميد", "أزلي", "سيدي يوسف بن علي", "باب دكالة", "المواسين", "القصبة", "الملاح", "رياض الزيتون", "السملالية", "ماجوريل", "أمرشيش", "إسيل", "الفضل", "السعادة", "تامنصورت", "طريق فاس", "طريق الدار البيضاء", "طريق أوريكا", "الشريفية", "الإزدهار", "الحي الحسني", "الحي المحمدي", "جامع الفنا"];
const AREA_SERVICES = ["plombier", "électricien", "climatisation", "maintenance"];
const AREA_SERVICES_AR = ["سباك", "كهربائي", "تكييف", "صيانة"];

const withCity = (list: string[], city: string, sep = " ") => list.flatMap((k) => (k === city ? [k] : [k, `${k}${sep}${city}`]));

export const KEYWORDS: string[] = Array.from(new Set([
  "STE BOUADI", "Marrakech", "مراكش", "Marrakesh", "Maroc", "المغرب", "Morocco", "Marruecos",
  ...withCity(FR, "Marrakech", " à "),
  ...withCity(AR, CITY.ar, " "),
  ...withCity(EN, "Marrakech", " in "),
  ...withCity(ES, "Marrakech", " en "),
  ...DARIJA,
  "Marrakesh", "Marrakech-Safi", "مراكش آسفي", "Marrakech Maroc", "مراكش المغرب",
  ...AREAS.flatMap((z) => AREA_SERVICES.map((s) => `${s} ${z}`)),
  ...AREAS_AR.flatMap((z) => AREA_SERVICES_AR.map((s) => `${s} ${z}`)),
]));

export const TOPICS = { fr: FR, en: EN, es: ES, ar: AR };

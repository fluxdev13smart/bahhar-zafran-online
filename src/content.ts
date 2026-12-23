export type Lang = "en" | "ar";

export const shop = {
  name: "Bahar Al Zafran",
  nameAr: "مطحنة و أعشاب بحر الزعفران",
  phones: [
    { display: "+971 4 285 7715", tel: "+97142857715", whatsapp: null, delivery: true },
    { display: "+971 55 474 7065", tel: "+971554747065", whatsapp: "971554747065", delivery: false },
    { display: "+971 55 907 4779", tel: "+971559074779", whatsapp: "971559074779", delivery: false },
  ],
  whatsapp: "971554747065",
  directions: "https://maps.app.goo.gl/2r8qcDyauneKaFi47",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d104520.32142778013!2d55.3156343!3d25.2256447!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f675f5a7eb597%3A0x7766958fd13126d0!2zQkFIQVIgQUxaQUZBUkFOIEdSSU5ESU5HIFNIT1Ag2YXYt9it2YbYqSDZiCDYo9i52LTYp9ioINio2K3Ysdin2YTYsti52YHYsdin2YY!5e1!3m2!1sen!2sae!4v1748177558623!5m2!1sen!2sae",
  opens: 6 * 60,
  closes: 23 * 60 + 30,
};

/** Shared by the product views and the loading screen, so readiness checks match what visitors see. */
export const images = {
  exterior: { src: "/exterior.webp", small: "/exterior-800.webp", width: 1445, height: 1088 },
  instore: { src: "/instore.webp", small: "/instore-800.webp", width: 1672, height: 941 },
  saffron: { src: "/saffron.webp", small: "/saffron-800.webp", width: 1400, height: 934 },
  spices: { src: "/spices.webp", small: "/spices-800.webp", width: 1280, height: 720 },
  oils: { src: "/oils.webp", small: "/oils-800.webp", width: 1400, height: 788 },
};

export type Item = { id: string; en: string; ar: string; sizes: number[] };
const usual = [100, 250, 500, 1000];
export const pantry: Item[] = [
  { id: "saffron", en: "Saffron", ar: "زعفران", sizes: [1, 5, 10, 25] },
  { id: "cardamom", en: "Cardamom", ar: "هيل", sizes: usual },
  { id: "cumin", en: "Cumin", ar: "كمون", sizes: usual },
  { id: "coriander", en: "Coriander", ar: "كزبرة", sizes: usual },
  { id: "pepper", en: "Black pepper", ar: "فلفل أسود", sizes: usual },
  { id: "turmeric", en: "Turmeric", ar: "كركم", sizes: usual },
  { id: "cinnamon", en: "Cinnamon", ar: "قرفة", sizes: usual },
  { id: "loomi", en: "Dried lime", ar: "لومي", sizes: usual },
  { id: "chilli", en: "Red chilli", ar: "فلفل أحمر", sizes: usual },
];
export const grinds = ["whole", "coarse", "medium", "fine"] as const;
export type Grind = (typeof grinds)[number];

const en = {
  meta: {
    title: "Bahar Al Zafran | Spice Grinding Shop & Herbs in Dubai",
    description:
      "Grinding mill and supermarket in Dubai for saffron, spices, herbs and oils, ground fresh. Home delivery. Open daily 6 AM to 11:30 PM.",
  },
  skip: "Skip to content",
  otherLang: { label: "العربية", href: "/ar", aria: "Switch to Arabic" },
  nav: { home: "Home", products: "Shelves", order: "Order", about: "Our story", contact: "Visit", call: "Call", menu: "Menu", directions: "Directions" },
  status: { open: "Open now, until 11:30 PM", closing: "Closing soon, at 11:30 PM", closed: "Closed now, opens at 6:00 AM", always: "Open daily, 6 AM to 11:30 PM" },
  hero: {
    title: "Bahar Al Zafran",
    other: "بحر الزعفران",
    line: "Spices ground fresh in Dubai, while you wait.",
    body: "A traditional grinding mill and supermarket for saffron, herbs, spices and pure oils.",
    order: "Build your order",
    directions: "Get directions",
    delivery: "Home delivery",
    alt: "The Bahar Al Zafaran Grinding Shop storefront, with its red and cream sign and striped awning",
  },
  shelves: {
    title: "On our shelves",
    lead: "Come in for one spice or the whole week's kitchen.",
    items: {
      saffron: ["Saffron", "Deep red threads with a strong aroma, sold by the gram."],
      spices: ["Spices and house blends", "Cardamom, cinnamon, black pepper and traditional mixes, ground to order."],
      oils: ["Oils", "Pure herb and spice oils for the kitchen and for care."],
      grocery: ["Food and drinks", "Everyday groceries alongside the spice counter."],
      herbs: ["Herbs and plants", "Dried herbs for cooking and infusions. Ask us at the counter."],
      feed: ["Bird and animal feed", "Seed and feed for birds and animals."],
    },
  },
  order: {
    title: "Write your grinding list",
    lead: "Pick what you need and how fine you want it. We'll open WhatsApp with your list written out.",
    add: "Add to your list",
    size: "Amount",
    grind: "Grind",
    grinds: { whole: "Whole", coarse: "Coarse", medium: "Medium", fine: "Fine" },
    grindHelp: { whole: "Left as it is, to toast or grind at home.", coarse: "Cracked. Good for stews and rice.", medium: "The everyday grind for cooking.", fine: "Soft powder for blends, baking and coffee." },
    list: "Your list",
    empty: "Your list is empty. Choose a spice and add it.",
    remove: "Remove",
    notes: "Anything else?",
    notesHint: "Another item, your own blend, your area",
    how: "How will you get it?",
    pickup: "Collect from the shop",
    delivery: "Home delivery",
    send: "Send list on WhatsApp",
    confirm: "We'll reply with availability and price.",
    greeting: "Hello Bahar Al Zafran, I'd like to order:",
    g: "g",
    kg: "kg",
  },
  mill: {
    title: "From whole spice to your jar",
    lead: "Stone milling runs slow and cool, so the oils that carry the aroma stay in the spice.",
    steps: [
      ["Choose", "Pick your spices and the texture you want."],
      ["Clean", "We sort and clean them before they reach the mill."],
      ["Grind", "Traditional stone milling, at your texture."],
      ["Pack", "Sealed fresh, with a last check."],
    ],
    services: [
      ["Bring your own spices", "We grind what you bring on traditional stone, to your texture, same day."],
      ["Your own blend", "Develop a signature mix with measurements we can repeat next time."],
      ["Advice at the counter", "Ask about pairing, quantities and how to store what you buy."],
      ["Wholesale", "Regular supply and custom packaging for restaurants, hotels and kitchens."],
    ],
  },
  about: {
    title: "Rooted in Dubai, ground in tradition",
    body: [
      "For generations, families have trusted Bahar Al Zafran for saffron, herbs and spices. Our mill has been turning for more than 25 years.",
      "Tell us how you cook and we'll grind to suit it, so the aroma you open at home is the one we sealed in the shop.",
    ],
    alt: "Full shelves of jars, oils and dried goods inside the shop",
  },
  visit: {
    title: "Come and smell for yourself",
    address: "Bahar Alzafaran Grinding Shop, Dubai, United Arab Emirates",
    hours: "Open every day, 6:00 AM to 11:30 PM",
    phones: "Call or message us",
    deliveryLine: "Home delivery line",
    copy: "Copy",
    copied: "Number copied",
    call: "Call",
    directions: "Get directions",
    map: "Bahar Al Zafran on Google Maps",
  },
  faq: {
    title: "Good to know",
    items: [
      ["Do you deliver?", "Yes. Call +971 4 285 7715 for home delivery."],
      ["Can you grind spices I bring with me?", "Yes. We grind them on traditional stone to the texture you want."],
      ["What are your opening hours?", "Every day from 6:00 AM to 11:30 PM."],
      ["Do you supply restaurants?", "Yes. We supply restaurants, hotels and commercial kitchens in Dubai. Message us with what you need."],
    ] as [string, string][],
  },
  footer: { line: "Traditional supermarket and grinding mill in Dubai.", rights: "All rights reserved." },
  whatsappAria: "WhatsApp",
};

export type Copy = typeof en;

const ar: Copy = {
  meta: {
    title: "بحر الزعفران | مطحنة بهارات وأعشاب في دبي",
    description: "مطحنة وسوبرماركت تقليدي في دبي للزعفران والبهارات والأعشاب والزيوت، تُطحن طازجة. توصيل للمنازل. يومياً من 6 صباحاً حتى 11:30 مساءً.",
  },
  skip: "انتقل إلى المحتوى",
  otherLang: { label: "English", href: "/", aria: "التبديل إلى الإنجليزية" },
  nav: { home: "الرئيسية", products: "الرفوف", order: "اطلب", about: "قصتنا", contact: "زورونا", call: "اتصل", menu: "القائمة", directions: "الاتجاهات" },
  status: { open: "مفتوح الآن حتى 11:30 مساءً", closing: "نغلق قريباً، 11:30 مساءً", closed: "مغلق الآن، نفتح 6:00 صباحاً", always: "يومياً من 6 صباحاً حتى 11:30 مساءً" },
  hero: {
    title: "بحر الزعفران",
    other: "Bahar Al Zafran",
    line: "بهارات تُطحن طازجة في دبي وأنت تنتظر.",
    body: "مطحنة تقليدية وسوبرماركت للزعفران والأعشاب والبهارات والزيوت النقية.",
    order: "جهّز طلبك",
    directions: "الاتجاهات",
    delivery: "توصيل للمنازل",
    alt: "واجهة مطحنة بحر الزعفران بلافتتها الحمراء ومظلتها المخططة",
  },
  shelves: {
    title: "على رفوفنا",
    lead: "تعال لصنف واحد أو لمؤونة المطبخ كلها.",
    items: {
      saffron: ["الزعفران", "خيوط حمراء داكنة برائحة قوية، تُباع بالغرام."],
      spices: ["البهارات والخلطات", "هيل وقرفة وفلفل أسود وخلطات تقليدية تُطحن حسب الطلب."],
      oils: ["الزيوت", "زيوت نقية من الأعشاب والبهارات للمطبخ والعناية."],
      grocery: ["المواد الغذائية والمشروبات", "احتياجاتك اليومية بجانب ركن البهارات."],
      herbs: ["النباتات والأعشاب", "أعشاب مجففة للطبخ والمنقوعات. اسألنا في المحل."],
      feed: ["أغذية الطيور والحيوانات", "حبوب وأعلاف للطيور والحيوانات."],
    },
  },
  order: {
    title: "اكتب قائمة الطحن",
    lead: "اختر ما تحتاجه ودرجة النعومة، وسنفتح واتساب وقائمتك مكتوبة.",
    add: "أضف إلى القائمة",
    size: "الكمية",
    grind: "الطحن",
    grinds: { whole: "حب كامل", coarse: "خشن", medium: "وسط", fine: "ناعم" },
    grindHelp: { whole: "كما هو، للتحميص أو الطحن في البيت.", coarse: "مجروش، مناسب للمرق والأرز.", medium: "الطحنة اليومية للطبخ.", fine: "مسحوق ناعم للخلطات والخبز والقهوة." },
    list: "قائمتك",
    empty: "قائمتك فارغة. اختر صنفاً وأضفه.",
    remove: "حذف",
    notes: "شيء آخر؟",
    notesHint: "صنف آخر، خلطتك الخاصة، منطقتك",
    how: "كيف تستلم طلبك؟",
    pickup: "من المحل",
    delivery: "توصيل للمنزل",
    send: "أرسل القائمة على واتساب",
    confirm: "سنرد عليك بالتوفر والسعر.",
    greeting: "السلام عليكم بحر الزعفران، أود طلب:",
    g: "غ",
    kg: "كغ",
  },
  mill: {
    title: "من الحبة إلى مرطبانك",
    lead: "الطحن على الحجر بطيء وبارد، فتبقى زيوت البهار التي تحمل رائحته.",
    steps: [
      ["اختر", "حدد البهارات ودرجة الطحن."],
      ["ننظف", "نفرزها وننظفها قبل الطحن."],
      ["نطحن", "طحن تقليدي على الحجر حسب طلبك."],
      ["نعبئ", "تعبئة طازجة مع فحص أخير."],
    ],
    services: [
      ["أحضر بهاراتك", "نطحن ما تحضره على الحجر التقليدي بالنعومة التي تريدها في نفس اليوم."],
      ["خلطتك الخاصة", "نطور معك خلطة بمقادير نكررها لك في كل مرة."],
      ["نصيحة في المحل", "اسأل عن التنسيق بين البهارات والكميات وطريقة الحفظ."],
      ["البيع بالجملة", "توريد منتظم وتغليف خاص للمطاعم والفنادق والمطابخ."],
    ],
  },
  about: {
    title: "جذورنا في دبي وطحننا على الأصول",
    body: [
      "منذ أجيال تثق العائلات ببحر الزعفران في الزعفران والأعشاب والبهارات. ومطحنتنا تعمل منذ أكثر من 25 عاماً.",
      "أخبرنا كيف تطبخ لنطحن بما يناسبك، لتفتح في بيتك الرائحة التي أغلقنا عليها في المحل.",
    ],
    alt: "رفوف مليئة بالمرطبانات والزيوت والمواد الجافة داخل المحل",
  },
  visit: {
    title: "تعال وشم الرائحة بنفسك",
    address: "مطحنة و أعشاب بحر الزعفران، دبي، الإمارات العربية المتحدة",
    hours: "يومياً من 6:00 صباحاً حتى 11:30 مساءً",
    phones: "اتصل أو راسلنا",
    deliveryLine: "خط التوصيل للمنازل",
    copy: "نسخ",
    copied: "تم نسخ الرقم",
    call: "اتصل",
    directions: "الاتجاهات",
    map: "بحر الزعفران على خرائط جوجل",
  },
  faq: {
    title: "أسئلة شائعة",
    items: [
      ["هل لديكم توصيل؟", "نعم. اتصل على ‎+971 4 285 7715 للتوصيل إلى المنزل."],
      ["هل تطحنون بهارات أحضرها معي؟", "نعم، نطحنها على الحجر التقليدي بالنعومة التي تريدها."],
      ["ما ساعات العمل؟", "يومياً من 6:00 صباحاً حتى 11:30 مساءً."],
      ["هل تزودون المطاعم؟", "نعم، نزود المطاعم والفنادق والمطابخ في دبي. راسلنا بما تحتاجه."],
    ],
  },
  footer: { line: "سوبرماركت ومطحنة تقليدية في دبي.", rights: "جميع الحقوق محفوظة." },
  whatsappAria: "واتساب",
};

export const copy: Record<Lang, Copy> = { en, ar };

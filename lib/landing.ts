/** Copy for the branch landing pages (service pages live in lib/services). */

/** Branch landing page copy (area facts come from BRANCHES). */
export const BRANCH_TEXT = {
  en: {
    title: (area: string) => `iPhone & Android Repair in ${area}, Bahrain | iLab`,
    desc: (area: string) =>
      `Visit iLab Tech Support at ${area} for iPhone, Samsung and all Android phone repair, plus iPad and PlayStation, in Bahrain. One-year battery warranty. Get directions.`,
    h1: (area: string) => `iLab Tech Support, ${area}`,
    intro: (area: string) =>
      `Our ${area} service center repairs iPhone and all Android phones (Samsung, Google Pixel, Huawei, Xiaomi, OnePlus, Oppo, Vivo and more), plus iPad, MacBook and PlayStation. Walk in or message us on WhatsApp first.`,
    findUs: "Find us",
    services: "Repairs available at this branch",
    why: "Why visit iLab",
    whyPoints: [
      "Genuine, original Apple displays for iPhone screen repair",
      "One-year waterproof warranty on battery service and replacement",
      "Diagnostic scan first, so you only fix what is wrong",
    ],
    faqQ: (area: string) => `Where is iLab Tech Support ${area}?`,
    faqA: (street: string, locality: string) =>
      `The branch is at ${street}, ${locality}, Bahrain. Use the Get directions button on this page for Google Maps.`,
    otherBranches: "Other Bahrain branches",
    crumbLocations: "Locations",
  },
  ar: {
    title: (area: string) => `إصلاح iPhone وأندرويد في ${area}، البحرين | iLab`,
    desc: (area: string) =>
      `زر iLab Tech Support في ${area} لإصلاح iPhone وسامسونج وجميع هواتف أندرويد، إضافة إلى iPad وPlayStation في البحرين. ضمان بطارية لمدة سنة. احصل على الاتجاهات.`,
    h1: (area: string) => `iLab Tech Support، ${area}`,
    intro: (area: string) =>
      `يصلح مركز خدمتنا في ${area} أجهزة iPhone وجميع هواتف أندرويد (سامسونج وGoogle Pixel وهواوي وشاومي وون بلس وأوبو وفيفو وغيرها)، إضافة إلى iPad وMacBook وPlayStation. زرنا مباشرة أو راسلنا عبر واتساب أولاً.`,
    findUs: "موقعنا",
    services: "الإصلاحات المتوفرة في هذا الفرع",
    why: "لماذا تزور iLab",
    whyPoints: [
      "شاشات آبل أصلية لإصلاح شاشات iPhone",
      "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
      "فحص تشخيصي أولاً، فتصلح ما يحتاج إصلاحاً فقط",
    ],
    faqQ: (area: string) => `أين يقع فرع iLab Tech Support في ${area}؟`,
    faqA: (street: string, locality: string) =>
      `يقع الفرع في ${street}، ${locality}، البحرين. استخدم زر الاتجاهات في هذه الصفحة لفتح خرائط Google.`,
    otherBranches: "فروعنا الأخرى في البحرين",
    crumbLocations: "الفروع",
  },
} as const;

export const SERVICES_LABEL = { en: "Services", ar: "الخدمات" } as const;

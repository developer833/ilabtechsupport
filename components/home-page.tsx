import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BranchCard } from "@/components/branch-card";
import { Faq } from "@/components/faq";
import { GoogleReviews } from "@/components/google-reviews";
import { Hero } from "@/components/hero";
import { BatteryCheck } from "@/components/home/battery-check";
import { bricolage, instrument } from "@/components/home/fonts";
import {
  RepairWizard,
  type WizardDevice,
  type WizardProblem,
  type WizardResult,
} from "@/components/home/repair-wizard";
import { ArrowIcon, CheckIcon, PhoneIcon, ShieldIcon, StarIcon, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Photo } from "@/components/photo";
import { ShieldTeaser } from "@/components/pages/shield";
import { RepairFinder } from "@/components/repair-finder";
import { ServiceIcon } from "@/components/service-icons";
import { getBranches, getOtherLocations, SITE_TEXT } from "@/lib/content";
import { LTR, localePath, UI, type Locale } from "@/lib/i18n";
import { ALL_REVIEWS } from "@/lib/reviews";
import { branchSchemas, faqSchema, graph, repairServiceSchema, webPageSchema } from "@/lib/seo";
import { getServicePage, HUB_PAGES, SERVICE_PAGES, type ServicePage } from "@/lib/services";
import { BRANDS, themeVars } from "@/lib/services/brands";
import { SERVICE_IMAGES } from "@/lib/services/images";
import type { BrandId, ImageKey, Topic } from "@/lib/services/types";
import { SITE, waLink } from "@/lib/site";

/** [plain words, words set in the italic accent font] */
type Title = readonly [string, string];

const COPY = {
  en: {
    schemaTitle: "iLab Tech Support | iPhone & Android Repair Bahrain",
    trustAria: "Why iLab",
    trust: [
      { k: "120", v: "tests on every ilab approved iPhone" },
      { k: "1 yr", v: "warranty on approved phones & batteries" },
      { k: "3", v: "service centers across Bahrain" },
      { k: "Genuine", v: "original Apple displays for iPhone screen repair" },
    ],
    marqueeAria: "Brands we repair",
    wizEyebrow: "Repair finder",
    wizTitle: ["Find the right phone repair", "in two taps."] as Title,
    wizIntro:
      "Pick your device and the problem. We'll show you the matching repair, what usually causes it, and a one-tap WhatsApp message to our team.",
    problems: {
      screen: "Cracked screen",
      battery: "Battery drains",
      water: "Water damage",
      port: "Won't charge",
      camera: "Camera problem",
      software: "Software / freezing",
      general: "Something else",
    } as Record<Topic, string>,
    otherAndroid: "Other Android",
    bentoEyebrow: "Popular repairs",
    bentoTitle: ["Popular phone repairs", "in Bahrain."] as Title,
    bentoIntro:
      "Cracked screens, tired batteries, water damage and charging faults on iPhone, Samsung Galaxy and every Android phone.",
    allServices: "See all repair services",
    brandsEyebrow: "iPhone & Android",
    brandsTitle: ["Every brand.", "One repair center."] as Title,
    brandsIntro:
      "From the latest iPhone to Galaxy foldables, Google Pixel, Huawei, Xiaomi and OnePlus, plus iPad, MacBook, AirPods and PlayStation.",
    explore: "Explore",
    partnerEyebrow: "Your trusted repair partner for iPhone & Android",
    partnerTitle: ["Repairs done right,", "the first time."] as Title,
    partnerIntro:
      "iLab professional technicians serve and satisfy you with reliable service and genuine hospitality. Our main goal is to build trust with every customer.",
    pillars: [
      { title: "iPhone screen repair", body: "Genuine and original Apple displays, fitted by professional technicians.", href: "iphone-screen-repair" },
      { title: "Battery service & replacement", body: "iPhone, Samsung and Android batteries, backed by a one-year waterproof warranty.", href: "iphone-battery-replacement" },
      { title: "iPhone memory upgrade", body: "Need more space? Ask about upgrading your iPhone's storage without changing phones.", href: "iphone-memory-upgrade" },
    ],
    approvedEyebrow: "Buy from the iLab store",
    approvedTitle: ["iLab approved", "iPhones."] as Title,
    approvedBody:
      "We provide one year iLab warranty for the iLab approved refurbished iPhone with iLab Shield protection package. Every device goes through 120 tests before it reaches you.",
    approvedPoints: ["120-point testing before sale", "One-year iLab warranty", "iLab Shield protection package"],
    approvedCta: "Shop ilab approved phones",
    badges: ["ilab Approved Phones - One Year Warranty", "ilab Shield protection package logo", "ilab Service logo"],
    batteryEyebrow: "Battery health check",
    batteryTitle: ["Is it time for", "a new battery?"] as Title,
    batteryIntro: "Move the slider to your phone's battery health and tick anything you've noticed. You'll get an honest recommendation.",
    fastQuote: "Fast quote",
    fastTitle: ["Tell us what's wrong.", "We'll reply on WhatsApp."] as Title,
    howEyebrow: "How it works",
    howTitle: ["From broken to fixed", "in three steps."] as Title,
    howIntro:
      "Whether you walk into one of our Bahrain service centers or message us first, getting your iPhone, Android phone, iPad or PlayStation repaired with iLab is straightforward.",
    steps: [
      {
        t: "Tell us what's wrong",
        b: "Message us on WhatsApp, call, or visit Dana Mall, Exhibition Avenue or Umm Al Hassam. Share your device, model and the problem you're seeing.",
        img: "iphone-audio",
      },
      {
        t: "We diagnose and quote",
        b: "Our technicians run a diagnostic scan so the real fault is found first, then explain the repair, the parts used and the warranty before any work begins.",
        img: "repair-bench",
      },
      {
        t: "Repair, test and collect",
        b: "Your device is repaired, tested and handed back. iPhone screens use genuine, original Apple displays and battery replacement carries a one-year waterproof warranty.",
        img: "repair-tools",
      },
    ] as { t: string; b: string; img: ImageKey }[],
    aboutEyebrow: "About iLab Tech Support",
    aboutTitle: ["Phone repair in Bahrain,", "for iPhone and every Android."] as Title,
    about: [
      {
        h: "iPhone repair in Bahrain",
        p: "iLab Tech Support specializes in iPhone repair: screen replacement with genuine, original Apple displays, battery replacement backed by a one-year waterproof warranty, charge port, camera, speaker and microphone repair, water-damage repair, back and housing repair, software problems and iPhone memory upgrades. Every repair starts with a diagnostic scan, so the real fault is found first.",
        links: ["iphone-repair", "iphone-screen-repair", "iphone-battery-replacement", "iphone-water-damage-repair"],
      },
      {
        h: "Samsung & Android phone repair",
        p: "We repair Samsung Galaxy S, A, Note and Z series phones, including Fold and Flip foldables, plus Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and other Android phones. Cracked AMOLED screens, worn batteries, loose USB-C charging ports and liquid damage are among the most common Android faults we fix.",
        links: ["samsung-repair", "samsung-screen-repair", "samsung-fold-repair", "android-phone-repair", "google-pixel-repair"],
      },
      {
        h: "iPad, MacBook, AirPods & PlayStation",
        p: "Beyond phones, we provide iPad and tablet repair, MacBook service, Apple AirPods and headset service, and PlayStation repair. Tell us what your device is doing and our technicians will find the fault before recommending a repair.",
        links: ["ipad-repair", "macbook-repair", "airpods-repair", "playstation-repair"],
      },
      {
        h: "Mobile repair near you in Seef, Hoora & Umm Al Hassam",
        p: "Our three Bahrain service centers are at Dana Mall in Seef, Exhibition Avenue in Hoora and Umm Al Hassam Avenue in Manama. Walk in, call, or message us on WhatsApp first and we'll point you to the nearest branch.",
        links: [],
      },
    ],
    aboutClose:
      "Thinking of buying instead of repairing? Our iLab approved refurbished iPhones come with a one-year iLab warranty and the iLab Shield protection package, and every device goes through 120 tests before it reaches you.",
    locEyebrow: "iLab locations",
    locTitle: ["Find an iLab service center", "near you."] as Title,
    locIntro: "Walk in during business hours or message us first. Three branches across Bahrain, plus partner locations abroad.",
    reviewsLine: (n: number) => `${n} Google reviews`,
    faqEyebrow: "Questions",
    faqTitle: ["Frequently asked", "questions."] as Title,
    ctaTitle: ["Ready to get your device", "fixed?"] as Title,
    ctaBody: "Message us or call. Our team will tell you exactly what's wrong and what it takes to fix it.",
    ctaWa: "Chat on WhatsApp",
    ctaCall: "Call",
  },
  ar: {
    schemaTitle: "iLab Tech Support | إصلاح iPhone وأندرويد في البحرين",
    trustAria: "لماذا iLab",
    trust: [
      { k: "120", v: "اختباراً على كل iPhone معتمد من iLab" },
      { k: "سنة", v: "ضمان على الهواتف المعتمدة والبطاريات" },
      { k: "3", v: "مراكز خدمة في أنحاء البحرين" },
      { k: "أصلية", v: "شاشات آبل الأصلية لإصلاح شاشات iPhone" },
    ],
    marqueeAria: "العلامات التجارية التي نصلحها",
    wizEyebrow: "دليل الإصلاح",
    wizTitle: ["اعثر على إصلاح هاتفك", "بنقرتين."] as Title,
    wizIntro:
      "اختر جهازك والمشكلة، وسنعرض لك الإصلاح المناسب وأسبابه الشائعة ورسالة واتساب جاهزة لفريقنا بنقرة واحدة.",
    problems: {
      screen: "شاشة مكسورة",
      battery: "البطارية تنفد",
      water: "أضرار السوائل",
      port: "لا يشحن",
      camera: "مشكلة في الكاميرا",
      software: "برمجيات / تعليق",
      general: "مشكلة أخرى",
    } as Record<Topic, string>,
    otherAndroid: "أندرويد آخر",
    bentoEyebrow: "الإصلاحات الأكثر طلباً",
    bentoTitle: ["إصلاحات الهواتف الشائعة", "في البحرين."] as Title,
    bentoIntro: "شاشات مكسورة وبطاريات ضعيفة وأضرار سوائل وأعطال شحن في iPhone وسامسونج جالكسي وكل هواتف أندرويد.",
    allServices: "عرض جميع خدمات الإصلاح",
    brandsEyebrow: "iPhone وأندرويد",
    brandsTitle: ["كل العلامات التجارية.", "مركز إصلاح واحد."] as Title,
    brandsIntro:
      "من أحدث iPhone إلى هواتف جالكسي القابلة للطي وGoogle Pixel وهواوي وشاومي وون بلس، إضافة إلى iPad وMacBook وAirPods وPlayStation.",
    explore: "استكشف",
    partnerEyebrow: "شريكك الموثوق لإصلاح iPhone وأندرويد",
    partnerTitle: ["إصلاح متقن", "من أول مرة."] as Title,
    partnerIntro: "يخدمك فنيو iLab المحترفون بموثوقية وحسن ضيافة. هدفنا الأول هو بناء الثقة مع كل عميل.",
    pillars: [
      { title: "إصلاح شاشات iPhone", body: "شاشات آبل أصلية يركّبها فنيون محترفون.", href: "iphone-screen-repair" },
      { title: "خدمة واستبدال البطارية", body: "بطاريات iPhone وسامسونج وأندرويد مع ضمان مقاوم للماء لمدة سنة.", href: "iphone-battery-replacement" },
      { title: "ترقية ذاكرة iPhone", body: "تحتاج مساحة أكبر؟ اسألنا عن ترقية سعة جهازك دون تغيير الهاتف.", href: "iphone-memory-upgrade" },
    ],
    approvedEyebrow: "اشترِ من متجر iLab",
    approvedTitle: ["هواتف iPhone", "المعتمدة من iLab."] as Title,
    approvedBody:
      "نقدم ضمان iLab لمدة سنة على هواتف iPhone المجددة والمعتمدة من iLab مع باقة الحماية iLab Shield. يخضع كل جهاز لـ120 اختباراً قبل أن يصل إليك.",
    approvedPoints: ["فحص من 120 نقطة قبل البيع", "ضمان iLab لمدة سنة", "باقة الحماية iLab Shield"],
    approvedCta: "تسوّق هواتف iLab المعتمدة",
    badges: ["هواتف iLab المعتمدة - ضمان لمدة سنة", "شعار باقة الحماية iLab Shield", "شعار خدمة iLab"],
    batteryEyebrow: "فحص صحة البطارية",
    batteryTitle: ["هل حان وقت", "بطارية جديدة؟"] as Title,
    batteryIntro: "حرّك المؤشر إلى نسبة صحة بطارية هاتفك وحدّد ما لاحظته، لتحصل على توصية صادقة.",
    fastQuote: "عرض سعر سريع",
    fastTitle: ["أخبرنا ما المشكلة،", "وسنردّ عليك عبر واتساب."] as Title,
    howEyebrow: "كيف نعمل",
    howTitle: ["من العطل إلى الإصلاح", "في ثلاث خطوات."] as Title,
    howIntro:
      "سواء زرت أحد مراكز خدمتنا في البحرين أو راسلتنا أولاً، فإصلاح iPhone أو هاتف أندرويد أو iPad أو PlayStation لدى iLab سهل ومباشر.",
    steps: [
      {
        t: "أخبرنا بالمشكلة",
        b: "راسلنا عبر واتساب أو اتصل بنا أو زر دانة مول أو شارع المعارض أو أم الحصم. زوّدنا بنوع جهازك وطرازه والمشكلة التي تواجهها.",
        img: "iphone-audio",
      },
      {
        t: "نشخّص ونعطيك السعر",
        b: "يجري فنيونا فحصاً تشخيصياً لاكتشاف العطل الحقيقي أولاً، ثم يشرحون الإصلاح والقطع المستخدمة والضمان قبل بدء أي عمل.",
        img: "repair-bench",
      },
      {
        t: "إصلاح واختبار واستلام",
        b: "يُصلَح جهازك ويُختبَر ويُسلَّم إليك. نستخدم في شاشات iPhone شاشات آبل الأصلية، ويأتي استبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
        img: "repair-tools",
      },
    ] as { t: string; b: string; img: ImageKey }[],
    aboutEyebrow: "عن iLab Tech Support",
    aboutTitle: ["إصلاح الهواتف في البحرين،", "لـ iPhone وكل أندرويد."] as Title,
    about: [
      {
        h: "إصلاح iPhone في البحرين",
        p: "تتخصص iLab Tech Support في إصلاح iPhone: استبدال الشاشة بشاشات آبل الأصلية، واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة، وإصلاح منفذ الشحن والكاميرا والسماعة والميكروفون، وإصلاح أضرار السوائل والهيكل الخلفي، وحل مشاكل البرمجيات، وترقية ذاكرة iPhone. ويبدأ كل إصلاح بفحص تشخيصي لاكتشاف العطل الحقيقي أولاً.",
        links: ["iphone-repair", "iphone-screen-repair", "iphone-battery-replacement", "iphone-water-damage-repair"],
      },
      {
        h: "إصلاح سامسونج وهواتف أندرويد",
        p: "نصلح هواتف سامسونج جالكسي من فئات S وA وNote وZ، ومنها الهواتف القابلة للطي Fold وFlip، إضافة إلى Google Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وغيرها من هواتف أندرويد. وتُعد شاشات AMOLED المكسورة والبطاريات المستهلكة ومنافذ USB-C المرتخية وأضرار السوائل من أكثر أعطال أندرويد التي نصلحها.",
        links: ["samsung-repair", "samsung-screen-repair", "samsung-fold-repair", "android-phone-repair", "google-pixel-repair"],
      },
      {
        h: "iPad وMacBook وAirPods وPlayStation",
        p: "إضافة إلى الهواتف، نقدم إصلاح iPad والأجهزة اللوحية، وصيانة MacBook، وخدمة AirPods وسماعات آبل، وإصلاح PlayStation. أخبرنا بما يحدث مع جهازك وسيكشف فنيونا العطل قبل أن يوصوا بأي إصلاح.",
        links: ["ipad-repair", "macbook-repair", "airpods-repair", "playstation-repair"],
      },
      {
        h: "إصلاح الهواتف بالقرب منك في السيف والحورة وأم الحصم",
        p: "تقع مراكز خدمتنا الثلاثة في البحرين في دانة مول بالسيف، وشارع المعارض في الحورة، وشارع أم الحصم في المنامة. زرنا مباشرة أو اتصل بنا أو راسلنا عبر واتساب أولاً وسنرشدك إلى أقرب فرع.",
        links: [],
      },
    ],
    aboutClose:
      "تفكر في الشراء بدلاً من الإصلاح؟ تأتي هواتف iPhone المجددة والمعتمدة من iLab مع ضمان iLab لمدة سنة وباقة الحماية iLab Shield، ويخضع كل جهاز لـ120 اختباراً قبل أن يصل إليك.",
    locEyebrow: "فروع iLab",
    locTitle: ["اعثر على أقرب مركز خدمة iLab", "إليك."] as Title,
    locIntro: "زرنا خلال ساعات العمل أو راسلنا أولاً. ثلاثة فروع في أنحاء البحرين، إضافة إلى مواقع شريكة في الخارج.",
    reviewsLine: (n: number) => `${n} تقييماً على Google`,
    faqEyebrow: "أسئلة",
    faqTitle: ["الأسئلة", "الشائعة."] as Title,
    ctaTitle: ["جاهز لإصلاح", "جهازك؟"] as Title,
    ctaBody: "راسلنا أو اتصل بنا. سيخبرك فريقنا بالضبط ما العطل وما الذي يلزم لإصلاحه.",
    ctaWa: "تحدث معنا عبر واتساب",
    ctaCall: "اتصل",
  },
};

const flip = "rtl:-scale-x-100";
const PILLAR_ICONS = ["screen", "battery", "memory"];
const PILLAR_COLORS = ["bg-indigo-600", "bg-amber-500", "bg-teal-600"];
const STEP_COLORS = ["from-indigo-500 to-sky-500", "from-sky-500 to-teal-500", "from-teal-500 to-amber-400"];

const MARQUEE = [
  "iPhone", "Samsung Galaxy", "Google Pixel", "Huawei", "Honor", "Xiaomi", "Redmi", "Poco",
  "OnePlus", "Oppo", "Vivo", "iPad", "MacBook", "AirPods", "PlayStation",
];

const BENTO = [
  "iphone-screen-repair",
  "samsung-screen-repair",
  "iphone-battery-replacement",
  "iphone-water-damage-repair",
  "samsung-fold-repair",
  "android-battery-replacement",
  "iphone-charge-port-repair",
];

const WIZ_DEVICES: BrandId[] = ["iphone", "samsung", "pixel", "huawei", "xiaomi", "oneplus", "android", "ipad", "macbook", "airpods", "playstation"];
const WIZ_PROBLEMS: Topic[] = ["screen", "battery", "water", "port", "camera", "software", "general"];

/* --------------------------------- helpers -------------------------------- */

const servicePath = (locale: Locale, slug: string) => localePath(locale, `/services/${slug}`);

function Heading({
  title,
  eyebrow,
  intro,
  dark,
  center,
  id,
}: {
  title: Title;
  eyebrow?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
  id?: string;
}) {
  return (
    <header className={`reveal mb-12 max-w-3xl md:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
            dark ? "bg-white/10 text-white/80" : "bg-indigo-50 text-indigo-700"
          }`}
        >
          <span aria-hidden className="size-1.5 rounded-full bg-linear-to-r from-indigo-500 to-teal-400" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-4 text-4xl font-bold leading-[1.05] md:text-6xl">
        {title[0]} <span className={`serif-accent ${dark ? "text-teal-300" : "text-indigo-600"}`}>{title[1]}</span>
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-charcoal"}`}>{intro}</p>}
    </header>
  );
}

function Wrap({ children, className = "", id, label }: { children: ReactNode; className?: string; id?: string; label?: string }) {
  return (
    <section id={id} aria-labelledby={label} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5">{children}</div>
    </section>
  );
}

function Img({ k, locale, sizes, className = "" }: { k: ImageKey; locale: Locale; sizes: string; className?: string }) {
  const p = SERVICE_IMAGES[k];
  return <Image src={p.src} alt={p.alt[locale]} fill sizes={sizes} placeholder="blur" className={`object-cover ${className}`} />;
}

function hubFor(brand: BrandId) {
  return HUB_PAGES.find((h) => h.brand === brand)!;
}

function wizardData(locale: Locale) {
  const c = COPY[locale];
  const devices: WizardDevice[] = WIZ_DEVICES.map((b) => ({
    id: b,
    label: b === "android" ? c.otherAndroid : BRANDS[b].name[locale],
    color: BRANDS[b].theme.to,
  }));
  const problems: WizardProblem[] = WIZ_PROBLEMS.map((t) => ({ id: t, label: c.problems[t] }));
  const results: Record<string, WizardResult> = {};
  const map: Record<string, string> = {};
  for (const b of WIZ_DEVICES) {
    for (const t of WIZ_PROBLEMS) {
      const page: ServicePage =
        SERVICE_PAGES.find((p) => p.kind === "repair" && p.brand === b && p.topic === t) ?? hubFor(b);
      map[`${b}:${t}`] = page.slug;
      if (results[page.slug]) continue;
      const img = SERVICE_IMAGES[page.image];
      results[page.slug] = {
        href: servicePath(locale, page.slug),
        title: page.text[locale].nav,
        intro: page.text[locale].intro,
        img: img.src.src,
        alt: img.alt[locale],
      };
    }
  }
  return { devices, problems, results, map };
}

/* ---------------------------------- page ---------------------------------- */

export function HomePage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const t = UI[locale];
  const path = localePath(locale, "/");
  const branches = getBranches(locale);
  const wiz = wizardData(locale);
  const bento = BENTO.map((s) => getServicePage(s)!);

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema(c.schemaTitle, SITE_TEXT[locale].description, path, locale),
          ...branchSchemas(locale),
          repairServiceSchema(locale),
          faqSchema(locale),
        )}
      />
      <Hero locale={locale} />

      <div className={`home-v2 ${bricolage.variable} ${instrument.variable}`}>
        {/* Trust numbers + brand marquee */}
        <section aria-label={c.trustAria} className="border-b border-black/5 bg-white">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 pb-6 pt-12 md:grid-cols-4">
            {c.trust.map((x) => (
              <div key={x.k} className="reveal px-2 py-3 text-center md:px-6">
                <dt className="font-home text-spectrum text-5xl font-bold md:text-6xl">{x.k}</dt>
                <dd className="mx-auto mt-2 max-w-[16rem] text-sm text-charcoal">{x.v}</dd>
              </div>
            ))}
          </dl>
          <div dir="ltr" aria-label={c.marqueeAria} className="marquee relative overflow-hidden border-t border-black/5 py-5">
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-white to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-white to-transparent" />
            <ul className="marquee-track flex w-max gap-10">
              {[...MARQUEE, ...MARQUEE].map((b, i) => (
                <li
                  key={`${b}-${i}`}
                  aria-hidden={i >= MARQUEE.length}
                  className="font-home flex items-center gap-10 whitespace-nowrap text-2xl font-semibold text-ink/30"
                >
                  {b}
                  <span aria-hidden className="size-1.5 rounded-full bg-linear-to-r from-indigo-500 to-teal-400" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Interactive repair finder */}
        <Wrap id="find" label="wiz-title" className="mesh-light">
          <Heading id="wiz-title" eyebrow={c.wizEyebrow} title={c.wizTitle} intro={c.wizIntro} />
          <RepairWizard locale={locale} devices={wiz.devices} problems={wiz.problems} results={wiz.results} map={wiz.map} />
        </Wrap>

        {/* Popular repairs bento */}
        <Wrap id="services" label="bento-title" className="bg-white">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading id="bento-title" eyebrow={c.bentoEyebrow} title={c.bentoTitle} intro={c.bentoIntro} />
            <Link
              href={localePath(locale, "/services")}
              className="mb-12 inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold transition hover:border-ink md:mb-14"
            >
              {c.allServices}
              <ArrowIcon width={16} height={16} className={flip} />
            </Link>
          </div>
          <ul className="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bento.map((p, i) => {
              const big = i === 0;
              const wide = i >= 5;
              return (
                <li
                  key={p.slug}
                  className={`reveal ${big ? "sm:col-span-2 sm:row-span-2" : ""} ${wide ? "sm:col-span-1 lg:col-span-2" : ""}`}
                  style={themeVars(p.brand) as CSSProperties}
                >
                  <Link href={servicePath(locale, p.slug)} className="group relative flex h-full overflow-hidden rounded-[1.75rem]">
                    <Img
                      k={p.image}
                      locale={locale}
                      sizes={big ? "(min-width:1024px) 640px, 92vw" : "(min-width:1024px) 320px, (min-width:640px) 50vw, 92vw"}
                      className="transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div aria-hidden className="absolute inset-0 bg-linear-to-t from-(--svc-from) via-(--svc-from)/30 to-transparent" />
                    <div className="relative mt-auto p-6 text-white md:p-7">
                      <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                        {BRANDS[p.brand].name[locale]}
                      </span>
                      <h3 className={`mt-3 font-bold ${big ? "text-3xl md:text-4xl" : "text-xl"}`}>{p.text[locale].nav}</h3>
                      {big && <p className="mt-3 max-w-md leading-relaxed text-white/80">{p.text[locale].intro}</p>}
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-(--svc-accent)">
                        {c.explore}
                        <ArrowIcon width={16} height={16} className={`transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${flip}`} />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Wrap>

        {/* Brand hubs */}
        <Wrap label="brands-title" className="mesh-dark on-dark text-white">
          <Heading dark id="brands-title" eyebrow={c.brandsEyebrow} title={c.brandsTitle} intro={c.brandsIntro} />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {HUB_PAGES.map((h) => (
              <li key={h.slug} className="reveal" style={themeVars(h.brand) as CSSProperties}>
                <Link
                  href={servicePath(locale, h.slug)}
                  className="group svc-hero relative flex aspect-[4/5] flex-col overflow-hidden rounded-3xl border border-white/10"
                >
                  <Img
                    k={h.image}
                    locale={locale}
                    sizes="(min-width:1024px) 300px, (min-width:768px) 33vw, 50vw"
                    className="opacity-80 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-(--svc-from) via-(--svc-from)/40 to-transparent" />
                  <div className="relative mt-auto p-5">
                    <h3 className="text-lg font-bold md:text-xl">{BRANDS[h.brand].name[locale]}</h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-(--svc-accent)">
                      {h.text[locale].nav}
                      <ArrowIcon width={14} height={14} className={flip} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>

        {/* Why iLab */}
        <Wrap label="partner-title" className="bg-white">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div aria-hidden className="glow pointer-events-none absolute -inset-6 rounded-full bg-linear-to-tr from-indigo-400/30 via-sky-300/20 to-amber-300/30 blur-3xl" />
              <div className="relative grid grid-cols-5 grid-rows-6 gap-4" style={{ height: "34rem" }}>
                <figure className="reveal-zoom photo-frame relative col-span-3 row-span-6 overflow-hidden rounded-[2rem]">
                  <Img k="repair-bench" locale={locale} sizes="(min-width:1024px) 360px, 55vw" />
                </figure>
                <figure className="reveal-zoom photo-frame relative col-span-2 row-span-3 overflow-hidden rounded-[2rem]">
                  <Img k="iphone-screen" locale={locale} sizes="(min-width:1024px) 240px, 40vw" />
                </figure>
                <figure className="reveal-zoom photo-frame relative col-span-2 row-span-3 overflow-hidden rounded-[2rem]">
                  <Img k="samsung" locale={locale} sizes="(min-width:1024px) 240px, 40vw" />
                </figure>
              </div>
              <a
                href={ALL_REVIEWS.url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="google-reviews-all"
                className="float absolute -bottom-5 start-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-2xl"
              >
                <StarIcon width={20} height={20} className="text-[#fbbc04]" />
                <span className="font-home text-sm font-semibold">{c.reviewsLine(ALL_REVIEWS.count)}</span>
              </a>
            </div>
            <div className="order-1 lg:order-2">
              <Heading id="partner-title" eyebrow={c.partnerEyebrow} title={c.partnerTitle} intro={c.partnerIntro} />
              <div className="grid gap-4">
                {c.pillars.map((p, i) => (
                  <Link
                    key={p.title}
                    href={servicePath(locale, p.href)}
                    className="group reveal card-lift flex items-start gap-5 rounded-3xl border border-black/5 bg-paper p-6"
                  >
                    <span className={`grid size-14 shrink-0 place-items-center rounded-2xl text-white ${PILLAR_COLORS[i]}`}>
                      <ServiceIcon slug={PILLAR_ICONS[i]} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold">{p.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-charcoal">{p.body}</p>
                    </div>
                    <ArrowIcon className={`ms-auto mt-1 shrink-0 text-charcoal/40 transition group-hover:text-ink ${flip}`} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Wrap>

        {/* Battery check */}
        <Wrap id="battery-check" label="battery-title" className="mesh-dark on-dark text-white">
          <Heading dark id="battery-title" eyebrow={c.batteryEyebrow} title={c.batteryTitle} intro={c.batteryIntro} />
          <BatteryCheck locale={locale} />
        </Wrap>

        <ShieldTeaser locale={locale} />

        {/* iLab approved iPhones */}
        <section aria-labelledby="approved-title" className="overflow-hidden bg-linear-to-br from-[#eef0ff] via-white to-[#e9fbf7] py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
            <div className="reveal">
              <Heading id="approved-title" eyebrow={c.approvedEyebrow} title={c.approvedTitle} intro={c.approvedBody} />
              <ul className="-mt-4 space-y-3">
                {c.approvedPoints.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-lg">
                    <span className="grid size-7 place-items-center rounded-full bg-linear-to-br from-indigo-500 to-teal-500 text-white">
                      <CheckIcon width={14} height={14} strokeWidth={3} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href={localePath(locale, "/ilab-approved-phone-1")}
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-black"
              >
                {c.approvedCta}
                <ArrowIcon width={16} height={16} className={flip} />
              </Link>
            </div>
            <div>
              <div className="relative">
                <div aria-hidden className="glow pointer-events-none absolute inset-8 rounded-full bg-indigo-300/40 blur-3xl" />
                <div className="float relative">
                  <Photo name="warranty" locale={locale} className="max-w-sm" />
                </div>
              </div>
              <div className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-3 md:gap-4">
                {["/images/badge-approved.png", "/images/badge-shield.png", "/images/badge-service.jpg"].map((src, i) => (
                  <div key={src} className="reveal-zoom relative aspect-square overflow-hidden rounded-3xl bg-white shadow-lg">
                    <Image src={src} alt={c.badges[i]} fill sizes="(min-width:1024px) 150px, 30vw" className="scale-[1.45] object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <Wrap label="how-title" className="bg-white">
          <Heading id="how-title" eyebrow={c.howEyebrow} title={c.howTitle} intro={c.howIntro} />
          <ol className="grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <li key={s.t} className="reveal card-lift overflow-hidden rounded-[2rem] border border-black/5 bg-paper">
                <div className="relative aspect-[4/3]">
                  <Img k={s.img} locale={locale} sizes="(min-width:768px) 400px, 92vw" />
                  <span
                    className={`font-home absolute start-5 top-5 grid size-12 place-items-center rounded-2xl bg-linear-to-br text-xl font-bold text-white shadow-lg ${STEP_COLORS[i]}`}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold">{s.t}</h3>
                  <p className="mt-3 leading-relaxed text-charcoal">{s.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>

        <GoogleReviews locale={locale} />

        {/* Fast quote */}
        <section aria-labelledby="quote-title" className="mesh-light py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-5">
            <Heading center id="quote-title" eyebrow={c.fastQuote} title={c.fastTitle} />
            <RepairFinder locale={locale} />
          </div>
        </section>

        {/* SEO body copy */}
        <Wrap label="about-title" className="bg-white">
          <Heading id="about-title" eyebrow={c.aboutEyebrow} title={c.aboutTitle} />
          <div className="grid gap-5 md:grid-cols-2">
            {c.about.map((a, i) => (
              <article
                key={a.h}
                className={`reveal rounded-[2rem] border border-black/5 p-8 md:p-10 ${
                  ["bg-indigo-50/60", "bg-teal-50/60", "bg-amber-50/60", "bg-sky-50/60"][i]
                }`}
              >
                <h3 className="text-2xl font-bold md:text-3xl">{a.h}</h3>
                <p className="mt-4 leading-relaxed text-charcoal">{a.p}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {(a.links.length
                    ? a.links.map((s) => ({ href: servicePath(locale, s), label: getServicePage(s)!.text[locale].nav }))
                    : branches.map((b) => ({ href: localePath(locale, `/locations/${b.id}`), label: b.area }))
                  ).map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:shadow-md"
                      >
                        {l.label}
                        <ArrowIcon width={14} height={14} className={flip} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="reveal mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-charcoal">{c.aboutClose}</p>
        </Wrap>

        {/* Locations */}
        <Wrap id="locations" label="loc-title" className="mesh-light">
          <Heading id="loc-title" eyebrow={c.locEyebrow} title={c.locTitle} intro={c.locIntro} />
          <div className="grid gap-5 md:grid-cols-3">
            {branches.map((b) => (
              <BranchCard key={b.id} branch={b} locale={locale} />
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {getOtherLocations(locale).map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-3xl border border-black/5 bg-white p-6 transition hover:shadow-lg"
              >
                <span>
                  <span className="font-home block text-lg font-semibold">{l.name}</span>
                  <span className="text-sm text-charcoal">{l.detail}</span>
                </span>
                <ArrowIcon className={flip} />
              </a>
            ))}
          </div>
        </Wrap>

        {/* FAQ */}
        <Wrap id="faq" label="faq-title" className="bg-white">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Heading id="faq-title" eyebrow={c.faqEyebrow} title={c.faqTitle} />
            <Faq locale={locale} />
          </div>
        </Wrap>

        {/* Final CTA */}
        <section className="mesh-dark on-dark py-24 text-center text-white md:py-32">
          <div className="reveal mx-auto max-w-3xl px-5">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 to-teal-400 shadow-lg shadow-indigo-500/30">
              <ShieldIcon width={28} height={28} />
            </span>
            <h2 className="mt-7 text-4xl font-bold leading-[1.05] md:text-6xl">
              {c.ctaTitle[0]} <span className="serif-accent text-teal-300">{c.ctaTitle[1]}</span>
            </h2>
            <p className="mt-5 text-lg text-white/70">{c.ctaBody}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={waLink(t.waBook)}
                data-track="final-cta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-7 py-4 text-sm font-semibold text-black shadow-lg shadow-wa/25 transition hover:brightness-110"
              >
                <WhatsAppIcon width={18} height={18} />
                {c.ctaWa}
              </a>
              <a
                href={`tel:${SITE.phone.tel}`}
                data-track="final-cta"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
              >
                <PhoneIcon width={18} height={18} />
                {c.ctaCall} <bdi {...LTR}>{SITE.phone.display}</bdi>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

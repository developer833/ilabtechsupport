import Image from "next/image";
import Link from "next/link";
import { BranchCard } from "@/components/branch-card";
import { GoogleReviews } from "@/components/google-reviews";
import { ArrowIcon, PhoneIcon, PlusIcon, ShieldIcon, StarIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Photo } from "@/components/photo";
import { ServiceIcon } from "@/components/service-icons";
import { ShieldPrice } from "@/components/shield-price";
import { getBranches } from "@/lib/content";
import { LTR, localePath, UI, type Locale } from "@/lib/i18n";
import { ALL_REVIEWS } from "@/lib/reviews";
import { ORG_ID, breadcrumbSchema, buildMetadata, graph, webPageSchema } from "@/lib/seo";
import { SERVICE_IMAGES } from "@/lib/services/images";
import { SHIELD, SHIELD_COVER, shieldPrice } from "@/lib/shield";
import { SITE, SITE_URL } from "@/lib/site";
import warrantyPhoto from "@/public/images/photos/iphone-warranty-card.jpg";

const flip = "rtl:-scale-x-100";
const HERO_BG = {
  backgroundColor: "#03241c",
  backgroundImage:
    "radial-gradient(48rem 30rem at 85% 0%, rgb(52 211 153 / 0.35), transparent 70%), radial-gradient(30rem 22rem at 0% 100%, rgb(45 212 191 / 0.18), transparent 70%), radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px), linear-gradient(140deg, #03241c 0%, #065f46 100%)",
  backgroundSize: "100% 100%, 100% 100%, 22px 22px, 100% 100%",
};

const COPY = {
  en: {
    title: `iLab Shield | 1-Year Phone Protection in Bahrain, BD ${SHIELD.price}`,
    desc: `iLab Shield is a 1-year complete warranty for your phone: screen breakage, accidental and liquid damage, faults and battery. BD ${SHIELD.price} at iLab Bahrain.`,
    crumbServices: "Services",
    crumb: "iLab Shield",
    eyebrow: "iLab Shield · 1-year complete warranty",
    h1: "iLab Shield: a full year of complete protection for your phone.",
    intro: `Cracked screens, drops, spills, faults and tired batteries: iLab Shield covers them for a full year, for BD ${SHIELD.price}. Repaired by our own technicians at any of our three Bahrain branches.`,
    reviews: (n: number) => `${n} Google reviews`,
    coverEyebrow: "What's covered",
    coverTitle: "Complete cover for the things that actually go wrong.",
    stepsEyebrow: "How it works",
    stepsTitle: "Protected in three simple steps.",
    steps: [
      { t: "Add iLab Shield", b: `Get it at any iLab branch or ask us on WhatsApp. It's BD ${SHIELD.price}, and it's already included with every iLab approved iPhone.` },
      { t: "Something happens", b: "A cracked screen, a drop, a spill, a fault or a weak battery: bring your phone to any of our three branches." },
      { t: "We fix it", b: `Our technicians repair your phone under your Shield. Your plan includes ${SHIELD.claims} claim during its ${SHIELD.months} months.` },
    ],
    detailsTitle: "iLab Shield at a glance",
    details: [
      ["Price", `BD ${SHIELD.price}`],
      ["Cover period", `${SHIELD.months} months`],
      ["Claims", `${SHIELD.claims} claim`],
      ["Covers", "Screen breakage, accidental damage, liquid damage, faults & battery"],
      ["With iLab approved iPhones", "Included at no extra cost"],
      ["Where", "Dana Mall, Seef · Exhibition Avenue, Hoora · Umm Al Hassam"],
    ],
    terms: "One claim during the 12-month cover. Our team explains the full terms when you get iLab Shield.",
    faqTitle: "iLab Shield questions",
    faq: [
      { q: "What is iLab Shield?", a: "iLab Shield is a one-year complete warranty from iLab Tech Support. It covers screen breakage, accidental damage, liquid damage, and hardware faults and battery problems." },
      { q: "How much does iLab Shield cost?", a: `iLab Shield costs BD ${SHIELD.price} for 12 months of cover. It's included at no extra cost with every iLab approved iPhone.` },
      { q: "How many claims can I make?", a: "Your iLab Shield includes one claim during its 12-month cover period." },
      { q: "Is iLab Shield included with iLab approved iPhones?", a: "Yes. Every iLab approved iPhone comes with the iLab Shield protection package." },
      { q: "How do I make a claim?", a: "Bring your phone to any iLab branch: Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam in Manama. You can also message us on WhatsApp first." },
      { q: "Where can I get iLab Shield?", a: "At any of our three Bahrain branches. Message us on WhatsApp and our team will help you get started." },
    ],
    visitTitle: "Get iLab Shield at any branch",
    approvedLink: "See iLab approved iPhones",
    call: "Call",
    serviceType: "Phone protection plan",
  },
  ar: {
    title: `iLab Shield | حماية الهاتف لمدة سنة في البحرين بـ${SHIELD.price} د.ب`,
    desc: `iLab Shield ضمان شامل لمدة سنة لهاتفك: كسر الشاشة والأضرار العرضية وأضرار السوائل والأعطال والبطارية، بـ${SHIELD.price} ديناراً بحرينياً لدى iLab في البحرين.`,
    crumbServices: "الخدمات",
    crumb: "iLab Shield",
    eyebrow: "iLab Shield · ضمان شامل لمدة سنة",
    h1: "iLab Shield: سنة كاملة من الحماية الشاملة لهاتفك.",
    intro: `الشاشات المكسورة والسقوط والانسكاب والأعطال والبطاريات الضعيفة: يغطيها iLab Shield لسنة كاملة مقابل ${SHIELD.price} ديناراً بحرينياً، ويصلحها فنيونا في أي من فروعنا الثلاثة في البحرين.`,
    reviews: (n: number) => `${n} تقييماً على Google`,
    coverEyebrow: "ما الذي يشمله",
    coverTitle: "تغطية شاملة لما يتعطل فعلاً.",
    stepsEyebrow: "كيف يعمل",
    stepsTitle: "حماية في ثلاث خطوات بسيطة.",
    steps: [
      { t: "أضف iLab Shield", b: `احصل عليه في أي فرع لـ iLab أو اسألنا عبر واتساب. سعره ${SHIELD.price} ديناراً بحرينياً، وهو مشمول مسبقاً مع كل iPhone معتمد من iLab.` },
      { t: "يحدث شيء ما", b: "شاشة متشققة أو سقوط أو انسكاب أو عطل أو بطارية ضعيفة: أحضر هاتفك إلى أي من فروعنا الثلاثة." },
      { t: "نصلحه لك", b: "يصلح فنيونا هاتفك ضمن تغطية iLab Shield. وتشمل الباقة مطالبة واحدة خلال مدتها البالغة 12 شهراً." },
    ],
    detailsTitle: "iLab Shield في لمحة",
    details: [
      ["السعر", `${SHIELD.price} د.ب`],
      ["مدة التغطية", "12 شهراً"],
      ["المطالبات", "مطالبة واحدة"],
      ["يشمل", "كسر الشاشة والأضرار العرضية وأضرار السوائل والأعطال والبطارية"],
      ["مع هواتف iPhone المعتمدة من iLab", "مشمول دون تكلفة إضافية"],
      ["الفروع", "دانة مول، السيف · شارع المعارض، الحورة · أم الحصم"],
    ],
    terms: "مطالبة واحدة خلال فترة التغطية البالغة 12 شهراً. يشرح لك فريقنا الشروط كاملة عند حصولك على iLab Shield.",
    faqTitle: "أسئلة حول iLab Shield",
    faq: [
      { q: "ما هو iLab Shield؟", a: "iLab Shield ضمان شامل لمدة سنة من iLab Tech Support، يغطي كسر الشاشة والأضرار العرضية وأضرار السوائل وأعطال القطع الداخلية ومشاكل البطارية." },
      { q: "كم سعر iLab Shield؟", a: `سعر iLab Shield ${SHIELD.price} ديناراً بحرينياً لتغطية مدتها 12 شهراً، وهو مشمول دون تكلفة إضافية مع كل iPhone معتمد من iLab.` },
      { q: "كم مطالبة يمكنني تقديمها؟", a: "يشمل iLab Shield مطالبة واحدة خلال فترة التغطية البالغة 12 شهراً." },
      { q: "هل iLab Shield مشمول مع هواتف iPhone المعتمدة من iLab؟", a: "نعم. يأتي كل iPhone معتمد من iLab مع باقة الحماية iLab Shield." },
      { q: "كيف أقدّم مطالبة؟", a: "أحضر هاتفك إلى أي فرع لـ iLab: دانة مول في السيف أو شارع المعارض في الحورة أو أم الحصم في المنامة، ويمكنك مراسلتنا عبر واتساب أولاً." },
      { q: "أين أحصل على iLab Shield؟", a: "في أي من فروعنا الثلاثة في البحرين. راسلنا عبر واتساب وسيساعدك فريقنا على البدء." },
    ],
    visitTitle: "احصل على iLab Shield في أي فرع",
    approvedLink: "اعرض هواتف iPhone المعتمدة من iLab",
    call: "اتصل",
    serviceType: "باقة حماية للهاتف",
  },
} as const;

export const shieldMetadata = (locale: Locale) =>
  buildMetadata({
    title: COPY[locale].title,
    description: COPY[locale].desc,
    path: SHIELD.path,
    locale,
    image: { url: warrantyPhoto.src, width: warrantyPhoto.width, height: warrantyPhoto.height, alt: COPY[locale].crumb },
  });

export function ShieldPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const t = UI[locale];
  const path = localePath(locale, SHIELD.path);
  const url = `${SITE_URL}${path}`;

  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema(c.title, c.desc, path, locale), dateModified: SHIELD.updated },
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: "iLab Shield",
            serviceType: c.serviceType,
            description: c.desc,
            url,
            image: `${SITE_URL}/images/badge-shield.png`,
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: locale === "ar" ? "البحرين" : "Bahrain" },
            offers: {
              "@type": "Offer",
              price: String(SHIELD.price),
              priceCurrency: SHIELD.currency,
              url,
              seller: { "@id": ORG_ID },
            },
          },
          {
            "@type": "FAQPage",
            inLanguage: locale,
            mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          breadcrumbSchema([
            { name: t.home, path: localePath(locale, "/") },
            { name: c.crumbServices, path: localePath(locale, "/services") },
            { name: c.crumb, path },
          ]),
        )}
      />

      {/* Hero */}
      <section style={HERO_BG} className="on-dark overflow-hidden pb-20 pt-28 text-white md:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                <li className="flex items-center gap-2">
                  <Link href={localePath(locale, "/")} className="hover:text-white">{t.home}</Link>
                  <span aria-hidden>/</span>
                </li>
                <li className="flex items-center gap-2">
                  <Link href={localePath(locale, "/services")} className="hover:text-white">{c.crumbServices}</Link>
                  <span aria-hidden>/</span>
                </li>
                <li><span aria-current="page" className="text-white">{c.crumb}</span></li>
              </ol>
            </nav>
            <div className="animate-rise mt-8 flex items-center gap-4">
              <span className="relative size-16 overflow-hidden rounded-2xl bg-white shadow-lg">
                <Image src="/images/badge-shield.png" alt="" fill sizes="64px" className="scale-[1.45] object-cover" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">{c.eyebrow}</p>
            </div>
            <h1 className="animate-rise mt-6 text-4xl font-semibold leading-[1.08] [animation-delay:100ms] md:text-6xl">
              {c.h1}
            </h1>
            <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:200ms]">{c.intro}</p>
            <div className="animate-rise mt-8 flex flex-wrap items-center gap-4 [animation-delay:300ms]">
              <a
                href={`tel:${SITE.phone.tel}`}
                data-track="shield-hero"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
              >
                <PhoneIcon width={18} height={18} />
                {c.call} <bdi {...LTR}>{SITE.phone.display}</bdi>
              </a>
              <a
                href={ALL_REVIEWS.url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="google-reviews-all"
                className="inline-flex items-center gap-2 text-sm text-white/75 underline-offset-4 hover:text-white hover:underline"
              >
                <StarIcon width={16} height={16} className="text-[#fbbc04]" />
                {c.reviews(ALL_REVIEWS.count)}
              </a>
            </div>
          </div>
          <ShieldPrice locale={locale} dark />
        </div>
      </section>

      {/* Coverage */}
      <section aria-labelledby="cover-title" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <header className="reveal mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">{c.coverEyebrow}</p>
            <h2 id="cover-title" className="mt-3 text-3xl font-semibold md:text-5xl">{c.coverTitle}</h2>
          </header>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SHIELD_COVER[locale].map((x) => {
              const img = SERVICE_IMAGES[x.img];
              return (
                <li key={x.title} className="reveal card-lift overflow-hidden rounded-[2rem] border border-black/5 bg-paper">
                  <div className="relative aspect-[4/3]">
                    <Image src={img.src} alt={img.alt[locale]} fill placeholder="blur" sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 92vw" className="object-cover" />
                    <span className="absolute start-4 top-4 grid size-11 place-items-center rounded-2xl bg-emerald-500 text-white shadow-lg">
                      <ServiceIcon slug={x.icon} />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{x.title}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal">{x.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Steps + details */}
      <section aria-labelledby="steps-title" className="bg-linear-to-br from-emerald-50 via-white to-teal-50 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">{c.stepsEyebrow}</p>
            <h2 id="steps-title" className="mt-3 text-3xl font-semibold md:text-5xl">{c.stepsTitle}</h2>
            <ol className="mt-10 space-y-5">
              {c.steps.map((s, i) => (
                <li key={s.t} className="reveal flex gap-5 rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-500 font-display text-lg font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{s.t}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal">{s.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="relative">
              <div aria-hidden className="glow pointer-events-none absolute inset-10 rounded-full bg-emerald-300/40 blur-3xl" />
              <div className="float relative">
                <Photo name="warranty" locale={locale} className="max-w-xs" />
              </div>
            </div>
            <div className="mt-10 overflow-hidden rounded-3xl border border-black/5 bg-white">
              <h2 className="border-b border-black/5 px-6 py-5 text-xl font-semibold">{c.detailsTitle}</h2>
              <dl className="divide-y divide-black/5">
                {c.details.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 px-6 py-4">
                    <dt className="text-sm text-charcoal">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-4 text-sm text-charcoal">{c.terms}</p>
            <Link
              href={localePath(locale, "/ilab-approved-phone-1")}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline"
            >
              {c.approvedLink}
              <ArrowIcon width={16} height={16} className={flip} />
            </Link>
          </div>
        </div>
      </section>

      <GoogleReviews locale={locale} />

      {/* FAQ */}
      <section aria-labelledby="shield-faq" className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <h2 id="shield-faq" className="mb-10 text-3xl font-semibold md:text-5xl">{c.faqTitle}</h2>
          <div className="divide-y divide-black/10 rounded-3xl border border-black/5 bg-white">
            {c.faq.map((f) => (
              <details key={f.q} className="group px-6 py-5 md:px-8">
                <summary className="flex cursor-pointer items-center justify-between gap-6 font-display text-base font-medium md:text-lg">
                  {f.q}
                  <PlusIcon className="shrink-0 transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Branches */}
      <section aria-labelledby="shield-visit" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="shield-visit" className="mb-10 text-3xl font-semibold md:text-5xl">{c.visitTitle}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {getBranches(locale).map((b) => (
              <BranchCard key={b.id} branch={b} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------ home page teaser --------------------------- */

const TEASER = {
  en: {
    eyebrow: "iLab Shield",
    title: ["One year,", "fully covered."] as const,
    body: `iLab Shield is our 1-year complete warranty: screen breakage, accidental damage, liquid damage, faults and battery, all for BD ${SHIELD.price}. Already included with every iLab approved iPhone.`,
    from: "1-year complete warranty",
    cta: "Explore iLab Shield",
  },
  ar: {
    eyebrow: "iLab Shield",
    title: ["سنة كاملة،", "بتغطية شاملة."] as const,
    body: `iLab Shield ضماننا الشامل لمدة سنة: كسر الشاشة والأضرار العرضية وأضرار السوائل والأعطال والبطارية، كلها مقابل ${SHIELD.price} ديناراً بحرينياً، وهو مشمول مسبقاً مع كل iPhone معتمد من iLab.`,
    from: "ضمان شامل لمدة سنة",
    cta: "اكتشف iLab Shield",
  },
} as const;

/** Home page section (styled by .home-v2 headings). */
export function ShieldTeaser({ locale }: { locale: Locale }) {
  const c = TEASER[locale];
  return (
    <section aria-labelledby="shield-teaser" style={HERO_BG} className="on-dark overflow-hidden py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
            <ShieldIcon width={14} height={14} />
            {c.eyebrow}
          </p>
          <h2 id="shield-teaser" className="mt-4 text-4xl font-bold leading-[1.05] md:text-6xl">
            {c.title[0]} <span className="serif-accent text-emerald-300">{c.title[1]}</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{c.body}</p>
          <ul className="mt-8 grid max-w-xl grid-cols-2 gap-3">
            {SHIELD_COVER[locale].map((x) => (
              <li key={x.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-400 text-emerald-950">
                  <ServiceIcon slug={x.icon} />
                </span>
                <span className="text-sm font-medium">{x.title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href={localePath(locale, SHIELD.path)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink transition hover:bg-white/90"
            >
              {c.cta}
              <ArrowIcon width={16} height={16} className={flip} />
            </Link>
            <p>
              <span className="font-home block text-4xl font-bold">
                <bdi>{shieldPrice(locale)}</bdi>
              </span>
              <span className="text-sm text-white/60">{c.from}</span>
            </p>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden className="glow pointer-events-none absolute inset-8 rounded-full bg-emerald-300/30 blur-3xl" />
          <div className="float relative">
            <Photo name="showcase" locale={locale} className="max-w-sm" />
          </div>
          <span className="absolute bottom-6 start-2 hidden size-24 overflow-hidden rounded-3xl bg-white shadow-2xl sm:block md:start-10">
            <Image src="/images/badge-shield.png" alt="" fill sizes="96px" className="scale-[1.45] object-cover" />
          </span>
        </div>
      </div>
    </section>
  );
}

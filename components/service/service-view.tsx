import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BranchCard } from "@/components/branch-card";
import { ArrowIcon, CheckIcon, PhoneIcon, PlusIcon, StarIcon, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ReviewCarousel } from "@/components/review-carousel";
import { getBranches } from "@/lib/content";
import { LTR, localePath, UI, type Locale } from "@/lib/i18n";
import { ALL_REVIEWS, type Review } from "@/lib/reviews";
import {
  childPages,
  getServicePage,
  HUB_PAGES,
  reviewsFor,
  SERVICE_PAGES,
  type ServicePage,
} from "@/lib/services";
import { BRANDS, themeVars } from "@/lib/services/brands";
import { SERVICE_IMAGES } from "@/lib/services/images";
import type { BrandId, Faq, ImageKey } from "@/lib/services/types";
import { ORG_ID, breadcrumbSchema, buildMetadata, graph, webPageSchema } from "@/lib/seo";
import { SITE, SITE_URL, waLink } from "@/lib/site";
import { ShieldTeaser } from "@/components/pages/shield";
import { ServiceQuote } from "./service-quote";
import { SymptomChecker } from "./symptom-checker";

const flip = "rtl:-scale-x-100";

const L = {
  en: {
    services: "Services",
    checkEyebrow: "Quick check",
    checkTitle: (d: string) => `What's going on with your ${d}?`,
    checkIntro: "Tap the closest match to see the likely cause and what to do next.",
    chooseEyebrow: "Repairs",
    chooseTitle: (d: string) => `Choose your ${d} repair`,
    reviewsEyebrow: "Google reviews",
    reviewsTitle: "Customers who trusted us with their devices.",
    reviewsNote: "",
    reviewCount: (n: number, area: string) => `Read all ${n} Google reviews for our ${area} branch`,
    heroReviews: (n: number) => `${n} Google reviews`,
    stars: (n: number) => `${n} out of 5 stars`,
    googleReview: "Google review",
    pause: "Pause reviews",
    play: "Play reviews",
    stepsEyebrow: "How it works",
    stepsTitle: "Three steps from broken to fixed.",
    guideEyebrow: "Good to know",
    quoteEyebrow: "Get a quote",
    quoteTitle: (d: string) => `Tell us about your ${d}.`,
    quoteIntro: "Share the model and the problem, and our team will reply on WhatsApp with next steps.",
    featured: "From a customer on Google",
    faqTitle: "Questions people ask",
    relatedTitle: "You might also need",
    visitTitle: "Visit an iLab service center",
    visitIntro: "Walk in to any branch, or message us first so we know what you're bringing.",
    book: "Book on WhatsApp",
    call: "Call",
    wa: (d: string, issue: string) => `Hi iLab, I need help with my ${d}: ${issue}`,
    view: "View",
    country: "Bahrain",
    trademark:
      "iPhone, iPad, MacBook and AirPods are trademarks of Apple Inc. Samsung, Galaxy, Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and PlayStation are trademarks of their respective owners. Brand names are used only to describe the devices we repair.",
  },
  ar: {
    services: "الخدمات",
    checkEyebrow: "فحص سريع",
    checkTitle: (d: string) => `ما مشكلة جهاز ${d} لديك؟`,
    checkIntro: "اختر الأقرب لما تلاحظه لترى السبب المحتمل وما الذي تفعله بعد ذلك.",
    chooseEyebrow: "الإصلاحات",
    chooseTitle: (d: string) => `اختر إصلاح ${d} الذي تحتاجه`,
    reviewsEyebrow: "تقييمات Google",
    reviewsTitle: "عملاء وثقوا بنا في إصلاح أجهزتهم.",
    reviewsNote: "التقييمات معروضة كما كتبها أصحابها على Google.",
    reviewCount: (n: number, area: string) => `اقرأ جميع تقييمات Google لفرع ${area} (${n})`,
    heroReviews: (n: number) => `${n} تقييماً على Google`,
    stars: (n: number) => `${n} من 5 نجوم`,
    googleReview: "تقييم على Google",
    pause: "إيقاف التقييمات مؤقتاً",
    play: "تشغيل التقييمات",
    stepsEyebrow: "كيف نعمل",
    stepsTitle: "ثلاث خطوات من العطل إلى الإصلاح.",
    guideEyebrow: "معلومات مفيدة",
    quoteEyebrow: "اطلب عرض سعر",
    quoteTitle: (d: string) => `أخبرنا عن جهاز ${d} لديك.`,
    quoteIntro: "شاركنا الطراز والمشكلة، وسيرد فريقنا عبر واتساب بالخطوات التالية.",
    featured: "من أحد عملائنا على Google",
    faqTitle: "أسئلة شائعة",
    relatedTitle: "قد تحتاج أيضاً",
    visitTitle: "زر أحد مراكز خدمة iLab",
    visitIntro: "زر أي فرع مباشرة، أو راسلنا أولاً لنعرف ما الجهاز الذي ستحضره.",
    book: "احجز عبر واتساب",
    call: "اتصل",
    wa: (d: string, issue: string) => `مرحباً iLab، أحتاج مساعدة في جهاز ${d}: ${issue}`,
    view: "عرض",
    country: "البحرين",
    trademark:
      "iPhone وiPad وMacBook وAirPods علامات تجارية لشركة Apple Inc. وسامسونج وGalaxy وGoogle Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وPlayStation علامات تجارية لأصحابها. تُستخدم أسماء العلامات التجارية هنا فقط لوصف الأجهزة التي نصلحها.",
  },
} as const;

/* --------------------------------- helpers -------------------------------- */

const abs = (path: string) => `${SITE_URL}${path}`;
const servicePath = (locale: Locale, slug: string) => localePath(locale, `/services/${slug}`);

function Photo({
  k,
  locale,
  sizes,
  priority,
  className = "",
}: {
  k: ImageKey;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const p = SERVICE_IMAGES[k];
  return (
    <Image
      src={p.src}
      alt={p.alt[locale]}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className={`object-cover ${className}`}
    />
  );
}

function themeStyle(brand: BrandId) {
  return themeVars(brand) as CSSProperties;
}

function SectionHead({
  eyebrow,
  title,
  intro,
  dark,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <header className="reveal mb-10 max-w-2xl md:mb-12">
      {eyebrow && (
        <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-white/60" : "text-charcoal/70"}`}>
          <span aria-hidden className="h-px w-6 bg-(--svc-accent)" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-3 text-3xl font-semibold md:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-charcoal"}`}>{intro}</p>
      )}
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

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} width={16} height={16} className={i <= n ? "text-[#fbbc04]" : "text-black/15"} />
      ))}
    </div>
  );
}

function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-black/10 rounded-3xl border border-black/5 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 md:px-8">
          <summary className="flex cursor-pointer items-center justify-between gap-6 font-display text-base font-medium md:text-lg">
            {f.q}
            <PlusIcon className="shrink-0 transition group-open:rotate-45" />
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function ReviewCountLink({ locale, light, className = "" }: { locale: Locale; light?: boolean; className?: string }) {
  const area = getBranches(locale).find((b) => b.id === ALL_REVIEWS.branchId)?.area ?? "";
  const colors = light ? "bg-white text-ink hover:bg-white/90" : "bg-ink text-white hover:bg-black";
  return (
    <a
      href={ALL_REVIEWS.url}
      data-track="google-reviews-all"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${colors} ${className}`}
    >
      <StarIcon width={16} height={16} className="shrink-0 text-[#fbbc04]" />
      {L[locale].reviewCount(ALL_REVIEWS.count, area)}
      <ArrowIcon width={16} height={16} className={`shrink-0 ${flip}`} />
    </a>
  );
}

function ReviewsSection({ locale, reviews }: { locale: Locale; reviews: Review[] }) {
  const l = L[locale];
  const branches = getBranches(locale);
  if (!reviews.length) return null;
  return (
    <Wrap className="bg-white" label="svc-reviews-title">
      <SectionHead id="svc-reviews-title" eyebrow={l.reviewsEyebrow} title={l.reviewsTitle} intro={l.reviewsNote || undefined} />
      <ReviewCarousel label={l.reviewsEyebrow} pauseLabel={l.pause} playLabel={l.play}>
        {reviews.map((r) => (
          <li
            key={`${r.author}-${r.text.slice(0, 24)}`}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-black/5 bg-(--svc-soft) p-7 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
          >
            <Stars n={r.rating} label={l.stars(r.rating)} />
            <blockquote dir="auto" className="mt-4 grow whitespace-pre-line leading-relaxed text-charcoal">
              {r.text}
            </blockquote>
            <p dir="auto" className="mt-6 font-display font-semibold">
              {r.author}
            </p>
            <p className="text-sm text-charcoal/70">
              {l.googleReview} · {branches.find((b) => b.id === r.branchId)?.area}
            </p>
          </li>
        ))}
      </ReviewCarousel>
      <div className="mt-8 text-center">
        <ReviewCountLink locale={locale} />
      </div>
    </Wrap>
  );
}

function Branches({ locale }: { locale: Locale }) {
  const l = L[locale];
  return (
    <Wrap label="svc-visit-title">
      <SectionHead id="svc-visit-title" title={l.visitTitle} intro={l.visitIntro} />
      <div className="grid gap-5 md:grid-cols-3">
        {getBranches(locale).map((b) => (
          <BranchCard key={b.id} branch={b} locale={locale} />
        ))}
      </div>
      <p className="mt-16 max-w-4xl text-xs leading-relaxed text-charcoal/60">{l.trademark}</p>
    </Wrap>
  );
}

/** Image card linking to a service page; themed with that page's brand. */
function ServiceCard({ page, locale, sizes }: { page: ServicePage; locale: Locale; sizes: string }) {
  const c = page.text[locale];
  return (
    <Link
      href={servicePath(locale, page.slug)}
      style={themeStyle(page.brand)}
      className="group card-lift relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <Photo k={page.image} locale={locale} sizes={sizes} className="transition duration-700 ease-out group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-(--svc-from)/70 via-transparent to-transparent" />
      </div>
      <div className="flex grow flex-col p-6">
        <h3 className="text-lg font-semibold">{c.nav}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal">{c.intro}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold">
          {L[locale].view}
          <ArrowIcon width={16} height={16} className={`transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${flip}`} />
        </span>
      </div>
    </Link>
  );
}

/* ------------------------------- service page ------------------------------ */

export const serviceStaticParams = () => SERVICE_PAGES.map((p) => ({ slug: p.slug }));

export function serviceMetadata(locale: Locale, slug: string) {
  const page = getServicePage(slug);
  if (!page) return {};
  const c = page.text[locale];
  const img = SERVICE_IMAGES[page.image];
  return buildMetadata({
    title: c.title,
    description: c.desc,
    path: `/services/${slug}`,
    locale,
    image: { url: img.src.src, width: img.src.width, height: img.src.height, alt: img.alt[locale] },
  });
}

export function ServiceView({ locale, slug }: { locale: Locale; slug: string }) {
  const page = getServicePage(slug)!;
  const c = page.text[locale];
  const l = L[locale];
  const t = UI[locale];
  const path = servicePath(locale, slug);
  const parent = page.parent ? getServicePage(page.parent) : undefined;
  const children = page.kind === "hub" ? childPages(slug) : [];
  const related = page.related.map((r) => getServicePage(r)).filter((x): x is ServicePage => Boolean(x));
  const reviews = reviewsFor(page);
  const img = SERVICE_IMAGES[page.image];
  const imgUrl = abs(img.src.src);
  const guideImages: ImageKey[] = page.guideImages ?? [
    "repair-bench",
    "repair-tools",
    parent?.image ?? children[0]?.image ?? "repair-bench",
  ];

  const crumbs = [
    { name: t.home, path: localePath(locale, "/") },
    { name: l.services, path: localePath(locale, "/services") },
    ...(parent ? [{ name: parent.text[locale].nav, path: servicePath(locale, parent.slug) }] : []),
    { name: c.nav, path },
  ];

  return (
    <div style={themeStyle(page.brand)}>
      <JsonLd
        data={graph(
          {
            ...webPageSchema(c.title, c.desc, path, locale),
            dateModified: page.updated,
            primaryImageOfPage: { "@type": "ImageObject", url: imgUrl, width: img.src.width, height: img.src.height },
          },
          {
            "@type": "Service",
            "@id": `${abs(path)}#service`,
            name: c.h1,
            serviceType: c.nav,
            description: c.desc,
            image: imgUrl,
            url: abs(path),
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "Country", name: l.country },
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: abs(path),
              servicePhone: { "@type": "ContactPoint", telephone: SITE.phone.tel, contactType: "customer service" },
            },
            ...(children.length
              ? {
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: c.nav,
                    itemListElement: children.map((ch) => ({
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: ch.text[locale].h1,
                        url: abs(servicePath(locale, ch.slug)),
                      },
                    })),
                  },
                }
              : {}),
          },
          {
            "@type": "FAQPage",
            inLanguage: locale,
            mainEntity: c.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          breadcrumbSchema(crumbs),
        )}
      />

      {/* Hero */}
      <section className="svc-hero on-dark overflow-hidden pb-16 pt-28 text-white md:pb-24 md:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((cr, i) => (
                  <li key={cr.path} className="flex items-center gap-2">
                    {i < crumbs.length - 1 ? (
                      <Link href={cr.path} className="transition hover:text-white">
                        {cr.name}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-white">
                        {cr.name}
                      </span>
                    )}
                    {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="animate-rise mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              <span aria-hidden className="h-px w-8 bg-(var(--svc-accent))" />
              {c.eyebrow}
            </p>
            <h1 className="svc-accent-text animate-rise mt-4 text-4xl font-semibold leading-[1.08] [animation-delay:100ms] md:text-6xl">
              {c.h1}
            </h1>
            <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:200ms]">
              {c.intro}
            </p>
            <ul className="animate-rise mt-7 grid gap-3 [animation-delay:300ms]">
              {c.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-(var(--svc-accent)) text-(var(--svc-on-accent))">
                    <CheckIcon width={14} height={14} strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:400ms] sm:flex-row">
              <a
                href={waLink(l.wa(c.device, c.issue))}
                data-track="service-hero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-7 py-4 text-sm font-semibold text-black shadow-lg shadow-wa/20 transition hover:brightness-110"
              >
                <WhatsAppIcon width={18} height={18} />
                {l.book}
              </a>
              <a
                href={`tel:${SITE.phone.tel}`}
                data-track="service-hero"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
              >
                <PhoneIcon width={18} height={18} />
                {l.call} <bdi {...LTR}>{SITE.phone.display}</bdi>
              </a>
            </div>
            <a
              href={ALL_REVIEWS.url}
              data-track="google-reviews-all"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline"
            >
              <StarIcon width={16} height={16} className="text-[#fbbc04]" />
              {l.heroReviews(ALL_REVIEWS.count)}
            </a>
          </div>

          <div className="relative">
            <div aria-hidden className="glow pointer-events-none absolute -inset-6 rounded-full bg-[rgb(var(--svc-glow)/0.25)] blur-3xl" />
            <figure className="reveal-zoom photo-frame relative aspect-4/3 overflow-hidden rounded-4x1 border border-white/10 lg:aspect-5/6">
              <Photo k={page.image} locale={locale} priority sizes="(min-width:1024px) 560px, 92vw" />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
            </figure>
            {reviews[0] && (
              <div className="absolute -bottom-6 inset-s-4 inset-e-4 hidden rounded-2xl border border-black/5 bg-white/95 p-5 text-ink shadow-2xl backdrop-blur md:block lg:-inset-s-8 lg:inset-e-auto lg:max-w-xs">
                <Stars n={reviews[0].rating} label={l.stars(reviews[0].rating)} />
                <p dir="auto" className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal">
                  {reviews[0].text}
                </p>
                <p dir="auto" className="mt-2 text-xs font-semibold">
                  {reviews[0].author} · {l.googleReview}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Symptom checker */}
      <Wrap className="bg-(var(--svc-soft))" label="svc-check-title">
        <SectionHead id="svc-check-title" eyebrow={l.checkEyebrow} title={l.checkTitle(c.device)} intro={l.checkIntro} />
        <SymptomChecker locale={locale} slug={slug} symptoms={c.symptoms} device={c.device} issue={c.issue} />
      </Wrap>

      {/* Hub: pick a repair */}
      {children.length > 0 && (
        <Wrap label="svc-choose-title">
          <SectionHead id="svc-choose-title" eyebrow={l.chooseEyebrow} title={l.chooseTitle(c.device)} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((ch) => (
              <li key={ch.slug} className="reveal">
                <ServiceCard page={ch} locale={locale} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 92vw" />
              </li>
            ))}
          </ul>
        </Wrap>
      )}

      <ReviewsSection locale={locale} reviews={reviews} />

      {/* Steps */}
      <Wrap label="svc-steps-title">
        <SectionHead id="svc-steps-title" eyebrow={l.stepsEyebrow} title={l.stepsTitle} />
        <ol className="grid gap-5 md:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s.title} className="reveal card-lift relative overflow-hidden rounded-3xl border border-black/5 bg-white p-8">
              <span aria-hidden className="absolute -inset-e-2 -top-6 font-display text-[7rem] font-bold leading-none text-(var(--svc-soft))">
                {i + 1}
              </span>
              <span className="relative grid size-11 place-items-center rounded-2xl bg-ink font-display font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="relative mt-3 leading-relaxed text-charcoal">{s.body}</p>
            </li>
          ))}
        </ol>
      </Wrap>

      {/* Guide */}
      <section aria-label={l.guideEyebrow} className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-20 px-5 md:gap-28">
          {c.guide.map((g, i) => (
            <article key={g.heading} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <figure className={`reveal-zoom photo-frame relative aspect-4/3 overflow-hidden rounded-4x1 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo k={guideImages[i % guideImages.length]} locale={locale} sizes="(min-width:1024px) 600px, 92vw" />
              </figure>
              <div className="reveal">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/70">
                  <span aria-hidden className="h-px w-6 bg-(var(--svc-accent))" />
                  {l.guideEyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{g.heading}</h2>
                {g.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-charcoal">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section id="quote" aria-labelledby="svc-quote-title" className="svc-dark on-dark py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <SectionHead dark id="svc-quote-title" eyebrow={l.quoteEyebrow} title={l.quoteTitle(c.device)} intro={l.quoteIntro} />
            {reviews[1] && (
              <figure className="reveal rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{l.featured}</p>
                <div className="mt-4">
                  <Stars n={reviews[1].rating} label={l.stars(reviews[1].rating)} />
                </div>
                <blockquote dir="auto" className="mt-3 line-clamp-6 whitespace-pre-line leading-relaxed text-white/85">
                  {reviews[1].text}
                </blockquote>
                <figcaption dir="auto" className="mt-4 text-sm font-semibold">
                  {reviews[1].author}
                </figcaption>
              </figure>
            )}
          </div>
          <ServiceQuote
            locale={locale}
            slug={slug}
            device={c.device}
            issue={c.issue}
            symptoms={c.symptoms.map((s) => s.label)}
          />
        </div>
      </section>

      {/* FAQ */}
      <Wrap label="svc-faq-title">
        <SectionHead id="svc-faq-title" title={l.faqTitle} />
        <FaqList items={c.faq} />
      </Wrap>

      {/* Related */}
      <Wrap className="bg-white" label="svc-related-title">
        <SectionHead id="svc-related-title" title={l.relatedTitle} />
        <ul className="grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug} className="reveal">
              <ServiceCard page={r} locale={locale} sizes="(min-width:768px) 400px, 92vw" />
            </li>
          ))}
        </ul>
      </Wrap>

      <Branches locale={locale} />
    </div>
  );
}

/* ------------------------------ services index ----------------------------- */

const INDEX = {
  en: {
    title: "Phone & Device Repair Services in Bahrain | iLab",
    desc: "iPhone, Samsung, Google Pixel, Huawei, Xiaomi and all Android phone repairs, plus iPad, MacBook, AirPods and PlayStation, at 3 iLab branches in Bahrain.",
    eyebrow: "iPhone & Android · Bahrain",
    h1: "Repair services for every phone and device.",
    intro:
      "iPhone or Android, phone, tablet, laptop or console: pick your device to see the repairs we offer, what usually causes the problem, and how to book.",
    phones: "Phones",
    more: "Tablets, laptops & more",
    all: "Every repair page",
  },
  ar: {
    title: "خدمات إصلاح الهواتف والأجهزة في البحرين | iLab",
    desc: "إصلاح iPhone وسامسونج وGoogle Pixel وهواوي وشاومي وجميع هواتف أندرويد، إضافة إلى iPad وMacBook وAirPods وPlayStation في ثلاثة فروع لـ iLab في البحرين.",
    eyebrow: "iPhone وأندرويد · البحرين",
    h1: "خدمات إصلاح لكل هاتف وجهاز.",
    intro:
      "سواء كان iPhone أو أندرويد، هاتفاً أو جهازاً لوحياً أو حاسوباً أو جهاز ألعاب: اختر جهازك لترى الإصلاحات التي نقدمها وأسباب المشكلة الشائعة وطريقة الحجز.",
    phones: "الهواتف",
    more: "الأجهزة اللوحية والحواسيب وغيرها",
    all: "جميع صفحات الإصلاح",
  },
} as const;

export const servicesIndexMetadata = (locale: Locale) =>
  buildMetadata({
    title: INDEX[locale].title,
    description: INDEX[locale].desc,
    path: "/services",
    locale,
  });

export function ServicesIndexView({ locale }: { locale: Locale }) {
  const c = INDEX[locale];
  const l = L[locale];
  const t = UI[locale];
  const path = localePath(locale, "/services");
  const groups = [
    { title: c.phones, hubs: HUB_PAGES.filter((h) => BRANDS[h.brand].group === "phones") },
    { title: c.more, hubs: HUB_PAGES.filter((h) => BRANDS[h.brand].group === "more") },
  ];

  return (
    <div style={themeStyle("iphone")}>
      <JsonLd
        data={graph(
          { ...webPageSchema(c.title, c.desc, path, locale), "@type": "CollectionPage" },
          {
            "@type": "ItemList",
            itemListElement: SERVICE_PAGES.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.text[locale].nav,
              url: abs(servicePath(locale, p.slug)),
            })),
          },
          breadcrumbSchema([
            { name: t.home, path: localePath(locale, "/") },
            { name: l.services, path },
          ]),
        )}
      />
      <section className="on-dark dark-texture bg-[#0b0b0c] pb-16 pt-32 text-white md:pb-20 md:pt-40">
        <div className="mx-auto max-w-7xl px-5">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li className="flex items-center gap-2">
                <Link href={localePath(locale, "/")} className="transition hover:text-white">
                  {t.home}
                </Link>
                <span aria-hidden>/</span>
              </li>
              <li>
                <span aria-current="page" className="text-white">
                  {l.services}
                </span>
              </li>
            </ol>
          </nav>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">{c.eyebrow}</p>
          <h1 className="text-silver-gradient mt-4 max-w-4xl text-4xl font-semibold md:text-6xl">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{c.intro}</p>
          <ReviewCountLink locale={locale} light className="mt-8" />
        </div>
      </section>

      {groups.map((g) => (
        <Wrap key={g.title}>
          <h2 className="mb-10 text-3xl font-semibold md:text-5xl">{g.title}</h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.hubs.map((h) => {
              const kids = childPages(h.slug);
              return (
                <li key={h.slug} className="reveal flex flex-col" style={themeStyle(h.brand)}>
                  <Link
                    href={servicePath(locale, h.slug)}
                    className="group card-lift svc-hero on-dark relative flex flex-col overflow-hidden rounded-3xl text-white"
                  >
                    <div className="relative aspect-16/10 overflow-hidden">
                      <Photo k={h.image} locale={locale} sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 92vw" className="transition duration-700 ease-out group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-(var(--svc-from)]) via-(var(--svc-from))/20 to-transparent" />
                    </div>
                    <div className="relative -mt-12 p-6">
                      <h3 className="text-2xl font-semibold">{BRANDS[h.brand].name[locale]}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">{h.text[locale].intro}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text([var(--svc-accent))">
                        {h.text[locale].nav}
                        <ArrowIcon width={16} height={16} className={`transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${flip}`} />
                      </span>
                    </div>
                  </Link>
                  {kids.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {kids.map((k) => (
                        <li key={k.slug}>
                          <Link
                            href={servicePath(locale, k.slug)}
                            className="inline-block rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm transition hover:border-ink"
                          >
                            {k.text[locale].nav}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </Wrap>
      ))}

      <ShieldTeaser locale={locale} />
      <ReviewsSection locale={locale} reviews={reviewsFor({ brand: "iphone", topic: "general" })} />
      <Branches locale={locale} />
    </div>
  );
}

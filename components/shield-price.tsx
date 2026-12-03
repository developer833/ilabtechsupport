"use client";

import { useState } from "react";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { SHIELD, SHIELD_COVER, shieldPrice } from "@/lib/shield";
import { waLink } from "@/lib/site";

const COPY = {
  en: {
    any: "Your phone",
    approved: "With an iLab approved iPhone",
    included: "Included",
    period: `for ${SHIELD.months} months of cover`,
    approvedNote: "Every iLab approved iPhone comes with iLab Shield at no extra cost.",
    claim: `${SHIELD.claims} claim during the ${SHIELD.months}-month cover`,
    cta: "Get iLab Shield on WhatsApp",
    ctaApproved: "Ask about approved iPhones",
    msg: `Hi iLab, I'd like to get iLab Shield (BD ${SHIELD.price}) for my phone.`,
    msgApproved: "Hi iLab, I'm interested in an iLab approved iPhone with iLab Shield.",
  },
  ar: {
    any: "هاتفك",
    approved: "مع iPhone معتمد من iLab",
    included: "مشمولة",
    period: `لتغطية مدتها ${SHIELD.months} شهراً`,
    approvedNote: "يأتي كل iPhone معتمد من iLab مع iLab Shield دون أي تكلفة إضافية.",
    claim: `مطالبة واحدة خلال فترة التغطية البالغة ${SHIELD.months} شهراً`,
    cta: "احصل على iLab Shield عبر واتساب",
    ctaApproved: "اسأل عن هواتف iPhone المعتمدة",
    msg: `مرحباً iLab، أود الحصول على iLab Shield (${SHIELD.price} د.ب) لهاتفي.`,
    msgApproved: "مرحباً iLab، أنا مهتم بهاتف iPhone معتمد من iLab مع iLab Shield.",
  },
} as const;

/** Price card with a toggle between "your phone" (BD 55) and "approved iPhone" (included). */
export function ShieldPrice({ locale, dark }: { locale: Locale; dark?: boolean }) {
  const c = COPY[locale];
  const [approved, setApproved] = useState(false);
  const tab = (on: boolean) =>
    `flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${on ? "bg-white text-ink shadow" : dark ? "text-white/70 hover:text-white" : "text-charcoal hover:text-ink"}`;

  return (
    <div
      className={`rounded-[2rem] p-6 shadow-2xl md:p-8 ${
        dark ? "border border-white/10 bg-white/10 text-white backdrop-blur" : "border border-black/5 bg-white text-ink"
      }`}
    >
      <div role="group" className={`flex gap-1 rounded-full p-1 ${dark ? "bg-black/30" : "bg-paper"}`}>
        <button type="button" aria-pressed={!approved} onClick={() => setApproved(false)} className={tab(!approved)}>
          {c.any}
        </button>
        <button type="button" aria-pressed={approved} onClick={() => setApproved(true)} className={tab(approved)}>
          {c.approved}
        </button>
      </div>

      <div aria-live="polite" className="mt-7">
        <p className="font-display text-6xl font-bold tracking-tight md:text-7xl">
          {approved ? c.included : <bdi>{shieldPrice(locale)}</bdi>}
        </p>
        <p className={`mt-2 ${dark ? "text-white/70" : "text-charcoal"}`}>{approved ? c.approvedNote : c.period}</p>
      </div>

      <ul className="mt-7 space-y-3">
        {[...SHIELD_COVER[locale].map((x) => x.title), c.claim].map((x) => (
          <li key={x} className="flex items-center gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-400 text-emerald-950">
              <CheckIcon width={14} height={14} strokeWidth={3} />
            </span>
            {x}
          </li>
        ))}
      </ul>

      <a
        href={waLink(approved ? c.msgApproved : c.msg)}
        data-track="shield-price"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-7 py-4 text-sm font-semibold text-black shadow-lg shadow-wa/20 transition hover:brightness-110"
      >
        <WhatsAppIcon width={18} height={18} />
        {approved ? c.ctaApproved : c.cta}
      </a>
    </div>
  );
}

import type { Locale } from "./i18n";

/**
 * iLab Shield: the one source for its price and terms. Confirmed by the owner
 * (2026-12-03): 1-year complete warranty, covers screen breakage,
 * accidental damage, liquid damage, and faults & battery. BD 55; included with
 * every iLab approved iPhone.
 * Copy says "1-year warranty" only; never state a number of claims (owner,
 * 2026-12-04).
 */
export const SHIELD = {
  price: 55,
  currency: "BHD",
  months: 12,
  path: "/ilab-shield",
  updated: "2026-12-04",
} as const;

export function shieldPrice(locale: Locale) {
  return locale === "ar" ? `${SHIELD.price} د.ب` : `BD ${SHIELD.price}`;
}

export const SHIELD_COVER = {
  en: [
    { icon: "screen", img: "iphone-screen", title: "Screen breakage", body: "Cracked, shattered or unresponsive after a fall? Your screen is repaired under your Shield." },
    { icon: "case", img: "iphone-back", title: "Accidental damage", body: "Drops and knocks that damage the back glass, frame, camera or buttons." },
    { icon: "water-damage", img: "water", title: "Liquid damage", body: "Spills, splashes or a dip in the pool. Bring it in and we handle the repair." },
    { icon: "battery", img: "iphone-battery", title: "Faults & battery", body: "Hardware faults and a battery that no longer holds its charge." },
  ],
  ar: [
    { icon: "screen", img: "iphone-screen", title: "كسر الشاشة", body: "شاشة متشققة أو محطمة أو لا تستجيب بعد سقوط؟ نصلحها ضمن تغطية iLab Shield." },
    { icon: "case", img: "iphone-back", title: "الأضرار العرضية", body: "السقوط والصدمات التي تتلف الزجاج الخلفي أو الإطار أو الكاميرا أو الأزرار." },
    { icon: "water-damage", img: "water", title: "أضرار السوائل", body: "انسكاب أو رذاذ أو سقوط في المسبح. أحضر هاتفك ونتولى الإصلاح." },
    { icon: "battery", img: "iphone-battery", title: "الأعطال والبطارية", body: "أعطال القطع الداخلية والبطارية التي لم تعد تحتفظ بشحنها." },
  ],
} as const;

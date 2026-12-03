"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { localePath, type Locale } from "@/lib/i18n";
import { waLink } from "@/lib/site";

type Verdict = "urgent" | "replace" | "check" | "fine";

const COPY = {
  en: {
    capacity: "Battery health (maximum capacity)",
    where: "iPhone: Settings > Battery > Battery Health & Charging. Samsung: the Samsung Members app diagnostics. Other Android brands vary.",
    signs: "Anything else going on?",
    shutdowns: "It shuts down unexpectedly",
    swollen: "The screen or back is lifting / the battery looks swollen",
    hot: "It gets hot while charging",
    verdicts: {
      urgent: {
        title: "Stop charging it and bring it in.",
        body: "A swollen battery can push the screen or back out of place. Don't charge it or press on it; bring it to any iLab branch so it can be removed safely.",
      },
      replace: {
        title: "A new battery is likely worth it.",
        body: "Below about 80% most people notice much shorter battery life, and unexpected shutdowns are a classic sign of a worn battery. Battery replacement at iLab comes with a one-year waterproof warranty.",
      },
      check: {
        title: "Worth a quick diagnostic.",
        body: "Heat while charging can come from the battery, the charger or the charging port. Our diagnostic scan finds which one before anything is replaced.",
      },
      fine: {
        title: "Your battery sounds healthy.",
        body: "Keep it that way: avoid leaving your phone in a hot car, use a good-quality charger, and turn on your phone's battery protection or optimised charging setting if it has one.",
      },
    } satisfies Record<Verdict, { title: string; body: string }>,
    links: [
      ["iphone-battery-replacement", "iPhone battery"],
      ["samsung-battery-replacement", "Samsung battery"],
      ["android-battery-replacement", "Android battery"],
    ],
    wa: "Book a battery check",
    msg: (n: number) => `Hi iLab, I'd like a battery check. My battery health shows ${n}%.`,
  },
  ar: {
    capacity: "صحة البطارية (السعة القصوى)",
    where: "في iPhone: الإعدادات > البطارية > صحة البطارية والشحن. في سامسونج: فحص الجهاز في تطبيق Samsung Members. وتختلف في علامات أندرويد الأخرى.",
    signs: "هل تلاحظ شيئاً آخر؟",
    shutdowns: "ينطفئ الهاتف فجأة",
    swollen: "الشاشة أو الغطاء الخلفي مرتفع / البطارية تبدو منتفخة",
    hot: "يسخن الهاتف أثناء الشحن",
    verdicts: {
      urgent: {
        title: "أوقف الشحن وأحضر الجهاز إلينا.",
        body: "البطارية المنتفخة قد تدفع الشاشة أو الغطاء الخلفي من مكانهما. لا تشحن الهاتف ولا تضغط عليه، وأحضره إلى أي فرع لـ iLab لإزالتها بأمان.",
      },
      replace: {
        title: "على الأرجح تستحق بطارية جديدة.",
        body: "عندما تنخفض السعة عن نحو 80% يلاحظ معظم الناس قصر عمر البطارية بوضوح، والانطفاء المفاجئ علامة معروفة على تآكلها. ويأتي استبدال البطارية لدى iLab مع ضمان مقاوم للماء لمدة سنة.",
      },
      check: {
        title: "يستحق فحصاً تشخيصياً.",
        body: "قد تأتي السخونة أثناء الشحن من البطارية أو الشاحن أو منفذ الشحن. يكشف فحصنا التشخيصي السبب قبل استبدال أي شيء.",
      },
      fine: {
        title: "بطاريتك تبدو بحالة جيدة.",
        body: "حافظ عليها: لا تترك هاتفك في سيارة حارة، واستخدم شاحناً جيداً، وفعّل إعداد حماية البطارية أو الشحن المحسّن إن وُجد في هاتفك.",
      },
    } satisfies Record<Verdict, { title: string; body: string }>,
    links: [
      ["iphone-battery-replacement", "بطارية iPhone"],
      ["samsung-battery-replacement", "بطارية سامسونج"],
      ["android-battery-replacement", "بطارية أندرويد"],
    ],
    wa: "احجز فحص البطارية",
    msg: (n: number) => `مرحباً iLab، أود فحص البطارية. صحة البطارية لدي ${n}%.`,
  },
} as const;

const TONE: Record<Verdict, string> = {
  urgent: "from-rose-500 to-orange-500",
  replace: "from-amber-400 to-orange-500",
  check: "from-sky-500 to-indigo-500",
  fine: "from-emerald-400 to-teal-500",
};

export function BatteryCheck({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const id = useId();
  const [capacity, setCapacity] = useState(85);
  const [shutdowns, setShutdowns] = useState(false);
  const [swollen, setSwollen] = useState(false);
  const [hot, setHot] = useState(false);

  const verdict: Verdict = swollen ? "urgent" : capacity <= 80 || shutdowns ? "replace" : hot ? "check" : "fine";
  const v = c.verdicts[verdict];
  const fill = Math.max(8, ((capacity - 50) / 50) * 100);

  const box = "size-5 shrink-0 rounded accent-[var(--h-indigo)]";

  return (
    <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur md:p-10 lg:grid-cols-2 lg:gap-12">
      <div>
        <label htmlFor={`${id}-cap`} className="font-home text-lg font-semibold">
          {c.capacity}
        </label>
        <div className="mt-5 flex items-center gap-5">
          {/* Battery graphic */}
          <div aria-hidden className="relative h-14 w-32 shrink-0 rounded-xl border-2 border-white/70 p-1">
            <span className="absolute -end-2 top-1/2 h-5 w-1.5 -translate-y-1/2 rounded-e bg-white/70" />
            <span
              className={`block h-full rounded-lg bg-linear-to-r transition-all duration-500 ${TONE[verdict]}`}
              style={{ width: `${fill}%` }}
            />
          </div>
          <output htmlFor={`${id}-cap`} className="font-home text-5xl font-bold tabular-nums">
            {capacity}%
          </output>
        </div>
        <input
          id={`${id}-cap`}
          type="range"
          min={50}
          max={100}
          value={capacity}
          onChange={(e) => setCapacity(Number(e.target.value))}
          className="range-spectrum mt-6 w-full"
        />
        <p className="mt-3 text-sm leading-relaxed text-white/60">{c.where}</p>

        <fieldset className="mt-8">
          <legend className="font-home text-lg font-semibold">{c.signs}</legend>
          <div className="mt-4 space-y-3">
            {(
              [
                [shutdowns, setShutdowns, c.shutdowns],
                [swollen, setSwollen, c.swollen],
                [hot, setHot, c.hot],
              ] as const
            ).map(([val, set, label]) => (
              <label key={label} className="flex cursor-pointer items-start gap-3 text-white/85">
                <input type="checkbox" checked={val} onChange={(e) => set(e.target.checked)} className={`mt-0.5 ${box}`} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="flex flex-col rounded-3xl bg-white p-7 text-ink md:p-9">
        <span className={`h-1.5 w-16 rounded-full bg-linear-to-r ${TONE[verdict]}`} />
        <p className="font-home mt-5 text-2xl font-semibold md:text-3xl">{v.title}</p>
        <p className="mt-3 leading-relaxed text-charcoal">{v.body}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {c.links.map(([slug, label]) => (
            <Link
              key={slug}
              href={localePath(locale, `/services/${slug}`)}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:border-ink"
            >
              {label}
              <ArrowIcon width={14} height={14} className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
        <a
          href={waLink(c.msg(capacity))}
          data-track="battery-check"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-full bg-wa px-6 py-3.5 text-sm font-semibold text-black transition hover:brightness-110"
        >
          <WhatsAppIcon width={18} height={18} />
          {c.wa}
        </a>
      </div>
    </div>
  );
}

"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { WhatsAppIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import type { Symptom } from "@/lib/services/types";
import { waLink } from "@/lib/site";

const COPY = {
  en: {
    pick: "Choose what you're seeing",
    cause: "Likely cause",
    next: "What to do",
    cta: "Send this to iLab on WhatsApp",
    wa: (device: string, issue: string, symptom: string) =>
      `Hi iLab, I need help with my ${device} (${issue}).\nWhat I'm seeing: ${symptom}`,
  },
  ar: {
    pick: "اختر ما تلاحظه",
    cause: "السبب المحتمل",
    next: "ما الذي تفعله",
    cta: "أرسل هذا إلى iLab عبر واتساب",
    wa: (device: string, issue: string, symptom: string) =>
      `مرحباً iLab، أحتاج مساعدة في جهاز ${device} (${issue}).\nما ألاحظه: ${symptom}`,
  },
} as const;

/**
 * Tabs of real symptoms. Every panel is rendered into the HTML (inactive ones
 * use `hidden`), so all of the advice stays readable by search engines.
 */
export function SymptomChecker({
  locale,
  slug,
  symptoms,
  device,
  issue,
}: {
  locale: Locale;
  slug: string;
  symptoms: Symptom[];
  device: string;
  issue: string;
}) {
  const c = COPY[locale];
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(i: number, focus = false) {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
    window.gtag?.("event", "symptom_select", { page: slug, symptom: symptoms[i].label });
  }

  function onKey(e: KeyboardEvent) {
    const n = symptoms.length;
    const next = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select((next + n) % n, true);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label={c.pick}
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="flex flex-col gap-3"
      >
        {symptoms.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-start font-medium transition ${
                on
                  ? "border-transparent bg-ink text-white shadow-xl shadow-black/15"
                  : "border-black/5 bg-white hover:-translate-y-0.5 hover:shadow-md"
              }`}
            >
              <span
                aria-hidden
                className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                  on ? "bg-[var(--svc-accent)] text-[var(--svc-on-accent)]" : "bg-[var(--svc-soft)] text-ink"
                }`}
              >
                {i + 1}
              </span>
              {s.label}
            </button>
          );
        })}
      </div>

      {symptoms.map((s, i) => (
        <div
          key={s.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="svc-panel self-start rounded-[2rem] border border-black/5 bg-white p-7 shadow-xl shadow-black/5 md:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">{c.cause}</p>
          <p className="mt-3 font-display text-xl font-medium leading-snug md:text-2xl">{s.cause}</p>
          <div className="my-7 h-px bg-black/10" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">{c.next}</p>
          <p className="mt-3 leading-relaxed text-charcoal">{s.fix}</p>
          <a
            href={waLink(c.wa(device, issue, s.label))}
            data-track="symptom-checker"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3.5 text-sm font-semibold text-black shadow-lg shadow-wa/20 transition hover:brightness-110"
          >
            <WhatsAppIcon width={18} height={18} />
            {c.cta}
          </a>
        </div>
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { waLink } from "@/lib/site";

export type WizardDevice = { id: string; label: string; color: string };
export type WizardProblem = { id: string; label: string };
export type WizardResult = {
  href: string;
  title: string;
  intro: string;
  img: string;
  alt: string;
};

const COPY = {
  en: {
    step1: "1. Your device",
    step2: "2. What's wrong?",
    read: "See how we fix it",
    wa: "Ask on WhatsApp",
    msg: (d: string, p: string) => `Hi iLab, I need help with my ${d}: ${p}`,
  },
  ar: {
    step1: "١. جهازك",
    step2: "٢. ما المشكلة؟",
    read: "اعرف كيف نصلحه",
    wa: "اسأل عبر واتساب",
    msg: (d: string, p: string) => `مرحباً iLab، أحتاج مساعدة في جهاز ${d}: ${p}`,
  },
} as const;

/** Two taps (device → problem) to the most specific service page we have. */
export function RepairWizard({
  locale,
  devices,
  problems,
  results,
  map,
}: {
  locale: Locale;
  devices: WizardDevice[];
  problems: WizardProblem[];
  /** One entry per service page, keyed by slug. */
  results: Record<string, WizardResult>;
  /** `${deviceId}:${problemId}` → slug in `results`. */
  map: Record<string, string>;
}) {
  const c = COPY[locale];
  const [device, setDevice] = useState(devices[0]);
  const [problem, setProblem] = useState(problems[0]);
  const r = results[map[`${device.id}:${problem.id}`]];

  function track(d: WizardDevice, p: WizardProblem) {
    window.gtag?.("event", "repair_wizard", { device: d.id, problem: p.id });
  }

  const chip = (on: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
      on ? "border-transparent bg-ink text-white shadow-lg shadow-black/15" : "border-black/10 bg-white hover:border-ink"
    }`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      <div className="space-y-8">
        <fieldset>
          <legend className="font-home text-lg font-semibold">{c.step1}</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {devices.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={d.id === device.id}
                onClick={() => {
                  setDevice(d);
                  track(d, problem);
                }}
                className={chip(d.id === device.id)}
              >
                <span aria-hidden className="size-2.5 rounded-full" style={{ background: d.color }} />
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-home text-lg font-semibold">{c.step2}</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {problems.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === problem.id}
                onClick={() => {
                  setProblem(p);
                  track(device, p);
                }}
                className={chip(p.id === problem.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {r && (
        <div
          key={r.href + problem.id}
          aria-live="polite"
          className="svc-panel overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-2xl shadow-black/10"
        >
          <div className="relative aspect-[16/9]">
            <Image src={r.img} alt={r.alt} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(to top, ${device.color}cc, transparent 60%)` }} />
            <p className="font-home absolute bottom-5 start-6 end-6 text-2xl font-semibold text-white md:text-3xl">{r.title}</p>
          </div>
          <div className="p-6 md:p-8">
            <p className="leading-relaxed text-charcoal">{r.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={r.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-black"
              >
                {c.read}
                <ArrowIcon width={16} height={16} className="rtl:-scale-x-100" />
              </Link>
              <a
                href={waLink(c.msg(device.label, problem.label))}
                data-track="repair-wizard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 text-sm font-semibold text-black transition hover:brightness-110"
              >
                <WhatsAppIcon width={18} height={18} />
                {c.wa}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

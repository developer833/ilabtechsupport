"use client";

import { useId, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { getBranches } from "@/lib/content";
import { LTR, type Locale } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site";

const field =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-white/60 focus:bg-white/15 [&>option]:text-ink";

const COPY = {
  en: {
    aria: "Get a repair quote",
    device: "Device",
    model: "Model",
    optional: "(optional)",
    placeholder: "e.g. Galaxy S24 Ultra, iPhone 15 Pro",
    problem: "What's the problem?",
    unsure: "Not sure — I need a diagnosis",
    branch: "Preferred branch",
    note: "Opens WhatsApp with your details filled in",
    cta: "Get my quote on WhatsApp",
    hi: "Hi iLab, I'd like a repair quote.",
    lDevice: "Device",
    lIssue: "Issue",
    lBranch: "Preferred branch",
  },
  ar: {
    aria: "احصل على عرض سعر للإصلاح",
    device: "الجهاز",
    model: "الطراز",
    optional: "(اختياري)",
    placeholder: "مثال: Galaxy S24 Ultra أو iPhone 15 Pro",
    problem: "ما المشكلة؟",
    unsure: "لست متأكداً — أحتاج إلى تشخيص",
    branch: "الفرع المفضل",
    note: "يفتح واتساب مع تعبئة بياناتك تلقائياً",
    cta: "احصل على عرض السعر عبر واتساب",
    hi: "مرحباً iLab، أود الحصول على عرض سعر للإصلاح.",
    lDevice: "الجهاز",
    lIssue: "المشكلة",
    lBranch: "الفرع المفضل",
  },
} as const;

/** WhatsApp quote form preset to the page's device and repair. */
export function ServiceQuote({
  locale,
  slug,
  device: presetDevice,
  issue,
  symptoms,
}: {
  locale: Locale;
  slug: string;
  device: string;
  issue: string;
  symptoms: string[];
}) {
  const c = COPY[locale];
  const id = useId();
  const branches = getBranches(locale);
  const problems = [issue, ...symptoms.filter((s) => s !== issue), c.unsure];
  const [device, setDevice] = useState(presetDevice);
  const [model, setModel] = useState("");
  const [problem, setProblem] = useState(problems[0]);
  const [branch, setBranch] = useState(branches[0].area);
  const started = useRef(false);

  function start() {
    if (started.current) return;
    started.current = true;
    window.gtag?.("event", "quote_start", { page: slug });
  }

  const message = [
    c.hi,
    `${c.lDevice}: ${device.trim() || presetDevice}${model.trim() ? ` (${model.trim()})` : ""}`,
    `${c.lIssue}: ${problem}`,
    `${c.lBranch}: ${branch}`,
  ].join("\n");

  return (
    <form
      aria-label={c.aria}
      onFocus={start}
      onSubmit={(e) => {
        e.preventDefault();
        window.gtag?.("event", "quote_submit", { page: slug, issue: problem });
        window.open(waLink(message), "_blank", "noopener,noreferrer");
      }}
      className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-2 md:p-8"
    >
      <div>
        <label htmlFor={`${id}-device`} className="text-sm font-medium">
          {c.device}
        </label>
        <input
          id={`${id}-device`}
          className={field}
          value={device}
          onChange={(e) => setDevice(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div>
        <label htmlFor={`${id}-model`} className="text-sm font-medium">
          {c.model} <span className="font-normal text-white/50">{c.optional}</span>
        </label>
        <input
          id={`${id}-model`}
          className={field}
          placeholder={c.placeholder}
          value={model}
          onChange={(e) => setModel(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div>
        <label htmlFor={`${id}-problem`} className="text-sm font-medium">
          {c.problem}
        </label>
        <select
          id={`${id}-problem`}
          className={field}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        >
          {problems.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-branch`} className="text-sm font-medium">
          {c.branch}
        </label>
        <select
          id={`${id}-branch`}
          className={field}
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        >
          {branches.map((b) => (
            <option key={b.id}>{b.area}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col items-start gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-white/60">
          {c.note} (<bdi {...LTR}>{SITE.phone.display}</bdi>).
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-7 py-4 text-sm font-semibold text-black shadow-lg shadow-wa/25 transition hover:brightness-110 md:w-auto"
        >
          <WhatsAppIcon width={18} height={18} />
          {c.cta}
        </button>
      </div>
    </form>
  );
}

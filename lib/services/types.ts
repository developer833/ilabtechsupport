import type { Locale } from "../i18n";

/** Visual theme + naming per device family (see brands.ts). */
export type BrandId =
  | "iphone"
  | "samsung"
  | "pixel"
  | "android"
  | "huawei"
  | "xiaomi"
  | "oneplus"
  | "ipad"
  | "macbook"
  | "playstation"
  | "airpods";

/** What a page is about; used to pick the most relevant Google reviews. */
export type Topic =
  | "general"
  | "screen"
  | "battery"
  | "water"
  | "port"
  | "camera"
  | "housing"
  | "audio"
  | "software"
  | "storage"
  | "buttons"
  | "foldable";

/** Every photo used on service pages (files + alt text live in images.ts). */
export type ImageKey =
  | "iphone"
  | "iphone-screen"
  | "iphone-battery"
  | "iphone-port"
  | "iphone-camera"
  | "iphone-back"
  | "iphone-audio"
  | "iphone-software"
  | "iphone-storage"
  | "water"
  | "samsung"
  | "samsung-screen"
  | "samsung-fold"
  | "pixel"
  | "android"
  | "android-screen"
  | "android-battery"
  | "android-port"
  | "huawei"
  | "xiaomi"
  | "oneplus"
  | "ipad"
  | "macbook"
  | "playstation"
  | "playstation-board"
  | "playstation-ps4"
  | "playstation-controller"
  | "airpods"
  | "repair-bench"
  | "repair-tools";

/** One entry in the interactive "what's wrong?" checker. */
export type Symptom = {
  /** What the customer notices, e.g. "Screen is black but the phone rings". */
  label: string;
  /** Likely cause, in plain words. */
  cause: string;
  /** What to do / what we do next. */
  fix: string;
};

export type Step = { title: string; body: string };
export type Faq = { q: string; a: string };
/** A unique informational section (the main SEO body of the page). */
export type Block = { heading: string; body: string[] };

export type ServiceCopy = {
  /** Short link label, e.g. "Samsung screen repair". */
  nav: string;
  /** <title>, max ~60 characters, includes "Bahrain". */
  title: string;
  /** Meta description, 140–160 characters. */
  desc: string;
  /** Small label above the H1, e.g. "Samsung Galaxy · Bahrain". */
  eyebrow: string;
  h1: string;
  /** 1–2 sentences under the H1. */
  intro: string;
  /** Exactly 3 short proof points (allowed facts only). */
  highlights: string[];
  /** 4–6 entries for the symptom checker. */
  symptoms: Symptom[];
  /** Exactly 3 steps. */
  steps: Step[];
  /** 2–3 unique informational sections. */
  guide: Block[];
  /** 4–6 questions. */
  faq: Faq[];
  /** Problem text pre-filled into the WhatsApp quote, e.g. "Screen repair". */
  issue: string;
  /** Device pre-filled into the WhatsApp quote, e.g. "Samsung Galaxy". */
  device: string;
};

export type ServicePage = {
  slug: string;
  /** "hub" = a device/brand overview page; "repair" = one repair for one brand. */
  kind: "hub" | "repair";
  brand: BrandId;
  topic: Topic;
  /** Hub slug that a repair page belongs to. */
  parent?: string;
  image: ImageKey;
  /** Photos beside the guide sections, in order; omit to use the shared repair photos. */
  guideImages?: ImageKey[];
  /** Exactly 3 related page slugs. */
  related: string[];
  /** ISO date the copy last changed (used in the sitemap). */
  updated: string;
  text: Record<Locale, ServiceCopy>;
};

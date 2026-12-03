import type { Locale } from "../i18n";
import type { BrandId } from "./types";

/**
 * Per-brand look for service pages. Colours echo each product family without
 * using any logo. `from`/`to` paint the hero, `accent` marks buttons and
 * highlights, `soft` tints light sections.
 */
export type BrandTheme = {
  from: string;
  to: string;
  accent: string;
  /** Text colour on top of `accent`. */
  onAccent: string;
  /** "r g b" of the hero glow. */
  glow: string;
  soft: string;
};

export type Brand = {
  id: BrandId;
  name: Record<Locale, string>;
  group: "phones" | "more";
  theme: BrandTheme;
};

export const BRANDS: Record<BrandId, Brand> = {
  iphone: {
    id: "iphone",
    name: { en: "iPhone", ar: "iPhone" },
    group: "phones",
    theme: { from: "#0b0b0c", to: "#2c2c30", accent: "#e8e8ed", onAccent: "#111111", glow: "200 200 210", soft: "#f5f5f7" },
  },
  samsung: {
    id: "samsung",
    name: { en: "Samsung Galaxy", ar: "سامسونج جالكسي" },
    group: "phones",
    theme: { from: "#040a2a", to: "#1428a0", accent: "#6d8dff", onAccent: "#ffffff", glow: "90 125 255", soft: "#eef2ff" },
  },
  pixel: {
    id: "pixel",
    name: { en: "Google Pixel", ar: "Google Pixel" },
    group: "phones",
    theme: { from: "#0a1424", to: "#1a4fa3", accent: "#8ab4f8", onAccent: "#0a1424", glow: "138 180 248", soft: "#eef4fe" },
  },
  android: {
    id: "android",
    name: { en: "Android phones", ar: "هواتف أندرويد" },
    group: "phones",
    theme: { from: "#04201a", to: "#0d5c3a", accent: "#3ddc84", onAccent: "#04201a", glow: "61 220 132", soft: "#ecfbf2" },
  },
  huawei: {
    id: "huawei",
    name: { en: "Huawei & Honor", ar: "هواوي وهونر" },
    group: "phones",
    theme: { from: "#240407", to: "#8c1018", accent: "#ff5a66", onAccent: "#ffffff", glow: "255 90 102", soft: "#fff1f2" },
  },
  xiaomi: {
    id: "xiaomi",
    name: { en: "Xiaomi, Redmi & Poco", ar: "شاومي وريدمي وبوكو" },
    group: "phones",
    theme: { from: "#241000", to: "#a33f00", accent: "#ff7a1a", onAccent: "#1a0b00", glow: "255 122 26", soft: "#fff4ec" },
  },
  oneplus: {
    id: "oneplus",
    name: { en: "OnePlus, Oppo & Vivo", ar: "ون بلس وأوبو وفيفو" },
    group: "phones",
    theme: { from: "#021c18", to: "#0b5d4b", accent: "#2ee6b0", onAccent: "#021c18", glow: "46 230 176", soft: "#ebfbf6" },
  },
  ipad: {
    id: "ipad",
    name: { en: "iPad & tablets", ar: "iPad والأجهزة اللوحية" },
    group: "more",
    theme: { from: "#0e121b", to: "#34466b", accent: "#a9c4ff", onAccent: "#0e121b", glow: "169 196 255", soft: "#f0f4ff" },
  },
  macbook: {
    id: "macbook",
    name: { en: "MacBook", ar: "MacBook" },
    group: "more",
    theme: { from: "#0d0d0f", to: "#3a3a40", accent: "#d4d4da", onAccent: "#111111", glow: "212 212 218", soft: "#f2f2f4" },
  },
  playstation: {
    id: "playstation",
    name: { en: "PlayStation", ar: "PlayStation" },
    group: "more",
    theme: { from: "#000c2e", to: "#003791", accent: "#4d8dff", onAccent: "#ffffff", glow: "77 141 255", soft: "#eef3ff" },
  },
  airpods: {
    id: "airpods",
    name: { en: "AirPods & headsets", ar: "AirPods والسماعات" },
    group: "more",
    theme: { from: "#121418", to: "#474c55", accent: "#f2f2f2", onAccent: "#111111", glow: "235 235 240", soft: "#f7f7f8" },
  },
};

export const BRAND_ORDER: BrandId[] = [
  "iphone",
  "samsung",
  "pixel",
  "android",
  "huawei",
  "xiaomi",
  "oneplus",
  "ipad",
  "macbook",
  "airpods",
  "playstation",
];

/** CSS variables consumed by the service page components. */
export function themeVars(id: BrandId): Record<string, string> {
  const t = BRANDS[id].theme;
  return {
    "--svc-from": t.from,
    "--svc-to": t.to,
    "--svc-accent": t.accent,
    "--svc-on-accent": t.onAccent,
    "--svc-glow": t.glow,
    "--svc-soft": t.soft,
  };
}

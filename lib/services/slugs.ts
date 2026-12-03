/**
 * Every service page slug. Kept free of page copy so the proxy (which turns
 * unknown slugs into real 404s) stays tiny. lib/services/index.ts checks at
 * build time that this list matches the pages.
 */
export const SERVICE_SLUGS = [
  // Hubs
  "iphone-repair",
  "samsung-repair",
  "google-pixel-repair",
  "android-phone-repair",
  "huawei-repair",
  "xiaomi-repair",
  "oneplus-oppo-vivo-repair",
  "ipad-repair",
  "macbook-repair",
  "playstation-repair",
  "airpods-repair",
  // iPhone
  "iphone-screen-repair",
  "iphone-battery-replacement",
  "iphone-water-damage-repair",
  "iphone-charge-port-repair",
  "iphone-camera-repair",
  "iphone-housing-repair",
  "iphone-speaker-mic-repair",
  "iphone-software-repair",
  "iphone-memory-upgrade",
  "iphone-button-repair",
  // Samsung
  "samsung-screen-repair",
  "samsung-battery-replacement",
  "samsung-charge-port-repair",
  "samsung-fold-repair",
  // Pixel
  "google-pixel-screen-repair",
  // Android
  "android-screen-repair",
  "android-battery-replacement",
  "android-water-damage-repair",
] as const;

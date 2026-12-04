import type { StaticImageData } from "next/image";
import type { ImageKey } from "./types";
import iphone from "@/public/images/services/iphone.jpg";
import iphoneScreen from "@/public/images/services/iphone-screen.jpg";
import iphoneBattery from "@/public/images/services/iphone-battery.jpg";
import iphonePort from "@/public/images/services/iphone-port.jpg";
import iphoneCamera from "@/public/images/services/iphone-camera.jpg";
import iphoneBack from "@/public/images/services/iphone-back.jpg";
import iphoneAudio from "@/public/images/services/iphone-audio.jpg";
import iphoneSoftware from "@/public/images/services/iphone-software.jpg";
import iphoneStorage from "@/public/images/services/iphone-storage.jpg";
import water from "@/public/images/services/water.jpg";
import samsung from "@/public/images/services/samsung.jpg";
import samsungScreen from "@/public/images/services/samsung-screen.jpg";
import samsungFold from "@/public/images/services/samsung-fold.jpg";
import pixel from "@/public/images/services/pixel.jpg";
import android from "@/public/images/services/android.jpg";
import androidScreen from "@/public/images/services/android-screen.jpg";
import androidBattery from "@/public/images/services/android-battery.jpg";
import androidPort from "@/public/images/services/android-port.jpg";
import huawei from "@/public/images/services/huawei.jpg";
import xiaomi from "@/public/images/services/xiaomi.jpg";
import oneplus from "@/public/images/services/oneplus.jpg";
import ipad from "@/public/images/services/ipad.jpg";
import macbook from "@/public/images/services/macbook.jpg";
import playstation from "@/public/images/services/playstation.jpg";
import playstationBoard from "@/public/images/services/playstation-board.jpg";
import playstationPs4 from "@/public/images/services/playstation-ps4.jpg";
import playstationController from "@/public/images/services/playstation-controller.jpg";
import airpods from "@/public/images/services/airpods.jpg";
import repairBench from "@/public/images/services/repair-bench.jpg";
import repairTools from "@/public/images/services/repair-tools.jpg";

export type ServiceImage = {
  src: StaticImageData;
  /** Describes only what is actually visible in the photo. */
  alt: { en: string; ar: string };
  /** Photographer + photo page. */
  credit: { name: string; url: string; source: "Unsplash" | "Pexels" | "Wikimedia Commons" };
};

export const SERVICE_IMAGES: Record<ImageKey, ServiceImage> = {
  iphone: {
    src: iphone,
    alt: {
      en: "Silver iPhone Pro with a triple camera, leaning on moss",
      ar: "هاتف iPhone Pro فضي بثلاث كاميرات مستند إلى طحلب أخضر",
    },
    credit: {
      name: "Efrem Efre",
      url: "https://www.pexels.com/photo/iphone-on-moss-in-scandinavian-forest-setting-35037580/",
      source: "Pexels",
    },
  },
  "iphone-screen": {
    src: iphoneScreen,
    alt: {
      en: "iPhone with a shattered screen lying on a leather wallet",
      ar: "هاتف iPhone بشاشة محطمة موضوع على محفظة جلدية",
    },
    credit: {
      name: "Towfiqu barbhuiya",
      url: "https://www.pexels.com/photo/a-wallet-and-a-broken-smart-phone-11591913/",
      source: "Pexels",
    },
  },
  "iphone-battery": {
    src: iphoneBattery,
    alt: {
      en: "Opened iPhone showing its battery, next to a laptop and plastic pry tools",
      ar: "هاتف iPhone مفتوح تظهر بطاريته بجانب حاسوب محمول وأدوات فتح بلاستيكية",
    },
    credit: {
      name: "Harry Tucker",
      url: "https://www.pexels.com/photo/diy-iphone-repair-with-tools-and-laptop-32942100/",
      source: "Pexels",
    },
  },
  "iphone-port": {
    src: iphonePort,
    alt: {
      en: "Close-up of an iPhone charging port with a Lightning cable beside it",
      ar: "لقطة قريبة لمنفذ شحن iPhone وبجانبه كابل Lightning",
    },
    credit: {
      name: "Kaboompics",
      url: "https://www.pexels.com/photo/smartphone-charging-port-and-charger-usb-connector-4195332/",
      source: "Pexels",
    },
  },
  "iphone-camera": {
    src: iphoneCamera,
    alt: {
      en: "Close-up of an iPhone Pro rear camera module on grass",
      ar: "لقطة قريبة لوحدة الكاميرا الخلفية في iPhone Pro على العشب",
    },
    credit: {
      name: "Shivam Gurjar",
      url: "https://www.pexels.com/photo/close-up-shot-of-an-iphone-10765174/",
      source: "Pexels",
    },
  },
  "iphone-back": {
    src: iphoneBack,
    alt: {
      en: "Back glass of a graphite iPhone Pro on a dark background",
      ar: "الزجاج الخلفي لهاتف iPhone Pro رمادي على خلفية داكنة",
    },
    credit: {
      name: "Akaaljotsingh Anandpuria",
      url: "https://www.pexels.com/photo/silver-iphone-on-black-surface-10885666/",
      source: "Pexels",
    },
  },
  "iphone-audio": {
    src: iphoneAudio,
    alt: {
      en: "Person holding a white iPhone to their ear during a call",
      ar: "شخص يضع هاتف iPhone أبيض على أذنه أثناء مكالمة",
    },
    credit: {
      name: "Kaboompics",
      url: "https://www.pexels.com/photo/close-up-view-of-a-person-having-a-phone-call-5387291/",
      source: "Pexels",
    },
  },
  "iphone-software": {
    src: iphoneSoftware,
    alt: {
      en: "Close-up of the Settings app icon on an iPhone home screen",
      ar: "لقطة قريبة لأيقونة تطبيق الإعدادات على الشاشة الرئيسية لهاتف iPhone",
    },
    credit: {
      name: "Brett Jordan",
      url: "https://www.pexels.com/photo/iphone-smartphone-app-i-os-5437583/",
      source: "Pexels",
    },
  },
  "iphone-storage": {
    src: iphoneStorage,
    alt: {
      en: "Smartphone on a wooden desk showing a grid of photos",
      ar: "هاتف ذكي على مكتب خشبي يعرض شبكة من الصور",
    },
    credit: {
      name: "Lisa Fotios",
      url: "https://www.pexels.com/photo/close-up-photo-of-a-cellphone-5860963/",
      source: "Pexels",
    },
  },
  water: {
    src: water,
    alt: {
      en: "Smartphone sinking underwater with air bubbles around it",
      ar: "هاتف ذكي يغرق تحت الماء وحوله فقاعات هواء",
    },
    credit: {
      name: "Sergey Meshkov",
      url: "https://www.pexels.com/photo/a-smartphone-in-the-water-8481934/",
      source: "Pexels",
    },
  },
  samsung: {
    src: samsung,
    alt: {
      en: "Back of a Samsung Galaxy phone with its S Pen stylus",
      ar: "الجهة الخلفية لهاتف Samsung Galaxy مع قلم S Pen",
    },
    credit: {
      name: "Dr Failov",
      url: "https://www.pexels.com/photo/samsung-smartphone-with-stylus-on-table-41017655/",
      source: "Pexels",
    },
  },
  "samsung-screen": {
    src: samsungScreen,
    alt: {
      en: "Two Android phones with badly cracked screens on an orange surface",
      ar: "هاتفان بنظام Android بشاشتين متشققتين بشدة على سطح برتقالي",
    },
    credit: {
      name: "Towfiqu barbhuiya",
      url: "https://www.pexels.com/photo/cracked-screen-of-a-smartphone-11921157/",
      source: "Pexels",
    },
  },
  "samsung-fold": {
    src: samsungFold,
    alt: {
      en: "Hands holding an unfolded Samsung Galaxy Fold",
      ar: "يدان تحملان هاتف Samsung Galaxy Fold مفتوحًا",
    },
    credit: {
      name: "Zana Latif",
      url: "https://www.pexels.com/photo/a-person-holding-a-smartphone-4313857/",
      source: "Pexels",
    },
  },
  pixel: {
    src: pixel,
    alt: {
      en: "Hand holding a white Google Pixel Pro outdoors",
      ar: "يد تحمل هاتف Google Pixel Pro أبيض في الهواء الطلق",
    },
    credit: {
      name: "Elena Chioru",
      url: "https://www.pexels.com/photo/close-up-of-a-person-holding-a-google-pixel-smartphone-15802450/",
      source: "Pexels",
    },
  },
  android: {
    src: android,
    alt: {
      en: "Several colourful Android phones laid out on a yellow background",
      ar: "عدة هواتف Android ملونة مصفوفة على خلفية صفراء",
    },
    credit: {
      name: "Andrey Matveev",
      url: "https://www.pexels.com/photo/colorful-smartphones-flat-lay-on-yellow-background-33024198/",
      source: "Pexels",
    },
  },
  "android-screen": {
    src: androidScreen,
    alt: {
      en: "Smartphone with a shattered screen on a blue repair mat",
      ar: "هاتف ذكي بشاشة محطمة على حصيرة إصلاح زرقاء",
    },
    credit: {
      name: "Fotografia Lui Vlad",
      url: "https://www.pexels.com/photo/close-up-of-a-broken-smartphone-on-blue-background-31884550/",
      source: "Pexels",
    },
  },
  "android-battery": {
    src: androidBattery,
    alt: {
      en: "Android phone charging from a power bank on a wooden table",
      ar: "هاتف Android يُشحن من بطارية متنقلة على طاولة خشبية",
    },
    credit: {
      name: "Towfiqu barbhuiya",
      url: "https://www.pexels.com/photo/a-smartphone-charging-with-a-power-bank-14706040/",
      source: "Pexels",
    },
  },
  "android-port": {
    src: androidPort,
    alt: {
      en: "Bottom edge of an Android phone showing the USB-C port and speaker grille",
      ar: "الحافة السفلية لهاتف Android تظهر منفذ USB-C وشبكة السماعة",
    },
    credit: {
      name: "Dr Failov",
      url: "https://www.pexels.com/photo/close-up-shot-of-smartphone-in-hand-with-usb-c-port-41268575/",
      source: "Pexels",
    },
  },
  huawei: {
    src: huawei,
    alt: {
      en: "Black Huawei Pura 70 Pro lying on weathered wood",
      ar: "هاتف Huawei Pura 70 Pro أسود على خشب قديم",
    },
    credit: {
      name: "Andrey Matveev",
      url: "https://www.pexels.com/photo/close-up-of-a-huawei-pura-70-pro-smartphone-26833151/",
      source: "Pexels",
    },
  },
  xiaomi: {
    src: xiaomi,
    alt: {
      en: "Back of a black Xiaomi Redmi 9 on an orange background",
      ar: "الجهة الخلفية لهاتف Xiaomi Redmi 9 أسود على خلفية برتقالية",
    },
    credit: {
      name: "Mustafa ezz",
      url: "https://www.pexels.com/photo/a-xiaomi-redmi-9-smartphone-on-an-orange-background-10902915/",
      source: "Pexels",
    },
  },
  oneplus: {
    src: oneplus,
    alt: {
      en: "Blue OnePlus phone with a round camera module on dark blue fabric",
      ar: "هاتف OnePlus أزرق بوحدة كاميرا دائرية على قماش أزرق داكن",
    },
    credit: {
      name: "Rohit Sharma",
      url: "https://www.pexels.com/photo/modern-smartphone-with-triple-camera-on-blue-background-30165489/",
      source: "Pexels",
    },
  },
  ipad: {
    src: ipad,
    alt: {
      en: "White iPad and iPhone with their screens on, lying on a wooden table",
      ar: "جهاز iPad أبيض وهاتف iPhone بشاشتين مضاءتين على طاولة خشبية",
    },
    credit: {
      name: "Alexander Pöllinger",
      url: "https://www.pexels.com/photo/a-tablet-and-a-smartphone-on-a-wooden-table-10535365/",
      source: "Pexels",
    },
  },
  macbook: {
    src: macbook,
    alt: {
      en: "Open silver MacBook Pro on a wooden floor",
      ar: "جهاز MacBook Pro فضي مفتوح على أرضية خشبية",
    },
    credit: {
      name: "Nikolaos Dimou",
      url: "https://www.pexels.com/photo/macbook-pro-2506947/",
      source: "Pexels",
    },
  },
  playstation: {
    src: playstation,
    alt: {
      en: "PlayStation 5 console with a white DualSense controller",
      ar: "جهاز PlayStation 5 مع يد تحكم DualSense بيضاء",
    },
    credit: {
      name: "Pascal",
      url: "https://www.pexels.com/photo/playstation-5-console-with-dualsense-controller-33513532/",
      source: "Pexels",
    },
  },
  "playstation-board": {
    src: playstationBoard,
    alt: {
      en: "PlayStation 5 motherboard laid flat on a grid mat",
      ar: "اللوحة الأم لجهاز PlayStation 5 موضوعة على حصيرة مربعات",
    },
    credit: {
      name: "Fritzchens Fritz",
      url: "https://commons.wikimedia.org/wiki/File:Sony_PlayStation_5_motherboard.jpg",
      source: "Wikimedia Commons",
    },
  },
  "playstation-ps4": {
    src: playstationPs4,
    alt: {
      en: "Black PlayStation 4 console with a DualShock 4 controller",
      ar: "جهاز PlayStation 4 أسود مع يد تحكم DualShock 4",
    },
    credit: {
      name: "Wikimedia Commons contributor",
      url: "https://commons.wikimedia.org/wiki/File:PS4-Console-wDS4.jpg",
      source: "Wikimedia Commons",
    },
  },
  "playstation-controller": {
    src: playstationController,
    alt: {
      en: "Blue DualSense controller for PlayStation 5 on a white background",
      ar: "يد تحكم DualSense زرقاء لجهاز PlayStation 5 على خلفية بيضاء",
    },
    credit: {
      name: "Wikimedia Commons contributor",
      url: "https://commons.wikimedia.org/wiki/File:DualSense_Wireless_Controller_Cobalt_Blue.jpg",
      source: "Wikimedia Commons",
    },
  },
  airpods: {
    src: airpods,
    alt: {
      en: "Apple AirPods and their charging case on a marble surface",
      ar: "سماعات Apple AirPods وعلبة شحنها على سطح من الرخام",
    },
    credit: {
      name: "ready made",
      url: "https://www.pexels.com/photo/close-up-photo-of-apple-airpods-3921846/",
      source: "Pexels",
    },
  },
  "repair-bench": {
    src: repairBench,
    alt: {
      en: "Technician's hand using a precision screwdriver on an opened smartphone",
      ar: "يد فني تستخدم مفكًا دقيقًا على هاتف ذكي مفتوح",
    },
    credit: {
      name: "Tima Miroshnichenko",
      url: "https://www.pexels.com/photo/a-hand-fixing-an-electronic-device-using-screwdriver-6755075/",
      source: "Pexels",
    },
  },
  "repair-tools": {
    src: repairTools,
    alt: {
      en: "Disassembled iPhone parts, screwdriver and tweezers on a blue repair mat",
      ar: "أجزاء iPhone مفككة مع مفك وملقط على حصيرة إصلاح زرقاء",
    },
    credit: {
      name: "Fotografia Lui Vlad",
      url: "https://www.pexels.com/photo/disassembled-smartphone-on-repair-workbench-31862950/",
      source: "Pexels",
    },
  },
};

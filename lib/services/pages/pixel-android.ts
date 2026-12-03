import type { ServicePage } from "../types";

export const PIXEL_ANDROID_PAGES: ServicePage[] = [
  // ───────────────────────────── Google Pixel hub ─────────────────────────────
  {
    slug: "google-pixel-repair",
    kind: "hub",
    brand: "pixel",
    topic: "general",
    image: "pixel",
    related: ["google-pixel-screen-repair", "android-battery-replacement", "android-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Google Pixel repair",
        title: "Google Pixel Repair in Bahrain | iLab Tech Support",
        desc: "Cracked Pixel screen, weak battery or a phone stuck on the Google logo? iLab repairs Google Pixel phones in Bahrain after a diagnostic scan. Message us today.",
        eyebrow: "Google Pixel · Bahrain",
        h1: "Google Pixel repair in Bahrain",
        intro:
          "Your Pixel handles your photos, messages and maps all day, so a cracked screen or tired battery is hard to live with. iLab repairs Google Pixel phones at three service centers in Bahrain, starting with a diagnostic scan so you know exactly what needs fixing.",
        highlights: [
          "Diagnostic scan first, with the repair explained before work begins",
          "One-year waterproof warranty on battery service and replacement",
          "Three service centers: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Cracked glass or lines across the display",
            cause: "Impact damage to the OLED panel or the glass bonded to it.",
            fix: "See our Pixel screen repair page. A scan confirms the panel is the only fault before we replace it.",
          },
          {
            label: "Battery drops fast or the phone dies at 20%",
            cause: "An aging battery that can no longer deliver steady power.",
            fix: "Book a battery check. Battery replacement comes with a one-year waterproof warranty.",
          },
          {
            label: "Screen lifting away from the frame",
            cause: "Often a swollen battery pushing the display outwards from behind.",
            fix: "Stop charging it, do not press the screen back down, and bring it to a branch.",
          },
          {
            label: "Stuck on the Google logo or restarting in a loop",
            cause: "A failed update, corrupted software or a hardware fault that stops the phone booting.",
            fix: "Message us on WhatsApp first. The diagnostic scan tells software and hardware faults apart.",
          },
          {
            label: "Charging slowly or only at a certain angle",
            cause: "Pocket lint packed into the USB-C port, or a worn port.",
            fix: "Do not dig in the port with a pin. We check it, then clean or repair the port.",
          },
          {
            label: "Blurry photos or cracked glass on the camera bar",
            cause: "Damaged lens glass on the camera bar, or a faulty camera module.",
            fix: "Send a photo of the camera bar on WhatsApp and we will advise on camera repair.",
          },
        ],
        steps: [
          {
            title: "Tell us your Pixel model",
            body: "Find the model in Settings > About phone and send it to us on WhatsApp with a short note or a photo of the problem.",
          },
          {
            title: "Back up and prepare",
            body: "Check that Google backup is on and Google Photos has synced. If your Pixel offers Repair mode under Settings > System, you can switch it on to keep your personal data private.",
          },
          {
            title: "Diagnose, repair, test",
            body: "We scan the phone, explain the repair before work begins and contact you before any extra work. Your Pixel is tested before you collect it.",
          },
        ],
        guide: [
          {
            heading: "Pixel repairs we handle",
            body: [
              "Most Pixel visits start with the screen or the battery. Pixel phones use OLED displays, so a hard drop can leave green or pink lines, dark patches or a dead touch zone even when the glass looks fine. Batteries fade more slowly: the phone starts dying by mid-afternoon, warms up on the charger or switches off before it reaches zero.",
              "Beyond those, we repair USB-C charge ports, cameras, speakers and microphones, power and volume buttons, bent frames and damaged housings. We also handle software problems such as boot loops or a phone stuck on the Google logo. Liquid damage gets its own careful process, because water can affect several parts at once, and our Android water-damage page explains what to do in the first hour.",
            ],
          },
          {
            heading: "Which repair does your Pixel need?",
            body: [
              "Start with what you can see. Visible cracks, lines, or a black screen while the phone still vibrates point to the display. A phone that looks perfect but will not last the day points to the battery. If the screen is lifting at one edge, treat it as a battery problem first, because a swollen cell can push the display out of the frame.",
              "Some faults overlap. A Pixel that will not charge may have a blocked port, a worn battery or a damaged charging circuit. That is why every repair starts with a diagnostic scan. We tell you what we found and what we recommend before any work begins, and we contact you before doing anything beyond what you agreed.",
            ],
          },
          {
            heading: "Getting your Pixel ready for a repair",
            body: [
              "Back up before you visit. Search 'Backup' in Settings to check that your Google account backup is switched on, then open Google Photos and confirm your pictures have finished uploading. Make a note of your Google account password too. If the phone ever needs a reset, it will ask for that account before it can be set up again.",
              "Recent Pixel software includes Repair mode under Settings > System. It lets a technician test the phone without seeing your photos, messages or accounts. When you get the phone back, you leave Repair mode by confirming your PIN or fingerprint. If your model does not show the option, ask the team how testing works when you book.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does Google Pixel repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your Pixel model and the problem on WhatsApp for a quote.",
          },
          {
            q: "Which Pixel models do you repair?",
            a: "People bring us Pixel a-series, standard and Pro models from several generations. Message us your exact model to confirm.",
          },
          {
            q: "Is there a warranty on Pixel repairs?",
            a: "Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Will I lose my data during a Pixel repair?",
            a: "A screen or battery repair is not meant to erase your phone, but we always recommend a full backup first. Turn on Google backup and let Google Photos finish syncing before you visit.",
          },
          {
            q: "Where can I get my Google Pixel repaired in Bahrain?",
            a: "Visit iLab at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. You can also message us on WhatsApp on +973 3317 5700 first.",
          },
        ],
        issue: "Pixel repair",
        device: "Google Pixel",
      },
      ar: {
        nav: "إصلاح Google Pixel",
        title: "إصلاح هواتف Google Pixel في البحرين | iLab Tech Support",
        desc: "شاشة Pixel مكسورة أو بطارية ضعيفة أو هاتف عالق عند شعار Google؟ تصلح iLab هواتف Google Pixel في البحرين بعد فحص تشخيصي يحدد العطل. راسلنا اليوم.",
        eyebrow: "Google Pixel · البحرين",
        h1: "إصلاح هواتف Google Pixel في البحرين",
        intro:
          "يرافقك هاتف Pixel طوال اليوم في الصور والرسائل والخرائط، لذا يصعب التعايش مع شاشة مكسورة أو بطارية منهكة. تصلح iLab هواتف Google Pixel في ثلاثة مراكز خدمة في البحرين، ونبدأ دائماً بفحص تشخيصي لتعرف بالضبط ما يحتاج إلى إصلاح.",
        highlights: [
          "فحص تشخيصي أولاً، وشرح الإصلاح قبل بدء العمل",
          "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
          "ثلاثة مراكز خدمة: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "زجاج متشقق أو خطوط على الشاشة",
            cause: "ضرر من صدمة أصاب لوحة OLED أو الزجاج الملتصق بها.",
            fix: "اطّلع على صفحة إصلاح شاشة Pixel. يؤكد الفحص أن اللوحة هي العطل الوحيد قبل استبدالها.",
          },
          {
            label: "البطارية تنخفض بسرعة أو ينطفئ الهاتف عند 20%",
            cause: "بطارية قديمة لم تعد قادرة على توفير طاقة مستقرة.",
            fix: "احجز فحصاً للبطارية. يأتي استبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            label: "الشاشة ترتفع عن إطار الهاتف",
            cause: "غالباً بطارية منتفخة تدفع الشاشة إلى الخارج من الخلف.",
            fix: "توقف عن شحنه، ولا تضغط الشاشة لإعادتها، وأحضره إلى أحد فروعنا.",
          },
          {
            label: "عالق عند شعار Google أو يعيد التشغيل باستمرار",
            cause: "تحديث فاشل أو نظام تالف أو عطل في القطع يمنع الإقلاع.",
            fix: "راسلنا عبر واتساب أولاً. يميّز الفحص التشخيصي بين أعطال النظام وأعطال القطع.",
          },
          {
            label: "يشحن ببطء أو فقط عند زاوية معينة",
            cause: "وبر الجيب متراكم داخل منفذ USB-C، أو منفذ متآكل.",
            fix: "لا تنظف المنفذ بدبوس معدني. نفحصه ثم ننظفه أو نصلحه.",
          },
          {
            label: "صور ضبابية أو زجاج مكسور على شريط الكاميرا",
            cause: "تلف زجاج العدسات على شريط الكاميرا، أو عطل في وحدة الكاميرا.",
            fix: "أرسل صورة لشريط الكاميرا عبر واتساب وسننصحك بشأن إصلاح الكاميرا.",
          },
        ],
        steps: [
          {
            title: "أخبرنا بطراز Pixel",
            body: "ستجد الطراز في الإعدادات > حول الهاتف. أرسله لنا عبر واتساب مع وصف قصير أو صورة للمشكلة.",
          },
          {
            title: "انسخ بياناتك احتياطياً وجهّز الهاتف",
            body: "تأكد من تفعيل النسخ الاحتياطي في Google ومن اكتمال مزامنة صور Google. وإذا كان هاتفك يدعم «وضع الإصلاح» في الإعدادات > النظام، فعّله لحماية خصوصية بياناتك.",
          },
          {
            title: "تشخيص ثم إصلاح ثم اختبار",
            body: "نفحص الهاتف ونشرح الإصلاح قبل بدء العمل، ونتواصل معك قبل أي عمل إضافي. ونختبر هاتفك قبل أن تستلمه.",
          },
        ],
        guide: [
          {
            heading: "إصلاحات Pixel التي نقدمها",
            body: [
              "تبدأ معظم زيارات Pixel بالشاشة أو البطارية. تستخدم هواتف Pixel شاشات OLED، لذا قد تترك سقطة قوية خطوطاً خضراء أو وردية أو بقعاً داكنة أو منطقة لا تستجيب للمس حتى لو بدا الزجاج سليماً. أما البطارية فتضعف تدريجياً: يبدأ الهاتف بالنفاد قبل العصر، أو يسخن أثناء الشحن، أو ينطفئ قبل أن يصل إلى الصفر.",
              "إلى جانب ذلك نصلح منافذ الشحن USB-C والكاميرات والسماعات والميكروفونات وأزرار التشغيل والصوت، والإطارات المنحنية والهياكل التالفة. ونعالج أيضاً مشكلات النظام مثل إعادة التشغيل المتكررة أو التوقف عند شعار Google. أما أضرار السوائل فلها خطوات خاصة لأن الماء قد يصيب عدة قطع معاً، وتشرح صفحة أضرار السوائل في أندرويد ما تفعله في الساعة الأولى.",
            ],
          },
          {
            heading: "أي إصلاح يحتاجه هاتف Pixel؟",
            body: [
              "ابدأ بما تراه. التشققات الظاهرة أو الخطوط أو الشاشة السوداء بينما يهتز الهاتف تشير إلى الشاشة. أما الهاتف السليم ظاهرياً الذي لا يصمد يوماً كاملاً فيشير إلى البطارية. وإذا كانت الشاشة ترتفع من أحد أطرافها، فتعامل معها كمشكلة بطارية أولاً، لأن البطارية المنتفخة قد تدفع الشاشة خارج الإطار.",
              "بعض الأعطال متداخلة. فهاتف Pixel الذي لا يشحن قد يكون منفذه مسدوداً، أو بطاريته متآكلة، أو دائرة الشحن فيه تالفة. لهذا يبدأ كل إصلاح بفحص تشخيصي. نخبرك بما وجدناه وبما نوصي به قبل بدء أي عمل، ونتواصل معك قبل تنفيذ أي شيء يتجاوز ما اتفقنا عليه.",
            ],
          },
          {
            heading: "تجهيز هاتف Pixel للإصلاح",
            body: [
              "انسخ بياناتك احتياطياً قبل الزيارة. ابحث عن «النسخ الاحتياطي» في الإعدادات وتأكد من تفعيل نسخ حساب Google، ثم افتح صور Google وتحقق من اكتمال رفع صورك. واحفظ كلمة مرور حساب Google أيضاً، فإذا احتاج الهاتف يوماً إلى إعادة ضبط، سيطلب هذا الحساب قبل أن تتمكن من إعداده من جديد.",
              "تتضمن إصدارات Pixel الحديثة «وضع الإصلاح» في الإعدادات > النظام. يتيح للفني اختبار الهاتف دون الاطلاع على صورك أو رسائلك أو حساباتك. وعند استلام الهاتف تخرج من هذا الوضع بتأكيد رمز PIN أو بصمتك. وإذا لم يظهر الخيار في طرازك، فاسأل الفريق عن طريقة الاختبار عند الحجز.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح Google Pixel في البحرين؟",
            a: "تعتمد التكلفة على الطراز ونوع العطل. أرسل طراز Pixel والمشكلة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "ما طرازات Pixel التي تصلحونها؟",
            a: "يحضر إلينا العملاء طرازات Pixel من الفئة a والفئة القياسية وفئة Pro من أجيال مختلفة. أرسل لنا طرازك بالضبط للتأكيد.",
          },
          {
            q: "هل يوجد ضمان على إصلاحات Pixel؟",
            a: "تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما الإصلاحات الأخرى فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل سأفقد بياناتي أثناء إصلاح Pixel؟",
            a: "إصلاح الشاشة أو البطارية لا يهدف إلى مسح الهاتف، لكننا ننصح دائماً بنسخة احتياطية كاملة أولاً. فعّل النسخ الاحتياطي في Google واترك صور Google تكمل المزامنة قبل زيارتك.",
          },
          {
            q: "أين أصلح هاتف Google Pixel في البحرين؟",
            a: "زر iLab في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة. ويمكنك أيضاً مراسلتنا أولاً عبر واتساب على ‎+973 3317 5700.",
          },
        ],
        issue: "إصلاح Pixel",
        device: "Google Pixel",
      },
    },
  },

  // ─────────────────────────── Google Pixel screen ───────────────────────────
  {
    slug: "google-pixel-screen-repair",
    kind: "repair",
    brand: "pixel",
    topic: "screen",
    parent: "google-pixel-repair",
    image: "android-screen",
    related: ["android-battery-replacement", "android-water-damage-repair", "google-pixel-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Google Pixel screen repair",
        title: "Google Pixel Screen Repair in Bahrain | iLab Tech Support",
        desc: "Cracked Pixel screen, green lines or dead touch? iLab repairs Google Pixel screens in Bahrain after a diagnostic scan. Visit Seef, Hoora or Manama.",
        eyebrow: "Google Pixel · Screen repair",
        h1: "Google Pixel screen repair in Bahrain",
        intro:
          "A cracked or glitching Pixel screen makes everything harder, from unlocking the phone to reading a message. iLab replaces Google Pixel screens at three service centers in Bahrain, once a diagnostic scan confirms what is wrong.",
        highlights: [
          "Diagnostic scan confirms the screen is the fault",
          "Touch, display and fingerprint unlock tested before you collect",
          "Walk in at Seef, Hoora or Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Cracked glass, but the picture still works",
            cause: "The outer glass has broken. On a Pixel it is bonded to the display, so cracks can reach the panel over time.",
            fix: "Cover sharp edges with clear tape and book a repair before the damage spreads.",
          },
          {
            label: "Green or pink lines across the screen",
            cause: "Damage to the OLED panel or its connector, usually after a drop or pressure.",
            fix: "Lines rarely fade on their own. A scan checks the panel and its connection before we replace it.",
          },
          {
            label: "Black screen, but the phone still rings or vibrates",
            cause: "The display has failed while the rest of the phone keeps working.",
            fix: "Keep it charged and message us your model. We confirm the display is the fault first.",
          },
          {
            label: "Touch dead in one area, or phantom taps",
            cause: "A damaged touch layer, often from a crack or pressure on the screen.",
            fix: "Remove the case and screen protector to rule them out, then bring it in for a diagnostic scan.",
          },
          {
            label: "Fingerprint unlock stopped working after a drop",
            cause: "Pixel models with an under-display sensor read your finger through the screen, so panel damage can block it.",
            fix: "We check the sensor during the scan. You may need to register your fingerprint again after the repair.",
          },
          {
            label: "Faint ghost image of icons or the keyboard",
            cause: "OLED burn-in from the same content shown for long periods at high brightness.",
            fix: "Burn-in stays with that panel. If it bothers you, a screen replacement removes it.",
          },
        ],
        steps: [
          {
            title: "Send your model and a photo",
            body: "Message your Pixel model from Settings > About phone and a photo of the damage on WhatsApp. If the screen is black, the model is printed on the original box.",
          },
          {
            title: "Back up and remove accessories",
            body: "If touch still works, back up to your Google account and let Google Photos finish syncing. Take off the case and any screen protector before you hand the phone over.",
          },
          {
            title: "Scan, replace, test",
            body: "We confirm the display is the fault and explain the repair before work begins. After fitting the new screen we test touch, brightness, the front camera and fingerprint unlock.",
          },
        ],
        guide: [
          {
            heading: "Signs your Pixel screen needs replacing",
            body: [
              "Not every scratch needs a repair today, but some signs do. Lines that appear after a drop, a black patch that spreads, flicker that started after an impact, or touch that stops working in one zone all point to a damaged panel. These faults tend to get worse, because cracked layers shift a little every time you press the screen.",
              "A cracked edge is more than cosmetic. Most recent Pixel phones are built to resist water, but a broken screen no longer seals the way it should. Dust, sweat and moisture can reach the inside. If your Pixel gets wet with a cracked screen, switch it off and treat it as water damage rather than waiting to see what happens.",
            ],
          },
          {
            heading: "Your Pixel screen and the fingerprint sensor",
            body: [
              "On many recent Pixel models the fingerprint sensor sits under the display and reads your finger through the glass. That means the new screen has to work with it. After a screen replacement it is normal to delete your saved fingerprints and register them again in your security settings. We test fingerprint unlock before you collect the phone.",
              "The front camera also sits in a small hole in the display on newer Pixels. After the repair we check that selfies are clear and that the screen switches off when you hold the phone to your ear during a call. If anything feels different once you are home, tell the team so they can take a look.",
            ],
          },
          {
            heading: "What to do before your visit",
            body: [
              "If the screen still responds, back up now. Search 'Backup' in Settings, check that Google backup is on, and let Google Photos finish uploading. A cracked screen can stop responding without warning, and a backup is far easier while you can still see what you are tapping.",
              "If touch has failed but the picture still works, a USB-C mouse or keyboard can sometimes let you unlock the phone and start a backup. Avoid pressing on the cracked area, and do not keep using a screen with loose glass. Cover it with clear tape, keep it away from keys in your pocket, and message us your model to book.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does a Google Pixel screen repair cost?",
            a: "It depends on the model and the damage. Message your Pixel model and a photo of the screen on WhatsApp for a quote.",
          },
          {
            q: "Can you replace only the glass on a Pixel?",
            a: "Pixel screens have the glass bonded to the display, so they are normally replaced as one part. The diagnostic scan confirms what your phone needs.",
          },
          {
            q: "Will fingerprint unlock work after the repair?",
            a: "We test fingerprint unlock before you collect the phone. You may need to register your fingerprints again on the new screen.",
          },
          {
            q: "Which Pixel models can you fix?",
            a: "We see Pixel phones from the a-series to the Pro models. Message your exact model on WhatsApp to confirm.",
          },
          {
            q: "Is there a warranty on Pixel screen repair?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Will I lose my photos when the screen is replaced?",
            a: "A screen replacement is not meant to erase your phone. Still, back up to your Google account first in case the scan finds another fault.",
          },
        ],
        issue: "Screen repair",
        device: "Google Pixel",
      },
      ar: {
        nav: "إصلاح شاشة Google Pixel",
        title: "إصلاح شاشة Google Pixel في البحرين | iLab Tech Support",
        desc: "شاشة Pixel متشققة أو خطوط خضراء أو لمس توقف عن العمل؟ تصلح iLab شاشات Google Pixel في البحرين بعد فحص تشخيصي. زرنا في السيف أو الحورة أو المنامة.",
        eyebrow: "Google Pixel · إصلاح الشاشة",
        h1: "إصلاح شاشة Google Pixel في البحرين",
        intro:
          "الشاشة المتشققة أو المضطربة في Pixel تصعّب كل شيء، من فتح القفل إلى قراءة رسالة. تستبدل iLab شاشات Google Pixel في ثلاثة مراكز خدمة في البحرين، بعد أن يؤكد الفحص التشخيصي سبب المشكلة.",
        highlights: [
          "فحص تشخيصي يؤكد أن الشاشة هي العطل",
          "اختبار اللمس والعرض وفتح القفل بالبصمة قبل التسليم",
          "زرنا مباشرة في السيف أو الحورة أو أم الحصم",
        ],
        symptoms: [
          {
            label: "زجاج متشقق والصورة ما زالت تعمل",
            cause: "انكسر الزجاج الخارجي. وفي Pixel يكون ملتصقاً بالشاشة، لذا قد تصل التشققات إلى اللوحة مع الوقت.",
            fix: "غطِّ الحواف الحادة بشريط لاصق شفاف واحجز الإصلاح قبل أن يتسع الضرر.",
          },
          {
            label: "خطوط خضراء أو وردية على الشاشة",
            cause: "تلف في لوحة OLED أو في موصلها، غالباً بعد سقوط أو ضغط.",
            fix: "نادراً ما تختفي الخطوط من تلقاء نفسها. يفحص التشخيص اللوحة وتوصيلها قبل الاستبدال.",
          },
          {
            label: "شاشة سوداء والهاتف ما زال يرن أو يهتز",
            cause: "تعطلت الشاشة بينما بقية الهاتف تعمل.",
            fix: "أبقِه مشحوناً وأرسل لنا طرازه. نتأكد أولاً من أن الشاشة هي العطل.",
          },
          {
            label: "اللمس لا يعمل في منطقة معينة أو ضغطات وهمية",
            cause: "تلف في طبقة اللمس، غالباً بسبب شق أو ضغط على الشاشة.",
            fix: "انزع الغطاء وواقي الشاشة لاستبعادهما، ثم أحضر الهاتف لفحص تشخيصي.",
          },
          {
            label: "البصمة توقفت عن العمل بعد سقوط",
            cause: "طرازات Pixel ذات المستشعر أسفل الشاشة تقرأ إصبعك عبرها، لذا قد يعيقه تلف اللوحة.",
            fix: "نفحص المستشعر أثناء التشخيص، وقد تحتاج إلى تسجيل بصمتك من جديد بعد الإصلاح.",
          },
          {
            label: "ظل باهت لأيقونات أو للوحة المفاتيح",
            cause: "احتراق في شاشة OLED بسبب عرض المحتوى نفسه طويلاً بسطوع مرتفع.",
            fix: "يبقى الاحتراق في اللوحة نفسها. إن كان يزعجك، فاستبدال الشاشة يزيله.",
          },
        ],
        steps: [
          {
            title: "أرسل الطراز وصورة",
            body: "أرسل عبر واتساب طراز Pixel من الإعدادات > حول الهاتف مع صورة للضرر. وإذا كانت الشاشة سوداء، فالطراز مطبوع على العلبة الأصلية.",
          },
          {
            title: "انسخ بياناتك وانزع الملحقات",
            body: "إن كان اللمس يعمل، انسخ بياناتك إلى حساب Google واترك صور Google تكمل المزامنة. وانزع الغطاء وأي واقٍ للشاشة قبل تسليم الهاتف.",
          },
          {
            title: "فحص ثم استبدال ثم اختبار",
            body: "نؤكد أن الشاشة هي العطل ونشرح الإصلاح قبل بدء العمل. وبعد تركيب الشاشة الجديدة نختبر اللمس والسطوع والكاميرا الأمامية وفتح القفل بالبصمة.",
          },
        ],
        guide: [
          {
            heading: "علامات تدل على حاجة شاشة Pixel إلى الاستبدال",
            body: [
              "ليس كل خدش بحاجة إلى إصلاح فوري، لكن بعض العلامات تستدعيه. الخطوط التي تظهر بعد سقوط، أو بقعة سوداء تتسع، أو وميض بدأ بعد صدمة، أو لمس يتوقف في منطقة معينة، كلها تشير إلى لوحة تالفة. وتميل هذه الأعطال إلى التفاقم، لأن الطبقات المتشققة تتحرك قليلاً مع كل ضغطة على الشاشة.",
              "الحافة المتشققة ليست مسألة شكل فقط. صُممت معظم هواتف Pixel الحديثة لتقاوم الماء، لكن الشاشة المكسورة لم تعد تُحكم الإغلاق كما ينبغي، فيصل الغبار والعرق والرطوبة إلى الداخل. وإذا تبلل هاتفك وشاشته متشققة، فأطفئه وتعامل معه كضرر سوائل بدلاً من الانتظار.",
            ],
          },
          {
            heading: "شاشة Pixel ومستشعر البصمة",
            body: [
              "في كثير من طرازات Pixel الحديثة يقع مستشعر البصمة أسفل الشاشة ويقرأ إصبعك عبر الزجاج، لذا يجب أن تعمل الشاشة الجديدة معه. ومن الطبيعي بعد استبدال الشاشة أن تحذف البصمات المحفوظة وتسجلها من جديد في إعدادات الأمان. ونختبر فتح القفل بالبصمة قبل أن تستلم الهاتف.",
              "وتقع الكاميرا الأمامية أيضاً في ثقب صغير داخل الشاشة في طرازات Pixel الأحدث. بعد الإصلاح نتحقق من وضوح الصور الأمامية، ومن أن الشاشة تنطفئ عندما تقرّب الهاتف من أذنك أثناء المكالمة. وإذا لاحظت أي اختلاف بعد عودتك إلى المنزل، فأخبر الفريق ليفحصه.",
            ],
          },
          {
            heading: "ماذا تفعل قبل زيارتك",
            body: [
              "إذا كانت الشاشة ما زالت تستجيب، فانسخ بياناتك الآن. ابحث عن «النسخ الاحتياطي» في الإعدادات، وتأكد من تفعيل نسخ Google، واترك صور Google تكمل الرفع. قد تتوقف الشاشة المتشققة عن الاستجابة فجأة، والنسخ الاحتياطي أسهل بكثير ما دمت ترى ما تلمسه.",
              "إذا توقف اللمس لكن الصورة ما زالت ظاهرة، فقد تساعدك أحياناً فأرة أو لوحة مفاتيح بمنفذ USB-C على فتح القفل وبدء النسخ الاحتياطي. تجنب الضغط على المنطقة المتشققة، ولا تواصل استخدام شاشة زجاجها مفكك. غطّها بشريط شفاف، وأبعدها عن المفاتيح في جيبك، وأرسل لنا طرازك للحجز.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح شاشة Google Pixel؟",
            a: "تعتمد على الطراز وحجم الضرر. أرسل طراز Pixel وصورة للشاشة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن استبدال الزجاج فقط في Pixel؟",
            a: "زجاج شاشة Pixel ملتصق بالعرض، لذا تُستبدل عادة كقطعة واحدة. ويؤكد الفحص التشخيصي ما يحتاجه هاتفك.",
          },
          {
            q: "هل ستعمل البصمة بعد الإصلاح؟",
            a: "نختبر فتح القفل بالبصمة قبل أن تستلم الهاتف. وقد تحتاج إلى تسجيل بصماتك من جديد على الشاشة الجديدة.",
          },
          {
            q: "ما طرازات Pixel التي تصلحونها؟",
            a: "نستقبل هواتف Pixel من الفئة a وحتى طرازات Pro. أرسل طرازك بالضبط عبر واتساب للتأكيد.",
          },
          {
            q: "هل يوجد ضمان على إصلاح شاشة Pixel؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل سأفقد صوري عند استبدال الشاشة؟",
            a: "استبدال الشاشة لا يهدف إلى مسح الهاتف. ومع ذلك انسخ بياناتك إلى حساب Google أولاً تحسباً لاكتشاف عطل آخر أثناء الفحص.",
          },
        ],
        issue: "إصلاح الشاشة",
        device: "Google Pixel",
      },
    },
  },

  // ──────────────────────────── Android phone hub ────────────────────────────
  {
    slug: "android-phone-repair",
    kind: "hub",
    brand: "android",
    topic: "general",
    image: "android",
    related: ["samsung-repair", "xiaomi-repair", "oneplus-oppo-vivo-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Android phone repair",
        title: "Android Phone Repair in Bahrain | iLab Tech Support",
        desc: "Xiaomi, Huawei, Honor, OnePlus, Oppo, Vivo or Pixel? iLab repairs all Android phones in Bahrain: screens, batteries, ports and water damage. Message your model.",
        eyebrow: "All Android brands · Bahrain",
        h1: "Android phone repair in Bahrain",
        intro:
          "Whatever brand is on the back, bring it to iLab. We repair Android phones from Samsung, Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and other brands at three service centers in Bahrain.",
        highlights: [
          "Samsung, Pixel, Huawei, Honor, Xiaomi, OnePlus, Oppo, Vivo and more",
          "One-year waterproof warranty on battery service and replacement",
          "Diagnostic scan first, repair explained before work begins",
        ],
        symptoms: [
          {
            label: "Cracked screen or lines on the display",
            cause: "Impact damage to the glass, the OLED or LCD panel underneath, or both.",
            fix: "See Android screen repair, and message your exact model so we can check the right screen.",
          },
          {
            label: "Battery will not last the day",
            cause: "Battery wear, an app draining power in the background, or both.",
            fix: "Check Settings > Battery for a power-hungry app first. If nothing stands out, book a battery check.",
          },
          {
            label: "Phone fell in water or had a drink spilled on it",
            cause: "Liquid can reach the board, charge port, speaker and screen connectors.",
            fix: "Switch it off, do not charge it, and bring it to a branch as soon as you can.",
          },
          {
            label: "Not charging, or the cable feels loose",
            cause: "Lint in the USB-C port, a worn port or a fault in the charging circuit.",
            fix: "Try a different cable and charger first, then bring it in for a diagnostic scan.",
          },
          {
            label: "Callers cannot hear you, or the speaker sounds muffled",
            cause: "Blocked grilles, liquid exposure or a faulty speaker or microphone.",
            fix: "Test with speakerphone and a voice recording, then let the scan pinpoint the part.",
          },
          {
            label: "Freezes on the brand logo when switched on",
            cause: "Corrupted software after an update, very low storage or a deeper hardware fault.",
            fix: "Avoid repeated force restarts. Bring it in so the scan can show whether it is software or hardware.",
          },
        ],
        steps: [
          {
            title: "Find your exact model",
            body: "Open Settings > About phone and note the model name and number. Android brands often sell several versions under one name, and those details decide which parts fit.",
          },
          {
            title: "Back up the way your brand works",
            body: "Most Android phones back up to a Google account. Samsung also offers Samsung Cloud, and newer Huawei phones use Huawei Cloud. Note your account passwords before you visit.",
          },
          {
            title: "Visit for a diagnostic scan",
            body: "Walk in at Seef, Hoora or Umm Al Hassam. The scan finds the fault, we explain the repair before starting, and we call you before any extra work.",
          },
        ],
        guide: [
          {
            heading: "One team for every Android brand",
            body: [
              "Android phones share an operating system, but the hardware underneath varies a lot. A Samsung Galaxy, a Redmi Note and a OnePlus may all charge over USB-C and use an OLED screen, yet their parts, adhesives and internal layouts are different. Some brands put the fingerprint sensor under the display, while others build it into the power button on the side.",
              "That is why we ask for your exact model and start with a diagnostic scan. We have dedicated pages for the brands we see most: Samsung Galaxy phones including foldables, Google Pixel, Huawei and Honor, Xiaomi, Redmi and Poco, and OnePlus, Oppo and Vivo. If your brand is not on that list, message us anyway with the model.",
            ],
          },
          {
            heading: "What we repair on Android phones",
            body: [
              "The most common jobs are cracked or failed screens, worn batteries and charge ports that no longer hold a cable. We also handle cameras, speakers and microphones, power and volume buttons, bent frames and damaged housings, liquid damage, and software problems such as boot loops, constant freezing and phones that will not finish an update.",
              "Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book. Whatever the job, you hear what we found and what we recommend before any work begins, and we contact you before doing anything beyond what you agreed.",
            ],
          },
          {
            heading: "What to tell us about your phone",
            body: [
              "The more we know, the better we can prepare. Send the brand and full model name, such as 'Redmi Note 13 Pro 5G' rather than just 'Redmi'. If you can, add the model number from Settings > About phone. On some brands it sits one level deeper, under a section with a name like 'All specs' or 'Specifications'.",
              "Then describe what happened and when. Did the problem start after a drop, a swim, an update or a new charger? Does it happen all the time or only now and then? A short video of a flicker or a restart loop helps a lot, because it points the diagnostic scan in the right direction from the start.",
            ],
          },
        ],
        faq: [
          {
            q: "Which Android brands do you repair?",
            a: "We repair Samsung, Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and other Android brands. Message your model on WhatsApp to confirm.",
          },
          {
            q: "How much does an Android phone repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your brand, model and the problem on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on Android repairs?",
            a: "Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Can you fix Android software problems?",
            a: "Yes. Boot loops, freezing and failed updates are software problems we handle. The diagnostic scan first checks that no hardware fault is behind them.",
          },
          {
            q: "Should I factory reset my phone before a repair?",
            a: "Usually not. Back up first, and keep your Google account password handy, because a reset phone asks for it before it can be set up again.",
          },
          {
            q: "Where can I get my Android phone repaired in Bahrain?",
            a: "Visit iLab at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama, or message us on WhatsApp on +973 3317 5700.",
          },
        ],
        issue: "Android repair",
        device: "Android phone",
      },
      ar: {
        nav: "إصلاح هواتف أندرويد",
        title: "إصلاح هواتف أندرويد في البحرين | iLab Tech Support",
        desc: "شاومي أو هواوي أو هونر أو ون بلس أو أوبو أو فيفو أو Pixel؟ تصلح iLab جميع هواتف أندرويد في البحرين: الشاشات والبطاريات والمنافذ وأضرار السوائل. أرسل طرازك.",
        eyebrow: "جميع علامات أندرويد · البحرين",
        h1: "إصلاح هواتف أندرويد في البحرين",
        intro:
          "أياً كانت العلامة التجارية على ظهر هاتفك، أحضره إلى iLab. نصلح هواتف أندرويد من سامسونج وGoogle Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وغيرها، في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "سامسونج وPixel وهواوي وهونر وشاومي وون بلس وأوبو وفيفو وغيرها",
          "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
          "فحص تشخيصي أولاً، وشرح الإصلاح قبل بدء العمل",
        ],
        symptoms: [
          {
            label: "شاشة مكسورة أو خطوط على العرض",
            cause: "ضرر من صدمة أصاب الزجاج أو لوحة OLED أو LCD أسفله، أو كليهما.",
            fix: "اطّلع على صفحة إصلاح شاشات أندرويد، وأرسل طرازك بالضبط لنتحقق من الشاشة المناسبة.",
          },
          {
            label: "البطارية لا تصمد يوماً كاملاً",
            cause: "تآكل البطارية، أو تطبيق يستنزف الطاقة في الخلفية، أو الاثنان معاً.",
            fix: "راجع الإعدادات > البطارية بحثاً عن تطبيق مستهلك للطاقة أولاً. وإن لم تجد شيئاً، احجز فحصاً للبطارية.",
          },
          {
            label: "سقط الهاتف في الماء أو انسكب عليه مشروب",
            cause: "قد يصل السائل إلى اللوحة الأم ومنفذ الشحن والسماعة وموصلات الشاشة.",
            fix: "أطفئه، ولا تشحنه، وأحضره إلى أحد فروعنا في أقرب وقت.",
          },
          {
            label: "لا يشحن أو الكابل غير ثابت",
            cause: "وبر داخل منفذ USB-C، أو منفذ متآكل، أو عطل في دائرة الشحن.",
            fix: "جرّب كابلاً وشاحناً مختلفين أولاً، ثم أحضره لفحص تشخيصي.",
          },
          {
            label: "المتصل لا يسمعك أو الصوت مكتوم",
            cause: "فتحات مسدودة، أو تعرض للسوائل، أو عطل في السماعة أو الميكروفون.",
            fix: "جرّب مكبر الصوت وتسجيلاً صوتياً، ثم دع الفحص يحدد القطعة المعطلة.",
          },
          {
            label: "يتجمد عند شعار الشركة عند التشغيل",
            cause: "نظام تالف بعد تحديث، أو مساحة تخزين ممتلئة تقريباً، أو عطل أعمق في القطع.",
            fix: "تجنب إعادة التشغيل القسرية المتكررة. أحضره ليكشف الفحص إن كان العطل في النظام أم في القطع.",
          },
        ],
        steps: [
          {
            title: "اعرف طرازك بالضبط",
            body: "افتح الإعدادات > حول الهاتف ودوّن اسم الطراز ورقمه. كثيراً ما تبيع شركات أندرويد عدة إصدارات تحت الاسم نفسه، وهذه التفاصيل تحدد القطع المناسبة.",
          },
          {
            title: "انسخ بياناتك بطريقة علامتك التجارية",
            body: "تنسخ معظم هواتف أندرويد بياناتها إلى حساب Google. وتوفر سامسونج أيضاً Samsung Cloud، بينما تستخدم هواتف هواوي الأحدث Huawei Cloud. دوّن كلمات مرور حساباتك قبل الزيارة.",
          },
          {
            title: "زرنا لإجراء فحص تشخيصي",
            body: "زرنا في السيف أو الحورة أو أم الحصم. يحدد الفحص العطل، ونشرح الإصلاح قبل البدء، ونتصل بك قبل أي عمل إضافي.",
          },
        ],
        guide: [
          {
            heading: "فريق واحد لكل علامات أندرويد",
            body: [
              "تشترك هواتف أندرويد في نظام التشغيل، لكن القطع الداخلية تختلف كثيراً. فهاتف سامسونج Galaxy وهاتف ريدمي Note وهاتف ون بلس قد تشحن جميعها عبر USB-C وتستخدم شاشات OLED، ومع ذلك تختلف قطعها ومواد لصقها وتصميمها الداخلي. بعض الشركات تضع مستشعر البصمة أسفل الشاشة، وبعضها يدمجه في زر التشغيل الجانبي.",
              "لهذا نطلب طرازك بالضبط ونبدأ بفحص تشخيصي. ولدينا صفحات مخصصة للعلامات الأكثر شيوعاً لدينا: هواتف سامسونج Galaxy ومنها القابلة للطي، وGoogle Pixel، وهواوي وهونر، وشاومي وريدمي وبوكو، وون بلس وأوبو وفيفو. وإذا لم تجد علامتك في هذه القائمة، فراسلنا على أي حال مع اسم الطراز.",
            ],
          },
          {
            heading: "ما نصلحه في هواتف أندرويد",
            body: [
              "أكثر الأعمال شيوعاً هي الشاشات المكسورة أو المعطلة، والبطاريات المتآكلة، ومنافذ الشحن التي لم تعد تثبّت الكابل. ونصلح أيضاً الكاميرات والسماعات والميكروفونات وأزرار التشغيل والصوت، والإطارات المنحنية والهياكل التالفة، وأضرار السوائل، ومشكلات النظام مثل إعادة التشغيل المتكررة والتجمد المستمر والتحديثات التي لا تكتمل.",
              "تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما الإصلاحات الأخرى فاسأل فريقنا عن تفاصيل الضمان عند الحجز. ومهما كان العمل، نخبرك بما وجدناه وبما نوصي به قبل البدء، ونتواصل معك قبل تنفيذ أي شيء يتجاوز ما اتفقنا عليه.",
            ],
          },
          {
            heading: "ما الذي تخبرنا به عن هاتفك",
            body: [
              "كلما عرفنا أكثر، استعددنا بشكل أفضل. أرسل العلامة التجارية واسم الطراز كاملاً، مثل «Redmi Note 13 Pro 5G» بدلاً من «ريدمي» فقط. وإن أمكن، أضف رقم الطراز من الإعدادات > حول الهاتف. وفي بعض العلامات يكون في مستوى أعمق، داخل قسم باسم مثل «كل المواصفات» أو «المواصفات».",
              "ثم صف ما حدث ومتى. هل بدأت المشكلة بعد سقوط أو سباحة أو تحديث أو شاحن جديد؟ هل تحدث طوال الوقت أم من حين لآخر؟ ويساعدنا كثيراً مقطع فيديو قصير لوميض الشاشة أو لإعادة التشغيل المتكررة، لأنه يوجه الفحص التشخيصي في الاتجاه الصحيح منذ البداية.",
            ],
          },
        ],
        faq: [
          {
            q: "ما علامات أندرويد التي تصلحونها؟",
            a: "نصلح هواتف سامسونج وGoogle Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وغيرها من علامات أندرويد. أرسل طرازك عبر واتساب للتأكيد.",
          },
          {
            q: "كم تكلفة إصلاح هاتف أندرويد في البحرين؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل العلامة والطراز والمشكلة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على إصلاحات أندرويد؟",
            a: "تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما الإصلاحات الأخرى فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل تصلحون مشكلات نظام أندرويد؟",
            a: "نعم. إعادة التشغيل المتكررة والتجمد والتحديثات الفاشلة من مشكلات النظام التي نعالجها، ويتحقق الفحص التشخيصي أولاً من عدم وجود عطل في القطع وراءها.",
          },
          {
            q: "هل أعيد ضبط المصنع قبل الإصلاح؟",
            a: "غالباً لا. انسخ بياناتك احتياطياً أولاً، واحتفظ بكلمة مرور حساب Google، لأن الهاتف بعد إعادة الضبط يطلبها قبل إعداده من جديد.",
          },
          {
            q: "أين أصلح هاتف أندرويد في البحرين؟",
            a: "زر iLab في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة، أو راسلنا عبر واتساب على ‎+973 3317 5700.",
          },
        ],
        issue: "إصلاح أندرويد",
        device: "هاتف أندرويد",
      },
    },
  },

  // ─────────────────────────── Android screen repair ──────────────────────────
  {
    slug: "android-screen-repair",
    kind: "repair",
    brand: "android",
    topic: "screen",
    parent: "android-phone-repair",
    image: "android-screen",
    related: ["google-pixel-screen-repair", "samsung-screen-repair", "android-battery-replacement"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Android screen repair",
        title: "Android Screen Repair in Bahrain | Xiaomi, Huawei & More",
        desc: "Cracked Xiaomi, Huawei, Honor, Oppo or Vivo screen? iLab repairs Android phone screens in Bahrain. Message your model on WhatsApp so we check the right part.",
        eyebrow: "Android screens · Bahrain",
        h1: "Android screen repair in Bahrain",
        intro:
          "From a Redmi with a spider-web crack to a curved Honor display full of lines, Android screens vary a lot between brands. iLab repairs Android phone screens at three service centers in Bahrain, starting with your exact model and a diagnostic scan.",
        highlights: [
          "Screens for Xiaomi, Huawei, Honor, OnePlus, Oppo, Vivo and more",
          "Diagnostic scan confirms the screen is the only fault",
          "Touch, display and front camera tested before you collect",
        ],
        symptoms: [
          {
            label: "Spider-web crack across the glass",
            cause: "Impact on the glass. On most Android phones the glass and display are bonded together.",
            fix: "Cover sharp edges with clear tape and book a screen repair before the cracks spread.",
          },
          {
            label: "Lines, colour blotches or ink-like spots",
            cause: "A damaged OLED or LCD panel. Ink-like spots on OLED screens often spread over a few days.",
            fix: "Back up while you can still see the screen, then bring it in for a scan.",
          },
          {
            label: "Screen goes dark but the phone still rings",
            cause: "A failed display, or a display connector knocked loose by a drop.",
            fix: "Keep it charged and message your model. The scan checks the connector before the panel is replaced.",
          },
          {
            label: "Curved edges register touches on their own",
            cause: "Damage along a curved edge, or a screen protector lifting on the curve.",
            fix: "Remove the protector first. If the phantom touches continue, the panel edge may be damaged.",
          },
          {
            label: "In-display fingerprint sensor stopped working",
            cause: "The sensor reads through the display, so a cracked panel can stop it reading your finger.",
            fix: "We check the sensor during the scan. After a new screen you may need to register your fingerprint again.",
          },
          {
            label: "Screen bulging out of the frame",
            cause: "Usually a swollen battery behind the display, not the screen itself.",
            fix: "Stop charging and do not press the screen back in. See Android battery replacement.",
          },
        ],
        steps: [
          {
            title: "Match the right screen",
            body: "Send your brand, full model name and the model number from Settings > About phone, plus a photo of the damage. Screens can differ even between models that share a name.",
          },
          {
            title: "Back up while the screen works",
            body: "Back up to your Google account or your brand's cloud and note the passwords. Remove the case and screen protector before you hand the phone over.",
          },
          {
            title: "Scan, fit, test",
            body: "We confirm the panel is the fault and explain the repair before work begins. After fitting, we test touch across the whole screen, brightness, the front camera and fingerprint unlock where your phone has it.",
          },
        ],
        guide: [
          {
            heading: "Why Android screens differ so much",
            body: [
              "Android brands use different screen technology, sometimes within the same range. Many mid-range and flagship phones from Xiaomi, OnePlus, Oppo, Vivo and Honor use OLED panels, while some lower-cost models still use LCD. OLED damage often shows as green or pink lines and black spots that creep outwards. A broken LCD tends to show bright patches, light bleeding from the edges or a dark screen.",
              "Shape matters too. Curved-edge screens, found on some Huawei, Honor, Vivo and Xiaomi models, need more care to remove and refit than flat ones. Punch-hole cameras and in-display fingerprint sensors sit right behind the panel, so the new screen has to line up with them. Telling us your exact model lets us check the correct screen before you visit.",
            ],
          },
          {
            heading: "Repair the screen or replace the phone?",
            body: [
              "If the rest of the phone works well, a new screen usually makes more sense than a new phone. You keep the phone you know, without moving accounts and apps to another device. It is worth thinking twice if the phone is also very slow, has a battery that barely lasts, or no longer receives software updates from its maker.",
              "You get a clear picture after the diagnostic scan. If we find something else, such as a weak battery or liquid traces under the screen, we tell you and contact you before doing any extra work. You decide what goes ahead, and nothing beyond the agreed repair is done without your approval.",
            ],
          },
          {
            heading: "Protecting your new screen",
            body: [
              "A case with a raised lip around the screen does most of the work. On curved screens, pick a protector made for curved glass on your exact model, so the edges stay sensitive to touch and the protector does not lift. Flat-screen phones are simpler: a tempered glass protector cut for your model is usually enough.",
              "Habits matter as much as accessories. Avoid keeping the phone in a back pocket, where sitting down bends it. Keep it away from keys and coins. In the Bahrain summer, do not leave it on a car dashboard, because strong heat can soften screen adhesives and is hard on the battery too.",
            ],
          },
        ],
        faq: [
          {
            q: "Which Android phone screens do you repair?",
            a: "We repair screens on Samsung, Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and other Android phones. Message your exact model to confirm.",
          },
          {
            q: "How much is an Android screen replacement in Bahrain?",
            a: "It depends on the brand, the model and the damage. Message your model and a photo of the screen on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on Android screen repair?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Can you repair a curved Android screen?",
            a: "Yes, curved displays are part of what we repair. They need more care than flat screens, so message your model first and we will confirm.",
          },
          {
            q: "Why do you need my exact model?",
            a: "Screens often differ between versions that share a name, such as standard, Pro and 5G editions. The exact model helps us match the right part.",
          },
        ],
        issue: "Screen repair",
        device: "Android phone",
      },
      ar: {
        nav: "إصلاح شاشات أندرويد",
        title: "إصلاح شاشات أندرويد في البحرين | شاومي وهواوي وغيرها",
        desc: "شاشة شاومي أو هواوي أو هونر أو أوبو أو فيفو مكسورة؟ تصلح iLab شاشات هواتف أندرويد في البحرين. أرسل طرازك بالضبط عبر واتساب لنتحقق من القطعة المناسبة.",
        eyebrow: "شاشات أندرويد · البحرين",
        h1: "إصلاح شاشات أندرويد في البحرين",
        intro:
          "من هاتف ريدمي بتشقق يشبه شبكة العنكبوت إلى شاشة هونر منحنية مليئة بالخطوط، تختلف شاشات أندرويد كثيراً بين علامة وأخرى. تصلح iLab شاشات هواتف أندرويد في ثلاثة مراكز خدمة في البحرين، ونبدأ بطرازك بالضبط وبفحص تشخيصي.",
        highlights: [
          "شاشات لهواتف شاومي وهواوي وهونر وون بلس وأوبو وفيفو وغيرها",
          "فحص تشخيصي يؤكد أن الشاشة هي العطل الوحيد",
          "اختبار اللمس والعرض والكاميرا الأمامية قبل التسليم",
        ],
        symptoms: [
          {
            label: "تشقق يشبه شبكة العنكبوت على الزجاج",
            cause: "صدمة على الزجاج. وفي معظم هواتف أندرويد يكون الزجاج ملتصقاً بالشاشة.",
            fix: "غطِّ الحواف الحادة بشريط شفاف واحجز إصلاح الشاشة قبل أن تتسع التشققات.",
          },
          {
            label: "خطوط أو بقع ملونة أو بقع تشبه الحبر",
            cause: "تلف في لوحة OLED أو LCD. والبقع التي تشبه الحبر في شاشات OLED تتسع غالباً خلال أيام.",
            fix: "انسخ بياناتك ما دمت ترى الشاشة، ثم أحضر الهاتف للفحص.",
          },
          {
            label: "الشاشة مظلمة والهاتف ما زال يرن",
            cause: "تعطل الشاشة، أو انفصال موصلها بسبب سقوط.",
            fix: "أبقِه مشحوناً وأرسل طرازه. يفحص التشخيص الموصل قبل استبدال اللوحة.",
          },
          {
            label: "الحواف المنحنية تسجل لمسات من تلقاء نفسها",
            cause: "تلف على طول الحافة المنحنية، أو واقي شاشة مرتفع عند الانحناء.",
            fix: "انزع الواقي أولاً. وإذا استمرت اللمسات الوهمية، فقد تكون حافة اللوحة تالفة.",
          },
          {
            label: "مستشعر البصمة في الشاشة توقف",
            cause: "يقرأ المستشعر إصبعك عبر الشاشة، لذا قد يمنعه تشقق اللوحة من القراءة.",
            fix: "نفحص المستشعر أثناء التشخيص، وقد تحتاج إلى تسجيل بصمتك من جديد بعد تركيب الشاشة الجديدة.",
          },
          {
            label: "الشاشة تبرز خارج الإطار",
            cause: "غالباً بطارية منتفخة خلف الشاشة، وليست الشاشة نفسها.",
            fix: "توقف عن الشحن ولا تضغط الشاشة لإعادتها. اطّلع على صفحة استبدال بطاريات أندرويد.",
          },
        ],
        steps: [
          {
            title: "نطابق الشاشة الصحيحة",
            body: "أرسل العلامة التجارية واسم الطراز كاملاً ورقمه من الإعدادات > حول الهاتف، مع صورة للضرر. فقد تختلف الشاشات حتى بين طرازات تحمل الاسم نفسه.",
          },
          {
            title: "انسخ بياناتك ما دامت الشاشة تعمل",
            body: "انسخ بياناتك إلى حساب Google أو إلى السحابة الخاصة بعلامة هاتفك، ودوّن كلمات المرور. وانزع الغطاء وواقي الشاشة قبل تسليم الهاتف.",
          },
          {
            title: "فحص ثم تركيب ثم اختبار",
            body: "نؤكد أن اللوحة هي العطل ونشرح الإصلاح قبل بدء العمل. وبعد التركيب نختبر اللمس على الشاشة كلها والسطوع والكاميرا الأمامية وفتح القفل بالبصمة إن كان هاتفك يدعمها.",
          },
        ],
        guide: [
          {
            heading: "لماذا تختلف شاشات أندرويد كثيراً",
            body: [
              "تستخدم علامات أندرويد تقنيات شاشات مختلفة، أحياناً داخل الفئة نفسها. فكثير من الهواتف المتوسطة والرائدة من شاومي وون بلس وأوبو وفيفو وهونر تستخدم لوحات OLED، بينما لا تزال بعض الطرازات الاقتصادية تستخدم LCD. يظهر تلف OLED غالباً كخطوط خضراء أو وردية وبقع سوداء تزحف إلى الخارج، أما شاشة LCD المكسورة فتظهر عليها بقع ساطعة أو تسرب ضوء من الحواف أو شاشة مظلمة.",
              "والشكل مهم أيضاً. فالشاشات المنحنية الحواف، الموجودة في بعض طرازات هواوي وهونر وفيفو وشاومي، تحتاج إلى عناية أكبر في الفك والتركيب من الشاشات المسطحة. وتقع كاميرات الثقب ومستشعرات البصمة المدمجة خلف اللوحة مباشرة، لذا يجب أن تتطابق الشاشة الجديدة معها. ومعرفة طرازك بالضبط تتيح لنا التحقق من الشاشة الصحيحة قبل زيارتك.",
            ],
          },
          {
            heading: "إصلاح الشاشة أم تغيير الهاتف؟",
            body: [
              "إذا كانت بقية الهاتف تعمل جيداً، فالشاشة الجديدة غالباً أكثر منطقية من هاتف جديد. تحتفظ بالهاتف الذي اعتدت عليه دون نقل حساباتك وتطبيقاتك إلى جهاز آخر. لكن فكّر جيداً إذا كان الهاتف أيضاً بطيئاً جداً، أو بطاريته بالكاد تصمد، أو توقفت الشركة المصنعة عن إرسال تحديثات النظام له.",
              "ستتضح لك الصورة بعد الفحص التشخيصي. فإذا وجدنا مشكلة أخرى، مثل بطارية ضعيفة أو آثار سوائل تحت الشاشة، نخبرك ونتواصل معك قبل أي عمل إضافي. أنت من يقرر ما يُنفذ، ولا نقوم بأي شيء خارج الإصلاح المتفق عليه دون موافقتك.",
            ],
          },
          {
            heading: "حماية شاشتك الجديدة",
            body: [
              "الغطاء ذو الحافة المرتفعة حول الشاشة يؤدي معظم المهمة. وفي الشاشات المنحنية اختر واقياً مصمماً للزجاج المنحني في طرازك بالضبط، حتى تبقى الحواف حساسة للمس ولا يرتفع الواقي. أما الهواتف ذات الشاشة المسطحة فأمرها أبسط، وغالباً يكفيها واقٍ من الزجاج المقوى مقصوص لطرازها.",
              "العادات لا تقل أهمية عن الملحقات. تجنب وضع الهاتف في الجيب الخلفي حيث ينثني عند الجلوس، وأبعده عن المفاتيح والعملات المعدنية. وفي صيف البحرين لا تتركه على لوحة القيادة في السيارة، لأن الحرارة الشديدة قد تُضعف مواد لصق الشاشة وتضر بالبطارية أيضاً.",
            ],
          },
        ],
        faq: [
          {
            q: "ما شاشات هواتف أندرويد التي تصلحونها؟",
            a: "نصلح شاشات هواتف سامسونج وGoogle Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وغيرها. أرسل طرازك بالضبط للتأكيد.",
          },
          {
            q: "كم تكلفة استبدال شاشة أندرويد في البحرين؟",
            a: "تعتمد على العلامة والطراز وحجم الضرر. أرسل طرازك وصورة للشاشة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على إصلاح شاشات أندرويد؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل تصلحون شاشات أندرويد المنحنية؟",
            a: "نعم، الشاشات المنحنية من ضمن ما نصلحه. وهي تحتاج إلى عناية أكبر من الشاشات المسطحة، لذا أرسل طرازك أولاً لنؤكد لك.",
          },
          {
            q: "لماذا تحتاجون طراز هاتفي بالضبط؟",
            a: "كثيراً ما تختلف الشاشات بين إصدارات تحمل الاسم نفسه، مثل الإصدار العادي وPro و5G. ومعرفة الطراز بالضبط تساعدنا على مطابقة القطعة الصحيحة.",
          },
        ],
        issue: "إصلاح الشاشة",
        device: "هاتف أندرويد",
      },
    },
  },

  // ───────────────────────── Android battery replacement ─────────────────────────
  {
    slug: "android-battery-replacement",
    kind: "repair",
    brand: "android",
    topic: "battery",
    parent: "android-phone-repair",
    image: "android-battery",
    related: ["android-screen-repair", "android-water-damage-repair", "samsung-battery-replacement"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Android battery replacement",
        title: "Android Battery Replacement in Bahrain | 1-Year Warranty",
        desc: "Android phone dying early or swelling? iLab replaces batteries for Xiaomi, Huawei, Oppo, Vivo, OnePlus and more in Bahrain, with a one-year waterproof warranty.",
        eyebrow: "Android batteries · Bahrain",
        h1: "Android battery replacement in Bahrain",
        intro:
          "When your Android phone needs a charger by lunchtime, the battery is often worn out. iLab replaces batteries in phones from Xiaomi, Huawei, Honor, Oppo, Vivo, OnePlus and other brands at three Bahrain service centers, with a one-year waterproof warranty.",
        highlights: [
          "One-year waterproof warranty on battery service and replacement",
          "Diagnostic scan confirms the battery is the real fault",
          "Batteries for Xiaomi, Huawei, Honor, OnePlus, Oppo, Vivo and more",
        ],
        symptoms: [
          {
            label: "Needs charging twice a day",
            cause: "The battery has lost capacity with age and charge cycles.",
            fix: "Check Settings > Battery for an app draining power. If nothing stands out, book a battery check.",
          },
          {
            label: "Shuts down at 15–30% charge",
            cause: "A worn battery cannot hold its voltage when the phone suddenly asks for more power.",
            fix: "Note the percentage when it happens and tell us. The scan confirms whether the battery is the cause.",
          },
          {
            label: "Back cover or screen bulging",
            cause: "A swollen battery. This needs attention straight away.",
            fix: "Stop charging and using it, keep it somewhere cool and bring it in. Do not press on it.",
          },
          {
            label: "Phone gets hot while charging",
            cause: "Battery wear, a damaged cable or charger, or a fault in the charging circuit.",
            fix: "Try the charger that came with the phone and a different cable. If the heat continues, stop and book a scan.",
          },
          {
            label: "Percentage jumps around or freezes",
            cause: "An aging battery, or battery readings that no longer match the real charge.",
            fix: "Note when it happens and tell us. The diagnostic scan checks the battery itself.",
          },
          {
            label: "Only works while plugged in",
            cause: "A battery at the end of its life, or a fault in the charging system.",
            fix: "Bring it with your usual cable. We check the battery and the port before recommending a repair.",
          },
        ],
        steps: [
          {
            title: "Check and note",
            body: "Look at Settings > Battery to see if one app is draining power, and note your model from Settings > About phone. If your phone shows a battery health figure, write that down too.",
          },
          {
            title: "Back up and bring your charger",
            body: "Back up to your Google account or your brand's cloud. Bring the charger and cable you normally use, as a charging problem is sometimes in the accessory, not the battery.",
          },
          {
            title: "Scan, replace, test",
            body: "We confirm the battery is the fault and explain the replacement before starting, then fit the new battery and test charging. The replacement comes with a one-year waterproof warranty.",
          },
        ],
        guide: [
          {
            heading: "How to check battery health on different Android brands",
            body: [
              "Android does not show battery health the same way on every phone. Recent Google Pixel models list it under Settings > Battery. Samsung owners can run a battery test in the Samsung Members app. Many recent OnePlus and Oppo models show a health figure in their battery settings, while plenty of Xiaomi, Redmi and Poco phones show usage but no health percentage.",
              "If your phone has no health menu, look at its behaviour instead. Open Settings > Battery and see which apps use the most power. If one app dominates, update or remove it first. If usage looks normal but the phone still dies early, shuts down with charge left or gets warm while idle, the battery itself is the likely cause.",
            ],
          },
          {
            heading: "Fast charging, heat and battery wear",
            body: [
              "Several Android brands push charging speeds hard, with chargers that can fill a battery in well under an hour. That convenience creates heat, and heat is one of the main things that ages a lithium-ion battery. Bahrain's summer adds to it. A phone charged under a pillow, in a hot car or while gaming takes more wear than one charged on a cool desk.",
              "Most brands include settings that help. Look in your battery settings for options with names like adaptive charging, optimised charging or a charging limit. They slow charging overnight or stop at a set level. Names and menus differ between Samsung, Pixel, Xiaomi, OnePlus and others, so searching 'charging' in Settings is the simplest way to find them.",
            ],
          },
          {
            heading: "When a battery replacement becomes urgent",
            body: [
              "A swollen battery is the one battery problem not to wait on. Signs include a back cover that lifts at one edge, a screen that pushes outwards or creaks, or a phone that rocks on a flat table. Stop charging it, do not press it back into shape and keep it away from heat. Then bring it to a branch.",
              "Other battery problems are about comfort rather than safety. If the phone still lasts the day with a top-up, you can plan the replacement around your week. If it shuts down during calls or while you are using maps on the road, it is time. Battery service and replacement comes with a one-year waterproof warranty.",
            ],
          },
        ],
        faq: [
          {
            q: "How do I check my Android battery health?",
            a: "It depends on the brand. Recent Pixel phones show it under Settings > Battery, Samsung uses the Samsung Members app, and some brands show no figure at all. Our diagnostic scan checks the battery either way.",
          },
          {
            q: "Is there a warranty on Android battery replacement?",
            a: "Yes. Battery service and replacement comes with a one-year waterproof warranty.",
          },
          {
            q: "How much does an Android battery replacement cost in Bahrain?",
            a: "It depends on the brand and model. Message your exact model on WhatsApp for a quote.",
          },
          {
            q: "Which brands do you replace batteries for?",
            a: "We replace batteries in Samsung, Google Pixel, Huawei, Honor, Xiaomi, Redmi, Poco, OnePlus, Oppo, Vivo and other Android phones. Message your model to confirm.",
          },
          {
            q: "Should I let my battery run down to zero?",
            a: "No. Lithium-ion batteries do not need full discharges, and keeping the charge roughly between 20% and 80% is gentler on them.",
          },
        ],
        issue: "Battery replacement",
        device: "Android phone",
      },
      ar: {
        nav: "استبدال بطارية أندرويد",
        title: "استبدال بطارية أندرويد في البحرين | ضمان سنة",
        desc: "هاتف أندرويد ينفد مبكراً أو بطاريته منتفخة؟ تستبدل iLab بطاريات شاومي وهواوي وأوبو وفيفو وون بلس وغيرها في البحرين، مع ضمان مقاوم للماء لمدة سنة.",
        eyebrow: "بطاريات أندرويد · البحرين",
        h1: "استبدال بطارية أندرويد في البحرين",
        intro:
          "عندما يحتاج هاتف أندرويد إلى الشاحن قبل الظهر، فغالباً تكون البطارية قد استُهلكت. تستبدل iLab بطاريات هواتف شاومي وهواوي وهونر وأوبو وفيفو وون بلس وغيرها في ثلاثة مراكز خدمة في البحرين، مع ضمان مقاوم للماء لمدة سنة.",
        highlights: [
          "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
          "فحص تشخيصي يؤكد أن البطارية هي العطل الفعلي",
          "بطاريات لهواتف شاومي وهواوي وهونر وون بلس وأوبو وفيفو وغيرها",
        ],
        symptoms: [
          {
            label: "يحتاج إلى الشحن مرتين في اليوم",
            cause: "فقدت البطارية جزءاً من سعتها مع العمر ودورات الشحن.",
            fix: "راجع الإعدادات > البطارية بحثاً عن تطبيق يستنزف الطاقة. وإن لم تجد شيئاً، احجز فحصاً للبطارية.",
          },
          {
            label: "ينطفئ عند 15–30% من الشحن",
            cause: "البطارية المتآكلة لا تحافظ على جهدها عندما يطلب الهاتف طاقة أكبر فجأة.",
            fix: "دوّن النسبة عند حدوث ذلك وأخبرنا. يؤكد الفحص إن كانت البطارية هي السبب.",
          },
          {
            label: "الغطاء الخلفي أو الشاشة منتفخة",
            cause: "بطارية منتفخة، وهذه حالة تحتاج إلى اهتمام فوري.",
            fix: "توقف عن شحنه واستخدامه، واحفظه في مكان بارد، وأحضره إلينا. لا تضغط عليه.",
          },
          {
            label: "الهاتف يسخن أثناء الشحن",
            cause: "تآكل البطارية، أو كابل أو شاحن تالف، أو عطل في دائرة الشحن.",
            fix: "جرّب الشاحن الذي جاء مع الهاتف وكابلاً آخر. وإذا استمرت الحرارة، توقف واحجز فحصاً.",
          },
          {
            label: "النسبة تقفز أو تتجمد",
            cause: "بطارية قديمة، أو قراءات لم تعد تطابق الشحن الفعلي.",
            fix: "دوّن متى يحدث ذلك وأخبرنا. يفحص التشخيص البطارية نفسها.",
          },
          {
            label: "يعمل فقط وهو موصول بالشاحن",
            cause: "بطارية في نهاية عمرها، أو عطل في نظام الشحن.",
            fix: "أحضره مع الكابل الذي تستخدمه عادة. نفحص البطارية والمنفذ قبل أن نوصي بالإصلاح.",
          },
        ],
        steps: [
          {
            title: "افحص ودوّن",
            body: "راجع الإعدادات > البطارية لترى إن كان تطبيق واحد يستنزف الطاقة، ودوّن طرازك من الإعدادات > حول الهاتف. وإذا كان هاتفك يعرض نسبة صحة البطارية، فدوّنها أيضاً.",
          },
          {
            title: "انسخ بياناتك وأحضر شاحنك",
            body: "انسخ بياناتك إلى حساب Google أو إلى سحابة علامة هاتفك. وأحضر الشاحن والكابل اللذين تستخدمهما عادة، فمشكلة الشحن تكون أحياناً في الملحق لا في البطارية.",
          },
          {
            title: "فحص ثم استبدال ثم اختبار",
            body: "نؤكد أن البطارية هي العطل ونشرح الاستبدال قبل البدء، ثم نركّب البطارية الجديدة ونختبر الشحن. ويأتي الاستبدال مع ضمان مقاوم للماء لمدة سنة.",
          },
        ],
        guide: [
          {
            heading: "كيف تفحص صحة البطارية في علامات أندرويد المختلفة",
            body: [
              "لا يعرض أندرويد صحة البطارية بالطريقة نفسها في كل هاتف. فطرازات Google Pixel الحديثة تعرضها في الإعدادات > البطارية، ويمكن لمستخدمي سامسونج إجراء اختبار للبطارية من تطبيق Samsung Members. وتعرض كثير من طرازات ون بلس وأوبو الحديثة نسبة الصحة في إعدادات البطارية، بينما تكتفي هواتف كثيرة من شاومي وريدمي وبوكو بعرض الاستهلاك دون نسبة للصحة.",
              "إذا لم يكن في هاتفك قائمة لصحة البطارية، فراقب سلوكه بدلاً من ذلك. افتح الإعدادات > البطارية وانظر أي التطبيقات تستهلك أكثر. إن كان تطبيق واحد يستأثر بالطاقة، فحدّثه أو احذفه أولاً. أما إذا بدا الاستهلاك طبيعياً والهاتف لا يزال ينفد مبكراً أو ينطفئ وفيه شحن أو يسخن وهو خامل، فالبطارية نفسها هي السبب المرجح.",
            ],
          },
          {
            heading: "الشحن السريع والحرارة وتآكل البطارية",
            body: [
              "تدفع علامات أندرويد عديدة سرعات الشحن إلى أقصاها، بشواحن قد تملأ البطارية في أقل من ساعة بكثير. لكن هذه الراحة تولّد حرارة، والحرارة من أهم أسباب تقادم بطاريات الليثيوم أيون. ويزيد صيف البحرين الأمر سوءاً، فالهاتف الذي يُشحن تحت الوسادة أو في سيارة حارة أو أثناء اللعب يتآكل أكثر من هاتف يُشحن على مكتب بارد.",
              "تتضمن معظم العلامات إعدادات تساعد في ذلك. ابحث في إعدادات البطارية عن خيارات بأسماء مثل الشحن التكيفي أو الشحن المحسّن أو حد الشحن، فهي تبطئ الشحن ليلاً أو توقفه عند مستوى محدد. وتختلف الأسماء والقوائم بين سامسونج وPixel وشاومي وون بلس وغيرها، لذا فأسهل طريقة للعثور عليها هي البحث عن «الشحن» في الإعدادات.",
            ],
          },
          {
            heading: "متى يصبح استبدال البطارية عاجلاً",
            body: [
              "البطارية المنتفخة هي المشكلة الوحيدة التي لا تحتمل الانتظار. ومن علاماتها غطاء خلفي يرتفع من أحد أطرافه، أو شاشة تندفع إلى الخارج أو تُصدر صريراً، أو هاتف يتأرجح على سطح مستوٍ. توقف عن شحنه، ولا تضغط عليه لإعادته إلى شكله، وأبعده عن الحرارة، ثم أحضره إلى أحد فروعنا.",
              "أما بقية مشكلات البطارية فتتعلق بالراحة لا بالسلامة. إن كان الهاتف لا يزال يصمد يومك مع شحنة إضافية، يمكنك ترتيب موعد الاستبدال بما يناسب أسبوعك. أما إن كان ينطفئ أثناء المكالمات أو أثناء استخدام الخرائط في الطريق، فقد حان الوقت. وتأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
            ],
          },
        ],
        faq: [
          {
            q: "كيف أفحص صحة بطارية هاتف أندرويد؟",
            a: "يعتمد ذلك على العلامة. فهواتف Pixel الحديثة تعرضها في الإعدادات > البطارية، وتستخدم سامسونج تطبيق Samsung Members، وبعض العلامات لا تعرض أي نسبة. وفي كل الأحوال يفحص تشخيصنا البطارية.",
          },
          {
            q: "هل يوجد ضمان على استبدال بطارية أندرويد؟",
            a: "نعم. تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            q: "كم تكلفة استبدال بطارية أندرويد في البحرين؟",
            a: "تعتمد على العلامة والطراز. أرسل طرازك بالضبط عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "لأي العلامات تستبدلون البطاريات؟",
            a: "نستبدل بطاريات هواتف سامسونج وGoogle Pixel وهواوي وهونر وشاومي وريدمي وبوكو وون بلس وأوبو وفيفو وغيرها من هواتف أندرويد. أرسل طرازك للتأكيد.",
          },
          {
            q: "هل أترك البطارية تنفد حتى الصفر؟",
            a: "لا. بطاريات الليثيوم أيون لا تحتاج إلى تفريغ كامل، وإبقاء الشحن تقريباً بين 20% و80% ألطف عليها.",
          },
        ],
        issue: "استبدال البطارية",
        device: "هاتف أندرويد",
      },
    },
  },

  // ─────────────────────────── Android water damage ───────────────────────────
  {
    slug: "android-water-damage-repair",
    kind: "repair",
    brand: "android",
    topic: "water",
    parent: "android-phone-repair",
    image: "water",
    related: ["android-screen-repair", "android-battery-replacement", "samsung-charge-port-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Android water-damage repair",
        title: "Android Water Damage Repair in Bahrain | iLab Tech Support",
        desc: "Android phone in the pool, sea or sink? Switch it off and don't charge it. iLab diagnoses and repairs water-damaged Android phones in Bahrain. Message us now.",
        eyebrow: "Android water damage · Bahrain",
        h1: "Android water-damage repair in Bahrain",
        intro:
          "Water damage gets worse the longer it sits inside a phone. iLab diagnoses and repairs water-damaged Android phones from Samsung, Pixel, Xiaomi, Huawei, Oppo, Vivo, OnePlus and other brands at three service centers in Bahrain.",
        highlights: [
          "Diagnostic scan shows which parts the liquid reached",
          "What can be repaired is explained before any work",
          "Three service centers: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Will not turn on after getting wet",
            cause: "Liquid may have caused a short on the board or at the battery connection.",
            fix: "Do not keep pressing the power button or plug it in. Bring it in as soon as you can.",
          },
          {
            label: "Moisture warning when you plug it in",
            cause: "Many Android phones detect liquid in the USB-C port and block charging to protect it.",
            fix: "Unplug and do not force a charge. If the warning stays once the phone has dried, book a scan.",
          },
          {
            label: "Muffled speaker or quiet calls",
            cause: "Water trapped in the speaker or microphone grilles, or early corrosion.",
            fix: "Do not poke the grilles. If sound has not returned once the phone is dry, book a check.",
          },
          {
            label: "Fog or droplets inside the camera",
            cause: "Moisture has got past the seals into the camera area.",
            fix: "Keep it switched off and out of the sun. Moisture inside needs the phone opened, not waiting.",
          },
          {
            label: "Screen flickers or shows patches after a spill",
            cause: "Liquid has reached the display connector or the panel itself.",
            fix: "Switch it off and bring it in. Running a wet display can damage it further.",
          },
          {
            label: "Works fine, but it was in the sea or a pool",
            cause: "Salt and chlorine leave residue that can corrode parts over days or weeks.",
            fix: "Do not wait for it to fail. A diagnostic scan checks for early corrosion.",
          },
        ],
        steps: [
          {
            title: "Act in the first minutes",
            body: "Switch the phone off, remove the case and the SIM tray if you can, and wipe the outside dry. Do not charge it, heat it or put it in rice.",
          },
          {
            title: "Message us the details",
            body: "Tell us your brand and model, what the liquid was and how long ago it happened, then bring the phone to the nearest branch.",
          },
          {
            title: "Scan, repair, test",
            body: "Our diagnostic scan finds which parts the liquid reached. We explain what can be repaired before starting, contact you before any extra work and test the phone before you collect it.",
          },
        ],
        guide: [
          {
            heading: "Your first hour after a spill",
            body: [
              "Switch the phone off straight away, even if it seems fine. Power running through wet circuits is what turns a spill into lasting damage. Take off the case, remove the SIM tray if you can, and dry the outside with a soft cloth. Then gently tap the phone against your hand with the charging port facing down to let loose water out.",
              "Skip the old tricks. Rice does not draw water out from inside a phone and can leave starch and dust in the ports. A hairdryer, an oven or the Bahrain sun can warp seals and harm the battery. Do not charge the phone to test it, even if the moisture warning has cleared. Message us and bring it in as soon as you can.",
            ],
          },
          {
            heading: "Water resistance differs between Android phones",
            body: [
              "Many flagship Android phones carry an IP67 or IP68 rating, while plenty of budget and older models have only splash resistance or none at all. Even rated phones are tested in fresh water under lab conditions. Sea water, pool chlorine, soap and hot showers are a different story, and manufacturers generally do not cover them under the rating.",
              "Seals also wear with age, drops and heat. A phone that has been dropped or opened before may not seal as well as it did when new. So treat any phone that has gone under water as at risk, whatever the box said. If you are unsure of your model's rating, check the manufacturer's specifications or ask the team.",
            ],
          },
          {
            heading: "Can a water-damaged Android phone be saved?",
            body: [
              "Sometimes, but nobody can promise it. It depends on the liquid, how long it stayed inside and whether the phone was switched on at the time. Fresh water caught early gives the best chance. Salt water and sugary drinks leave residue that keeps corroding the board, so for those, time matters even more.",
              "Our diagnostic scan shows which parts the liquid reached, such as the charge port, speaker, display connector or main board. We explain what can be repaired before any work begins. If your phone was backing up to a Google account or your brand's cloud, your photos and contacts may already be safe, so check from another device while you wait.",
            ],
          },
        ],
        faq: [
          {
            q: "Should I put my wet Android phone in rice?",
            a: "No. Rice does not draw liquid out from inside the phone and can leave dust in the ports. Switch it off and bring it to us instead.",
          },
          {
            q: "My phone is water resistant. Why did it get damaged?",
            a: "Water ratings are tested in fresh water under set conditions, and seals weaken with age and drops. Sea water, pools and hot showers can get past them.",
          },
          {
            q: "How much does Android water-damage repair cost?",
            a: "It depends on the model and which parts the liquid reached. Message your model and what happened on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on water-damage repair?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Can I charge my phone once it seems dry?",
            a: "Wait until it has been checked. Charging a phone with liquid still inside can cause a short that damages the board.",
          },
          {
            q: "Where can I bring a wet Android phone in Bahrain?",
            a: "Bring it to iLab at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama, or message us on WhatsApp on +973 3317 5700.",
          },
        ],
        issue: "Water damage",
        device: "Android phone",
      },
      ar: {
        nav: "إصلاح أضرار السوائل في أندرويد",
        title: "إصلاح أضرار السوائل لهواتف أندرويد في البحرين",
        desc: "سقط هاتف أندرويد في المسبح أو البحر أو الحوض؟ أطفئه ولا تشحنه. تشخّص iLab وتصلح هواتف أندرويد المتضررة من السوائل في البحرين. راسلنا الآن عبر واتساب.",
        eyebrow: "أضرار السوائل في أندرويد · البحرين",
        h1: "إصلاح أضرار السوائل في هواتف أندرويد بالبحرين",
        intro:
          "كلما بقي الماء داخل الهاتف مدة أطول، ساء الضرر. تشخّص iLab وتصلح هواتف أندرويد المتضررة من السوائل من سامسونج وPixel وشاومي وهواوي وأوبو وفيفو وون بلس وغيرها، في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "فحص تشخيصي يبيّن القطع التي وصل إليها السائل",
          "نشرح ما يمكن إصلاحه قبل أي عمل",
          "ثلاثة مراكز خدمة: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "لا يعمل بعد أن تبلل",
            cause: "ربما تسبب السائل في تماس كهربائي على اللوحة الأم أو عند توصيل البطارية.",
            fix: "لا تواصل الضغط على زر التشغيل ولا توصله بالشاحن. أحضره في أقرب وقت.",
          },
          {
            label: "تحذير رطوبة عند توصيل الشاحن",
            cause: "تكتشف هواتف أندرويد كثيرة وجود سائل في منفذ USB-C وتمنع الشحن لحمايته.",
            fix: "افصل الشاحن ولا تفرض الشحن. وإذا بقي التحذير بعد جفاف الهاتف، احجز فحصاً.",
          },
          {
            label: "صوت السماعة مكتوم أو المكالمات خافتة",
            cause: "ماء محبوس في فتحات السماعة أو الميكروفون، أو بداية تآكل.",
            fix: "لا تُدخل شيئاً في الفتحات. وإذا لم يعد الصوت بعد جفاف الهاتف، احجز فحصاً.",
          },
          {
            label: "ضباب أو قطرات داخل الكاميرا",
            cause: "تسربت الرطوبة عبر العوازل إلى منطقة الكاميرا.",
            fix: "أبقِه مطفأً وبعيداً عن الشمس. الرطوبة في الداخل تحتاج إلى فتح الهاتف، لا إلى الانتظار.",
          },
          {
            label: "وميض أو بقع على الشاشة بعد انسكاب سائل",
            cause: "وصل السائل إلى موصل الشاشة أو إلى اللوحة نفسها.",
            fix: "أطفئه وأحضره إلينا. تشغيل شاشة مبللة قد يزيد تلفها.",
          },
          {
            label: "يعمل بشكل طبيعي لكنه سقط في البحر أو المسبح",
            cause: "يترك الملح والكلور رواسب قد تُحدث تآكلاً في القطع خلال أيام أو أسابيع.",
            fix: "لا تنتظر حتى يتعطل. يكشف الفحص التشخيصي التآكل في بدايته.",
          },
        ],
        steps: [
          {
            title: "تصرّف في الدقائق الأولى",
            body: "أطفئ الهاتف، وانزع الغطاء ودرج الشريحة إن أمكن، وجفف الهاتف من الخارج. لا تشحنه ولا تعرّضه للحرارة ولا تضعه في الأرز.",
          },
          {
            title: "أرسل لنا التفاصيل",
            body: "أخبرنا بالعلامة والطراز ونوع السائل ومتى حدث ذلك، ثم أحضر الهاتف إلى أقرب فرع.",
          },
          {
            title: "فحص ثم إصلاح ثم اختبار",
            body: "يحدد فحصنا التشخيصي القطع التي وصل إليها السائل. نشرح ما يمكن إصلاحه قبل البدء، ونتواصل معك قبل أي عمل إضافي، ونختبر الهاتف قبل تسليمه.",
          },
        ],
        guide: [
          {
            heading: "ماذا تفعل في الساعة الأولى",
            body: [
              "أطفئ الهاتف فوراً حتى لو بدا سليماً، فمرور التيار في دوائر مبللة هو ما يحوّل الانسكاب إلى ضرر دائم. انزع الغطاء، وأخرج درج الشريحة إن أمكن، وجفف الهاتف من الخارج بقطعة قماش ناعمة. ثم انقر الهاتف برفق على كفك ومنفذ الشحن متجه إلى الأسفل ليخرج الماء العالق.",
              "تجنب الحيل القديمة. فالأرز لا يسحب الماء من داخل الهاتف وقد يترك نشا وغباراً في المنافذ. ومجفف الشعر أو الفرن أو شمس البحرين قد تشوّه العوازل وتضر بالبطارية. ولا تشحن الهاتف لتجربته حتى لو اختفى تحذير الرطوبة. راسلنا وأحضره في أقرب وقت ممكن.",
            ],
          },
          {
            heading: "مقاومة الماء تختلف بين هواتف أندرويد",
            body: [
              "تحمل هواتف أندرويد رائدة كثيرة تصنيف IP67 أو IP68، بينما لا توفر طرازات اقتصادية وقديمة عديدة سوى مقاومة للرذاذ أو لا شيء على الإطلاق. وحتى الهواتف المصنفة تُختبر في مياه عذبة وفي ظروف مخبرية. أما ماء البحر وكلور المسابح والصابون والاستحمام بالماء الساخن فأمر مختلف، ولا تشملها الشركات المصنعة عادة في هذا التصنيف.",
              "كما تضعف العوازل مع العمر والسقوط والحرارة. فالهاتف الذي سقط أو فُتح من قبل قد لا يُحكم الإغلاق كما كان وهو جديد. لذا تعامل مع أي هاتف غُمر في الماء على أنه معرّض للضرر، مهما قالت العلبة. وإذا لم تكن متأكداً من تصنيف طرازك، فراجع مواصفات الشركة المصنعة أو اسأل الفريق.",
            ],
          },
          {
            heading: "هل يمكن إنقاذ هاتف أندرويد تضرر من السوائل؟",
            body: [
              "أحياناً، لكن لا أحد يستطيع أن يعد بذلك. فالأمر يعتمد على نوع السائل، ومدة بقائه في الداخل، وما إذا كان الهاتف يعمل وقتها. الماء العذب الذي يُعالج مبكراً يمنح أفضل فرصة. أما الماء المالح والمشروبات المحلاة فتترك رواسب تواصل تآكل اللوحة، لذا يصبح الوقت معها أكثر أهمية.",
              "يبيّن فحصنا التشخيصي القطع التي وصل إليها السائل، مثل منفذ الشحن أو السماعة أو موصل الشاشة أو اللوحة الأم، ونشرح ما يمكن إصلاحه قبل بدء أي عمل. وإذا كان هاتفك ينسخ بياناته إلى حساب Google أو إلى سحابة علامته، فقد تكون صورك وجهات اتصالك محفوظة بالفعل، فتحقق من ذلك من جهاز آخر أثناء الانتظار.",
            ],
          },
        ],
        faq: [
          {
            q: "هل أضع هاتف أندرويد المبلل في الأرز؟",
            a: "لا. الأرز لا يسحب السائل من داخل الهاتف وقد يترك غباراً في المنافذ. أطفئه وأحضره إلينا بدلاً من ذلك.",
          },
          {
            q: "هاتفي مقاوم للماء، فلماذا تضرر؟",
            a: "تُختبر تصنيفات مقاومة الماء في مياه عذبة وفي ظروف محددة، وتضعف العوازل مع العمر والسقوط. وقد يتسرب ماء البحر والمسابح والاستحمام الساخن عبرها.",
          },
          {
            q: "كم تكلفة إصلاح أضرار السوائل في أندرويد؟",
            a: "تعتمد على الطراز والقطع التي وصل إليها السائل. أرسل طرازك وما حدث عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على إصلاح أضرار السوائل؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل أشحن الهاتف عندما يبدو جافاً؟",
            a: "انتظر حتى يُفحص. فشحن هاتف ما زال في داخله سائل قد يسبب تماساً يتلف اللوحة الأم.",
          },
          {
            q: "أين أحضر هاتف أندرويد مبللاً في البحرين؟",
            a: "أحضره إلى iLab في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة، أو راسلنا عبر واتساب على ‎+973 3317 5700.",
          },
        ],
        issue: "أضرار السوائل",
        device: "هاتف أندرويد",
      },
    },
  },
];

import type { ServicePage } from "../types";

export const IPHONE_CORE_PAGES: ServicePage[] = [
  // ───────────────────────────── iPhone hub ─────────────────────────────
  {
    slug: "iphone-repair",
    kind: "hub",
    brand: "iphone",
    topic: "general",
    image: "iphone",
    related: ["iphone-screen-repair", "iphone-battery-replacement", "iphone-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone repair",
        title: "iPhone Repair in Bahrain | Screen, Battery & More",
        desc: "Cracked screen, tired battery or a wet iPhone? iLab Tech Support repairs every part of your iPhone in Bahrain, starting with a diagnostic scan. Message us now.",
        eyebrow: "Apple iPhone · Bahrain",
        h1: "iPhone repair in Bahrain",
        intro:
          "From a cracked screen to a phone that will not charge, iLab Tech Support repairs iPhones at three service centers in Bahrain. A diagnostic scan finds the fault first, and we explain the repair before any work begins.",
        highlights: [
          "Genuine, original Apple displays for iPhone screen repair",
          "One-year waterproof warranty on battery service and replacement",
          "Three service centers: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Cracked glass or touch not responding",
            cause: "Impact damage to the display assembly.",
            fix: "Book an iPhone screen repair. We fit genuine, original Apple displays.",
          },
          {
            label: "Battery is flat by lunchtime or the phone shuts off",
            cause: "A worn battery that can no longer hold a full charge or deliver peak power.",
            fix: "Check Battery Health, then book a battery replacement with a one-year waterproof warranty.",
          },
          {
            label: "Phone got wet and is acting strangely",
            cause: "Liquid inside the phone, which can keep corroding the board after it dries.",
            fix: "Switch it off, do not charge it, and bring it in for a diagnostic scan as soon as you can.",
          },
          {
            label: "Cable feels loose or the phone will not charge",
            cause: "Lint packed into the port, a worn connector or a battery fault.",
            fix: "Let us inspect the port first. Sometimes a careful clean is all it needs.",
          },
          {
            label: "Blurry photos, silent calls or a stuck button",
            cause: "A damaged camera, speaker, microphone or button component.",
            fix: "Message the symptom on WhatsApp and we will point you to the right repair.",
          },
          {
            label: "Stuck on the Apple logo or always out of storage",
            cause: "A software fault, a failed update or a full storage chip.",
            fix: "We check the software first and can discuss a memory upgrade if your model supports it.",
          },
        ],
        steps: [
          {
            title: "Tell us what happened",
            body: "Walk in, call, or send your iPhone model and a short description or photo on WhatsApp. If the phone still works, back it up to iCloud or a computer before your visit.",
          },
          {
            title: "Diagnostic scan",
            body: "We scan the iPhone to find every fault, not just the obvious one, and explain the repair before any work begins. If we find something extra, we contact you first.",
          },
          {
            title: "Repair and testing",
            body: "We carry out the agreed repair, then test the screen, cameras, audio, charging and buttons before you collect your iPhone.",
          },
        ],
        guide: [
          {
            heading: "Which iPhone repair do you need?",
            body: [
              "Most iPhone problems point clearly to one part. A cracked or unresponsive display needs a screen repair, and we fit genuine, original Apple displays. If the phone dies early, shuts off at 20 or 30 percent or feels sluggish, the battery is the likely culprit. A loose cable or no charging points to the charge port, although packed lint is sometimes the only issue.",
              "Other faults are just as specific. Blurry or shaking photos suggest a camera module or lens problem. Muffled calls or a silent loudspeaker point to the speaker or microphone. Shattered back glass or a bent frame calls for a housing repair, and a side button that no longer clicks needs a button repair. Water damage can affect several of these parts at once.",
              "Not every problem is hardware. An iPhone stuck on the Apple logo, restarting in a loop or failing an update often has a software cause that we can look at first. If you are always deleting photos to make room, we also offer an iPhone memory upgrade on supported models. Message us your model to confirm.",
            ],
          },
          {
            heading: "Checks to try before you visit",
            body: [
              "Open Settings > Battery > Battery Health & Charging to see your battery's Maximum Capacity. A low figure, or a message recommending service, supports a battery replacement. On newer iPhones, Settings > General > About can also show a Parts and Service History section, which tells you whether parts such as the display or battery have been replaced before.",
              "Try a different cable and power adapter before deciding the port has failed, and force a restart if the screen freezes. If your iPhone still turns on, back it up to iCloud or a computer before the repair. Keep your passcode handy too, because some checks after a repair work best with the phone unlocked.",
            ],
          },
          {
            heading: "Repair or replace your iPhone?",
            body: [
              "One failed part rarely means the whole phone is finished. A new screen or battery can keep a well-kept iPhone in daily use for much longer, with the photos, apps and settings you already have. The diagnostic scan shows exactly what is wrong, so you can decide with the full picture before any work begins.",
              "If the list of faults is long, or you were planning to upgrade anyway, iLab also sells iLab approved refurbished iPhones. Each one passes 120 tests and comes with a one-year iLab warranty and iLab Shield protection. Our team can talk you through both options so you choose what makes sense for you.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone repair cost in Bahrain?",
            a: "It depends on your iPhone model and the fault. Message your model and the problem on WhatsApp at +973 3317 5700 for a quote.",
          },
          {
            q: "Do you use genuine Apple parts?",
            a: "Our iPhone screen repair uses genuine, original Apple displays. For other repairs, ask our team about the parts and warranty details when you book.",
          },
          {
            q: "Is there a warranty on iPhone repairs?",
            a: "Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Which iPhone models do you repair?",
            a: "People bring in everything from older Lightning iPhones to the latest USB-C models. Message us your exact model to confirm the repair you need.",
          },
          {
            q: "Will I lose my data during a repair?",
            a: "Screen and battery repairs do not normally involve your data, but we always recommend a backup to iCloud or a computer before any repair.",
          },
          {
            q: "Where can I get my iPhone repaired in Bahrain?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora (Manama) or Umm Al Hassam Avenue in Manama. Walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "iPhone repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح iPhone",
        title: "إصلاح iPhone في البحرين | الشاشة والبطارية والمزيد",
        desc: "شاشة مكسورة أو بطارية ضعيفة أو iPhone تبلل بالماء؟ تصلح iLab Tech Support جميع أعطال iPhone في البحرين، بدءاً بفحص تشخيصي. راسلنا اليوم.",
        eyebrow: "Apple iPhone · البحرين",
        h1: "إصلاح iPhone في البحرين",
        intro:
          "من الشاشة المكسورة إلى الهاتف الذي يرفض الشحن، تصلح iLab Tech Support أجهزة iPhone في ثلاثة مراكز خدمة في البحرين. يكشف الفحص التشخيصي العطل أولاً، ونشرح لك الإصلاح قبل البدء بأي عمل.",
        highlights: [
          "شاشات آبل أصلية في إصلاح شاشات iPhone",
          "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
          "ثلاثة مراكز خدمة: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "زجاج متشقق أو لمس لا يستجيب",
            cause: "ضرر ناتج عن صدمة في مجموعة الشاشة.",
            fix: "احجز إصلاح شاشة iPhone، فنحن نركّب شاشات آبل أصلية.",
          },
          {
            label: "البطارية تفرغ قبل الظهر أو الهاتف ينطفئ فجأة",
            cause: "بطارية مستهلكة لم تعد تحتفظ بشحن كامل أو تمد الجهاز بالطاقة القصوى.",
            fix: "راجع صحة البطارية، ثم احجز استبدالها مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            label: "الهاتف تبلل ويتصرف بشكل غريب",
            cause: "سائل داخل الجهاز قد يستمر في تآكل اللوحة حتى بعد أن يجف.",
            fix: "أطفئه ولا تشحنه، وأحضره لإجراء فحص تشخيصي في أقرب وقت.",
          },
          {
            label: "الكابل مرتخٍ أو الهاتف لا يشحن",
            cause: "وبر متراكم داخل المنفذ أو منفذ متآكل أو عطل في البطارية.",
            fix: "دعنا نفحص المنفذ أولاً، فأحياناً يكفيه تنظيف دقيق.",
          },
          {
            label: "صور ضبابية أو مكالمات بلا صوت أو زر عالق",
            cause: "تلف في الكاميرا أو السماعة أو الميكروفون أو أحد الأزرار.",
            fix: "أرسل لنا وصف المشكلة عبر واتساب وسنوجهك إلى الإصلاح المناسب.",
          },
          {
            label: "عالق على شعار آبل أو المساحة ممتلئة دائماً",
            cause: "خلل برمجي أو تحديث فاشل أو امتلاء شريحة التخزين.",
            fix: "نفحص النظام أولاً، ويمكننا مناقشة ترقية الذاكرة إذا كان طرازك يدعمها.",
          },
        ],
        steps: [
          {
            title: "أخبرنا بما حدث",
            body: "زرنا أو اتصل بنا أو أرسل طراز iPhone مع وصف قصير أو صورة عبر واتساب. وإذا كان الهاتف يعمل، فاحفظ نسخة احتياطية على iCloud أو الحاسوب قبل زيارتك.",
          },
          {
            title: "الفحص التشخيصي",
            body: "نفحص iPhone لاكتشاف كل الأعطال، لا العطل الظاهر فقط، ونشرح الإصلاح قبل البدء بأي عمل. وإذا وجدنا مشكلة إضافية، نتواصل معك أولاً.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "ننفذ الإصلاح المتفق عليه، ثم نختبر الشاشة والكاميرات والصوت والشحن والأزرار قبل أن تستلم جهازك.",
          },
        ],
        guide: [
          {
            heading: "أي إصلاح يحتاجه iPhone الخاص بك؟",
            body: [
              "تشير معظم أعطال iPhone بوضوح إلى قطعة واحدة. فالشاشة المتشققة أو التي لا تستجيب تحتاج إلى إصلاح الشاشة، ونحن نركّب شاشات آبل أصلية. وإذا كان الهاتف ينطفئ مبكراً أو عند نسبة 20 أو 30 بالمئة أو أصبح بطيئاً، فالبطارية هي المتهم الأول. أما الكابل المرتخي أو انعدام الشحن فيشير إلى منفذ الشحن، وإن كان الوبر المتراكم أحياناً هو المشكلة الوحيدة.",
              "وهناك أعطال أخرى محددة بالقدر نفسه. فالصور الضبابية أو المهتزة تدل على مشكلة في وحدة الكاميرا أو عدستها، والمكالمات المكتومة أو صمت السماعة الخارجية يشيران إلى السماعة أو الميكروفون. والزجاج الخلفي المحطم أو الإطار المنحني يحتاجان إلى إصلاح الهيكل، والزر الجانبي الذي فقد نقرته يحتاج إلى إصلاح الأزرار. وقد يصيب الماء عدة قطع من هذه في وقت واحد.",
              "وليست كل مشكلة عطلاً في القطع. فالهاتف العالق على شعار آبل أو الذي يعيد التشغيل باستمرار أو يفشل في التحديث غالباً ما يكون سببه برمجياً، ونبدأ بفحصه. وإذا كنت تحذف صورك باستمرار لتوفير مساحة، فنحن نقدم أيضاً ترقية ذاكرة iPhone للطرازات المدعومة. أرسل لنا طرازك للتأكد.",
            ],
          },
          {
            heading: "فحوصات بسيطة قبل زيارتك",
            body: [
              "افتح الإعدادات > البطارية > صحة البطارية والشحن لمعرفة السعة القصوى للبطارية. فإذا كانت النسبة منخفضة أو ظهرت رسالة توصي بالصيانة، فهذا يرجح الحاجة إلى استبدال البطارية. وفي أجهزة iPhone الأحدث، قد تعرض صفحة الإعدادات > عام > حول قسماً لسجل القطع والخدمة يوضح ما إذا كانت الشاشة أو البطارية قد استُبدلت من قبل.",
              "جرّب كابلاً ومحولاً آخرين قبل أن تحكم بأن المنفذ تعطل، وأعد تشغيل الهاتف قسرياً إذا تجمدت الشاشة. وإذا كان iPhone لا يزال يعمل، فاحفظ نسخة احتياطية على iCloud أو الحاسوب قبل الإصلاح. واحرص على تذكر رمز الدخول، فبعض الاختبارات بعد الإصلاح تتم بشكل أفضل والهاتف مفتوح.",
            ],
          },
          {
            heading: "هل تصلح هاتفك أم تستبدله؟",
            body: [
              "نادراً ما يعني تعطل قطعة واحدة نهاية الهاتف كله. فالشاشة أو البطارية الجديدة قد تبقي iPhone المعتنى به قيد الاستخدام اليومي لفترة أطول بكثير، مع صورك وتطبيقاتك وإعداداتك كما هي. ويوضح لك الفحص التشخيصي العطل بدقة، لتتخذ قرارك وأنت ترى الصورة كاملة قبل البدء بأي عمل.",
              "وإذا كانت قائمة الأعطال طويلة أو كنت تخطط للترقية أصلاً، فإن iLab تبيع أيضاً أجهزة iPhone مجددة معتمدة من iLab. يجتاز كل جهاز 120 اختباراً ويأتي مع ضمان iLab لمدة سنة وحماية iLab Shield. ويسعد فريقنا بشرح الخيارين لك لتختار ما يناسبك.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح iPhone في البحرين؟",
            a: "تعتمد التكلفة على طراز iPhone ونوع العطل. أرسل طرازك ووصف المشكلة عبر واتساب على الرقم ‎+973 3317 5700 لتحصل على عرض سعر.",
          },
          {
            q: "هل تستخدمون قطع آبل أصلية؟",
            a: "نستخدم في إصلاح شاشات iPhone شاشات آبل أصلية. أما في الإصلاحات الأخرى، فاسأل فريقنا عن القطع وتفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل يوجد ضمان على إصلاحات iPhone؟",
            a: "تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. وفي الإصلاحات الأخرى، اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "ما طرازات iPhone التي تصلحونها؟",
            a: "يحضر إلينا العملاء أجهزة تتراوح بين طرازات Lightning القديمة وأحدث طرازات USB-C. أرسل لنا طرازك بالتحديد للتأكد من الإصلاح الذي تحتاجه.",
          },
          {
            q: "هل أفقد بياناتي أثناء الإصلاح؟",
            a: "لا يمس إصلاح الشاشة أو البطارية بياناتك عادةً، لكننا ننصح دائماً بحفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "أين أصلح iPhone في البحرين؟",
            a: "في دانة مول بالسيف، أو شارع المعارض في الحورة بالمنامة، أو شارع أم الحصم في المنامة. زرنا مباشرة أو اتصل بنا أو راسلنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح iPhone",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Screen ─────────────────────────────
  {
    slug: "iphone-screen-repair",
    kind: "repair",
    brand: "iphone",
    topic: "screen",
    parent: "iphone-repair",
    image: "iphone-screen",
    related: ["iphone-housing-repair", "iphone-camera-repair", "iphone-battery-replacement"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone screen repair",
        title: "iPhone Screen Repair in Bahrain | Genuine Apple Display",
        desc: "Cracked, black or unresponsive iPhone screen? iLab Tech Support fits genuine, original Apple displays in Bahrain. Visit Seef, Hoora or Umm Al Hassam.",
        eyebrow: "iPhone screen · Bahrain",
        h1: "iPhone screen repair in Bahrain",
        intro:
          "A cracked, flickering or unresponsive iPhone screen does not have to mean a new phone. We replace iPhone displays with genuine, original Apple displays at our three service centers in Bahrain.",
        highlights: [
          "Genuine, original Apple displays",
          "Diagnostic scan first, so you only fix what is wrong",
          "Three service centers across Bahrain",
        ],
        symptoms: [
          {
            label: "Glass is cracked but touch still works",
            cause: "The front glass has broken, while the panel underneath is still working for now.",
            fix: "Book a repair before the cracks spread or let dust and moisture in. A case will not stop them growing.",
          },
          {
            label: "Green or pink line down the screen",
            cause: "A common sign of a damaged OLED panel or display connection after a drop or pressure.",
            fix: "Bring it in for a diagnostic scan. A line that appears after an impact usually means the display needs replacing.",
          },
          {
            label: "Black spots or a dark patch that keeps spreading",
            cause: "Often called ink bleed: the OLED panel is damaged beneath the glass.",
            fix: "Back up your iPhone while you can still read the screen, then book a screen replacement.",
          },
          {
            label: "Screen taps by itself or ignores your finger",
            cause: "A damaged touch layer or a stressed display connector, sometimes after a drop that left no crack.",
            fix: "Restart the phone and remove a thick screen protector first. If it carries on, book a diagnostic scan.",
          },
          {
            label: "Screen is black but the phone still rings",
            cause: "The display or its connection has failed while the rest of the iPhone keeps working.",
            fix: "Our scan confirms whether the screen is the only fault before we explain the repair.",
          },
          {
            label: "Screen is lifting away from the frame",
            cause: "Often a swelling battery pushing the display up from behind, not a screen fault.",
            fix: "Stop charging it and bring it in. We check the battery before we touch the screen.",
          },
        ],
        steps: [
          {
            title: "Back up and send a photo",
            body: "If the screen still works, back up to iCloud or a computer. Then message your iPhone model and a photo of the damage on WhatsApp, or walk in to any branch.",
          },
          {
            title: "Scan and explain",
            body: "A diagnostic scan checks whether the display is the only fault or whether the drop affected anything else. We explain the repair before any work begins.",
          },
          {
            title: "Fit and test",
            body: "We fit a genuine, original Apple display, then test touch across the whole screen, brightness, the front camera and Face ID before you collect your phone.",
          },
        ],
        guide: [
          {
            heading: "Crack, line or black patch: what the damage tells you",
            body: [
              "An iPhone screen is a layered assembly: toughened glass on top, a touch layer beneath it and the display panel underneath. On iPhone these layers are bonded together, so the repair is a full display replacement. If the picture is clear and touch works, the damage may be limited to the glass, but it still needs attention, because cracks spread and a broken front no longer keeps dust and moisture out.",
              "Lines, flicker, black spots or a patch of colour that grows mean the panel itself is damaged. Most recent iPhones use OLED displays, which can show a green line or an ink-like stain after a drop. Ghost touches and dead zones point to the touch layer instead. These faults rarely fix themselves and tend to get worse over days or weeks.",
            ],
          },
          {
            heading: "Why we fit genuine Apple displays",
            body: [
              "Your screen is the part you touch and look at most. That is why iLab Tech Support uses genuine, original Apple displays for iPhone screen repair. A genuine display is designed to match the brightness, colour and touch response your iPhone had when it was new, so the phone feels like yours again.",
              "iOS keeps a record of replaced parts. On newer iPhones you can find it in Settings > General > About, under Parts and Service History, once a part has been changed. Wherever you get a screen repaired, it is worth asking which display will be fitted before work starts, and checking that screen after the phone is back in your hands.",
            ],
          },
          {
            heading: "What to do until your repair",
            body: [
              "Cover sharp cracks with clear tape or a screen protector to protect your fingers, and keep the phone away from water, since a cracked front no longer seals properly. Avoid pressing on the damaged area, as pressure can spread the cracks or make a black patch grow. Lower the brightness if the display flickers, as it can be easier on your eyes.",
              "If the screen is fading or touch keeps failing, back up now while you can still unlock and use the phone. If you cannot see anything at all, connecting it to a computer it already trusts may still let you make a backup. Then bring it to any branch and we will take it from there.",
            ],
          },
        ],
        faq: [
          {
            q: "Do you use genuine Apple displays for iPhone screen repair?",
            a: "Yes. Our iPhone screen repair uses genuine, original Apple displays.",
          },
          {
            q: "How much does an iPhone screen repair cost?",
            a: "It depends on your iPhone model and the damage. Message your model and a photo of the screen on WhatsApp for a quote.",
          },
          {
            q: "Will Face ID still work after a screen repair?",
            a: "Face ID uses the TrueDepth camera at the top of the phone, which is separate from the display panel. We test Face ID after the repair, and if the drop affected it too, the diagnostic scan shows this before work starts.",
          },
          {
            q: "Can you repair a screen if the iPhone also has other damage?",
            a: "Yes. A diagnostic scan finds every fault first, and we contact you before doing any extra work.",
          },
          {
            q: "Will I lose my photos during a screen repair?",
            a: "A screen replacement does not normally affect your data, but back up to iCloud or a computer first if the phone still works.",
          },
          {
            q: "Where can I get my iPhone screen repaired in Bahrain?",
            a: "Visit iLab Tech Support at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam in Manama, or message us on WhatsApp first.",
          },
        ],
        issue: "Screen repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح شاشات iPhone",
        title: "إصلاح شاشات iPhone في البحرين | شاشة آبل أصلية",
        desc: "شاشة iPhone متشققة أو سوداء أو لا تستجيب؟ تركّب iLab Tech Support شاشات آبل أصلية في البحرين. زر فروعنا في السيف أو الحورة أو أم الحصم.",
        eyebrow: "شاشة iPhone · البحرين",
        h1: "إصلاح شاشات iPhone في البحرين",
        intro:
          "الشاشة المتشققة أو المتقطعة أو التي لا تستجيب لا تعني بالضرورة شراء هاتف جديد. نستبدل شاشات iPhone بشاشات آبل أصلية في مراكز خدمتنا الثلاثة في البحرين.",
        highlights: [
          "شاشات آبل أصلية",
          "فحص تشخيصي أولاً، فتصلح ما يحتاج إصلاحاً فقط",
          "ثلاثة مراكز خدمة في أنحاء البحرين",
        ],
        symptoms: [
          {
            label: "الزجاج متشقق لكن اللمس يعمل",
            cause: "انكسر الزجاج الأمامي، بينما لا تزال اللوحة تحته تعمل حتى الآن.",
            fix: "احجز الإصلاح قبل أن تتسع الشقوق أو يدخل الغبار والرطوبة، فالغطاء وحده لن يوقف انتشارها.",
          },
          {
            label: "خط أخضر أو وردي على طول الشاشة",
            cause: "علامة شائعة على تلف لوحة OLED أو وصلة الشاشة بعد سقوط أو ضغط.",
            fix: "أحضر الهاتف لفحص تشخيصي، فالخط الذي يظهر بعد صدمة يعني غالباً أن الشاشة تحتاج إلى استبدال.",
          },
          {
            label: "بقع سوداء أو بقعة داكنة تتسع",
            cause: "ما يُعرف بتسرب الحبر، أي أن لوحة OLED تضررت تحت الزجاج.",
            fix: "احفظ نسخة احتياطية ما دمت تستطيع قراءة الشاشة، ثم احجز استبدالها.",
          },
          {
            label: "الشاشة تلمس نفسها أو تتجاهل إصبعك",
            cause: "تلف في طبقة اللمس أو ضغط على وصلة الشاشة، أحياناً بعد سقوط لم يترك أي شق.",
            fix: "أعد تشغيل الهاتف وانزع واقي الشاشة السميك أولاً، وإذا استمرت المشكلة فاحجز فحصاً تشخيصياً.",
          },
          {
            label: "الشاشة سوداء لكن الهاتف يرن",
            cause: "تعطلت الشاشة أو وصلتها بينما بقية iPhone تعمل.",
            fix: "يؤكد فحصنا ما إذا كانت الشاشة هي العطل الوحيد قبل أن نشرح لك الإصلاح.",
          },
          {
            label: "الشاشة ترتفع عن إطار الهاتف",
            cause: "غالباً بطارية منتفخة تدفع الشاشة من الخلف، وليس عطلاً في الشاشة.",
            fix: "توقف عن شحنه وأحضره إلينا، فنحن نفحص البطارية قبل أن نلمس الشاشة.",
          },
        ],
        steps: [
          {
            title: "احفظ نسخة احتياطية وأرسل صورة",
            body: "إذا كانت الشاشة تعمل، فاحفظ نسخة احتياطية على iCloud أو الحاسوب. ثم أرسل طراز iPhone وصورة للضرر عبر واتساب، أو زر أي فرع مباشرة.",
          },
          {
            title: "الفحص والشرح",
            body: "يتحقق الفحص التشخيصي مما إذا كانت الشاشة هي العطل الوحيد أو أن السقطة أثرت في قطع أخرى. ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            title: "التركيب والاختبار",
            body: "نركّب شاشة آبل أصلية، ثم نختبر اللمس على كامل الشاشة والسطوع والكاميرا الأمامية وFace ID قبل أن تستلم هاتفك.",
          },
        ],
        guide: [
          {
            heading: "شق أو خط أو بقعة سوداء: ماذا يخبرك الضرر؟",
            body: [
              "تتكون شاشة iPhone من طبقات: زجاج مقوّى في الأعلى، وتحته طبقة اللمس، ثم لوحة العرض. وهذه الطبقات ملتصقة ببعضها في iPhone، لذلك يكون الإصلاح استبدالاً كاملاً للشاشة. فإذا كانت الصورة واضحة واللمس يعمل، فقد يقتصر الضرر على الزجاج، لكنه يحتاج إلى عناية مع ذلك، لأن الشقوق تتسع والواجهة المكسورة لم تعد تمنع الغبار والرطوبة.",
              "أما الخطوط أو الوميض أو البقع السوداء أو البقعة الملونة التي تكبر، فتعني أن لوحة العرض نفسها تضررت. فمعظم أجهزة iPhone الحديثة تستخدم شاشات OLED التي قد يظهر فيها خط أخضر أو بقعة تشبه الحبر بعد السقوط. بينما تشير اللمسات الوهمية والمناطق الميتة إلى طبقة اللمس. ونادراً ما تزول هذه الأعطال وحدها، بل تميل إلى التفاقم خلال أيام أو أسابيع.",
            ],
          },
          {
            heading: "لماذا نركّب شاشات آبل أصلية؟",
            body: [
              "الشاشة هي أكثر جزء تلمسه وتنظر إليه في هاتفك. لهذا تستخدم iLab Tech Support شاشات آبل أصلية في إصلاح شاشات iPhone. فالشاشة الأصلية مصممة لتطابق السطوع والألوان واستجابة اللمس التي كان عليها جهازك عندما كان جديداً، فيعود الهاتف كما عرفته.",
              "يحتفظ نظام iOS بسجل للقطع المستبدلة. ففي أجهزة iPhone الأحدث تجده في الإعدادات > عام > حول، ضمن قسم سجل القطع والخدمة، بعد استبدال أي قطعة. وأينما أصلحت شاشتك، من المفيد أن تسأل عن نوع الشاشة التي ستُركّب قبل بدء العمل، وأن تراجع هذه الصفحة بعد استلام هاتفك.",
            ],
          },
          {
            heading: "ماذا تفعل حتى موعد الإصلاح؟",
            body: [
              "غطِّ الشقوق الحادة بشريط لاصق شفاف أو واقي شاشة لحماية أصابعك، وأبعد الهاتف عن الماء لأن الواجهة المتشققة لم تعد محكمة الإغلاق. وتجنب الضغط على الجزء التالف، فالضغط قد يوسع الشقوق أو يكبّر البقعة السوداء. وإذا كانت الشاشة تومض، فخفض السطوع قد يريح عينيك.",
              "إذا كانت الشاشة تبهت أو اللمس يتعطل مراراً، فاحفظ نسخة احتياطية الآن ما دمت قادراً على فتح الهاتف واستخدامه. وإذا لم تعد ترى شيئاً، فقد يتيح لك توصيله بحاسوب سبق أن وثق به إنشاء نسخة احتياطية. ثم أحضره إلى أي فرع وسنتولى الباقي.",
            ],
          },
        ],
        faq: [
          {
            q: "هل تستخدمون شاشات آبل الأصلية في إصلاح شاشات iPhone؟",
            a: "نعم. نستخدم في إصلاح شاشات iPhone شاشات آبل الأصلية.",
          },
          {
            q: "كم تكلفة إصلاح شاشة iPhone؟",
            a: "تعتمد على طراز iPhone وحجم الضرر. أرسل طرازك وصورة للشاشة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يعمل Face ID بعد إصلاح الشاشة؟",
            a: "يعتمد Face ID على كاميرا TrueDepth في أعلى الهاتف، وهي منفصلة عن لوحة العرض. نختبر Face ID بعد الإصلاح، وإذا تأثر بالسقطة أيضاً فسيظهر ذلك في الفحص التشخيصي قبل بدء العمل.",
          },
          {
            q: "هل تصلحون الشاشة إذا كان في الجهاز أضرار أخرى؟",
            a: "نعم. يكشف الفحص التشخيصي كل الأعطال أولاً، ونتواصل معك قبل تنفيذ أي عمل إضافي.",
          },
          {
            q: "هل أفقد صوري عند إصلاح الشاشة؟",
            a: "لا يؤثر استبدال الشاشة في بياناتك عادةً، لكن احفظ نسخة احتياطية على iCloud أو الحاسوب أولاً إذا كان الهاتف يعمل.",
          },
          {
            q: "أين أصلح شاشة iPhone في البحرين؟",
            a: "زر iLab Tech Support في دانة مول بالسيف أو شارع المعارض في الحورة أو أم الحصم في المنامة، أو راسلنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح الشاشة",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Battery ─────────────────────────────
  {
    slug: "iphone-battery-replacement",
    kind: "repair",
    brand: "iphone",
    topic: "battery",
    parent: "iphone-repair",
    image: "iphone-battery",
    related: ["iphone-charge-port-repair", "iphone-software-repair", "iphone-screen-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone battery replacement",
        title: "iPhone Battery Replacement in Bahrain | 1-Year Warranty",
        desc: "iPhone battery draining fast or shutting down? iLab Tech Support replaces iPhone batteries in Bahrain with a one-year waterproof warranty. Book on WhatsApp.",
        eyebrow: "iPhone battery · Bahrain",
        h1: "iPhone battery replacement in Bahrain",
        intro:
          "If your iPhone dies early, shuts down at a high percentage or has become slow, an aging battery is often the cause. iLab provides battery service and replacement backed by a one-year waterproof warranty.",
        highlights: [
          "One-year waterproof warranty on battery service and replacement",
          "Diagnostic scan to confirm the battery is the fault",
          "Walk in at three Bahrain branches",
        ],
        symptoms: [
          {
            label: "Battery is empty by mid-afternoon",
            cause: "The battery has lost capacity through age and charge cycles.",
            fix: "Check Maximum Capacity in Battery Health, then book a replacement.",
          },
          {
            label: "Phone switches off at 20 or 30 percent",
            cause: "A worn battery cannot supply peak power, so the iPhone shuts down to protect itself.",
            fix: "This is a classic battery symptom. Our diagnostic scan confirms it before we replace anything.",
          },
          {
            label: "iPhone feels slow and apps lag",
            cause: "iOS can limit performance after an unexpected shutdown caused by an aged battery.",
            fix: "Look for a note under Peak Performance Capability in Battery Health, then ask us to check the battery.",
          },
          {
            label: "Screen is lifting or the back is bulging",
            cause: "The battery is swelling.",
            fix: "Stop charging and using the phone, do not press on it, and bring it in promptly.",
          },
          {
            label: "Phone gets hot or pauses charging",
            cause: "An aging battery, a poor charger or heavy use while charging.",
            fix: "Remove a thick case, try a known-good charger and book a check if the heat continues.",
          },
          {
            label: "Battery percentage jumps up and down",
            cause: "A worn battery can no longer report its charge level reliably.",
            fix: "Note when it happens and let our diagnostic scan confirm the battery's condition.",
          },
        ],
        steps: [
          {
            title: "Check and back up",
            body: "Open Settings > Battery > Battery Health & Charging and note the Maximum Capacity. Back up to iCloud or a computer, then message us your model on WhatsApp or walk in.",
          },
          {
            title: "Confirm the cause",
            body: "Our diagnostic scan checks that the battery is the fault, not the charge port or software, and we explain the replacement before any work begins.",
          },
          {
            title: "Replace and test",
            body: "We fit the new battery, test charging and the device, and hand your iPhone back with a one-year waterproof warranty on the battery service.",
          },
        ],
        guide: [
          {
            heading: "How to tell if your iPhone battery is worn out",
            body: [
              "iPhone batteries are lithium-ion, and every one loses capacity as it goes through charge cycles. Open Settings > Battery > Battery Health & Charging to see Maximum Capacity, which compares today's capacity with when the battery was new. As a general guide, a reading around 80 percent or lower means real wear, and iOS may show a message recommending service.",
              "The number is only part of the story. Sudden shutdowns, a percentage that drops in jumps, or a phone that slows down when you open the camera or a game all point to a battery that can no longer deliver steady power. If iOS has applied performance management after an unexpected shutdown, the Peak Performance Capability section will say so.",
            ],
          },
          {
            heading: "Heat, Bahrain summers and your battery",
            body: [
              "Heat is hard on lithium-ion batteries. Leaving an iPhone on a car dashboard in a Bahrain summer, gaming while it charges or charging it under a pillow all push the temperature up and speed up wear. When the phone gets too hot, iOS may pause charging or dim the screen until it cools down, which is a warning worth taking seriously.",
              "Optimized Battery Charging, found in the battery settings, learns your daily routine and holds the charge at 80 percent until you need it, which reduces wear. Use a reliable charger and cable, take off a thick case if the phone feels hot while charging, and try not to run the battery to zero every day.",
            ],
          },
          {
            heading: "Swollen battery: what to do",
            body: [
              "A swollen battery is a safety issue. Signs include a screen that lifts away from the frame, a back that rocks on a flat table or a gap opening along one edge. Stop charging the phone, keep it away from heat, and do not press the screen back into place or try to open the phone yourself.",
              "Bring it to any iLab branch as soon as you can. Our team removes the swollen battery and checks whether the screen or housing was stressed by the pressure, then explains the repair before going further. If the phone still powers on, back it up first, as a swollen battery can stop working without warning.",
            ],
          },
        ],
        faq: [
          {
            q: "Is there a warranty on iPhone battery replacement?",
            a: "Yes. Battery service and replacement comes with a one-year waterproof warranty.",
          },
          {
            q: "How do I know if my battery needs replacing?",
            a: "Check Maximum Capacity in Settings > Battery > Battery Health & Charging. Fast draining, unexpected shutdowns and swelling are common signs, and our diagnostic scan confirms it.",
          },
          {
            q: "How much does an iPhone battery replacement cost?",
            a: "It depends on your iPhone model. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Will I lose data during a battery replacement?",
            a: "A battery replacement does not normally affect your data, but we recommend backing up to iCloud or a computer before any repair.",
          },
          {
            q: "Can I keep using an iPhone with a swollen battery?",
            a: "No. Stop charging it, keep it away from heat and bring it in, because a swollen battery should be removed promptly.",
          },
          {
            q: "Can I book a battery replacement on WhatsApp?",
            a: "Yes. Message us your iPhone model and we will guide you to the nearest branch.",
          },
        ],
        issue: "Battery replacement",
        device: "iPhone",
      },
      ar: {
        nav: "استبدال بطارية iPhone",
        title: "استبدال بطارية iPhone في البحرين | ضمان سنة",
        desc: "بطارية iPhone تنفد بسرعة أو يتوقف الجهاز فجأة؟ تستبدل iLab Tech Support بطاريات iPhone في البحرين مع ضمان مقاوم للماء لمدة سنة. احجز عبر واتساب.",
        eyebrow: "بطارية iPhone · البحرين",
        h1: "استبدال بطارية iPhone في البحرين",
        intro:
          "إذا كان iPhone ينطفئ مبكراً أو يتوقف عند نسبة شحن مرتفعة أو أصبح بطيئاً، فغالباً تكون البطارية القديمة هي السبب. تقدم iLab خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
        highlights: [
          "ضمان مقاوم للماء لمدة سنة على خدمة واستبدال البطارية",
          "فحص تشخيصي للتأكد من أن البطارية هي العطل",
          "زيارة مباشرة في ثلاثة فروع في البحرين",
        ],
        symptoms: [
          {
            label: "البطارية تفرغ قبل العصر",
            cause: "فقدت البطارية جزءاً من سعتها بمرور الوقت ودورات الشحن.",
            fix: "راجع السعة القصوى في صحة البطارية، ثم احجز الاستبدال.",
          },
          {
            label: "الهاتف ينطفئ عند 20 أو 30 بالمئة",
            cause: "البطارية المستهلكة لا تستطيع توفير الطاقة القصوى، فيُطفئ iPhone نفسه لحماية مكوناته.",
            fix: "هذه علامة كلاسيكية على البطارية، ويؤكدها فحصنا التشخيصي قبل استبدال أي شيء.",
          },
          {
            label: "iPhone بطيء والتطبيقات تتأخر",
            cause: "قد يحدّ iOS من الأداء بعد انطفاء مفاجئ سببه بطارية قديمة.",
            fix: "ابحث عن ملاحظة تحت قدرة الأداء القصوى في صحة البطارية، ثم اطلب منا فحص البطارية.",
          },
          {
            label: "الشاشة ترتفع أو الظهر منتفخ",
            cause: "البطارية منتفخة.",
            fix: "توقف عن شحن الهاتف واستخدامه، ولا تضغط عليه، وأحضره إلينا سريعاً.",
          },
          {
            label: "الهاتف يسخن أو يوقف الشحن مؤقتاً",
            cause: "بطارية متقادمة أو شاحن رديء أو استخدام مكثف أثناء الشحن.",
            fix: "انزع الغطاء السميك وجرّب شاحناً تثق به، واحجز فحصاً إذا استمرت الحرارة.",
          },
          {
            label: "نسبة البطارية تقفز صعوداً وهبوطاً",
            cause: "البطارية المستهلكة لم تعد تقيس مستوى شحنها بدقة.",
            fix: "لاحظ متى يحدث ذلك، ودع فحصنا التشخيصي يحدد حالة البطارية.",
          },
        ],
        steps: [
          {
            title: "افحص واحفظ نسخة احتياطية",
            body: "افتح الإعدادات > البطارية > صحة البطارية والشحن ودوّن السعة القصوى. احفظ نسخة احتياطية على iCloud أو الحاسوب، ثم أرسل لنا طرازك عبر واتساب أو زرنا مباشرة.",
          },
          {
            title: "تأكيد السبب",
            body: "يتحقق فحصنا التشخيصي من أن البطارية هي العطل، لا منفذ الشحن أو النظام، ونشرح لك الاستبدال قبل البدء بأي عمل.",
          },
          {
            title: "الاستبدال والاختبار",
            body: "نركّب البطارية الجديدة ونختبر الشحن والجهاز، ثم نسلمك iPhone مع ضمان مقاوم للماء لمدة سنة على خدمة البطارية.",
          },
        ],
        guide: [
          {
            heading: "كيف تعرف أن بطارية iPhone استُهلكت؟",
            body: [
              "بطاريات iPhone من نوع ليثيوم أيون، وكل بطارية تفقد جزءاً من سعتها مع دورات الشحن. افتح الإعدادات > البطارية > صحة البطارية والشحن لترى السعة القصوى، وهي تقارن سعة البطارية اليوم بسعتها وهي جديدة. وكقاعدة عامة، تعني القراءة القريبة من 80 بالمئة أو الأقل منها استهلاكاً واضحاً، وقد يعرض iOS رسالة توصي بالصيانة.",
              "لكن الرقم لا يروي القصة كلها. فالانطفاء المفاجئ، أو النسبة التي تهبط على دفعات، أو الهاتف الذي يتباطأ عند فتح الكاميرا أو لعبة، كلها تشير إلى بطارية لم تعد توفر طاقة ثابتة. وإذا طبّق iOS إدارة الأداء بعد انطفاء مفاجئ، فسيظهر ذلك في قسم قدرة الأداء القصوى.",
            ],
          },
          {
            heading: "الحرارة وصيف البحرين وبطاريتك",
            body: [
              "الحرارة قاسية على بطاريات الليثيوم أيون. فترك iPhone على لوحة السيارة في صيف البحرين، أو اللعب أثناء الشحن، أو شحنه تحت الوسادة، كلها ترفع حرارته وتسرّع استهلاك البطارية. وعندما يسخن الهاتف كثيراً قد يوقف iOS الشحن مؤقتاً أو يخفض سطوع الشاشة حتى يبرد، وهذا تحذير يستحق الاهتمام.",
              "تتعلم ميزة الشحن المحسّن للبطارية، الموجودة في إعدادات البطارية، روتينك اليومي وتُبقي الشحن عند 80 بالمئة حتى تحتاج إليه، مما يقلل الاستهلاك. استخدم شاحناً وكابلاً موثوقين، وانزع الغطاء السميك إذا شعرت بسخونة الهاتف أثناء الشحن، وحاول ألا تستنزف البطارية حتى الصفر كل يوم.",
            ],
          },
          {
            heading: "البطارية المنتفخة: ماذا تفعل؟",
            body: [
              "البطارية المنتفخة مسألة سلامة. ومن علاماتها شاشة ترتفع عن الإطار، أو ظهر يتأرجح على سطح مستوٍ، أو فجوة تنفتح على أحد الجوانب. توقف عن شحن الهاتف، وأبعده عن الحرارة، ولا تضغط على الشاشة لإعادتها إلى مكانها ولا تحاول فتح الهاتف بنفسك.",
              "أحضره إلى أي فرع من فروع iLab في أقرب وقت. يزيل فريقنا البطارية المنتفخة ويتحقق مما إذا كان الضغط قد أثّر في الشاشة أو الهيكل، ثم يشرح لك الإصلاح قبل المتابعة. وإذا كان الهاتف لا يزال يعمل، فاحفظ نسخة احتياطية أولاً، لأن البطارية المنتفخة قد تتوقف دون سابق إنذار.",
            ],
          },
        ],
        faq: [
          {
            q: "هل يوجد ضمان على استبدال بطارية iPhone؟",
            a: "نعم. تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            q: "كيف أعرف أن بطاريتي تحتاج إلى استبدال؟",
            a: "راجع السعة القصوى في الإعدادات > البطارية > صحة البطارية والشحن. النفاد السريع والانطفاء المفاجئ والانتفاخ علامات شائعة، ويؤكدها فحصنا التشخيصي.",
          },
          {
            q: "كم تكلفة استبدال بطارية iPhone؟",
            a: "تعتمد على طراز iPhone. أرسل طرازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل أفقد بياناتي عند استبدال البطارية؟",
            a: "لا يؤثر استبدال البطارية في بياناتك عادةً، لكننا ننصح بحفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "هل يمكنني الاستمرار في استخدام iPhone ببطارية منتفخة؟",
            a: "لا. توقف عن شحنه وأبعده عن الحرارة وأحضره إلينا، فالبطارية المنتفخة يجب إزالتها سريعاً.",
          },
          {
            q: "هل يمكنني حجز استبدال البطارية عبر واتساب؟",
            a: "نعم. أرسل لنا طراز iPhone وسنرشدك إلى أقرب فرع.",
          },
        ],
        issue: "استبدال البطارية",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Water damage ─────────────────────────────
  {
    slug: "iphone-water-damage-repair",
    kind: "repair",
    brand: "iphone",
    topic: "water",
    parent: "iphone-repair",
    image: "water",
    related: ["iphone-speaker-mic-repair", "iphone-charge-port-repair", "iphone-battery-replacement"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone water-damage repair",
        title: "iPhone Water Damage Repair in Bahrain | iLab Tech Support",
        desc: "Dropped your iPhone in water? Switch it off, skip the rice and bring it to iLab Tech Support in Bahrain for a diagnostic scan. The sooner, the better.",
        eyebrow: "iPhone liquid damage · Bahrain",
        h1: "iPhone water-damage repair in Bahrain",
        intro:
          "Liquid damage gets worse with time, so act early. iLab Tech Support diagnoses and repairs iPhones after contact with water, drinks and other liquids at our three service centers in Bahrain.",
        highlights: [
          "Diagnostic scan to see exactly what the liquid reached",
          "Repairs to screens, charge ports, speakers and microphones",
          "Message us on WhatsApp for guidance before you visit",
        ],
        symptoms: [
          {
            label: "Phone will not turn on after getting wet",
            cause: "Liquid may have caused a short circuit, or the phone has shut itself down.",
            fix: "Do not keep pressing the power button or plug it in. Bring it in for a diagnostic scan.",
          },
          {
            label: "'Liquid Detected' alert when you plug in",
            cause: "iOS has sensed moisture in the Lightning or USB-C connector.",
            fix: "Unplug it, tap the phone gently against your hand with the port facing down and let it dry in open air before trying again.",
          },
          {
            label: "Speaker sounds muffled or callers are quiet",
            cause: "Water trapped behind the speaker or microphone mesh, or corrosion on the audio parts.",
            fix: "If it does not clear once the phone has dried, book a check so we can inspect the audio components.",
          },
          {
            label: "Fog or droplets inside the camera",
            cause: "Moisture has got past the seals into the camera area.",
            fix: "Keep the phone off and dry, and bring it in rather than heating it.",
          },
          {
            label: "Screen flickers or shows lines after a spill",
            cause: "Liquid has reached the display connection or the panel.",
            fix: "Back up if you still can, then book a diagnostic scan.",
          },
          {
            label: "Works fine, but it fell in the sea or a pool",
            cause: "Salt and chlorine can leave residue that corrodes the board days later.",
            fix: "Get it checked even if it seems normal, especially after salt water.",
          },
        ],
        steps: [
          {
            title: "Switch off and keep it dry",
            body: "Turn the iPhone off, remove the case and do not charge it. Message us on WhatsApp for guidance, then bring it to the nearest branch.",
          },
          {
            title: "Diagnostic scan",
            body: "We run a diagnostic scan to see which parts the liquid has affected, then explain what can be repaired before any work begins.",
          },
          {
            title: "Repair and test",
            body: "We repair the affected parts and test charging, audio, cameras and the screen. If we find anything extra along the way, we contact you before doing more work.",
          },
        ],
        guide: [
          {
            heading: "What to do in the first hour",
            body: [
              "Take the iPhone out of the liquid, switch it off and remove the case. Wipe the outside with a soft, lint-free cloth. Do not charge it, even if it still seems to work, because power running through wet circuits can cause short circuits and speed up corrosion. If iOS shows a Liquid Detected alert, unplug the cable straight away.",
              "Skip the bag of rice. Apple advises against it, because small particles of rice can get inside the phone. Avoid hair dryers, heaters and compressed air too, and do not push cotton buds or tissue into the charge port. Gently tapping the phone against your hand with the port facing down helps excess water drain out.",
            ],
          },
          {
            heading: "Water-resistant is not waterproof",
            body: [
              "iPhone 7 and later carry water-resistance ratings, but those ratings come from lab tests in still, fresh water. Seals wear with age, and drops or earlier repairs can weaken them. Apple's standard warranty does not cover liquid damage either. Swimming, steam rooms and saunas are common ways water still finds its way inside.",
              "What the liquid was matters. Sea water and pool water leave salt and chlorine behind, and juice or soft drinks leave a sticky residue. Both can keep corroding the board after the phone has dried, which is why a phone that works on day one can fail a week later. Tell us what it fell into when you bring it in.",
            ],
          },
          {
            heading: "What a repair can and cannot do",
            body: [
              "Every water-damaged iPhone is different. Sometimes a single part, such as the charge port, speaker or screen, is affected and can be replaced. In other cases corrosion has spread to the logic board. Our diagnostic scan shows which parts were affected, and we explain the options plainly before any work begins.",
              "We cannot promise that every wet iPhone will work again or that its data can be recovered. Your best protection is a recent backup. Turn on iCloud Backup in Settings today, so a spill becomes an inconvenience rather than the loss of your photos and messages.",
            ],
          },
        ],
        faq: [
          {
            q: "What should I do right after my iPhone gets wet?",
            a: "Turn it off, do not charge it and bring it to an iLab branch as soon as possible. The sooner it is diagnosed, the better the chance of a good repair.",
          },
          {
            q: "Should I put my wet iPhone in rice?",
            a: "No. Apple advises against it, as small particles of rice can damage the phone. Switch it off and bring it to us instead.",
          },
          {
            q: "Can you recover data from a water-damaged iPhone?",
            a: "We cannot guarantee it. If the phone still turns on, back it up straight away, and our diagnostic scan will show what condition the phone is in.",
          },
          {
            q: "How much does iPhone water-damage repair cost?",
            a: "It depends on your model and what the liquid has affected. Message your model on WhatsApp, and the diagnostic scan shows what needs repairing.",
          },
          {
            q: "Is water damage covered by warranty?",
            a: "Apple's standard warranty does not cover liquid damage. For warranty on our water-damage repairs, ask our team about the details when you book.",
          },
          {
            q: "Do you repair other devices after water damage?",
            a: "Yes. We also work on iPad, MacBook, Samsung, Google Pixel and other Android phones. Message us your device to get started.",
          },
        ],
        issue: "Water damage",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح أضرار السوائل في iPhone",
        title: "إصلاح أضرار الماء في iPhone بالبحرين | iLab Tech Support",
        desc: "سقط iPhone في الماء؟ أطفئه، ولا تضعه في الأرز، وأحضره إلى iLab Tech Support في البحرين لإجراء فحص تشخيصي. فكلما أسرعت كانت فرصتك أفضل.",
        eyebrow: "أضرار السوائل في iPhone · البحرين",
        h1: "إصلاح أضرار السوائل في iPhone بالبحرين",
        intro:
          "تزداد أضرار السوائل سوءاً مع الوقت، لذا تصرّف مبكراً. تشخّص iLab Tech Support أجهزة iPhone وتصلحها بعد ملامسة الماء والمشروبات وغيرها من السوائل في مراكز خدمتنا الثلاثة في البحرين.",
        highlights: [
          "فحص تشخيصي لمعرفة ما وصل إليه السائل بالضبط",
          "إصلاح الشاشات ومنافذ الشحن والسماعات والميكروفونات",
          "راسلنا عبر واتساب للإرشاد قبل زيارتك",
        ],
        symptoms: [
          {
            label: "الهاتف لا يعمل بعد أن تبلل",
            cause: "ربما تسبب السائل في دائرة قصر، أو أن الهاتف أطفأ نفسه.",
            fix: "لا تواصل الضغط على زر التشغيل ولا توصله بالشاحن، وأحضره لإجراء فحص تشخيصي.",
          },
          {
            label: "تنبيه 'تم اكتشاف سائل' عند التوصيل",
            cause: "رصد iOS رطوبة في منفذ Lightning أو USB-C.",
            fix: "افصل الكابل، واطرق الهاتف برفق على يدك والمنفذ متجه للأسفل، واتركه يجف في الهواء قبل المحاولة مجدداً.",
          },
          {
            label: "صوت السماعة مكتوم أو صوت المتصل منخفض",
            cause: "ماء محتجز خلف شبكة السماعة أو الميكروفون، أو تآكل في قطع الصوت.",
            fix: "إذا لم يتحسن بعد جفاف الهاتف، فاحجز فحصاً لنتحقق من قطع الصوت.",
          },
          {
            label: "ضباب أو قطرات داخل الكاميرا",
            cause: "تسربت الرطوبة عبر الموانع إلى منطقة الكاميرا.",
            fix: "أبقِ الهاتف مطفأً وجافاً، وأحضره إلينا بدلاً من تعريضه للحرارة.",
          },
          {
            label: "الشاشة تومض أو تظهر بها خطوط بعد انسكاب سائل",
            cause: "وصل السائل إلى وصلة الشاشة أو لوحة العرض.",
            fix: "احفظ نسخة احتياطية إن استطعت، ثم احجز فحصاً تشخيصياً.",
          },
          {
            label: "يعمل جيداً لكنه سقط في البحر أو المسبح",
            cause: "قد يترك الملح والكلور بقايا تؤدي إلى تآكل اللوحة بعد أيام.",
            fix: "افحصه حتى لو بدا طبيعياً، خاصة بعد ملامسة ماء البحر.",
          },
        ],
        steps: [
          {
            title: "أطفئه وأبقه جافاً",
            body: "أطفئ iPhone وانزع الغطاء ولا تشحنه. راسلنا عبر واتساب للإرشاد، ثم أحضره إلى أقرب فرع.",
          },
          {
            title: "الفحص التشخيصي",
            body: "نجري فحصاً تشخيصياً لمعرفة القطع التي تأثرت بالسائل، ثم نشرح ما يمكن إصلاحه قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "نصلح القطع المتضررة ونختبر الشحن والصوت والكاميرات والشاشة. وإذا وجدنا أي مشكلة إضافية أثناء العمل، نتواصل معك قبل المتابعة.",
          },
        ],
        guide: [
          {
            heading: "ماذا تفعل في الساعة الأولى؟",
            body: [
              "أخرج iPhone من السائل وأطفئه وانزع الغطاء. امسح الهاتف من الخارج بقطعة قماش ناعمة لا تترك وبراً. ولا تشحنه حتى لو بدا أنه يعمل، لأن مرور الكهرباء في دوائر مبللة قد يسبب دائرة قصر ويسرّع التآكل. وإذا عرض iOS تنبيهاً باكتشاف سائل، فافصل الكابل فوراً.",
              "انسَ كيس الأرز، فآبل تنصح بعدم استخدامه لأن جزيئات الأرز الصغيرة قد تدخل إلى الهاتف. وتجنب أيضاً مجفف الشعر والمدفأة والهواء المضغوط، ولا تُدخل أعواد القطن أو المناديل في منفذ الشحن. أما طرق الهاتف برفق على يدك والمنفذ متجه للأسفل فيساعد على خروج الماء الزائد.",
            ],
          },
          {
            heading: "مقاوم للماء لا يعني أنه لا يتأثر بالماء",
            body: [
              "تحمل أجهزة iPhone 7 وما بعدها تصنيفات لمقاومة الماء، لكن هذه التصنيفات مبنية على اختبارات مخبرية في ماء عذب وساكن. وتضعف الموانع مع الزمن، وقد تضعفها السقطات أو الإصلاحات السابقة. كما أن ضمان آبل القياسي لا يغطي أضرار السوائل. والسباحة وغرف البخار والساونا من الطرق الشائعة التي يتسلل بها الماء إلى الداخل.",
              "ونوع السائل مهم. فماء البحر وماء المسبح يتركان الملح والكلور، والعصائر والمشروبات الغازية تترك بقايا لزجة. وكلاهما قد يواصل تآكل اللوحة بعد جفاف الهاتف، ولهذا قد يعمل الهاتف في اليوم الأول ثم يتعطل بعد أسبوع. أخبرنا بما سقط فيه الهاتف عندما تحضره.",
            ],
          },
          {
            heading: "ما الذي يستطيع الإصلاح فعله وما لا يستطيعه",
            body: [
              "كل iPhone تضرر بالماء حالة مختلفة. فأحياناً تتأثر قطعة واحدة فقط، مثل منفذ الشحن أو السماعة أو الشاشة، ويمكن استبدالها. وفي حالات أخرى يكون التآكل قد امتد إلى اللوحة الأم. يوضح فحصنا التشخيصي القطع التي تأثرت، ونشرح لك الخيارات بوضوح قبل البدء بأي عمل.",
              "لا يمكننا أن نعد بأن كل iPhone مبلل سيعود للعمل أو أن بياناته قابلة للاسترجاع. وأفضل حماية لك هي نسخة احتياطية حديثة. فعّل النسخ الاحتياطي على iCloud من الإعدادات اليوم، ليصبح انسكاب السائل مجرد إزعاج لا خسارة لصورك ورسائلك.",
            ],
          },
        ],
        faq: [
          {
            q: "ماذا أفعل فور تبلل iPhone؟",
            a: "أطفئه ولا تشحنه وأحضره إلى أحد فروع iLab في أقرب وقت. كلما شُخّص أسرع زادت فرصة إصلاحه جيداً.",
          },
          {
            q: "هل أضع iPhone المبلل في الأرز؟",
            a: "لا. تنصح آبل بعدم ذلك لأن جزيئات الأرز الصغيرة قد تضر الهاتف. أطفئه وأحضره إلينا بدلاً من ذلك.",
          },
          {
            q: "هل يمكنكم استرجاع البيانات من iPhone تضرر بالماء؟",
            a: "لا يمكننا ضمان ذلك. إذا كان الهاتف لا يزال يعمل فاحفظ نسخة احتياطية فوراً، وسيوضح فحصنا التشخيصي حالة الجهاز.",
          },
          {
            q: "كم تكلفة إصلاح أضرار الماء في iPhone؟",
            a: "تعتمد على طرازك وما تأثر بالسائل. أرسل طرازك عبر واتساب، ويحدد الفحص التشخيصي ما يحتاج إلى إصلاح.",
          },
          {
            q: "هل يغطي الضمان أضرار الماء؟",
            a: "لا يغطي ضمان آبل القياسي أضرار السوائل. أما الضمان على إصلاحاتنا لأضرار الماء، فاسأل فريقنا عن تفاصيله عند الحجز.",
          },
          {
            q: "هل تصلحون أجهزة أخرى بعد أضرار السوائل؟",
            a: "نعم. نعمل أيضاً على iPad وMacBook وسامسونج وGoogle Pixel وغيرها من هواتف أندرويد. أرسل لنا نوع جهازك لنبدأ.",
          },
        ],
        issue: "أضرار الماء",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Charge port ─────────────────────────────
  {
    slug: "iphone-charge-port-repair",
    kind: "repair",
    brand: "iphone",
    topic: "port",
    parent: "iphone-repair",
    image: "iphone-port",
    related: ["iphone-battery-replacement", "iphone-water-damage-repair", "iphone-speaker-mic-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone charge port repair",
        title: "iPhone Charge Port Repair in Bahrain | iLab Tech Support",
        desc: "iPhone charging slowly, only at an angle or not at all? iLab Tech Support repairs Lightning and USB-C iPhone charge ports in Bahrain. Message us on WhatsApp.",
        eyebrow: "iPhone charging · Bahrain",
        h1: "iPhone charge port repair in Bahrain",
        intro:
          "A slow, loose or dead charging port can leave you without a phone. We inspect, clean and repair Lightning and USB-C iPhone charge ports at our three service centers in Bahrain.",
        highlights: [
          "Port inspected first, since lint is sometimes the only problem",
          "Diagnostic scan separates port, cable and battery faults",
          "Walk in to three branches or message us on WhatsApp",
        ],
        symptoms: [
          {
            label: "Cable only charges at a certain angle",
            cause: "Worn contacts, or lint stopping the plug from seating fully.",
            fix: "Bring it in for a port inspection. Cleaning sometimes fixes it; if not, we explain the port repair.",
          },
          {
            label: "Plug no longer clicks in firmly",
            cause: "Pocket lint packed into the back of the port, or a worn connector.",
            fix: "Do not dig at it with a pin. Let us clean and check it.",
          },
          {
            label: "'Accessory may not be supported' message",
            cause: "A damaged or poor-quality cable, dirt in the port or a faulty connector.",
            fix: "Try a different good-quality cable first, then book a check if the message keeps appearing.",
          },
          {
            label: "Charges wirelessly but not with a cable",
            cause: "The battery is accepting charge, so the port or its connection is the likely fault.",
            fix: "This points to the charge port. Book a repair.",
          },
          {
            label: "Computer does not recognise the iPhone",
            cause: "Dirty or damaged contacts in the port, or a faulty cable.",
            fix: "Test another cable and USB socket, then let our diagnostic scan confirm the cause.",
          },
          {
            label: "Charging always stops at 80 percent",
            cause: "Often a setting rather than a fault: an 80 percent limit or Optimized Battery Charging is holding the charge.",
            fix: "Check the charging options in Settings > Battery. If charging stops at random levels instead, ask us to test the port and battery.",
          },
        ],
        steps: [
          {
            title: "Try the simple checks",
            body: "Test a second cable and power adapter, restart the phone and note whether wireless charging still works. Then message us your model on WhatsApp or walk in.",
          },
          {
            title: "Inspect and diagnose",
            body: "We look inside the port and clear out any lint first. If charging is still unreliable, a diagnostic scan shows whether the port or the battery is at fault, and we explain the repair before starting.",
          },
          {
            title: "Repair and test",
            body: "We repair the charge port, then test wired charging and the data connection to a computer before you collect your iPhone.",
          },
        ],
        guide: [
          {
            heading: "Lightning or USB-C: which port does your iPhone have?",
            body: [
              "iPhone 15 and later models use a USB-C port. iPhone 5 through iPhone 14, along with the iPhone SE models, use Apple's Lightning port. The two are not interchangeable, so tell us your exact model when you get in touch. If you are not sure which iPhone you have, you can find the model name in Settings > General > About.",
              "Both ports wear in similar ways. Every plug-in rubs against the contacts, and pockets and bags push lint into the opening. Over months it packs down into a firm layer at the back, so the cable no longer seats fully. USB-C ports also have a thin tongue in the middle, which can bend or break if something is forced in at an angle.",
            ],
          },
          {
            heading: "Port, cable or battery? How to narrow it down",
            body: [
              "Start with the simplest suspect: the cable. Try a different cable and adapter that you know work with another device. If the phone charges normally, you have found the problem. If an alert says the accessory may not be supported, the cable, the port or dirt inside the port can all be to blame.",
              "Wireless charging is a useful test on iPhone 8 and later. If the phone charges on a MagSafe or Qi charger but not by cable, the battery is taking charge and the port is the likely fault. If it charges poorly both ways, or dies quickly once unplugged, the battery may need attention instead, and our diagnostic scan will show which.",
            ],
          },
          {
            heading: "Cleaning the port safely and keeping it healthy",
            body: [
              "It is tempting to dig out lint with a pin, toothpick or SIM tool, but metal can scratch or short the contacts, and pressure can damage the USB-C tongue. If you can see packed debris, or the plug sits further out than it used to, bring the phone in and we will clean the port carefully before deciding whether it needs a repair.",
              "To keep the port healthy, pull the cable out by the plug rather than the wire, and avoid using the phone with the cable bent sharply, such as in bed. If water gets into the port, let it dry fully before charging. Keeping your iPhone in a clean pocket, away from loose fluff and sand, also helps more than you might think.",
            ],
          },
        ],
        faq: [
          {
            q: "Why is my iPhone not charging?",
            a: "Causes include a worn charge port, lint or debris in the port, a faulty cable or an aging battery. A diagnostic scan identifies which.",
          },
          {
            q: "Does my iPhone use Lightning or USB-C?",
            a: "iPhone 15 and later use USB-C. Earlier models, including iPhone 14 and the iPhone SE models, use Lightning.",
          },
          {
            q: "Can a dirty port be cleaned instead of replaced?",
            a: "Often, yes. Lint is a common cause, so we inspect and clean the port before recommending a repair.",
          },
          {
            q: "How much does an iPhone charge port repair cost?",
            a: "It depends on your iPhone model and the fault. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on charge port repair?",
            a: "Ask our team about warranty details when you book your repair.",
          },
          {
            q: "Where can I get my iPhone charge port repaired?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam in Manama. You can also message us on WhatsApp first.",
          },
        ],
        issue: "Charge port repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح منفذ شحن iPhone",
        title: "إصلاح منفذ شحن iPhone في البحرين | iLab Tech Support",
        desc: "iPhone يشحن ببطء أو بزاوية معينة فقط أو لا يشحن أبداً؟ تصلح iLab Tech Support منافذ Lightning وUSB-C في أجهزة iPhone بالبحرين. راسلنا عبر واتساب.",
        eyebrow: "شحن iPhone · البحرين",
        h1: "إصلاح منفذ شحن iPhone في البحرين",
        intro:
          "قد يتركك منفذ الشحن البطيء أو المرتخي أو المعطل بلا هاتف. نفحص منافذ Lightning وUSB-C في أجهزة iPhone وننظفها ونصلحها في مراكز خدمتنا الثلاثة في البحرين.",
        highlights: [
          "نفحص المنفذ أولاً، فالوبر أحياناً هو المشكلة الوحيدة",
          "فحص تشخيصي يميّز بين عطل المنفذ والكابل والبطارية",
          "زرنا في ثلاثة فروع أو راسلنا عبر واتساب",
        ],
        symptoms: [
          {
            label: "الكابل يشحن بزاوية معينة فقط",
            cause: "تآكل في نقاط التلامس، أو وبر يمنع القابس من الدخول بالكامل.",
            fix: "أحضره لفحص المنفذ، فالتنظيف يحل المشكلة أحياناً، وإن لم يحلها نشرح لك إصلاح المنفذ.",
          },
          {
            label: "القابس لم يعد يثبت بإحكام",
            cause: "وبر الجيوب متراكم في عمق المنفذ، أو منفذ متآكل.",
            fix: "لا تحاول إخراجه بدبوس، ودعنا ننظفه ونفحصه.",
          },
          {
            label: "رسالة 'قد لا يكون الملحق مدعوماً'",
            cause: "كابل تالف أو رديء، أو أوساخ في المنفذ، أو منفذ معطل.",
            fix: "جرّب كابلاً آخر جيد الجودة أولاً، ثم احجز فحصاً إذا استمرت الرسالة في الظهور.",
          },
          {
            label: "يشحن لاسلكياً لكن ليس بالكابل",
            cause: "البطارية تستقبل الشحن، لذا فالمنفذ أو وصلته هو العطل المرجح.",
            fix: "هذا يشير إلى منفذ الشحن، فاحجز الإصلاح.",
          },
          {
            label: "الحاسوب لا يتعرف على iPhone",
            cause: "نقاط تلامس متسخة أو تالفة في المنفذ، أو كابل معطل.",
            fix: "جرّب كابلاً آخر ومنفذ USB مختلفاً، ثم دع فحصنا التشخيصي يؤكد السبب.",
          },
          {
            label: "الشحن يتوقف دائماً عند 80 بالمئة",
            cause: "غالباً إعداد وليس عطلاً: حد الشحن عند 80 بالمئة أو ميزة الشحن المحسّن تُبقي الشحن عند هذا المستوى.",
            fix: "راجع خيارات الشحن في الإعدادات > البطارية. وإذا كان الشحن يتوقف عند نسب عشوائية، فاطلب منا فحص المنفذ والبطارية.",
          },
        ],
        steps: [
          {
            title: "جرّب الفحوصات البسيطة",
            body: "اختبر كابلاً ومحولاً آخرين، وأعد تشغيل الهاتف، ولاحظ ما إذا كان الشحن اللاسلكي يعمل. ثم أرسل لنا طرازك عبر واتساب أو زرنا مباشرة.",
          },
          {
            title: "الفحص والتشخيص",
            body: "ننظر داخل المنفذ ونزيل أي وبر أولاً. وإذا ظل الشحن غير مستقر، يوضح الفحص التشخيصي ما إذا كان العطل في المنفذ أو البطارية، ونشرح الإصلاح قبل البدء.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "نصلح منفذ الشحن، ثم نختبر الشحن السلكي والاتصال بالحاسوب قبل أن تستلم جهازك.",
          },
        ],
        guide: [
          {
            heading: "Lightning أم USB-C: أي منفذ في iPhone الخاص بك؟",
            body: [
              "تستخدم أجهزة iPhone 15 وما بعدها منفذ USB-C. أما الأجهزة من iPhone 5 حتى iPhone 14، إضافة إلى طرازات iPhone SE، فتستخدم منفذ Lightning من آبل. والمنفذان غير متبادلين، لذا أخبرنا بطرازك بالتحديد عند التواصل معنا. وإذا لم تكن متأكداً من طراز جهازك، فستجد اسمه في الإعدادات > عام > حول.",
              "ويتآكل المنفذان بطرق متشابهة. فكل توصيل يحتك بنقاط التلامس، والجيوب والحقائب تدفع الوبر إلى الداخل. ومع مرور الأشهر يتكدس في طبقة صلبة في عمق المنفذ، فلا يدخل الكابل بالكامل. كما تحتوي منافذ USB-C على لسان رفيع في المنتصف قد ينحني أو ينكسر إذا أُدخل فيه شيء بقوة أو بزاوية.",
            ],
          },
          {
            heading: "المنفذ أم الكابل أم البطارية؟ كيف تحدد السبب",
            body: [
              "ابدأ بالمشتبه الأبسط: الكابل. جرّب كابلاً ومحولاً آخرين تعرف أنهما يعملان مع جهاز آخر، فإذا شحن الهاتف بشكل طبيعي فقد وجدت المشكلة. وإذا ظهر تنبيه بأن الملحق قد لا يكون مدعوماً، فقد يكون السبب الكابل أو المنفذ أو الأوساخ داخله.",
              "والشحن اللاسلكي اختبار مفيد في iPhone 8 وما بعده. فإذا كان الهاتف يشحن على شاحن MagSafe أو Qi ولا يشحن بالكابل، فالبطارية تستقبل الشحن والعطل المرجح في المنفذ. أما إذا كان يشحن بضعف في الحالتين أو يفرغ سريعاً بعد فصله، فقد تكون البطارية هي ما يحتاج إلى عناية، وسيوضح فحصنا التشخيصي ذلك.",
            ],
          },
          {
            heading: "تنظيف المنفذ بأمان والحفاظ عليه",
            body: [
              "قد تغريك فكرة إخراج الوبر بدبوس أو عود أسنان أو أداة الشريحة، لكن المعدن قد يخدش نقاط التلامس أو يسبب تماساً كهربائياً، والضغط قد يتلف لسان USB-C. وإذا رأيت أوساخاً متكدسة أو لاحظت أن القابس لم يعد يدخل كما كان، فأحضر الهاتف إلينا لننظف المنفذ بعناية قبل أن نقرر إن كان يحتاج إلى إصلاح.",
              "وللحفاظ على المنفذ، اسحب الكابل من القابس لا من السلك، وتجنب استخدام الهاتف والكابل منثنٍ بشدة، كما يحدث عند استخدامه في السرير. وإذا دخل الماء إلى المنفذ، فاتركه يجف تماماً قبل الشحن. كما أن إبقاء iPhone في جيب نظيف بعيداً عن الوبر والرمل يفيد أكثر مما تتوقع.",
            ],
          },
        ],
        faq: [
          {
            q: "لماذا لا يشحن iPhone؟",
            a: "من الأسباب تآكل منفذ الشحن، أو تراكم الوبر والأوساخ فيه، أو كابل معطل، أو تقادم البطارية. يحدد الفحص التشخيصي السبب.",
          },
          {
            q: "هل يستخدم iPhone الخاص بي منفذ Lightning أم USB-C؟",
            a: "تستخدم أجهزة iPhone 15 وما بعدها منفذ USB-C. أما الطرازات الأقدم، ومنها iPhone 14 وطرازات iPhone SE، فتستخدم Lightning.",
          },
          {
            q: "هل يمكن تنظيف المنفذ المتسخ بدلاً من استبداله؟",
            a: "نعم في كثير من الأحيان. فالوبر سبب شائع، لذلك نفحص المنفذ وننظفه قبل أن نوصي بأي إصلاح.",
          },
          {
            q: "كم تكلفة إصلاح منفذ شحن iPhone؟",
            a: "تعتمد على طراز iPhone ونوع العطل. أرسل طرازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على إصلاح منفذ الشحن؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند حجز الإصلاح.",
          },
          {
            q: "أين أصلح منفذ شحن iPhone؟",
            a: "في دانة مول بالسيف أو شارع المعارض في الحورة أو أم الحصم في المنامة. ويمكنك أيضاً مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح منفذ الشحن",
        device: "iPhone",
      },
    },
  },
];

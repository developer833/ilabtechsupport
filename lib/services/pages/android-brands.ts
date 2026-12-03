import type { ServicePage } from "../types";

export const ANDROID_BRAND_PAGES: ServicePage[] = [
  {
    slug: "huawei-repair",
    kind: "hub",
    brand: "huawei",
    topic: "general",
    image: "huawei",
    related: ["android-screen-repair", "android-water-damage-repair", "android-phone-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Huawei & Honor repair",
        title: "Huawei & Honor Phone Repair in Bahrain | iLab Tech Support",
        desc: "Huawei P, Mate, Nova or Honor phone acting up? We find the fault with a diagnostic scan, then repair screens, batteries, ports and more at 3 Bahrain branches.",
        eyebrow: "Huawei · Honor · Bahrain",
        h1: "Huawei and Honor phone repair in Bahrain",
        intro:
          "From a cracked curved screen on a Mate to a Nova that will not charge, we repair Huawei and Honor phones at three service centers in Bahrain. A diagnostic scan finds the fault first, and we explain the repair before any work begins.",
        highlights: [
          "Diagnostic scan before any repair",
          "One-year waterproof warranty on battery replacement",
          "Service centers in Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Curved edge cracked and touch fails near the sides",
            cause:
              "Curved glass on P and Mate Pro models takes the force of side drops, and the display and touch layer underneath often break with it.",
            fix: "Message us your model and a photo. The scan checks the display and touch, then we explain the screen repair before starting.",
          },
          {
            label: "Phone no longer SuperCharges, or charges very slowly",
            cause:
              "A worn cable or charger, lint packed into the USB-C port, or a damaged port can all drop the phone back to slow charging.",
            fix: "Try the original Huawei or Honor charger and cable first. If it is still slow, bring it in for a port and battery check.",
          },
          {
            label: "Battery drops fast or the phone dies at 20%",
            cause:
              "Lithium-ion batteries wear with charge cycles and heat, and an aged cell can no longer hold steady power under load.",
            fix: "Book a battery check. Battery service and replacement comes with a one-year waterproof warranty.",
          },
          {
            label: "Stuck on the Huawei or Honor logo after an update",
            cause:
              "An interrupted update, full storage or corrupted system files can stop the phone finishing its start-up.",
            fix: "Do not factory reset if your data is not backed up. Bring it in so the team can diagnose the software problem first.",
          },
          {
            label: "Fingerprint stopped working after a drop",
            cause:
              "Under-display sensors sit beneath the screen and can fail when the display is damaged. On side-mounted models the sensor is built into the power button.",
            fix: "The scan checks the sensor and screen together. After a screen repair you may need to register your fingerprint again.",
          },
          {
            label: "Callers can't hear you, or the speaker crackles",
            cause: "Dust or moisture in the mesh, or a failing microphone or speaker module.",
            fix: "Test with a voice recording and speakerphone, then bring it in so we can find which part is at fault.",
          },
        ],
        steps: [
          {
            title: "Back up and note your HUAWEI ID",
            body: "Save your data with Phone Clone, the Backup app or HUAWEI Cloud, and make sure you know your HUAWEI ID password. Honor phones with Google services can also back up to your Google account.",
          },
          {
            title: "Diagnostic scan and a clear explanation",
            body: "Walk in to Seef, Hoora or Umm Al Hassam, or message us on WhatsApp first. The scan finds the fault and we explain the repair before any work begins.",
          },
          {
            title: "Repair and full testing",
            body: "We carry out the agreed repair, then test the screen, charging, cameras, sound and buttons. If we find anything extra, we contact you before doing more work.",
          },
        ],
        guide: [
          {
            heading: "Which Huawei or Honor repair do you need?",
            body: [
              "Start with what you can see. Cracked glass, lines, black patches or touch that misbehaves point to a screen repair. Many P and Mate Pro models use curved OLED panels, so a knock on the edge often damages the display as well as the glass. If your phone unlocks with a fingerprint under the screen, you may need to register it again after the screen is replaced.",
              "If the screen is fine but the phone dies early, shuts down at a decent percentage or feels warm while idle, the battery is the likely cause, and battery replacement comes with a one-year waterproof warranty. Slow or stop-start charging is a different problem. Check the cable, charger and port before assuming the battery has failed.",
              "For everything else, the symptom points the way. Blurry or black photos suggest a camera fault, muffled calls a microphone or speaker issue, and a power or volume key that sticks a button repair. A bent frame or shattered back calls for housing repair, and a phone that got wet needs a diagnosis soon. If you are unsure, the diagnostic scan sorts it out.",
            ],
          },
          {
            heading: "Huawei phones without Google services: what it means for a repair",
            body: [
              "Huawei phones from the Mate 30 series onward ship with Huawei Mobile Services instead of Google services. They run EMUI, or HarmonyOS on some models, and get apps from AppGallery rather than Google Play. Older models such as the P30 and Mate 20 still have Google services. A hardware repair does not change which services your phone has.",
              "Honor became a separate company from Huawei in late 2020. Honor phones released since then generally include Google services, while some Honor models from 2019 and 2020 do not. Knowing which group your phone belongs to matters for backups: one restores from your Google account, the other from HUAWEI Cloud or a Phone Clone transfer.",
              "If a software problem means the phone has to be reset, apps on a phone without Google services come back from AppGallery and your HUAWEI ID signs you in again. Write down your HUAWEI ID and password before you visit, because Find Device can ask for them after a reset.",
            ],
          },
          {
            heading: "Before you bring in your Huawei or Honor",
            body: [
              "Back up first, even for a screen repair. Phone Clone copies everything to another phone, and the built-in Backup app can save to a computer or external storage. If the screen is black but the phone still rings, an older backup is better than none, so tell the team what you last saved.",
              "Note what happened and when: a drop, a hot car, a swim or a recent update. These details help the scan point to the cause. If charging is the complaint, bring the charger and cable you normally use, because Huawei SuperCharge only reaches full speed with compatible accessories.",
            ],
          },
        ],
        faq: [
          {
            q: "Can you repair Huawei phones that don't have Google services?",
            a: "Yes. Hardware repairs such as screens, batteries, ports and cameras are the same on any Huawei phone, with or without Google services. Message us your model to confirm before you visit.",
          },
          {
            q: "Do you repair Honor phones too?",
            a: "Yes. We repair Honor phones, including models made before and after Honor became a separate brand. Send us your model on WhatsApp to confirm.",
          },
          {
            q: "How much does Huawei screen repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on Huawei battery replacement?",
            a: "Yes. Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Will I lose my data during the repair?",
            a: "Many hardware repairs leave your data in place, but no repair can promise that, so back up first with Phone Clone, the Backup app or HUAWEI Cloud.",
          },
          {
            q: "Where can I get my Huawei repaired in Bahrain?",
            a: "Visit iLab Tech Support at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama, or message us on WhatsApp first.",
          },
        ],
        issue: "Phone repair",
        device: "Huawei / Honor phone",
      },
      ar: {
        nav: "إصلاح هواوي وهونر",
        title: "إصلاح هواتف هواوي وهونر في البحرين | iLab Tech Support",
        desc: "هاتف هواوي من سلسلة P أو Mate أو Nova، أو هاتف هونر، لا يعمل كما يجب؟ نحدد العطل بفحص تشخيصي ثم نصلح الشاشة والبطارية ومنفذ الشحن وغيرها في ثلاثة فروع بالبحرين.",
        eyebrow: "هواوي · هونر · البحرين",
        h1: "إصلاح هواتف هواوي وهونر في البحرين",
        intro:
          "من شاشة Mate منحنية متشققة إلى هاتف Nova لا يشحن، نصلح هواتف هواوي وهونر في ثلاثة مراكز خدمة في البحرين. يكشف الفحص التشخيصي العطل أولاً، ثم نشرح لك الإصلاح قبل بدء أي عمل.",
        highlights: [
          "فحص تشخيصي قبل أي إصلاح",
          "ضمان مقاوم للماء لمدة سنة على استبدال البطارية",
          "مراكز خدمة في السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "حافة الشاشة المنحنية متشققة واللمس لا يعمل عند الأطراف",
            cause:
              "الزجاج المنحني في طرازات P وMate Pro يتلقى قوة السقوط على الجانب، وكثيراً ما تتضرر معه الشاشة وطبقة اللمس تحته.",
            fix: "أرسل لنا طراز هاتفك وصورة للضرر. يفحص التشخيص الشاشة واللمس، ثم نشرح لك إصلاح الشاشة قبل البدء.",
          },
          {
            label: "توقف الشحن السريع SuperCharge أو أصبح الشحن بطيئاً جداً",
            cause:
              "الكابل أو الشاحن المستهلك، أو الوبر المتراكم في منفذ USB-C، أو منفذ تالف، كلها قد تعيد الهاتف إلى الشحن البطيء.",
            fix: "جرّب شاحن هواوي أو هونر الأصلي وكابله أولاً. إذا بقي الشحن بطيئاً، أحضر الهاتف لفحص المنفذ والبطارية.",
          },
          {
            label: "البطارية تنخفض بسرعة أو ينطفئ الهاتف عند 20%",
            cause:
              "تتآكل بطاريات الليثيوم أيون مع دورات الشحن والحرارة، فلا تعود الخلية القديمة قادرة على تزويد الهاتف بطاقة ثابتة عند الضغط.",
            fix: "احجز فحصاً للبطارية. تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            label: "الهاتف عالق على شعار هواوي أو هونر بعد تحديث",
            cause:
              "التحديث المنقطع أو امتلاء الذاكرة أو تلف ملفات النظام قد يمنع الهاتف من إكمال التشغيل.",
            fix: "لا تُجرِ إعادة ضبط المصنع إذا لم تكن بياناتك محفوظة. أحضر الهاتف ليشخّص الفريق مشكلة البرنامج أولاً.",
          },
          {
            label: "بصمة الإصبع توقفت بعد سقوط الهاتف",
            cause:
              "مستشعر البصمة تحت الشاشة قد يتعطل عند تضرر الشاشة، وفي الطرازات ذات المستشعر الجانبي يكون مدمجاً في زر التشغيل.",
            fix: "يفحص التشخيص المستشعر والشاشة معاً. بعد إصلاح الشاشة قد تحتاج إلى تسجيل بصمتك من جديد.",
          },
          {
            label: "المتصل لا يسمعك أو السماعة تصدر طقطقة",
            cause: "غبار أو رطوبة في شبكة السماعة، أو عطل في وحدة الميكروفون أو السماعة.",
            fix: "جرّب تسجيلاً صوتياً ومكبر الصوت، ثم أحضر الهاتف لنحدد القطعة المسببة للعطل.",
          },
        ],
        steps: [
          {
            title: "احفظ بياناتك وتأكد من HUAWEI ID",
            body: "احفظ بياناتك عبر Phone Clone أو تطبيق Backup أو HUAWEI Cloud، وتأكد أنك تعرف كلمة مرور HUAWEI ID. ويمكن لهواتف هونر التي تعمل بخدمات Google حفظ النسخة في حساب Google أيضاً.",
          },
          {
            title: "فحص تشخيصي وشرح واضح",
            body: "زر فرعنا في السيف أو الحورة أو أم الحصم، أو راسلنا عبر واتساب أولاً. يكشف الفحص العطل ونشرح لك الإصلاح قبل بدء أي عمل.",
          },
          {
            title: "الإصلاح والاختبار الكامل",
            body: "ننفذ الإصلاح المتفق عليه، ثم نختبر الشاشة والشحن والكاميرات والصوت والأزرار. وإذا وجدنا أي عطل إضافي نتواصل معك قبل القيام بأي عمل آخر.",
          },
        ],
        guide: [
          {
            heading: "أي إصلاح يحتاجه هاتف هواوي أو هونر؟",
            body: [
              "ابدأ بما تراه أمامك. الزجاج المتشقق أو الخطوط أو البقع السوداء أو اللمس المضطرب كلها تشير إلى إصلاح الشاشة. كثير من طرازات P وMate Pro تستخدم شاشات OLED منحنية، لذا فإن ضربة على الحافة تضر الشاشة نفسها غالباً لا الزجاج فقط. وإذا كان هاتفك يُفتح ببصمة تحت الشاشة، فقد تحتاج إلى تسجيلها من جديد بعد استبدال الشاشة.",
              "إذا كانت الشاشة سليمة لكن الهاتف ينطفئ مبكراً أو عند نسبة شحن جيدة أو يسخن وهو في وضع الخمول، فالبطارية هي السبب المرجح، ويأتي استبدالها مع ضمان مقاوم للماء لمدة سنة. أما الشحن البطيء أو المتقطع فمشكلة مختلفة، فافحص الكابل والشاحن والمنفذ قبل أن تفترض أن البطارية تالفة.",
              "في بقية الأعطال يدلك العَرَض على الطريق. الصور الضبابية أو السوداء تشير إلى عطل في الكاميرا، والمكالمات المكتومة إلى الميكروفون أو السماعة، والزر العالق إلى إصلاح الأزرار. والإطار المنحني أو الظهر المكسور يحتاج إلى إصلاح الهيكل، والهاتف الذي تعرض للماء يحتاج إلى تشخيص في أقرب وقت. وإذا لم تكن متأكداً، فالفحص التشخيصي يحسم الأمر.",
            ],
          },
          {
            heading: "هواتف هواوي بدون خدمات Google: ماذا يعني ذلك عند الإصلاح؟",
            body: [
              "تأتي هواتف هواوي بدءاً من سلسلة Mate 30 مع خدمات Huawei Mobile Services بدلاً من خدمات Google. وتعمل بواجهة EMUI، أو بنظام HarmonyOS في بعض الطرازات، وتُثبَّت التطبيقات فيها من AppGallery لا من Google Play. أما الطرازات الأقدم مثل P30 وMate 20 فما زالت تعمل بخدمات Google. ولا يغيّر إصلاح القطع الخدمات الموجودة في هاتفك.",
              "انفصلت هونر عن هواوي كشركة مستقلة في أواخر 2020. وتأتي هواتف هونر التي صدرت بعد ذلك عموماً بخدمات Google، بينما تخلو منها بعض طرازات هونر من عامَي 2019 و2020. ومعرفة الفئة التي ينتمي إليها هاتفك مهمة للنسخ الاحتياطي، فالأولى تستعيد بياناتها من حساب Google، والثانية من HUAWEI Cloud أو عبر نقل Phone Clone.",
              "إذا تطلبت مشكلة برمجية إعادة ضبط الهاتف، فإن التطبيقات في الهواتف الخالية من خدمات Google تعود من AppGallery، ويعيدك HUAWEI ID إلى حسابك وبياناتك المحفوظة. لذلك دوّن HUAWEI ID وكلمة المرور في مكان آمن قبل زيارتك، لأن ميزة Find Device قد تطلبهما بعد إعادة الضبط.",
            ],
          },
          {
            heading: "قبل أن تحضر هاتف هواوي أو هونر",
            body: [
              "احفظ نسخة احتياطية أولاً، حتى لو كان الإصلاح للشاشة فقط. ينقل Phone Clone كل شيء إلى هاتف آخر، ويحفظ تطبيق Backup المدمج بياناتك على الكمبيوتر أو على وحدة تخزين خارجية. وإذا كانت الشاشة سوداء والهاتف ما زال يرن، فالنسخة القديمة أفضل من لا شيء، فأخبر الفريق بآخر نسخة حفظتها.",
              "دوّن ما حدث ومتى: سقوط، أو حرارة السيارة، أو سباحة، أو تحديث حديث. تساعد هذه التفاصيل الفحص على الوصول إلى السبب. وإذا كانت الشكوى في الشحن، فأحضر الشاحن والكابل اللذين تستخدمهما عادة، لأن شحن SuperCharge من هواوي لا يبلغ سرعته الكاملة إلا مع ملحقات متوافقة.",
            ],
          },
        ],
        faq: [
          {
            q: "هل تصلحون هواتف هواوي التي لا تعمل بخدمات Google؟",
            a: "نعم. إصلاح القطع مثل الشاشة والبطارية والمنفذ والكاميرا واحد في أي هاتف هواوي، سواء كانت فيه خدمات Google أم لا. أرسل لنا طراز هاتفك للتأكد قبل الزيارة.",
          },
          {
            q: "هل تصلحون هواتف هونر أيضاً؟",
            a: "نعم. نصلح هواتف هونر، بما فيها الطرازات التي صدرت قبل انفصال هونر وبعده. أرسل لنا طراز هاتفك عبر واتساب للتأكد.",
          },
          {
            q: "كم تكلفة إصلاح شاشة هواوي في البحرين؟",
            a: "تعتمد التكلفة على الطراز ونوع العطل. أرسل طراز هاتفك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على استبدال بطارية هواوي؟",
            a: "نعم. تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما بقية الإصلاحات فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل سأفقد بياناتي أثناء الإصلاح؟",
            a: "كثير من إصلاحات القطع لا تمس بياناتك، لكن لا يمكن لأي إصلاح أن يضمن ذلك، لذا احفظ نسخة أولاً عبر Phone Clone أو تطبيق Backup أو HUAWEI Cloud.",
          },
          {
            q: "أين أصلح هاتف هواوي في البحرين؟",
            a: "زر iLab Tech Support في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة، أو راسلنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح هاتف",
        device: "هاتف هواوي / هونر",
      },
    },
  },
  {
    slug: "xiaomi-repair",
    kind: "hub",
    brand: "xiaomi",
    topic: "general",
    image: "xiaomi",
    related: ["android-screen-repair", "android-battery-replacement", "android-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Xiaomi, Redmi & Poco repair",
        title: "Xiaomi, Redmi & Poco Phone Repair in Bahrain | iLab",
        desc: "Redmi Note screen cracked or Poco not charging? iLab repairs Xiaomi, Redmi and Poco phones in Bahrain, with a diagnostic scan before any work. Message us.",
        eyebrow: "Xiaomi · Redmi · Poco · Bahrain",
        h1: "Xiaomi, Redmi and Poco phone repair in Bahrain",
        intro:
          "Whether it is a Redmi Note with a shattered screen, a Poco that stopped charging or a Xiaomi stuck on the Fastboot screen, we repair all three at our Bahrain service centers. We find the fault first, then explain the repair before starting.",
        highlights: [
          "The diagnostic scan finds the fault before any work",
          "Battery replacement backed by a one-year waterproof warranty",
          "Walk in, or WhatsApp +973 3317 5700 first",
        ],
        symptoms: [
          {
            label: "Black ink spots spreading across the screen",
            cause:
              "On LCD models, common in the Redmi and Poco ranges, an impact cracks the liquid crystal layer and the dark patch tends to grow.",
            fix: "Back up while you can still read the screen, then book a screen repair. The scan confirms nothing else was damaged.",
          },
          {
            label: "Green or pink line on an AMOLED screen",
            cause:
              "On AMOLED models, a drop, pressure in a pocket or a failing display connection can leave a line that never goes away.",
            fix: "Note whether the line changes when you press near it, and bring the phone in for a display diagnosis.",
          },
          {
            label: "Stuck on a Fastboot screen with a rabbit",
            cause:
              "Holding power and volume down together opens Fastboot mode. It can also appear when the system software fails to load.",
            fix: "Hold the power button until the phone restarts. If it keeps returning to Fastboot, bring it in for a software diagnosis.",
          },
          {
            label: "HyperCharge has stopped, or the phone barely charges",
            cause:
              "Full-speed charging needs the matching Xiaomi charger and cable. A worn cable, lint in the port or a damaged charging board slows it down.",
            fix: "Test with your original charger and cable. If charging is still slow or cuts in and out, book a charge port check.",
          },
          {
            label: "Calls sound muffled and the cable feels loose",
            cause:
              "On many models the USB-C port and main microphone share a small board at the bottom, so damage there can affect both.",
            fix: "Mention both symptoms when you book, so the scan checks the whole lower board.",
          },
          {
            label: "Phone runs hot and the battery is empty by lunchtime",
            cause: "An aging battery, an app misbehaving after an update, or both together.",
            fix: "Check Settings > Battery for apps using unusual power, then bring the phone in for a battery check.",
          },
        ],
        steps: [
          {
            title: "Back up and check your Xiaomi account",
            body: "Back up to your Google account or Xiaomi Cloud, and confirm you know your Xiaomi account password. If Find device is on, the phone asks for it after any reset.",
          },
          {
            title: "Send your model or walk in",
            body: "Visit Seef, Hoora or Umm Al Hassam, or send your model and a photo of the problem on WhatsApp. The diagnostic scan finds the fault and we explain the repair.",
          },
          {
            title: "Repair, test and hand back",
            body: "We carry out the agreed repair, then test the display, touch, charging, cameras and calls. Anything extra is discussed with you before we do it.",
          },
        ],
        guide: [
          {
            heading: "Picking the right repair for your Xiaomi, Redmi or Poco",
            body: [
              "Screens are the most common job. Many Redmi and Poco models use LCD panels, which show black ink spots or bleeding after a drop. Xiaomi flagships and many newer Redmi Note models use AMOLED, which tends to show lines, green tints or dead black areas instead. Either way, a cracked panel usually gets worse, so book a screen repair before touch stops working.",
              "If the phone lasts half as long as it used to, gets hot doing very little or switches off in the afternoon, look at the battery first. Battery replacement is backed by a one-year waterproof warranty. Slow charging, a cable that only works at an angle, or HyperCharge not starting points more to the charge port, cable or charger.",
              "Other faults follow the symptom: blurry or shaky photos for the camera, crackling for the speaker, people not hearing you for the microphone, a dead or sticking power key for button repair, and a bent frame or broken back for housing repair. Water exposure is its own case and needs a diagnosis soon after it happens.",
            ],
          },
          {
            heading: "MIUI and HyperOS problems we can help with",
            body: [
              "Xiaomi began replacing MIUI with HyperOS on phones released from late 2023, and many older models were updated to it. A big update can occasionally leave a phone looping on the logo, stuck in Fastboot or Recovery, or running hot with heavy battery drain. Some of these settle after a restart. Others need a proper software diagnosis.",
              "Before anyone resets the phone, make sure your data is safe and that you know your Xiaomi account details. With Find device switched on, a reset phone asks for that account, and your Google account, before it can be used again. We explain any software repair before starting, including whether it could erase your data.",
            ],
          },
          {
            heading: "Keeping your phone healthy in Bahrain's heat",
            body: [
              "Heat ages lithium-ion batteries. Avoid leaving your phone on the dashboard or charging it under a pillow, and take a thick case off during long gaming or fast-charging sessions. If the battery ever looks swollen or the back cover starts to lift, stop charging and bring the phone in.",
              "Many Redmi and Poco models are only splash-resistant, and some have no water rating at all, so pool and beach trips are a real risk. If your phone gets wet, switch it off, do not charge it, and bring it in for a water-damage diagnosis. A case with raised edges and a screen protector lower the chance of a cracked screen.",
            ],
          },
        ],
        faq: [
          {
            q: "Do you repair Redmi Note and Poco phones?",
            a: "Yes. We repair Xiaomi, Redmi and Poco phones, including the Redmi Note and the Poco F, X and M ranges. Message us your model to confirm.",
          },
          {
            q: "How much does Redmi screen replacement cost?",
            a: "It depends on the model and the fault, including whether your phone has an LCD or AMOLED panel. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on Xiaomi battery replacement?",
            a: "Yes. Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "My phone asks for a Xiaomi account after a reset. Can you remove it?",
            a: "That lock protects the owner if a phone is stolen, so the account holder needs to sign in. If you have forgotten the password, recover it through Xiaomi first, then we can carry on with any repair.",
          },
          {
            q: "Where can I get my Xiaomi or Redmi repaired in Bahrain?",
            a: "Visit iLab Tech Support at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama, or message us on WhatsApp first.",
          },
        ],
        issue: "Phone repair",
        device: "Xiaomi / Redmi / Poco",
      },
      ar: {
        nav: "إصلاح شاومي وريدمي وبوكو",
        title: "إصلاح هواتف شاومي وريدمي وبوكو في البحرين | iLab",
        desc: "شاشة ريدمي نوت مكسورة أو هاتف بوكو لا يشحن؟ تصلح iLab هواتف شاومي وريدمي وبوكو في البحرين، مع فحص تشخيصي يحدد العطل قبل أي عمل. أرسل طراز هاتفك عبر واتساب.",
        eyebrow: "شاومي · ريدمي · بوكو · البحرين",
        h1: "إصلاح هواتف شاومي وريدمي وبوكو في البحرين",
        intro:
          "سواء كان لديك ريدمي نوت بشاشة محطمة، أو هاتف بوكو توقف عن الشحن، أو هاتف شاومي عالق على شاشة Fastboot، نصلح الأنواع الثلاثة في مراكز خدمتنا بالبحرين. نحدد العطل أولاً، ثم نشرح لك الإصلاح قبل البدء.",
        highlights: [
          "الفحص التشخيصي يكشف العطل قبل أي عمل",
          "استبدال البطارية مع ضمان مقاوم للماء لمدة سنة",
          "زرنا مباشرة أو راسلنا على واتساب أولاً",
        ],
        symptoms: [
          {
            label: "بقع سوداء كالحبر تنتشر على الشاشة",
            cause:
              "في طرازات LCD الشائعة في فئتي ريدمي وبوكو، تكسر الصدمة طبقة الكريستال السائل فتميل البقعة الداكنة إلى الاتساع.",
            fix: "احفظ نسخة احتياطية ما دمت تستطيع قراءة الشاشة، ثم احجز إصلاح الشاشة. يؤكد الفحص أن لا ضرر آخر في الهاتف.",
          },
          {
            label: "خط أخضر أو وردي على شاشة AMOLED",
            cause:
              "في طرازات AMOLED قد يترك السقوط أو الضغط في الجيب أو خلل وصلة الشاشة خطاً لا يختفي.",
            fix: "لاحظ هل يتغير الخط عند الضغط بالقرب منه، ثم أحضر الهاتف لتشخيص الشاشة.",
          },
          {
            label: "الهاتف عالق على شاشة Fastboot مع صورة أرنب",
            cause:
              "الضغط على زر التشغيل وخفض الصوت معاً يفتح وضع Fastboot، وقد يظهر أيضاً عندما يفشل النظام في التحميل.",
            fix: "اضغط مطولاً على زر التشغيل حتى يعيد الهاتف التشغيل. وإذا عاد إلى Fastboot مراراً، أحضره لتشخيص البرنامج.",
          },
          {
            label: "توقف شحن HyperCharge أو الهاتف بالكاد يشحن",
            cause:
              "الشحن بالسرعة الكاملة يحتاج إلى شاحن شاومي وكابله المطابقين. والكابل المستهلك أو الوبر في المنفذ أو لوحة الشحن التالفة تبطئه.",
            fix: "جرّب الشاحن والكابل الأصليين. إذا بقي الشحن بطيئاً أو متقطعاً، احجز فحصاً لمنفذ الشحن.",
          },
          {
            label: "صوتك مكتوم في المكالمات والكابل غير ثابت",
            cause:
              "في كثير من الطرازات يشترك منفذ USB-C والميكروفون الرئيسي في لوحة صغيرة أسفل الهاتف، فقد يؤثر تلفها في الاثنين.",
            fix: "اذكر العَرَضين عند الحجز ليشمل الفحص اللوحة السفلية كاملة.",
          },
          {
            label: "الهاتف يسخن والبطارية تفرغ قبل الظهر",
            cause: "بطارية متقادمة، أو تطبيق يعمل بشكل غير طبيعي بعد تحديث، أو الاثنان معاً.",
            fix: "راجع الإعدادات > البطارية لمعرفة التطبيقات التي تستهلك طاقة غير معتادة، ثم أحضر الهاتف لفحص البطارية.",
          },
        ],
        steps: [
          {
            title: "احفظ بياناتك وتحقق من حساب شاومي",
            body: "احفظ نسخة في حساب Google أو Xiaomi Cloud، وتأكد أنك تعرف كلمة مرور حساب شاومي. فإذا كانت ميزة Find device مفعّلة، سيطلبها الهاتف بعد أي إعادة ضبط.",
          },
          {
            title: "أرسل طراز هاتفك أو زرنا",
            body: "زر فرعنا في السيف أو الحورة أو أم الحصم، أو أرسل طراز هاتفك وصورة للمشكلة عبر واتساب. يكشف الفحص التشخيصي العطل ونشرح لك الإصلاح.",
          },
          {
            title: "الإصلاح والاختبار والتسليم",
            body: "ننفذ الإصلاح المتفق عليه، ثم نختبر الشاشة واللمس والشحن والكاميرات والمكالمات. وأي عمل إضافي نناقشه معك قبل تنفيذه.",
          },
        ],
        guide: [
          {
            heading: "اختيار الإصلاح المناسب لهاتف شاومي أو ريدمي أو بوكو",
            body: [
              "إصلاح الشاشة هو الأكثر طلباً. كثير من طرازات ريدمي وبوكو تستخدم شاشات LCD، تظهر عليها بعد السقوط بقع سوداء كالحبر أو تسرب في الألوان. أما هواتف شاومي الرائدة وكثير من طرازات ريدمي نوت الأحدث فتستخدم AMOLED، التي تظهر عليها غالباً خطوط أو مسحة خضراء أو مناطق سوداء ميتة. وفي الحالتين تسوء الشاشة المتشققة عادة، فاحجز الإصلاح قبل أن يتوقف اللمس.",
              "إذا صار الهاتف يصمد نصف المدة التي كان يصمدها، أو يسخن مع استخدام خفيف، أو ينطفئ بعد الظهر، فابدأ بالنظر إلى البطارية. ويأتي استبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما الشحن البطيء، أو الكابل الذي لا يعمل إلا بزاوية معينة، أو عدم بدء شحن HyperCharge، فيشير أكثر إلى منفذ الشحن أو الكابل أو الشاحن.",
              "بقية الأعطال يحددها العَرَض: الصور الضبابية أو المهتزة تعني الكاميرا، والطقطقة تعني السماعة، وعدم سماع الآخرين لك يعني الميكروفون، وزر التشغيل المعطل أو العالق يحتاج إلى إصلاح الأزرار، والإطار المنحني أو الظهر المكسور يحتاج إلى إصلاح الهيكل. أما تعرض الهاتف للماء فحالة مستقلة تحتاج إلى تشخيص بعد وقوعها بأسرع ما يمكن.",
            ],
          },
          {
            heading: "مشكلات MIUI وHyperOS التي نساعد فيها",
            body: [
              "بدأت شاومي استبدال MIUI بنظام HyperOS في الهواتف الصادرة منذ أواخر 2023، وحصل كثير من الطرازات الأقدم على التحديث أيضاً. وقد يترك تحديث كبير الهاتف أحياناً يدور على الشعار، أو عالقاً في Fastboot أو Recovery، أو ساخناً مع استنزاف شديد للبطارية. بعض هذه الحالات تهدأ بعد إعادة التشغيل، وبعضها يحتاج إلى تشخيص برمجي دقيق.",
              "قبل أن يعيد أي شخص ضبط الهاتف، تأكد أن بياناتك محفوظة وأنك تعرف بيانات حساب شاومي. فعند تفعيل Find device، يطلب الهاتف بعد إعادة الضبط ذلك الحساب وحساب Google قبل أن يعود صالحاً للاستخدام. ونشرح لك أي إصلاح برمجي قبل البدء، بما في ذلك احتمال مسح بياناتك.",
            ],
          },
          {
            heading: "حافظ على هاتفك في حرارة البحرين",
            body: [
              "الحرارة تُقدِم بطاريات الليثيوم أيون على الشيخوخة المبكرة. تجنب ترك هاتفك على لوحة القيادة أو شحنه تحت الوسادة، وانزع الغطاء السميك أثناء جلسات الألعاب الطويلة أو الشحن السريع. وإذا بدت البطارية منتفخة أو بدأ الغطاء الخلفي يرتفع، فأوقف الشحن وأحضر الهاتف.",
              "كثير من طرازات ريدمي وبوكو مقاومة للرذاذ فقط، وبعضها بلا تصنيف لمقاومة الماء أصلاً، لذا فإن رحلات المسبح والشاطئ خطر حقيقي. إذا تبلل هاتفك فأطفئه ولا تشحنه، وأحضره لتشخيص أضرار الماء. والغطاء ذو الحواف البارزة مع واقي الشاشة يقللان احتمال تشقق الشاشة.",
            ],
          },
        ],
        faq: [
          {
            q: "هل تصلحون هواتف ريدمي نوت وبوكو؟",
            a: "نعم. نصلح هواتف شاومي وريدمي وبوكو، بما فيها ريدمي نوت وفئات بوكو F وX وM. أرسل لنا طراز هاتفك للتأكد.",
          },
          {
            q: "كم تكلفة استبدال شاشة ريدمي؟",
            a: "تعتمد التكلفة على الطراز والعطل، ومنها نوع الشاشة LCD أو AMOLED. أرسل طراز هاتفك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على استبدال بطارية شاومي؟",
            a: "نعم. تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما بقية الإصلاحات فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هاتفي يطلب حساب شاومي بعد إعادة الضبط. هل يمكنكم إزالته؟",
            a: "هذا القفل يحمي المالك إذا سُرق الهاتف، لذا يجب أن يسجّل صاحب الحساب دخوله. وإذا نسيت كلمة المرور فاستعدها من خلال شاومي أولاً، ثم نكمل أي إصلاح يحتاجه الهاتف.",
          },
          {
            q: "أين أصلح هاتف شاومي أو ريدمي في البحرين؟",
            a: "زر iLab Tech Support في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة، أو راسلنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح هاتف",
        device: "شاومي / ريدمي / بوكو",
      },
    },
  },
  {
    slug: "oneplus-oppo-vivo-repair",
    kind: "hub",
    brand: "oneplus",
    topic: "general",
    image: "oneplus",
    related: ["android-battery-replacement", "android-screen-repair", "android-phone-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "OnePlus, Oppo & Vivo repair",
        title: "OnePlus, Oppo & Vivo Phone Repair in Bahrain | iLab",
        desc: "OnePlus, Oppo or Vivo phone cracked, slow to charge or acting up? iLab repairs all three in Bahrain and explains the fault before any work. WhatsApp us.",
        eyebrow: "OnePlus · Oppo · Vivo · Bahrain",
        h1: "OnePlus, Oppo and Vivo phone repair in Bahrain",
        intro:
          "OnePlus Nord, Oppo Reno or Vivo V series: we repair screens, batteries, charging ports and more across all three brands at our Bahrain service centers. A diagnostic scan comes first, so you know what is wrong before any work begins.",
        highlights: [
          "Fault found by diagnostic scan and explained before work",
          "One-year waterproof battery warranty",
          "Three branches across Bahrain",
        ],
        symptoms: [
          {
            label: "SUPERVOOC or Warp no longer shows when charging",
            cause:
              "These systems need the brand's own charger and cable. A damaged cable, debris in the port or a worn port drops the phone to standard speed.",
            fix: "Try another matching charger and cable. If fast charging still does not start, book a charge port check.",
          },
          {
            label: "Alert Slider stuck or not changing mode",
            cause:
              "On OnePlus models that have the slider, dust, a knock or a worn switch can stop it clicking into place.",
            fix: "Check the sound settings first, then bring the phone in for a button diagnosis.",
          },
          {
            label: "Pop-up selfie camera jams or will not rise",
            cause:
              "Older motorised selfie cameras, on models such as the OnePlus 7 Pro and some Vivo V phones, can jam after a drop or from grit in the slot.",
            fix: "Do not force it out by hand. Bring the phone in so the camera mechanism can be checked.",
          },
          {
            label: "Green line or dark band across the screen",
            cause:
              "AMOLED panels used across these brands can show lines after a drop, pressure or a failing display connection.",
            fix: "Back up while the screen still works, then book a screen diagnosis.",
          },
          {
            label: "Battery dies early or the back is lifting",
            cause:
              "Age and heat wear the battery down, and a swollen cell can push the back cover or screen outwards.",
            fix: "Stop charging a swollen phone and bring it in. Battery replacement comes with a one-year waterproof warranty.",
          },
          {
            label: "Phone loops on the logo after an update",
            cause: "An interrupted update or corrupted system files can stop OxygenOS, ColorOS or Funtouch OS from loading.",
            fix: "Avoid repeated resets before your data is safe. Bring it in for a software diagnosis.",
          },
        ],
        steps: [
          {
            title: "Tell us the brand and exact model",
            body: "Similar-looking phones can use different parts. Find the model name in Settings under About phone or About device, or on the box, and send it on WhatsApp with a photo of the fault.",
          },
          {
            title: "Back up and bring your charger",
            body: "Back up with Clone Phone on OnePlus and Oppo, EasyShare on Vivo, or your Google account. For charging faults, bring the original charger and cable so the full fast-charging setup can be tested.",
          },
          {
            title: "Diagnosis, repair and testing",
            body: "The scan finds the fault and we explain the repair before starting. Afterwards we test charging, display, cameras and sound, and we contact you before any extra work.",
          },
        ],
        guide: [
          {
            heading: "How OnePlus, Oppo and Vivo phones differ",
            body: [
              "OnePlus and Oppo now share much of their engineering, and OxygenOS is built on the same base as Oppo's ColorOS, so menus and features feel familiar across the two. Vivo is a separate brand with its own Funtouch OS or OriginOS, depending on the model and region. Parts differ from model to model, even within one brand, so always tell us the exact model.",
              "Each brand has its own ranges. OnePlus sells numbered flagships and the Nord line, Oppo has the Find X, Reno and A series, and Vivo has the X, V and Y series. Recent flagships have used camera tuning from Hasselblad (OnePlus and Oppo) or Zeiss (Vivo), with larger, more complex camera modules than the mid-range phones.",
            ],
          },
          {
            heading: "Fast charging: SUPERVOOC, Warp and FlashCharge",
            body: [
              "Oppo SUPERVOOC, OnePlus Warp Charge and the SUPERVOOC used on newer OnePlus phones, and Vivo FlashCharge all need a matching charger and cable to reach full speed. With an ordinary USB-C charger the phone still charges, just more slowly. So slow charging on its own does not prove a broken port or battery.",
              "Look after the cable as carefully as the phone. Do not wrap it tightly around the charger, pull it out by the cord, or charge with the plug bent sideways. Keep the port clear of pocket lint and never dig into it with metal. If the charging animation flickers or the plug feels loose, book a charge port check before the port wears further.",
            ],
          },
          {
            heading: "Screen, battery or something else? Choosing the repair",
            body: [
              "Cracks, lines, flicker, a dark band or touch that lands in the wrong place mean a screen repair. Many mid-range and flagship models in these ranges use AMOLED panels with an under-display fingerprint sensor, so you may need to register your fingerprint again after the new screen is fitted. If the phone powers on but the screen stays black, the scan checks whether the display or the board is at fault.",
              "Battery faults look like early shutdowns, heavy drain or a back cover lifting from a swollen cell. Water damage, a buzzing speaker, a microphone that cuts out, a stuck power or volume key, a cracked camera lens and a bent frame each have their own repair. If one drop caused two problems, such as a cracked screen and back, the scan covers both and we explain each before starting.",
            ],
          },
        ],
        faq: [
          {
            q: "Do you repair OnePlus, Oppo and Vivo phones in Bahrain?",
            a: "Yes, including OnePlus Nord, Oppo Reno and Find X, and Vivo V and Y models. Message us your model to confirm.",
          },
          {
            q: "Will my phone fast charge again after a charge port repair?",
            a: "The repair aims to restore normal charging, and we test it before handing the phone back. Bring your original charger and cable so fast charging can be checked too.",
          },
          {
            q: "How much does OnePlus or Oppo screen repair cost?",
            a: "It depends on the model and the fault. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on the repair?",
            a: "Battery service and replacement comes with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Do I need to back up my phone first?",
            a: "Yes, back up before any repair. Use Clone Phone on OnePlus and Oppo, EasyShare on Vivo, or your Google account.",
          },
          {
            q: "Where are your service centers?",
            a: "We are at Dana Mall in Seef, Exhibition Avenue in Hoora and Umm Al Hassam Avenue in Manama. You can walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "Phone repair",
        device: "OnePlus / Oppo / Vivo",
      },
      ar: {
        nav: "إصلاح ون بلس وأوبو وفيفو",
        title: "إصلاح هواتف ون بلس وأوبو وفيفو في البحرين | iLab",
        desc: "هاتف ون بلس أو أوبو أو فيفو مكسور أو بطيء الشحن أو لا يعمل كما يجب؟ تصلح iLab الأنواع الثلاثة في البحرين وتشرح العطل قبل أي عمل. راسلنا عبر واتساب.",
        eyebrow: "ون بلس · أوبو · فيفو · البحرين",
        h1: "إصلاح هواتف ون بلس وأوبو وفيفو في البحرين",
        intro:
          "ون بلس Nord أو أوبو Reno أو فيفو من سلسلة V: نصلح الشاشات والبطاريات ومنافذ الشحن وغيرها في العلامات الثلاث بمراكز خدمتنا في البحرين. يأتي الفحص التشخيصي أولاً، فتعرف ما العطل قبل بدء أي عمل.",
        highlights: [
          "فحص تشخيصي يحدد العطل ونشرحه قبل العمل",
          "ضمان مقاوم للماء لمدة سنة على البطارية",
          "ثلاثة فروع في أنحاء البحرين",
        ],
        symptoms: [
          {
            label: "لم يعد يظهر SUPERVOOC أو Warp عند الشحن",
            cause:
              "تحتاج هذه الأنظمة إلى شاحن العلامة وكابلها. والكابل التالف أو الأوساخ في المنفذ أو المنفذ المستهلك تعيد الهاتف إلى السرعة العادية.",
            fix: "جرّب شاحناً وكابلاً مطابقين آخرين. وإذا لم يبدأ الشحن السريع، احجز فحصاً لمنفذ الشحن.",
          },
          {
            label: "زر Alert Slider عالق أو لا يغير الوضع",
            cause:
              "في طرازات ون بلس المزودة بهذا الزر، قد يمنعه الغبار أو الصدمة أو تآكل المفتاح من الثبات في موضعه.",
            fix: "راجع إعدادات الصوت أولاً، ثم أحضر الهاتف لتشخيص الزر.",
          },
          {
            label: "الكاميرا الأمامية المنبثقة عالقة أو لا ترتفع",
            cause:
              "الكاميرات الأمامية المنبثقة بمحرك في طرازات أقدم مثل OnePlus 7 Pro وبعض هواتف فيفو V قد تعلق بعد السقوط أو بسبب حبيبات في فتحتها.",
            fix: "لا تسحبها بيدك. أحضر الهاتف لفحص آلية الكاميرا.",
          },
          {
            label: "خط أخضر أو شريط داكن على الشاشة",
            cause:
              "شاشات AMOLED المستخدمة في هذه العلامات قد تظهر عليها خطوط بعد السقوط أو الضغط أو خلل في وصلة الشاشة.",
            fix: "احفظ نسخة احتياطية ما دامت الشاشة تعمل، ثم احجز تشخيصاً للشاشة.",
          },
          {
            label: "البطارية تنفد مبكراً أو الغطاء الخلفي يرتفع",
            cause:
              "العمر والحرارة يُضعفان البطارية، والخلية المنتفخة قد تدفع الغطاء الخلفي أو الشاشة إلى الخارج.",
            fix: "أوقف شحن الهاتف المنتفخ وأحضره إلينا. يأتي استبدال البطارية مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            label: "الهاتف يدور على الشعار بعد تحديث",
            cause: "التحديث المنقطع أو تلف ملفات النظام قد يمنع OxygenOS أو ColorOS أو Funtouch OS من التحميل.",
            fix: "تجنب تكرار إعادة الضبط قبل حفظ بياناتك، وأحضر الهاتف لتشخيص البرنامج.",
          },
        ],
        steps: [
          {
            title: "أخبرنا بالعلامة والطراز بالتحديد",
            body: "قد تستخدم الهواتف المتشابهة في الشكل قطعاً مختلفة. ستجد اسم الطراز في الإعدادات ضمن «حول الهاتف» أو «حول الجهاز»، أو على العلبة، فأرسله عبر واتساب مع صورة للعطل.",
          },
          {
            title: "احفظ بياناتك وأحضر الشاحن",
            body: "احفظ نسخة عبر Clone Phone في ون بلس وأوبو، أو EasyShare في فيفو، أو في حساب Google. وفي أعطال الشحن أحضر الشاحن والكابل الأصليين لنختبر منظومة الشحن السريع كاملة.",
          },
          {
            title: "التشخيص والإصلاح والاختبار",
            body: "يكشف الفحص العطل ونشرح لك الإصلاح قبل البدء. وبعده نختبر الشحن والشاشة والكاميرات والصوت، ونتواصل معك قبل أي عمل إضافي.",
          },
        ],
        guide: [
          {
            heading: "ما الفرق بين هواتف ون بلس وأوبو وفيفو؟",
            body: [
              "تتشارك ون بلس وأوبو اليوم في كثير من الهندسة، وقد بُني OxygenOS على الأساس نفسه الذي يقوم عليه ColorOS من أوبو، لذا تبدو القوائم والميزات مألوفة بين الاثنتين. أما فيفو فعلامة مستقلة لها واجهة Funtouch OS أو OriginOS بحسب الطراز والمنطقة. وتختلف القطع من طراز إلى آخر حتى داخل العلامة الواحدة، فأخبرنا دائماً بالطراز بالتحديد.",
              "لكل علامة فئاتها. تقدم ون بلس هواتفها الرائدة المرقّمة وسلسلة Nord، ولدى أوبو سلاسل Find X وReno وA، ولدى فيفو سلاسل X وV وY. وقد اعتمدت الهواتف الرائدة الحديثة على ضبط للكاميرا من Hasselblad في ون بلس وأوبو أو من Zeiss في فيفو، مع وحدات كاميرا أكبر وأعقد من هواتف الفئة المتوسطة.",
            ],
          },
          {
            heading: "الشحن السريع: SUPERVOOC وWarp وFlashCharge",
            body: [
              "تحتاج تقنيات SUPERVOOC من أوبو، وWarp Charge من ون بلس وSUPERVOOC في هواتفها الأحدث، وFlashCharge من فيفو، إلى شاحن وكابل مطابقين لبلوغ السرعة الكاملة. ومع شاحن USB-C عادي يستمر الهاتف في الشحن لكن بسرعة أقل. لذلك فإن بطء الشحن وحده لا يثبت تلف المنفذ أو البطارية.",
              "اعتنِ بالكابل كما تعتني بالهاتف. لا تلفه بإحكام حول الشاحن، ولا تسحبه من السلك، ولا تشحن والقابس منثنٍ إلى الجانب. أبقِ المنفذ نظيفاً من وبر الجيب ولا تنظفه بأداة معدنية أبداً. وإذا كانت علامة الشحن تظهر وتختفي أو كان القابس غير ثابت، فاحجز فحصاً للمنفذ قبل أن يزداد تآكله.",
            ],
          },
          {
            heading: "شاشة أم بطارية أم شيء آخر؟ اختيار الإصلاح",
            body: [
              "التشققات والخطوط والوميض والشريط الداكن، أو اللمس الذي يستجيب في غير موضعه، كلها تعني إصلاح الشاشة. وكثير من الطرازات المتوسطة والرائدة في هذه الفئات تستخدم شاشات AMOLED مع مستشعر بصمة تحت الشاشة، فقد تحتاج إلى تسجيل بصمتك من جديد بعد تركيب الشاشة الجديدة. وإذا كان الهاتف يعمل والشاشة سوداء، يحدد الفحص هل العطل في الشاشة أم في اللوحة.",
              "أعطال البطارية تظهر في الانطفاء المبكر أو الاستنزاف الشديد أو ارتفاع الغطاء الخلفي بسبب خلية منتفخة. ولكل من أضرار الماء، والسماعة التي تطن، والميكروفون الذي ينقطع، وزر التشغيل أو الصوت العالق، وعدسة الكاميرا المتشققة، والإطار المنحني إصلاحه الخاص. وإذا سبّب سقوط واحد مشكلتين، كتشقق الشاشة والظهر معاً، يشملهما الفحص ونشرح لك كلاً منهما قبل البدء.",
            ],
          },
        ],
        faq: [
          {
            q: "هل تصلحون هواتف ون بلس وأوبو وفيفو في البحرين؟",
            a: "نعم، بما فيها ون بلس Nord، وأوبو Reno وFind X، وطرازات فيفو V وY. أرسل لنا طراز هاتفك للتأكد.",
          },
          {
            q: "هل سيعود الشحن السريع بعد إصلاح منفذ الشحن؟",
            a: "يهدف الإصلاح إلى استعادة الشحن الطبيعي، ونختبره قبل تسليم الهاتف. أحضر الشاحن والكابل الأصليين ليُفحص الشحن السريع أيضاً.",
          },
          {
            q: "كم تكلفة إصلاح شاشة ون بلس أو أوبو؟",
            a: "تعتمد التكلفة على الطراز ونوع العطل. أرسل طراز هاتفك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على الإصلاح؟",
            a: "تأتي خدمة واستبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما بقية الإصلاحات فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل أحتاج إلى حفظ نسخة احتياطية أولاً؟",
            a: "نعم، احفظ نسخة قبل أي إصلاح. استخدم Clone Phone في ون بلس وأوبو، أو EasyShare في فيفو، أو حساب Google.",
          },
          {
            q: "أين تقع مراكز خدمتكم؟",
            a: "نحن في دانة مول بالسيف، وشارع المعارض في الحورة، وشارع أم الحصم في المنامة. يمكنك الزيارة مباشرة أو الاتصال أو مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح هاتف",
        device: "ون بلس / أوبو / فيفو",
      },
    },
  },
];

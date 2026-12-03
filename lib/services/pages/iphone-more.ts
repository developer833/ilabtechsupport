import type { ServicePage } from "../types";

export const IPHONE_MORE_PAGES: ServicePage[] = [
  // ───────────────────────────── Camera ─────────────────────────────
  {
    slug: "iphone-camera-repair",
    kind: "repair",
    brand: "iphone",
    topic: "camera",
    parent: "iphone-repair",
    image: "iphone-camera",
    related: ["iphone-screen-repair", "iphone-housing-repair", "iphone-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone camera repair",
        title: "iPhone Camera Repair in Bahrain | iLab Tech Support",
        desc: "Blurry photos, a black camera screen or a shaking lens? iLab Tech Support diagnoses and repairs iPhone rear and front cameras in Bahrain. Message your model.",
        eyebrow: "iPhone · Camera · Bahrain",
        h1: "iPhone camera repair in Bahrain",
        intro:
          "When your iPhone camera blurs, shakes or shows only black, a diagnostic scan finds whether the lens glass, the camera module or something else is at fault. We repair rear and front cameras at three service centers in Bahrain.",
        highlights: [
          "Diagnostic scan pinpoints the faulty lens or module",
          "Repair explained to you before any work begins",
          "Service centers in Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Photos are blurry and won't focus",
            cause: "A damaged autofocus or stabilisation unit in the camera module, or a smudged or scratched lens cover.",
            fix: "Wipe the lens with a soft cloth and try again. If photos are still soft, book a diagnostic scan.",
          },
          {
            label: "Camera app opens to a black screen",
            cause: "A camera module that has failed or come loose after a drop, or occasionally a software glitch.",
            fix: "Restart the iPhone and test each lens. If the view stays black, bring it in so we can check the module.",
          },
          {
            label: "The picture shakes, buzzes or jitters",
            cause: "The optical image stabilisation inside the camera is damaged. Strong vibration, such as from a motorcycle mount, can cause this.",
            fix: "Stop mounting the phone on vibrating vehicles and message us your model for a check.",
          },
          {
            label: "Cracked glass over the camera lens",
            cause: "The small cover glass took an impact. Cracks scatter light and let dust and moisture reach the lens.",
            fix: "Keep the phone dry and book a repair before dust works its way inside.",
          },
          {
            label: "Selfies are black or blurry",
            cause: "The front camera sits in the sensor area at the top of the screen, which a drop or liquid can damage.",
            fix: "Tell us if Face ID also stopped working, so the diagnostic covers the whole sensor area.",
          },
          {
            label: "Flash and torch don't light up",
            cause: "A faulty flash component or connection, often after a drop or contact with liquid.",
            fix: "Try the torch in Control Centre, then message us the result with your model.",
          },
        ],
        steps: [
          {
            title: "Test and back up",
            body: "Note which lenses misbehave (ultra wide, main, telephoto or front) and whether it affects photos, video or both. Back up your iPhone before your visit.",
          },
          {
            title: "Diagnostic scan",
            body: "We inspect the cover glass and test each camera module to find the real fault, then explain the repair before any work begins.",
          },
          {
            title: "Repair and test shots",
            body: "After the repair we check focus, stabilisation, flash and every lens, and you can take a few test photos before you leave.",
          },
        ],
        guide: [
          {
            heading: "Lens glass or camera module: what's actually broken?",
            body: [
              "Your iPhone camera has two parts that fail in different ways. On the outside is a small cover glass that protects the lens. Underneath sits the camera module, with its sensor, autofocus and stabilisation. A cracked cover can make photos look hazy or full of flare, while the module behind it still works perfectly.",
              "A module fault looks different. The camera app turns black, one lens refuses to switch on, focus hunts back and forth, or the picture buzzes and shakes. Many iPhones have more than one rear lens, so one can fail while the others keep working. Our diagnostic scan tests each one, so you only repair what is actually broken.",
            ],
          },
          {
            heading: "What to check before you book",
            body: [
              "Start simple. Wipe the lens with a soft, lint-free cloth, take off your case and any magnetic accessories, and restart the phone. Open the Camera app and switch through each zoom level and the front camera, then record a short video. Knowing exactly which lens and which mode misbehaves helps us find the fault.",
              "If the image shakes or you hear a faint buzzing from the camera, think about whether the phone has been mounted on a motorcycle or scooter. Apple notes that strong vibration from high-power motorcycle engines can affect the stabilisation and autofocus in iPhone cameras. After the repair, avoid that kind of mount or use one with vibration dampening.",
            ],
          },
          {
            heading: "Protecting your camera after the repair",
            body: [
              "On recent iPhone models, iOS keeps a record of replaced parts that you can view in Settings > General > About. If you have questions about parts or warranty, ask our team when you book. We always explain the repair before any work begins, so you know what is being replaced and why.",
              "To protect the camera afterwards, use a case with a raised lip around the lenses so the glass never rests on a table. Lens protectors can help, but poorly made ones may cause glare and flare at night, so remove one if photos suddenly look hazy. Keep the phone out of pockets that hold keys or coins.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone camera repair cost in Bahrain?",
            a: "It depends on your iPhone model and whether the cover glass or the camera module needs work. Message your model on WhatsApp for a quote.",
          },
          {
            q: "My camera glass is cracked but the camera works. What should I do?",
            a: "Often the cover glass is the only damaged part. The diagnostic scan shows whether the module behind it is fine, and we explain the repair before any work begins.",
          },
          {
            q: "Will I lose my photos during a camera repair?",
            a: "A camera repair doesn't normally touch your data, but we always recommend backing up to iCloud or a computer before any repair.",
          },
          {
            q: "Do you repair the front camera too?",
            a: "Yes, we look at both rear and front cameras. Let us know if Face ID has also stopped working, as it sits in the same area at the top of the screen.",
          },
          {
            q: "Is there a warranty on camera repairs?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Where can I get my iPhone camera repaired?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. Walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "Camera repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح كاميرا iPhone",
        title: "إصلاح كاميرا iPhone في البحرين | iLab Tech Support",
        desc: "صور غير واضحة أو شاشة كاميرا سوداء أو عدسة تهتز؟ تشخّص iLab Tech Support الكاميرات الخلفية والأمامية لأجهزة iPhone وتصلحها في البحرين. أرسل لنا طراز جهازك.",
        eyebrow: "iPhone · الكاميرا · البحرين",
        h1: "إصلاح كاميرا iPhone في البحرين",
        intro:
          "عندما تصبح صور iPhone ضبابية أو تهتز أو تظهر الكاميرا سوداء، يكشف الفحص التشخيصي إن كان العطل في زجاج العدسة أو في وحدة الكاميرا أو في مكان آخر. نصلح الكاميرات الخلفية والأمامية في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "فحص تشخيصي يحدد العدسة أو الوحدة المعطلة",
          "نشرح لك الإصلاح قبل البدء بأي عمل",
          "مراكز خدمة في السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "الصور ضبابية والتركيز لا يثبت",
            cause: "تلف في وحدة التركيز التلقائي أو التثبيت داخل الكاميرا، أو غطاء عدسة متسخ أو مخدوش.",
            fix: "امسح العدسة بقطعة قماش ناعمة وجرّب مجدداً. إذا بقيت الصور غير واضحة، احجز فحصاً تشخيصياً.",
          },
          {
            label: "تطبيق الكاميرا يفتح على شاشة سوداء",
            cause: "وحدة كاميرا تعطلت أو انفصلت بعد سقوط، وأحياناً خلل برمجي.",
            fix: "أعد تشغيل الجهاز وجرّب كل عدسة. إذا بقيت الصورة سوداء، أحضره لنفحص الوحدة.",
          },
          {
            label: "الصورة ترتجف أو تطنّ أو تهتز",
            cause: "تلف في نظام التثبيت البصري داخل الكاميرا، وقد ينتج عن الاهتزاز القوي مثل حامل الدراجة النارية.",
            fix: "توقف عن تثبيت الهاتف على المركبات كثيرة الاهتزاز وأرسل لنا طراز جهازك للفحص.",
          },
          {
            label: "زجاج العدسة الخارجي مكسور",
            cause: "تعرّض الزجاج الصغير الذي يغطي العدسة لضربة، والشقوق تشتت الضوء وتسمح بدخول الغبار والرطوبة.",
            fix: "أبعد الهاتف عن الماء واحجز موعد الإصلاح قبل أن يتسلل الغبار إلى الداخل.",
          },
          {
            label: "صور السيلفي سوداء أو غير واضحة",
            cause: "الكاميرا الأمامية موجودة في منطقة المستشعرات أعلى الشاشة، وقد تتضرر من السقوط أو السوائل.",
            fix: "أخبرنا إن توقف Face ID أيضاً، ليشمل الفحص منطقة المستشعرات كاملة.",
          },
          {
            label: "الفلاش والمصباح لا يعملان",
            cause: "عطل في مكوّن الفلاش أو توصيله، غالباً بعد سقوط أو ملامسة سائل.",
            fix: "جرّب المصباح من مركز التحكم، ثم أرسل لنا النتيجة مع طراز جهازك.",
          },
        ],
        steps: [
          {
            title: "جرّب واحفظ نسخة احتياطية",
            body: "لاحظ أي العدسات لا تعمل كما يجب (فائقة الاتساع أو الرئيسية أو المقرّبة أو الأمامية)، وهل المشكلة في الصور أو الفيديو أو كليهما. واحفظ نسخة احتياطية قبل زيارتك.",
          },
          {
            title: "الفحص التشخيصي",
            body: "نفحص زجاج العدسة ونختبر كل وحدة كاميرا لنعرف العطل الحقيقي، ثم نشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح وصور الاختبار",
            body: "بعد الإصلاح نتحقق من التركيز والتثبيت والفلاش وكل العدسات، ويمكنك التقاط بعض الصور التجريبية قبل أن تغادر.",
          },
        ],
        guide: [
          {
            heading: "زجاج العدسة أم وحدة الكاميرا: ما الذي تعطل فعلاً؟",
            body: [
              "تتكون كاميرا iPhone من جزأين يتعطل كل منهما بطريقة مختلفة. في الخارج زجاج صغير يحمي العدسة، وتحته وحدة الكاميرا نفسها بما فيها المستشعر والتركيز التلقائي ونظام التثبيت. الزجاج المكسور قد يجعل الصور باهتة أو مليئة بانعكاسات الضوء، بينما تبقى الوحدة خلفه سليمة تماماً.",
              "أما عطل الوحدة فيظهر بشكل آخر: تطبيق الكاميرا يصبح أسود، أو ترفض إحدى العدسات العمل، أو يتردد التركيز ذهاباً وإياباً، أو ترتجف الصورة مع صوت طنين. كثير من أجهزة iPhone فيها أكثر من عدسة خلفية، فقد تتعطل واحدة وتعمل البقية. يختبر الفحص التشخيصي كل عدسة على حدة، فلا تصلح إلا ما تعطل فعلاً.",
            ],
          },
          {
            heading: "ما الذي تتحقق منه قبل الحجز",
            body: [
              "ابدأ بالخطوات البسيطة: امسح العدسة بقطعة قماش ناعمة خالية من الوبر، وانزع الغطاء وأي إكسسوار مغناطيسي، ثم أعد تشغيل الهاتف. افتح تطبيق الكاميرا وانتقل بين مستويات التكبير المختلفة والكاميرا الأمامية، ثم سجّل فيديو قصيراً. معرفة العدسة والوضع الذي تظهر فيه المشكلة تساعدنا على تحديد العطل.",
              "إذا كانت الصورة ترتجف أو تسمع طنيناً خفيفاً من الكاميرا، فكّر هل ثبّتّ الهاتف على دراجة نارية أو سكوتر. تشير Apple إلى أن الاهتزاز القوي الصادر عن محركات الدراجات النارية عالية القدرة قد يؤثر على نظامي التثبيت والتركيز التلقائي في كاميرات iPhone. بعد الإصلاح، تجنّب هذا النوع من الحوامل أو استخدم حاملاً مخففاً للاهتزاز.",
            ],
          },
          {
            heading: "كيف تحمي الكاميرا بعد الإصلاح",
            body: [
              "في طرازات iPhone الحديثة يحتفظ نظام iOS بسجل للقطع المستبدلة يمكنك الاطلاع عليه من الإعدادات > عام > حول. وإن كانت لديك أسئلة عن القطع أو الضمان فاسأل فريقنا عند الحجز. نحن نشرح الإصلاح دائماً قبل البدء بأي عمل، لتعرف ما الذي سيُستبدل ولماذا.",
              "لحماية الكاميرا بعد ذلك، استخدم غطاءً بحافة بارزة حول العدسات حتى لا يلامس الزجاج سطح الطاولة. واقيات العدسات قد تفيد، لكن الرديئة منها قد تسبب وهجاً وانعكاسات في التصوير الليلي، فانزعها إذا أصبحت الصور باهتة فجأة. وأبعد الهاتف عن الجيوب التي فيها مفاتيح أو عملات معدنية.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح كاميرا iPhone في البحرين؟",
            a: "يعتمد ذلك على طراز جهازك وهل يحتاج الإصلاح إلى زجاج العدسة أم وحدة الكاميرا. أرسل طراز جهازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "زجاج الكاميرا مكسور لكنها ما زالت تعمل، ماذا أفعل؟",
            a: "كثيراً ما يكون الزجاج الخارجي هو الجزء الوحيد المتضرر. يوضح الفحص التشخيصي إن كانت الوحدة خلفه سليمة، ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            q: "هل سأفقد صوري أثناء إصلاح الكاميرا؟",
            a: "إصلاح الكاميرا لا يمس بياناتك عادةً، لكننا ننصح دائماً بحفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "هل تصلحون الكاميرا الأمامية أيضاً؟",
            a: "نعم، نفحص الكاميرا الخلفية والأمامية. أخبرنا إن توقف Face ID أيضاً، فهو في المنطقة نفسها أعلى الشاشة.",
          },
          {
            q: "هل يوجد ضمان على إصلاح الكاميرا؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "أين أصلح كاميرا iPhone؟",
            a: "في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة. يمكنك الحضور مباشرة أو الاتصال أو مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح الكاميرا",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Back & housing ─────────────────────────────
  {
    slug: "iphone-housing-repair",
    kind: "repair",
    brand: "iphone",
    topic: "housing",
    parent: "iphone-repair",
    image: "iphone-back",
    related: ["iphone-screen-repair", "iphone-button-repair", "iphone-camera-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone back & housing repair",
        title: "iPhone Back & Housing Repair in Bahrain | iLab Tech Support",
        desc: "Cracked iPhone back glass, a bent frame or dented corners? iLab Tech Support restores damaged iPhone housings in Bahrain. Send us photos and your model.",
        eyebrow: "iPhone · Back & housing · Bahrain",
        h1: "iPhone back & housing repair in Bahrain",
        intro:
          "A cracked back or a bent frame is more than cosmetic: it lets dust and moisture in and puts strain on the screen and battery. We restore bent frames and damaged housings at three service centers in Bahrain.",
        highlights: [
          "Bent frames and damaged housings restored",
          "Diagnostic scan checks for hidden damage first",
          "Walk in, call or message us on WhatsApp",
        ],
        symptoms: [
          {
            label: "The back glass is cracked or shattered",
            cause: "A drop onto a hard edge. The glass back can break even when the screen survives.",
            fix: "Cover the sharp edges with clear tape for now and book a housing repair.",
          },
          {
            label: "Phone rocks on a table or looks bent",
            cause: "The frame has bent, often from sitting with the phone in a back pocket or from a heavy fall.",
            fix: "Don't try to bend it back yourself, as that can crack the screen. Bring it in for a check.",
          },
          {
            label: "Dented or scraped corners and edges",
            cause: "Impact damage to the frame where it hit the ground.",
            fix: "Message us photos and your model so we can advise on restoring the housing.",
          },
          {
            label: "Screen is lifting away from the frame",
            cause: "A bent frame, or a swollen battery pushing the display outwards.",
            fix: "Stop charging the phone and bring it in promptly. A swollen battery should be checked straight away.",
          },
          {
            label: "Buttons feel stiff since the phone bent",
            cause: "A distorted frame can pinch the buttons or the cables behind them.",
            fix: "Book a diagnostic so we check the frame and buttons together.",
          },
          {
            label: "Wireless charging stopped after a drop",
            cause: "The impact may have affected parts behind the back glass, including the wireless charging components.",
            fix: "Test with a cable, then mention it when you book so it's included in the diagnostic.",
          },
        ],
        steps: [
          {
            title: "Send photos and back up",
            body: "Message clear photos of the back and edges with your model on WhatsApp, and back up your iPhone to iCloud or a computer before your visit.",
          },
          {
            title: "Check for hidden damage",
            body: "A heavy impact rarely damages the housing alone, so the diagnostic scan also checks the screen, battery, cameras and buttons. We explain the repair before any work begins.",
          },
          {
            title: "Restore and test",
            body: "We restore the damaged housing, then test the buttons, cameras, charging and screen fit before you collect your phone.",
          },
        ],
        guide: [
          {
            heading: "Why a cracked back or bent frame matters",
            body: [
              "Most recent iPhones have a glass back, which allows wireless charging but can crack in a drop just like the screen. Broken back glass sheds tiny sharp splinters that can nick your fingers, and the cracks let dust and moisture work their way past the seals. Once the back is cracked, don't rely on the phone surviving a splash.",
              "A bent frame is more serious than it looks. The screen, battery and main board are all mounted to the frame, so a bend keeps them under constant strain. Over time that can crack the display, lift it from the frame or stress the battery. Restoring the housing early protects the parts inside and keeps the buttons lined up.",
            ],
          },
          {
            heading: "What to do right now",
            body: [
              "If the back is cracked, cover it with a strip of clear tape or put the phone in a full case so glass doesn't flake off. Keep it away from water, sand and steamy bathrooms. If the screen is lifting or the back looks puffed out, stop charging and bring the phone in, because a swollen battery needs attention straight away.",
              "Before your visit, back up to iCloud or a computer and note anything else that changed after the drop, such as a camera that won't focus, a button that sticks or wireless charging that stopped. Telling us everything helps the diagnostic cover all the damage, so you're not surprised by a second problem later.",
            ],
          },
          {
            heading: "Preventing the next crack or bend",
            body: [
              "A case with raised edges takes the first hit in most drops, and covered corners protect the spots where frame dents usually start. If your case has cracked or its corners have worn through, replace it. A damaged case gives very little protection, and a loose one can slip off at exactly the wrong moment.",
              "Avoid carrying a large iPhone in a back pocket, where sitting down slowly bends the frame. Take the phone out of your pocket before you get into the car, and don't leave it at the bottom of a bag under heavy items. Small habits like these protect both the housing and the screen.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone back glass or housing repair cost?",
            a: "It depends on your model and how much of the housing is damaged. Message your model and a few photos on WhatsApp for a quote.",
          },
          {
            q: "Can a bent iPhone frame be fixed?",
            a: "We restore bent frames and damaged housings. The diagnostic scan first checks whether the bend has affected the screen, battery or other parts, and we explain the repair before any work begins.",
          },
          {
            q: "Is it safe to keep using an iPhone with a cracked back?",
            a: "It usually still works, but the broken glass can cut your fingers and lets dust and moisture in. Cover it with tape or a case and book a repair.",
          },
          {
            q: "Will my iPhone be water resistant after a housing repair?",
            a: "Water resistance is never permanent, even on a new iPhone, and it declines with normal wear. Treat any repaired phone with care around water.",
          },
          {
            q: "Do I need to back up before a housing repair?",
            a: "Yes. A housing repair doesn't normally affect your data, but back up to iCloud or a computer before any repair.",
          },
          {
            q: "Is there a warranty on housing repairs?",
            a: "Ask our team about warranty details when you book at Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama.",
          },
        ],
        issue: "Back glass / housing repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح ظهر وهيكل iPhone",
        title: "إصلاح ظهر وهيكل iPhone في البحرين | iLab Tech Support",
        desc: "زجاج خلفي مكسور أو إطار منحنٍ أو زوايا مضروبة؟ تعيد iLab Tech Support هياكل iPhone المتضررة إلى حالتها في البحرين. أرسل لنا صوراً وطراز جهازك.",
        eyebrow: "iPhone · الظهر والهيكل · البحرين",
        h1: "إصلاح ظهر وهيكل iPhone في البحرين",
        intro:
          "الظهر المكسور أو الإطار المنحني ليس مسألة شكل فقط، فهو يسمح بدخول الغبار والرطوبة ويضغط على الشاشة والبطارية. نعيد الإطارات المنحنية والهياكل المتضررة إلى حالتها في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "إصلاح الإطارات المنحنية والهياكل المتضررة",
          "فحص تشخيصي يكشف الأضرار الخفية أولاً",
          "زرنا مباشرة أو اتصل أو راسلنا عبر واتساب",
        ],
        symptoms: [
          {
            label: "الزجاج الخلفي مشقوق أو متهشم",
            cause: "سقوط على حافة صلبة، وقد ينكسر الظهر الزجاجي حتى لو سلمت الشاشة.",
            fix: "غطِّ الحواف الحادة بشريط لاصق شفاف مؤقتاً واحجز موعد إصلاح الهيكل.",
          },
          {
            label: "الهاتف يتأرجح على الطاولة أو يبدو منحنياً",
            cause: "انحنى الإطار، غالباً بسبب الجلوس والهاتف في الجيب الخلفي أو بعد سقوط قوي.",
            fix: "لا تحاول تقويمه بنفسك فقد تنكسر الشاشة. أحضره لنفحصه.",
          },
          {
            label: "زوايا وحواف مضروبة أو مخدوشة",
            cause: "ضرر من الاصطدام في موضع ارتطام الإطار بالأرض.",
            fix: "أرسل لنا صوراً وطراز جهازك لننصحك بشأن إصلاح الهيكل.",
          },
          {
            label: "الشاشة ترتفع عن الإطار",
            cause: "إطار منحنٍ، أو بطارية منتفخة تدفع الشاشة إلى الخارج.",
            fix: "توقف عن شحن الهاتف وأحضره دون تأخير، فالبطارية المنتفخة تحتاج إلى فحص فوري.",
          },
          {
            label: "الأزرار صارت قاسية منذ انحناء الهاتف",
            cause: "الإطار المشوّه قد يضغط على الأزرار أو الكابلات التي خلفها.",
            fix: "احجز فحصاً تشخيصياً لنفحص الإطار والأزرار معاً.",
          },
          {
            label: "الشحن اللاسلكي توقف بعد سقوط",
            cause: "ربما أثّرت الضربة على القطع الموجودة خلف الزجاج الخلفي، ومنها مكونات الشحن اللاسلكي.",
            fix: "جرّب الشحن بالكابل، ثم اذكر المشكلة عند الحجز ليشملها الفحص.",
          },
        ],
        steps: [
          {
            title: "أرسل صوراً واحفظ نسخة احتياطية",
            body: "أرسل عبر واتساب صوراً واضحة للظهر والحواف مع طراز جهازك، واحفظ نسخة احتياطية على iCloud أو الحاسوب قبل زيارتك.",
          },
          {
            title: "البحث عن الأضرار الخفية",
            body: "نادراً ما تصيب الضربة القوية الهيكل وحده، لذلك يفحص التشخيص أيضاً الشاشة والبطارية والكاميرات والأزرار. ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "نعيد الهيكل المتضرر إلى حالته، ثم نختبر الأزرار والكاميرات والشحن وتركيب الشاشة قبل أن تستلم هاتفك.",
          },
        ],
        guide: [
          {
            heading: "لماذا يهمّ الظهر المكسور أو الإطار المنحني",
            body: [
              "معظم أجهزة iPhone الحديثة لها ظهر زجاجي يتيح الشحن اللاسلكي، لكنه قد ينكسر عند السقوط تماماً مثل الشاشة. والزجاج الخلفي المكسور يتساقط منه شظايا صغيرة حادة قد تجرح أصابعك، وتسمح شقوقه بتسرب الغبار والرطوبة عبر العوازل. فإذا انكسر الظهر، لا تعتمد على نجاة الهاتف من رذاذ الماء.",
              "الإطار المنحني أخطر مما يبدو. فالشاشة والبطارية واللوحة الرئيسية كلها مثبتة على الإطار، والانحناء يبقيها تحت ضغط مستمر. ومع الوقت قد يؤدي ذلك إلى كسر الشاشة أو رفعها عن الإطار أو إجهاد البطارية. إصلاح الهيكل مبكراً يحمي القطع الداخلية ويحافظ على استقامة الأزرار.",
            ],
          },
          {
            heading: "ماذا تفعل الآن",
            body: [
              "إذا كان الظهر مكسوراً، غطِّه بشريط لاصق شفاف أو ضع الهاتف في غطاء كامل حتى لا يتساقط الزجاج. وأبعده عن الماء والرمل والحمّامات المليئة بالبخار. وإذا كانت الشاشة ترتفع أو بدا الظهر منتفخاً، فتوقف عن الشحن وأحضر الهاتف، لأن البطارية المنتفخة تحتاج إلى معالجة فورية.",
              "قبل زيارتك، احفظ نسخة احتياطية على iCloud أو الحاسوب، ولاحظ أي شيء آخر تغيّر بعد السقوط، مثل كاميرا لا تركّز أو زر عالق أو شحن لاسلكي توقف. إخبارنا بكل شيء يساعد الفحص على تغطية كل الأضرار، فلا تفاجأ بمشكلة ثانية لاحقاً.",
            ],
          },
          {
            heading: "كيف تتجنب الكسر أو الانحناء التالي",
            body: [
              "الغطاء ذو الحواف البارزة يتلقى الضربة الأولى في معظم حالات السقوط، والزوايا المغطاة تحمي المواضع التي تبدأ منها انبعاجات الإطار عادةً. وإذا تشقق غطاؤك أو اهترأت زواياه فاستبدله، فالغطاء التالف لا يوفر حماية تُذكر، والغطاء المرتخي قد ينزلق في أسوأ لحظة.",
              "تجنّب حمل iPhone كبير الحجم في الجيب الخلفي، فالجلوس عليه يحني الإطار تدريجياً. أخرج الهاتف من جيبك قبل ركوب السيارة، ولا تتركه في قاع الحقيبة تحت أغراض ثقيلة. عادات صغيرة كهذه تحمي الهيكل والشاشة معاً.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح الزجاج الخلفي أو هيكل iPhone؟",
            a: "يعتمد ذلك على طراز جهازك ومدى الضرر في الهيكل. أرسل طراز جهازك وبعض الصور عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن إصلاح إطار iPhone المنحني؟",
            a: "نعيد الإطارات المنحنية والهياكل المتضررة إلى حالتها. يتحقق الفحص التشخيصي أولاً إن كان الانحناء قد أثّر على الشاشة أو البطارية أو قطع أخرى، ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            q: "هل استخدام iPhone بظهر مكسور آمن؟",
            a: "غالباً يظل الهاتف يعمل، لكن الزجاج المكسور قد يجرح أصابعك ويسمح بدخول الغبار والرطوبة. غطِّه بشريط لاصق أو غطاء واحجز موعد الإصلاح.",
          },
          {
            q: "هل سيبقى iPhone مقاوماً للماء بعد إصلاح الهيكل؟",
            a: "مقاومة الماء ليست دائمة حتى في iPhone الجديد، وتقل مع الاستخدام العادي. تعامل مع أي هاتف تم إصلاحه بحذر قرب الماء.",
          },
          {
            q: "هل أحتاج إلى نسخة احتياطية قبل إصلاح الهيكل؟",
            a: "نعم. إصلاح الهيكل لا يؤثر على بياناتك عادةً، لكن احفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "هل يوجد ضمان على إصلاح الهيكل؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة.",
          },
        ],
        issue: "إصلاح الزجاج الخلفي / الهيكل",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Speaker & microphone ─────────────────────────────
  {
    slug: "iphone-speaker-mic-repair",
    kind: "repair",
    brand: "iphone",
    topic: "audio",
    parent: "iphone-repair",
    image: "iphone-audio",
    related: ["iphone-water-damage-repair", "iphone-charge-port-repair", "iphone-software-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone speaker & mic repair",
        title: "iPhone Speaker & Mic Repair in Bahrain | iLab Tech Support",
        desc: "Callers can't hear you, or your iPhone speaker sounds muffled? iLab Tech Support repairs iPhone speakers and microphones in Bahrain. Message us your model.",
        eyebrow: "iPhone · Speaker & microphone · Bahrain",
        h1: "iPhone speaker and microphone repair in Bahrain",
        intro:
          "Muffled calls, crackling music or callers who can't hear you all point to the speakers or microphones. We find out which part is at fault and repair it at three service centers in Bahrain.",
        highlights: [
          "Diagnostic scan separates settings, debris and hardware faults",
          "Repair explained before any work begins",
          "Service centers in Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Callers say they can't hear me",
            cause: "A blocked or faulty microphone, often the one at the bottom edge of the phone.",
            fix: "Record a Voice Memo to test it, then message us the result with your model.",
          },
          {
            label: "Loudspeaker sounds muffled or crackly",
            cause: "Lint and dust in the grille, liquid that hasn't dried yet, or a damaged speaker.",
            fix: "Gently brush the grille with a soft, dry brush. If it still crackles, book a diagnostic.",
          },
          {
            label: "I can only hear callers on speakerphone",
            cause: "The earpiece speaker above the screen is blocked by dirt or a screen protector, or has failed.",
            fix: "Remove the screen protector and check the grille, then bring the phone in if it's still quiet.",
          },
          {
            label: "No sound at all from the speaker",
            cause: "Silent mode, audio still going to a Bluetooth device, or a speaker fault.",
            fix: "Work through the checks in our guide below. If nothing changes, book a repair.",
          },
          {
            label: "My voice sounds distant in videos",
            cause: "One of the other microphones, near the earpiece or the rear camera, is blocked or failing.",
            fix: "Record a front and a rear video, then tell us which one sounds wrong when you book.",
          },
          {
            label: "Sound went quiet after the phone got wet",
            cause: "Water sitting behind the speaker mesh, or liquid damage inside the phone.",
            fix: "Tap the phone gently against your hand with the charging port facing down and let it dry. No heat or rice. If sound doesn't return, book a check.",
          },
        ],
        steps: [
          {
            title: "Test and note what's wrong",
            body: "Make a test call, record a Voice Memo and play a video so you can tell us exactly which sound is wrong. Back up your iPhone before your visit.",
          },
          {
            title: "Find the cause",
            body: "Our diagnostic scan checks the settings, grilles, speakers and microphones separately, and we explain the repair before any work begins.",
          },
          {
            title: "Repair and sound check",
            body: "After the repair we test calls, speakerphone, recordings and media playback so every speaker and microphone works as it should.",
          },
        ],
        guide: [
          {
            heading: "Checks to try before you book",
            body: [
              "Many sound problems are settings, not hardware. Make sure Silent mode is off, using the Ring/Silent switch or the Action button depending on your model, and turn the volume up with the side buttons. In Settings > Sounds & Haptics, drag the ringtone volume slider to hear the speaker. Turn off Bluetooth in case audio is going to earphones or the car.",
              "Then test the microphones. Record a Voice Memo and play it back, and record a short video with both the front and rear cameras. iPhone has more than one microphone, so one recording may sound clear while another is muffled. Note which test fails, because it tells us where to look first.",
            ],
          },
          {
            heading: "Why iPhone speakers and microphones fail",
            body: [
              "The most common culprit is debris. Pocket lint, dust and makeup pack into the earpiece and bottom grilles over time and muffle the sound. Clean them gently with a soft, dry brush. Avoid pins, toothpicks and compressed air, which can push dirt further in or damage the fine mesh behind the grille.",
              "Hardware faults come next. A drop can damage a speaker or loosen its connection, and liquid can corrode the small components behind the grilles. A loudspeaker that crackles at higher volume usually means the speaker itself is damaged. The diagnostic scan tells a dirty grille from a failed part, so you only repair what really needs it.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone speaker or microphone repair cost?",
            a: "It depends on your iPhone model and whether a speaker, a microphone or both need work. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Could my speaker just need cleaning?",
            a: "Sometimes. If the diagnostic shows debris is the only problem, we'll tell you. We always explain what we found before any work begins.",
          },
          {
            q: "Is a muffled speaker after water exposure permanent?",
            a: "Not always. Water trapped behind the mesh can clear as the phone dries, but if sound doesn't return or the phone behaves strangely, bring it in for a water damage check.",
          },
          {
            q: "Do I need to back up before the repair?",
            a: "Yes. Speaker and microphone repairs don't normally affect your data, but back up to iCloud or a computer before any repair.",
          },
          {
            q: "Is there a warranty on speaker and microphone repairs?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Where can I get my iPhone speaker fixed in Bahrain?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. You can also message us on WhatsApp first.",
          },
        ],
        issue: "Speaker / microphone repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح سماعة وميكروفون iPhone",
        title: "إصلاح سماعة وميكروفون iPhone في البحرين | iLab Tech Support",
        desc: "المتصلون لا يسمعونك أو صوت سماعة iPhone مكتوم؟ تصلح iLab Tech Support سماعات وميكروفونات iPhone في البحرين. أرسل لنا طراز جهازك عبر واتساب.",
        eyebrow: "iPhone · السماعة والميكروفون · البحرين",
        h1: "إصلاح سماعة وميكروفون iPhone في البحرين",
        intro:
          "المكالمات المكتومة أو الموسيقى المتقطعة أو المتصل الذي لا يسمعك، كلها تشير إلى السماعات أو الميكروفونات. نحدد القطعة المعطلة ونصلحها في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "فحص تشخيصي يميّز بين الإعدادات والأوساخ وأعطال القطع",
          "نشرح لك الإصلاح قبل البدء بأي عمل",
          "مراكز خدمة في السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "المتصلون يقولون إنهم لا يسمعونني",
            cause: "ميكروفون مسدود أو معطل، غالباً الموجود في الحافة السفلية للهاتف.",
            fix: "سجّل مذكرة صوتية لتختبره، ثم أرسل لنا النتيجة مع طراز جهازك.",
          },
          {
            label: "صوت السماعة الخارجية مكتوم أو متقطع",
            cause: "وبر وغبار في الشبكة، أو سائل لم يجف بعد، أو سماعة متضررة.",
            fix: "نظّف الشبكة برفق بفرشاة ناعمة وجافة. وإذا استمر التقطع، احجز فحصاً تشخيصياً.",
          },
          {
            label: "لا أسمع المتصل إلا على مكبر الصوت",
            cause: "سماعة الأذن أعلى الشاشة يسدها الوسخ أو واقي الشاشة، أو أنها تعطلت.",
            fix: "انزع واقي الشاشة وتحقق من الشبكة، ثم أحضر الهاتف إذا بقي الصوت منخفضاً.",
          },
          {
            label: "لا يخرج أي صوت من السماعة",
            cause: "الوضع الصامت مفعّل، أو الصوت ما زال يذهب إلى جهاز Bluetooth، أو عطل في السماعة.",
            fix: "جرّب الخطوات في الدليل أدناه، وإن لم يتغير شيء احجز موعد الإصلاح.",
          },
          {
            label: "صوتي يبدو بعيداً في الفيديوهات",
            cause: "أحد الميكروفونات الأخرى، قرب سماعة الأذن أو الكاميرا الخلفية، مسدود أو معطل.",
            fix: "سجّل فيديو بالكاميرا الأمامية وآخر بالخلفية، وأخبرنا عند الحجز أيهما صوته غير سليم.",
          },
          {
            label: "انخفض الصوت بعد أن تبلل الهاتف",
            cause: "ماء عالق خلف شبكة السماعة، أو ضرر من السائل داخل الهاتف.",
            fix: "انقر الهاتف برفق على راحة يدك ومنفذ الشحن متجه للأسفل واتركه يجف، دون حرارة أو أرز. وإن لم يعد الصوت، احجز فحصاً.",
          },
        ],
        steps: [
          {
            title: "جرّب ودوّن المشكلة",
            body: "أجرِ مكالمة تجريبية وسجّل مذكرة صوتية وشغّل فيديو، لتخبرنا بدقة أي صوت لا يعمل كما يجب. واحفظ نسخة احتياطية قبل زيارتك.",
          },
          {
            title: "تحديد السبب",
            body: "يفحص التشخيص الإعدادات والشبكات والسماعات والميكروفونات كلاً على حدة، ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح واختبار الصوت",
            body: "بعد الإصلاح نختبر المكالمات ومكبر الصوت والتسجيلات وتشغيل الوسائط، لنتأكد أن كل سماعة وميكروفون يعمل كما ينبغي.",
          },
        ],
        guide: [
          {
            heading: "خطوات تجرّبها قبل الحجز",
            body: [
              "كثير من مشاكل الصوت سببها الإعدادات لا القطع. تأكد أن الوضع الصامت غير مفعّل عبر مفتاح الرنين/الصامت أو زر الإجراءات حسب طراز جهازك، وارفع الصوت من الأزرار الجانبية. ومن الإعدادات > الأصوات والحس اللمسي حرّك شريط مستوى صوت الرنين لتسمع السماعة. وأوقف Bluetooth تحسباً لأن يكون الصوت متجهاً إلى سماعات أو إلى السيارة.",
              "بعد ذلك اختبر الميكروفونات: سجّل مذكرة صوتية واستمع إليها، ثم سجّل فيديو قصيراً بالكاميرا الأمامية وآخر بالخلفية. في iPhone أكثر من ميكروفون، فقد يكون أحد التسجيلات واضحاً والآخر مكتوماً. دوّن أي اختبار فشل، فهذا يدلنا على المكان الذي نبدأ منه.",
            ],
          },
          {
            heading: "لماذا تتعطل سماعات وميكروفونات iPhone",
            body: [
              "السبب الأكثر شيوعاً هو الأوساخ. فوبر الجيوب والغبار وبقايا مستحضرات التجميل تتراكم في شبكة سماعة الأذن والشبكات السفلية مع الوقت وتكتم الصوت. نظّفها برفق بفرشاة ناعمة وجافة، وتجنّب الدبابيس وأعواد الأسنان والهواء المضغوط، فقد تدفع الأوساخ إلى الداخل أو تتلف الشبكة الدقيقة خلف الفتحات.",
              "ثم تأتي أعطال القطع. فالسقوط قد يتلف السماعة أو يفك توصيلها، والسوائل قد تسبب تآكل المكونات الصغيرة خلف الشبكات. والسماعة التي تتقطع عند رفع الصوت غالباً ما تكون هي نفسها متضررة. يميّز الفحص التشخيصي بين شبكة متسخة وقطعة معطلة، فلا تصلح إلا ما يحتاج إلى إصلاح فعلاً.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح سماعة أو ميكروفون iPhone؟",
            a: "يعتمد ذلك على طراز جهازك وهل يحتاج الإصلاح إلى السماعة أم الميكروفون أم كليهما. أرسل طراز جهازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن أن تحتاج السماعة إلى تنظيف فقط؟",
            a: "أحياناً. إذا أظهر الفحص أن الأوساخ هي المشكلة الوحيدة فسنخبرك بذلك، ونشرح لك دائماً ما وجدناه قبل البدء بأي عمل.",
          },
          {
            q: "هل كتمان الصوت بعد ملامسة الماء دائم؟",
            a: "ليس دائماً. قد يزول الماء العالق خلف الشبكة مع جفاف الهاتف، لكن إن لم يعد الصوت أو تصرّف الهاتف بشكل غريب فأحضره لفحص أضرار الماء.",
          },
          {
            q: "هل أحتاج إلى نسخة احتياطية قبل الإصلاح؟",
            a: "نعم. إصلاح السماعة والميكروفون لا يؤثر على بياناتك عادةً، لكن احفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "هل يوجد ضمان على إصلاح السماعة والميكروفون؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "أين أصلح سماعة iPhone في البحرين؟",
            a: "في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة. ويمكنك مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح السماعة / الميكروفون",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Software ─────────────────────────────
  {
    slug: "iphone-software-repair",
    kind: "repair",
    brand: "iphone",
    topic: "software",
    parent: "iphone-repair",
    image: "iphone-software",
    related: ["iphone-memory-upgrade", "iphone-battery-replacement", "iphone-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone software repair",
        title: "iPhone Software Repair in Bahrain | iLab Tech Support",
        desc: "iPhone stuck on the Apple logo, in a boot loop or failing to update? iLab Tech Support diagnoses iPhone software problems in Bahrain. Message us on WhatsApp.",
        eyebrow: "iPhone · Software · Bahrain",
        h1: "iPhone software repair in Bahrain",
        intro:
          "Boot loops, a frozen Apple logo or an update that won't finish can lock you out of your iPhone. We diagnose whether the problem is software or hardware and explain the fix before any work begins.",
        highlights: [
          "Diagnostic scan tells software faults from hardware ones",
          "Fix and any risk to your data explained first",
          "Walk in at Seef, Hoora or Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Stuck on the Apple logo",
            cause: "iOS can't finish starting up, often after an interrupted update or when storage is completely full.",
            fix: "Try a force restart. If it stays on the logo, message us before you attempt a restore.",
          },
          {
            label: "Restarts over and over (boot loop)",
            cause: "Damaged system files, or a hardware fault such as a worn battery or a board problem.",
            fix: "Note when it started and bring it in. The diagnostic shows whether hardware is involved.",
          },
          {
            label: "Update fails or won't install",
            cause: "Not enough free storage, an unstable Wi-Fi connection or low battery during the update.",
            fix: "Free up space, connect to power and Wi-Fi, and try again. If it still fails, book a check.",
          },
          {
            label: "Screen freezes and won't respond",
            cause: "An app or iOS process has hung. If it keeps happening, there may be a deeper fault.",
            fix: "Force restart. If freezing returns, back up as soon as you can and book a diagnostic.",
          },
          {
            label: "Computer and cable icon on the screen",
            cause: "The iPhone is in recovery mode because iOS couldn't start properly.",
            fix: "Don't choose Restore unless you have a backup. Message us your model first.",
          },
          {
            label: "Apps keep crashing or everything is slow",
            cause: "Outdated apps, nearly full storage, or a problem that appeared after an update.",
            fix: "Update iOS and your apps and free up storage. If it continues, book a diagnostic.",
          },
        ],
        steps: [
          {
            title: "Back up if you still can",
            body: "If the phone still turns on, back up to iCloud or a computer before anything else. Note what happened just before the problem began, such as an update, a drop or a spill.",
          },
          {
            title: "Software or hardware?",
            body: "Our diagnostic scan checks whether the fault lies in iOS or in hardware such as the battery or board. We explain the fix, and any risk to your data, before any work begins.",
          },
          {
            title: "Fix and test",
            body: "We carry out the agreed fix, then check that the phone starts, updates and runs normally before you collect it.",
          },
        ],
        guide: [
          {
            heading: "Try this first: force restart and free up space",
            body: [
              "A force restart clears many freezes without touching your data. On iPhone 8 and later, press and quickly release volume up, press and quickly release volume down, then press and hold the side button. Release it when the Apple logo appears. Older models use a different button combination, so check which applies to yours.",
              "Updates often fail because storage is full. Open Settings > General > iPhone Storage, delete apps you no longer use and clear out large videos. Then plug the phone into power, join a stable Wi-Fi network and try Settings > General > Software Update again. If it still won't install after that, stop retrying and talk to us.",
            ],
          },
          {
            heading: "Recovery mode: Update or Restore?",
            body: [
              "If your iPhone shows a computer and cable icon, it is in recovery mode. When you connect it to a Mac or PC, you're offered two choices. Update tries to reinstall iOS while keeping your data. Restore erases the iPhone and installs a fresh copy of iOS. Always try Update first.",
              "Restore often clears a stubborn boot loop, but without a backup your photos, messages and files will be gone. We can't promise data recovery from a phone that won't start, so a recent iCloud or computer backup is the only reliable safety net. If you're unsure, message us before you press Restore.",
            ],
          },
          {
            heading: "When it isn't software at all",
            body: [
              "Some problems look like software but come from hardware. A worn battery can make an iPhone shut down and restart under load, liquid damage can cause random reboots, and a fault on the main board can keep it stuck on the logo however many times iOS is reinstalled. That's why we diagnose first rather than simply wiping the phone.",
              "To lower the chance of trouble, keep a few gigabytes of storage free, install updates while connected to power, and turn on iCloud Backup in Settings > [your name] > iCloud > iCloud Backup. A regular backup turns a frightening software failure into an inconvenience instead of a loss.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone software repair cost?",
            a: "It depends on your model and whether the fault turns out to be software or hardware. Message your model and what's happening on WhatsApp for a quote.",
          },
          {
            q: "Will I lose my data?",
            a: "It depends on the fault. Some fixes keep your data, while others require erasing the phone, and data recovery can't be guaranteed. We explain any risk before we start, so back up whenever you can.",
          },
          {
            q: "Can you fix an iPhone stuck on the Apple logo?",
            a: "We diagnose it first to see whether it's a software problem or a hardware fault, then explain the fix before any work begins.",
          },
          {
            q: "Should I restore my iPhone myself?",
            a: "Try Update in recovery mode first, because Restore erases everything. If you don't have a backup, message us before you restore.",
          },
          {
            q: "Do I need my Apple Account password?",
            a: "Yes, bring it or make sure you know it. If the phone has to be erased, you'll need your Apple Account (Apple ID) details to set it up again and restore your backup.",
          },
          {
            q: "Where can I get iPhone software problems fixed in Bahrain?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. Ask our team about warranty details when you book.",
          },
        ],
        issue: "Software problem",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح مشاكل برمجيات iPhone",
        title: "إصلاح برمجيات iPhone في البحرين | iLab Tech Support",
        desc: "iPhone عالق على شعار Apple أو يعيد التشغيل باستمرار أو يفشل في التحديث؟ تشخّص iLab Tech Support مشاكل برمجيات iPhone في البحرين. راسلنا عبر واتساب.",
        eyebrow: "iPhone · البرمجيات · البحرين",
        h1: "إصلاح مشاكل برمجيات iPhone في البحرين",
        intro:
          "إعادة التشغيل المتكررة أو التوقف على شعار Apple أو تحديث لا يكتمل، كلها قد تمنعك من استخدام iPhone. نشخّص هل المشكلة برمجية أم في القطع، ونشرح الحل قبل البدء بأي عمل.",
        highlights: [
          "فحص تشخيصي يميّز أعطال البرمجيات عن أعطال القطع",
          "نشرح الحل وأي خطر على بياناتك أولاً",
          "زرنا في السيف أو الحورة أو أم الحصم",
        ],
        symptoms: [
          {
            label: "الهاتف عالق على شعار Apple",
            cause: "لا يستطيع iOS إكمال التشغيل، غالباً بعد تحديث انقطع أو عند امتلاء التخزين بالكامل.",
            fix: "جرّب إعادة التشغيل الإجبارية. وإن بقي على الشعار، راسلنا قبل أن تحاول الاستعادة.",
          },
          {
            label: "يعيد التشغيل مرة بعد مرة",
            cause: "ملفات نظام تالفة، أو عطل في القطع مثل بطارية مستهلكة أو مشكلة في اللوحة.",
            fix: "دوّن متى بدأت المشكلة وأحضر الهاتف، فالفحص يوضح إن كانت القطع متورطة.",
          },
          {
            label: "التحديث يفشل أو لا يُثبَّت",
            cause: "مساحة تخزين غير كافية، أو اتصال Wi-Fi غير مستقر، أو بطارية منخفضة أثناء التحديث.",
            fix: "وفّر مساحة، وصِل الهاتف بالشاحن والـ Wi-Fi، وأعد المحاولة. وإن فشل مجدداً احجز فحصاً.",
          },
          {
            label: "الشاشة تتجمد ولا تستجيب",
            cause: "تطبيق أو عملية في iOS توقفت عن العمل، وتكرار ذلك قد يدل على عطل أعمق.",
            fix: "أعد التشغيل إجبارياً. وإن عاد التجمد، احفظ نسخة احتياطية في أقرب فرصة واحجز فحصاً تشخيصياً.",
          },
          {
            label: "تظهر على الشاشة أيقونة حاسوب وكابل",
            cause: "الهاتف في وضع الاسترداد لأن iOS لم يتمكن من التشغيل بشكل صحيح.",
            fix: "لا تختر «استعادة» إلا إذا كانت لديك نسخة احتياطية. أرسل لنا طراز جهازك أولاً.",
          },
          {
            label: "التطبيقات تتعطل باستمرار أو الجهاز بطيء",
            cause: "تطبيقات قديمة، أو تخزين شبه ممتلئ، أو مشكلة ظهرت بعد تحديث.",
            fix: "حدّث iOS وتطبيقاتك ووفّر مساحة تخزين. وإن استمرت المشكلة، احجز فحصاً تشخيصياً.",
          },
        ],
        steps: [
          {
            title: "احفظ نسخة احتياطية إن استطعت",
            body: "إذا كان الهاتف ما زال يعمل، احفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي شيء. ودوّن ما حدث قبل ظهور المشكلة مباشرة، مثل تحديث أو سقوط أو انسكاب سائل.",
          },
          {
            title: "برمجيات أم قطع؟",
            body: "يتحقق الفحص التشخيصي إن كان العطل في iOS أم في القطع مثل البطارية أو اللوحة. ونشرح لك الحل وأي خطر على بياناتك قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "ننفّذ الحل المتفق عليه، ثم نتحقق أن الهاتف يعمل ويتحدّث ويستجيب بشكل طبيعي قبل أن تستلمه.",
          },
        ],
        guide: [
          {
            heading: "جرّب هذا أولاً: إعادة التشغيل الإجبارية وتوفير المساحة",
            body: [
              "إعادة التشغيل الإجبارية تحل كثيراً من حالات التجمد دون المساس ببياناتك. في iPhone 8 وما بعده: اضغط زر رفع الصوت وأفلته بسرعة، ثم زر خفض الصوت وأفلته بسرعة، ثم اضغط مطولاً على الزر الجانبي وأفلته عند ظهور شعار Apple. الطرازات الأقدم تستخدم تركيبة أزرار مختلفة، فتحقق من الطريقة المناسبة لجهازك.",
              "كثيراً ما يفشل التحديث لأن التخزين ممتلئ. افتح الإعدادات > عام > تخزين iPhone، واحذف التطبيقات التي لم تعد تستخدمها ومقاطع الفيديو الكبيرة. ثم صِل الهاتف بالشاحن وبشبكة Wi-Fi مستقرة، وجرّب الإعدادات > عام > تحديث البرامج مرة أخرى. وإن لم يُثبَّت بعد ذلك، توقف عن المحاولة وتواصل معنا.",
            ],
          },
          {
            heading: "وضع الاسترداد: تحديث أم استعادة؟",
            body: [
              "إذا ظهرت على iPhone أيقونة حاسوب وكابل، فهو في وضع الاسترداد. وعند توصيله بجهاز Mac أو حاسوب شخصي يُعرض عليك خياران: «تحديث» يحاول إعادة تثبيت iOS مع الاحتفاظ ببياناتك، و«استعادة» يمسح iPhone ويثبّت نسخة جديدة من iOS. جرّب «تحديث» أولاً دائماً.",
              "كثيراً ما تحل «الاستعادة» مشكلة إعادة التشغيل المتكررة، لكن دون نسخة احتياطية ستضيع صورك ورسائلك وملفاتك. لا يمكننا أن نعد باسترجاع البيانات من هاتف لا يعمل، لذا فالنسخة الاحتياطية الحديثة على iCloud أو الحاسوب هي شبكة الأمان الوحيدة الموثوقة. وإن كنت مترددًا، راسلنا قبل أن تضغط «استعادة».",
            ],
          },
          {
            heading: "عندما لا تكون المشكلة برمجية أصلاً",
            body: [
              "بعض المشاكل تبدو برمجية لكن مصدرها القطع. فالبطارية المستهلكة قد تجعل iPhone ينطفئ ويعيد التشغيل تحت الضغط، وأضرار السوائل قد تسبب إعادة تشغيل عشوائية، وعطل اللوحة الرئيسية قد يبقيه عالقاً على الشعار مهما أعيد تثبيت iOS. لهذا نشخّص أولاً بدلاً من مسح الهاتف مباشرة.",
              "لتقليل احتمال المشاكل، اترك بضعة غيغابايتات فارغة في التخزين، وثبّت التحديثات والهاتف موصول بالشاحن، وفعّل النسخ الاحتياطي من الإعدادات > [اسمك] > iCloud > نسخ iCloud الاحتياطي. النسخة الاحتياطية المنتظمة تحوّل العطل البرمجي المخيف إلى إزعاج عابر بدلاً من خسارة.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح برمجيات iPhone؟",
            a: "يعتمد ذلك على طراز جهازك وهل يتبين أن العطل برمجي أم في القطع. أرسل طراز جهازك ووصف المشكلة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل سأفقد بياناتي؟",
            a: "يعتمد ذلك على العطل. بعض الحلول تحافظ على البيانات وبعضها يتطلب مسح الهاتف، ولا يمكن ضمان استرجاع البيانات. نشرح لك أي خطر قبل أن نبدأ، فاحفظ نسخة احتياطية كلما استطعت.",
          },
          {
            q: "هل تصلحون iPhone العالق على شعار Apple؟",
            a: "نشخّصه أولاً لنعرف هل المشكلة برمجية أم عطل في القطع، ثم نشرح لك الحل قبل البدء بأي عمل.",
          },
          {
            q: "هل أستعيد iPhone بنفسي؟",
            a: "جرّب «تحديث» في وضع الاسترداد أولاً، لأن «الاستعادة» تمسح كل شيء. وإن لم تكن لديك نسخة احتياطية، راسلنا قبل الاستعادة.",
          },
          {
            q: "هل أحتاج إلى كلمة سر حساب Apple؟",
            a: "نعم، أحضرها أو تأكد أنك تعرفها. فإذا اضطررنا إلى مسح الهاتف ستحتاج إلى بيانات حساب Apple (Apple ID) لإعداده من جديد واستعادة نسختك الاحتياطية.",
          },
          {
            q: "أين أصلح مشاكل برمجيات iPhone في البحرين؟",
            a: "في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة. واسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
        ],
        issue: "مشكلة برمجية",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Memory (storage) upgrade ─────────────────────────────
  {
    slug: "iphone-memory-upgrade",
    kind: "repair",
    brand: "iphone",
    topic: "storage",
    parent: "iphone-repair",
    image: "iphone-storage",
    related: ["iphone-software-repair", "iphone-battery-replacement", "iphone-charge-port-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone memory upgrade",
        title: "iPhone Memory Upgrade in Bahrain | iLab Tech Support",
        desc: "Always out of storage? iLab Tech Support offers iPhone memory (storage) upgrades in Bahrain. Message us your model to check whether yours can be upgraded.",
        eyebrow: "iPhone · Storage upgrade · Bahrain",
        h1: "iPhone memory upgrade in Bahrain",
        intro:
          "If your iPhone is always full, a memory upgrade can give it more storage. Message us your model first to check whether an upgrade is possible, and back up everything before your visit.",
        highlights: [
          "Message your model on WhatsApp to check it's possible",
          "Upgrade explained before any work begins",
          "Service centers in Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Constant 'iPhone Storage Full' warnings",
            cause: "Photos, videos, messages and apps have filled the phone's built-in storage.",
            fix: "See what's using space in Settings > General > iPhone Storage, then ask us whether an upgrade suits your model.",
          },
          {
            label: "No space to record video",
            cause: "Video, especially at high resolution, uses a lot of storage very quickly.",
            fix: "Back up and clear old videos for now, then message us your model about an upgrade.",
          },
          {
            label: "Updates won't install for lack of space",
            cause: "iOS updates need free space to download and install.",
            fix: "Free up space for the update now. If you keep running out, ask about a memory upgrade.",
          },
          {
            label: "Phone feels sluggish and apps reload often",
            cause: "A nearly full phone has little room left for working files, though a worn battery can cause slowdowns too.",
            fix: "Book a diagnostic scan to see whether storage, the battery or something else is behind it.",
          },
          {
            label: "I chose the smallest storage and regret it",
            cause: "Modern photos, videos and apps fill the base capacity faster than many people expect.",
            fix: "Message us your exact model and current storage to see whether an upgrade is possible.",
          },
        ],
        steps: [
          {
            title: "Check your model",
            body: "Message your iPhone model and current storage on WhatsApp. We'll tell you whether a memory upgrade is possible before you come in.",
          },
          {
            title: "Back up everything",
            body: "Make a full backup to iCloud or a computer and confirm it finished. Plan as if the phone will be set up fresh afterwards, and know your Apple Account password.",
          },
          {
            title: "Upgrade and test",
            body: "We explain the process before any work begins, carry out the upgrade, then check the phone sets up and works normally so you can restore your backup.",
          },
        ],
        guide: [
          {
            heading: "What an iPhone memory upgrade is",
            body: [
              "Every iPhone is sold with a fixed amount of storage, and there is no memory card slot to add more later. When people ask for an iPhone memory upgrade, they usually mean more storage for photos, apps and files. The upgrade is specialist work inside the phone that replaces its built-in storage with a larger capacity.",
              "Not every iPhone can be upgraded, and what's possible varies by model. That's why the first step is a message, not a visit. Send us your exact model and current storage on WhatsApp, and our team will tell you whether an upgrade is possible for your phone and explain what's involved before you decide.",
            ],
          },
          {
            heading: "Back up first: this step is not optional",
            body: [
              "Because a memory upgrade works on the part of the phone that holds your data, treat it as if your iPhone will be set up fresh afterwards. Make a full backup to iCloud or to a Mac or PC before you come in, and check that it completed. If your iCloud plan is too small for the backup, a computer backup is a good alternative.",
              "Also make sure you know your Apple Account password and have your two-factor authentication device or phone number to hand. You'll need them to sign back in and restore your backup. Back up your WhatsApp chats inside the app as well, under Settings > Chats > Chat Backup, so your conversations come back too.",
            ],
          },
          {
            heading: "Other ways to get more space",
            body: [
              "Sometimes you can win back space without opening the phone. Settings > General > iPhone Storage lists what's using space and suggests fixes such as offloading apps you rarely use. Turning on iCloud Photos with Optimise iPhone Storage keeps smaller versions of photos on the phone, though it needs enough iCloud storage for your library.",
              "If you'd rather move to a phone with more storage, iLab also sells iLab approved refurbished iPhones, each checked with 120 tests and covered by a one-year iLab warranty and iLab Shield protection. Our team can talk you through both options so you choose what suits you.",
            ],
          },
        ],
        faq: [
          {
            q: "Can every iPhone get a memory upgrade?",
            a: "No. It depends on the model, so message us your exact model and current storage on WhatsApp to check whether an upgrade is possible.",
          },
          {
            q: "How much does an iPhone memory upgrade cost?",
            a: "It depends on your model and the upgrade involved. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Will I lose my data?",
            a: "Plan as if you will. Make a full backup to iCloud or a computer and check it finished before the upgrade, because data recovery can't be guaranteed.",
          },
          {
            q: "Is iPhone memory the same as RAM?",
            a: "No. This service is a storage upgrade: more space for photos, videos, apps and files.",
          },
          {
            q: "Is there a warranty on memory upgrades?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Where can I get an iPhone memory upgrade in Bahrain?",
            a: "Message us first on WhatsApp to check your model, then visit Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama.",
          },
        ],
        issue: "Memory (storage) upgrade",
        device: "iPhone",
      },
      ar: {
        nav: "ترقية ذاكرة iPhone",
        title: "ترقية ذاكرة iPhone في البحرين | iLab Tech Support",
        desc: "مساحة iPhone ممتلئة دائماً؟ تقدّم iLab Tech Support ترقية ذاكرة (مساحة تخزين) iPhone في البحرين. أرسل لنا طراز جهازك لنتحقق إن كانت الترقية ممكنة.",
        eyebrow: "iPhone · ترقية التخزين · البحرين",
        h1: "ترقية ذاكرة iPhone في البحرين",
        intro:
          "إذا كان iPhone ممتلئاً دائماً، فقد تمنحه ترقية الذاكرة مساحة تخزين أكبر. أرسل لنا طراز جهازك أولاً لنتحقق إن كانت الترقية ممكنة، واحفظ نسخة احتياطية من كل شيء قبل زيارتك.",
        highlights: [
          "أرسل طراز جهازك عبر واتساب لنتحقق من الإمكانية",
          "نشرح لك الترقية قبل البدء بأي عمل",
          "مراكز خدمة في السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "تنبيهات «مساحة تخزين iPhone ممتلئة» باستمرار",
            cause: "الصور والفيديوهات والرسائل والتطبيقات ملأت مساحة التخزين المدمجة في الهاتف.",
            fix: "اطّلع على ما يشغل المساحة من الإعدادات > عام > تخزين iPhone، ثم اسألنا إن كانت الترقية مناسبة لطرازك.",
          },
          {
            label: "لا توجد مساحة لتصوير الفيديو",
            cause: "الفيديو، خصوصاً بالدقة العالية، يستهلك مساحة كبيرة بسرعة.",
            fix: "احفظ نسخة احتياطية وامسح الفيديوهات القديمة مؤقتاً، ثم أرسل لنا طراز جهازك لنتحدث عن الترقية.",
          },
          {
            label: "التحديثات لا تُثبَّت لقلة المساحة",
            cause: "تحتاج تحديثات iOS إلى مساحة فارغة للتنزيل والتثبيت.",
            fix: "وفّر مساحة للتحديث الآن، وإن كانت المساحة تنفد باستمرار فاسأل عن ترقية الذاكرة.",
          },
          {
            label: "الهاتف بطيء والتطبيقات تعيد التحميل كثيراً",
            cause: "الهاتف شبه الممتلئ لا يبقى فيه متسع لملفات العمل المؤقتة، وقد تسبب البطارية المستهلكة البطء أيضاً.",
            fix: "احجز فحصاً تشخيصياً لنعرف هل السبب التخزين أم البطارية أم شيء آخر.",
          },
          {
            label: "اخترت أصغر سعة تخزين وندمت",
            cause: "الصور والفيديوهات والتطبيقات الحديثة تملأ السعة الأساسية أسرع مما يتوقع كثيرون.",
            fix: "أرسل لنا طراز جهازك بدقة وسعته الحالية لنرى إن كانت الترقية ممكنة.",
          },
        ],
        steps: [
          {
            title: "تحقق من طرازك",
            body: "أرسل طراز iPhone وسعة التخزين الحالية عبر واتساب، وسنخبرك إن كانت ترقية الذاكرة ممكنة قبل أن تأتي.",
          },
          {
            title: "احفظ نسخة احتياطية كاملة",
            body: "احفظ نسخة احتياطية كاملة على iCloud أو الحاسوب وتأكد من اكتمالها. وتعامل مع الأمر كأن الهاتف سيُعدّ من جديد بعد الترقية، وتأكد أنك تعرف كلمة سر حساب Apple.",
          },
          {
            title: "الترقية والاختبار",
            body: "نشرح لك العملية قبل البدء بأي عمل، ثم ننفذ الترقية ونتحقق أن الهاتف يُعدّ ويعمل بشكل طبيعي لتستعيد نسختك الاحتياطية.",
          },
        ],
        guide: [
          {
            heading: "ما هي ترقية ذاكرة iPhone",
            body: [
              "يُباع كل iPhone بسعة تخزين ثابتة، ولا يوجد فيه منفذ لبطاقة ذاكرة لإضافة المزيد لاحقاً. وعندما يطلب الناس ترقية ذاكرة iPhone فهم يقصدون غالباً مساحة أكبر للصور والتطبيقات والملفات. والترقية عمل متخصص داخل الهاتف يستبدل وحدة التخزين المدمجة بأخرى ذات سعة أكبر.",
              "ليس كل iPhone قابلاً للترقية، والإمكانيات تختلف من طراز لآخر. لهذا تبدأ الخطوة الأولى برسالة لا بزيارة: أرسل لنا طراز جهازك بدقة وسعته الحالية عبر واتساب، وسيخبرك فريقنا إن كانت الترقية ممكنة لهاتفك ويشرح لك ما تتضمنه قبل أن تقرر.",
            ],
          },
          {
            heading: "النسخة الاحتياطية أولاً: هذه خطوة لا غنى عنها",
            body: [
              "لأن ترقية الذاكرة تتعامل مع الجزء الذي يحفظ بياناتك، تعامل معها كأن iPhone سيُعدّ من جديد بعدها. احفظ نسخة احتياطية كاملة على iCloud أو على جهاز Mac أو حاسوب شخصي قبل أن تأتي، وتأكد من اكتمالها. وإن كانت مساحة iCloud لديك لا تكفي، فالنسخ على الحاسوب بديل جيد.",
              "تأكد كذلك أنك تعرف كلمة سر حساب Apple، وأن جهاز أو رقم المصادقة الثنائية في متناولك، فستحتاج إليهما لتسجيل الدخول مجدداً واستعادة نسختك الاحتياطية. واحفظ محادثات واتساب من داخل التطبيق أيضاً عبر الإعدادات > الدردشات > النسخ الاحتياطي للدردشات، حتى تعود محادثاتك معك.",
            ],
          },
          {
            heading: "طرق أخرى للحصول على مساحة أكبر",
            body: [
              "أحياناً يمكنك استعادة جزء من المساحة دون فتح الهاتف. فقسم الإعدادات > عام > تخزين iPhone يعرض ما يشغل المساحة ويقترح حلولاً مثل إلغاء تحميل التطبيقات قليلة الاستخدام. كما أن تفعيل صور iCloud مع خيار تحسين تخزين iPhone يبقي نسخاً أصغر من الصور على الهاتف، لكنه يحتاج إلى مساحة iCloud كافية لمكتبتك.",
              "وإن كنت تفضّل الانتقال إلى هاتف بسعة أكبر، تبيع iLab أيضاً أجهزة iPhone مجددة معتمدة من iLab، يجتاز كل منها 120 اختباراً ويأتي بضمان iLab لمدة سنة وحماية iLab Shield. ويمكن لفريقنا أن يشرح لك الخيارين لتختار ما يناسبك.",
            ],
          },
        ],
        faq: [
          {
            q: "هل يمكن ترقية ذاكرة أي iPhone؟",
            a: "لا. يعتمد ذلك على الطراز، فأرسل لنا طراز جهازك بدقة وسعته الحالية عبر واتساب لنتحقق إن كانت الترقية ممكنة.",
          },
          {
            q: "كم تكلفة ترقية ذاكرة iPhone؟",
            a: "يعتمد ذلك على طراز جهازك ونوع الترقية. أرسل طراز جهازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل سأفقد بياناتي؟",
            a: "خطّط على أساس أنك قد تفقدها. احفظ نسخة احتياطية كاملة على iCloud أو الحاسوب وتأكد من اكتمالها قبل الترقية، لأنه لا يمكن ضمان استرجاع البيانات.",
          },
          {
            q: "هل ذاكرة iPhone هي نفسها الرام؟",
            a: "لا. هذه الخدمة ترقية لمساحة التخزين، أي مساحة أكبر للصور والفيديوهات والتطبيقات والملفات.",
          },
          {
            q: "هل يوجد ضمان على ترقية الذاكرة؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "أين أرقّي ذاكرة iPhone في البحرين؟",
            a: "راسلنا أولاً عبر واتساب لنتحقق من طرازك، ثم زرنا في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة.",
          },
        ],
        issue: "ترقية الذاكرة (التخزين)",
        device: "iPhone",
      },
    },
  },

  // ───────────────────────────── Buttons ─────────────────────────────
  {
    slug: "iphone-button-repair",
    kind: "repair",
    brand: "iphone",
    topic: "buttons",
    parent: "iphone-repair",
    image: "repair-tools",
    related: ["iphone-housing-repair", "iphone-water-damage-repair", "iphone-software-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPhone button repair",
        title: "iPhone Button Repair in Bahrain | iLab Tech Support",
        desc: "iPhone side or volume button stuck, sticky or not responding? iLab Tech Support repairs iPhone power and volume buttons in Bahrain. Message us your model.",
        eyebrow: "iPhone · Buttons · Bahrain",
        h1: "iPhone button repair in Bahrain",
        intro:
          "A side button that won't click or volume buttons that stick make everyday tasks awkward. We repair iPhone power, side and volume buttons at three service centers in Bahrain.",
        highlights: [
          "Diagnostic scan checks the button, cable and frame",
          "Repair explained before any work begins",
          "Walk in, call or message us on WhatsApp first",
        ],
        symptoms: [
          {
            label: "Side button is stuck pressed in",
            cause: "Dirt or residue under the button, or a dented frame pinching it.",
            fix: "Take off the case and see whether it moves freely. If not, book a repair.",
          },
          {
            label: "Button feels sticky after a spill",
            cause: "Sugary drinks and other liquids leave residue that stops the button springing back.",
            fix: "Don't keep pressing hard. Bring it in so we can check for liquid damage too.",
          },
          {
            label: "Button clicks but nothing happens",
            cause: "The small switch or cable behind the button has failed.",
            fix: "Check the screen and other buttons still respond. If only this button fails, book a diagnostic.",
          },
          {
            label: "Volume buttons don't change the ringer",
            cause: "Change with Buttons is switched off, or a button switch or its cable is worn or damaged.",
            fix: "Check Settings > Sounds & Haptics > Change with Buttons. If they still don't work, book a repair.",
          },
          {
            label: "Button is loose, rattles or has sunk in",
            cause: "Impact damage, usually from a drop onto the edge of the phone.",
            fix: "Message us your model and a photo, then book a check.",
          },
          {
            label: "Buttons are hard to press with the case on",
            cause: "A thick, tight or worn case can press on the buttons or block them.",
            fix: "Test without the case. If the buttons work then, a new case may be all you need.",
          },
        ],
        steps: [
          {
            title: "Set up a workaround and back up",
            body: "Turn on AssistiveTouch so you can keep using your iPhone without the faulty button, and back up to iCloud or a computer before your visit.",
          },
          {
            title: "Find the cause",
            body: "The diagnostic scan checks the button, the cable behind it and the frame around it, and looks for liquid residue. We explain the repair before any work begins.",
          },
          {
            title: "Repair and press test",
            body: "After the repair we test every button, including locking, screenshots, Siri and volume, so each press registers cleanly.",
          },
        ],
        guide: [
          {
            heading: "Keep using your iPhone until the repair",
            body: [
              "You don't have to stop using your iPhone while a button is faulty. AssistiveTouch adds a floating on-screen button that can lock the screen, change the volume, take screenshots and restart the phone. Turn it on in Settings > Accessibility > Touch > AssistiveTouch, then tap the floating button and choose Device.",
              "To switch the phone off without the side button, go to Settings > General > Shut Down. Volume can also be changed from Control Centre. These workarounds help in the short term, but a stuck side button can keep waking the screen or calling up Siri in your pocket, so book a repair before the problem gets worse.",
            ],
          },
          {
            heading: "Why iPhone buttons stop working",
            body: [
              "Most button problems start with something physical. Sand, pocket lint and sticky residue from drinks work their way around the button, making it stiff or stopping it from clicking back. A drop on the edge can dent the frame, pinching the button or pushing it inward. Even a tight or worn case can hold a button half pressed.",
              "Behind each button sits a small switch connected by a thin flex cable. If the button moves freely but presses don't register, that switch or cable may have failed, sometimes after contact with liquid. The diagnostic scan tells a dirty button from a damaged frame or a failed part, and we explain the repair before any work begins.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPhone button repair cost?",
            a: "It depends on your iPhone model and whether the button, its cable or the frame needs work. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Can I use my iPhone without a working side button?",
            a: "Yes, for now. AssistiveTouch and Settings > General > Shut Down cover most of what the side button does until it's repaired.",
          },
          {
            q: "Why is my iPhone button stuck after a drop?",
            a: "A dent in the frame can pinch the button. If the frame is bent, we can restore it as part of a housing repair, which we'll explain after the diagnostic.",
          },
          {
            q: "Do I need to back up before a button repair?",
            a: "Yes. A button repair doesn't normally affect your data, but back up to iCloud or a computer before any repair.",
          },
          {
            q: "Is there a warranty on button repairs?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Where can I get my iPhone power button fixed in Bahrain?",
            a: "At Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. Walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "Button repair",
        device: "iPhone",
      },
      ar: {
        nav: "إصلاح أزرار iPhone",
        title: "إصلاح أزرار iPhone في البحرين | iLab Tech Support",
        desc: "الزر الجانبي أو أزرار الصوت في iPhone عالقة أو لزجة أو لا تستجيب؟ تصلح iLab Tech Support زر التشغيل وأزرار الصوت في البحرين. أرسل لنا طراز جهازك.",
        eyebrow: "iPhone · الأزرار · البحرين",
        h1: "إصلاح أزرار iPhone في البحرين",
        intro:
          "الزر الجانبي الذي لا يستجيب أو أزرار الصوت العالقة تجعل الاستخدام اليومي مزعجاً. نصلح زر التشغيل والزر الجانبي وأزرار الصوت في iPhone في ثلاثة مراكز خدمة في البحرين.",
        highlights: [
          "فحص تشخيصي للزر والكابل والإطار",
          "نشرح لك الإصلاح قبل البدء بأي عمل",
          "زرنا مباشرة أو اتصل أو راسلنا عبر واتساب أولاً",
        ],
        symptoms: [
          {
            label: "الزر الجانبي عالق في وضع الضغط",
            cause: "أوساخ أو بقايا تحت الزر، أو انبعاج في الإطار يضغط عليه.",
            fix: "انزع الغطاء وتحقق إن كان يتحرك بحرية، وإن لم يتحرك احجز موعد إصلاح.",
          },
          {
            label: "الزر لزج بعد انسكاب سائل",
            cause: "المشروبات السكرية وغيرها من السوائل تترك بقايا تمنع الزر من الارتداد.",
            fix: "لا تواصل الضغط بقوة، وأحضر الهاتف لنفحص أضرار السوائل أيضاً.",
          },
          {
            label: "الزر يُصدر نقرة لكن لا يحدث شيء",
            cause: "تعطل المفتاح الصغير أو الكابل الموجود خلف الزر.",
            fix: "تأكد أن الشاشة والأزرار الأخرى تستجيب، وإن كان هذا الزر وحده لا يعمل فاحجز فحصاً تشخيصياً.",
          },
          {
            label: "أزرار الصوت لا تغيّر مستوى الرنين",
            cause: "خيار «التغيير باستخدام الأزرار» متوقف، أو مفتاح الزر أو كابله مستهلك أو تالف.",
            fix: "تحقق من الإعدادات > الأصوات والحس اللمسي > التغيير باستخدام الأزرار، وإن بقيت لا تعمل احجز موعد إصلاح.",
          },
          {
            label: "الزر مرتخٍ أو يخشخش أو غائر",
            cause: "ضرر من الاصطدام، غالباً بعد سقوط الهاتف على حافته.",
            fix: "أرسل لنا طراز جهازك وصورة، ثم احجز موعد فحص.",
          },
          {
            label: "الأزرار صعبة الضغط والغطاء عليها",
            cause: "الغطاء السميك أو الضيق أو المهترئ قد يضغط على الأزرار أو يسدها.",
            fix: "جرّب الأزرار دون الغطاء، فإن عملت فقد يكفيك غطاء جديد.",
          },
        ],
        steps: [
          {
            title: "فعّل بديلاً مؤقتاً واحفظ نسخة احتياطية",
            body: "فعّل AssistiveTouch لتواصل استخدام iPhone دون الزر المعطل، واحفظ نسخة احتياطية على iCloud أو الحاسوب قبل زيارتك.",
          },
          {
            title: "تحديد السبب",
            body: "يفحص التشخيص الزر والكابل الذي خلفه والإطار المحيط به، ويبحث عن بقايا السوائل. ونشرح لك الإصلاح قبل البدء بأي عمل.",
          },
          {
            title: "الإصلاح واختبار الضغط",
            body: "بعد الإصلاح نختبر كل الأزرار، بما فيها القفل ولقطة الشاشة وSiri والصوت، لنتأكد أن كل ضغطة تُسجَّل بوضوح.",
          },
        ],
        guide: [
          {
            heading: "واصل استخدام iPhone حتى موعد الإصلاح",
            body: [
              "لست مضطراً للتوقف عن استخدام iPhone بسبب زر معطل. تضيف ميزة AssistiveTouch زراً عائماً على الشاشة يمكنه قفل الشاشة وتغيير مستوى الصوت والتقاط لقطة شاشة وإعادة تشغيل الهاتف. فعّلها من الإعدادات > تسهيلات الاستخدام > اللمس > AssistiveTouch، ثم اضغط الزر العائم واختر «الجهاز».",
              "لإيقاف تشغيل الهاتف دون الزر الجانبي، اذهب إلى الإعدادات > عام > إيقاف التشغيل. ويمكنك تغيير مستوى الصوت من مركز التحكم أيضاً. هذه الحلول مفيدة لفترة قصيرة، لكن الزر الجانبي العالق قد يظل يوقظ الشاشة أو يستدعي Siri وهو في جيبك، فاحجز موعد الإصلاح قبل أن تتفاقم المشكلة.",
            ],
          },
          {
            heading: "لماذا تتوقف أزرار iPhone عن العمل",
            body: [
              "تبدأ معظم مشاكل الأزرار بسبب مادي. فالرمل ووبر الجيوب وبقايا المشروبات اللزجة تتسلل حول الزر، فتجعله قاسياً أو تمنعه من الارتداد. والسقوط على الحافة قد يبعج الإطار فيضغط على الزر أو يدفعه إلى الداخل. حتى الغطاء الضيق أو المهترئ قد يبقي الزر مضغوطاً جزئياً.",
              "خلف كل زر مفتاح صغير متصل بكابل مرن رفيع. فإذا كان الزر يتحرك بحرية لكن الضغطات لا تُسجَّل، فقد يكون المفتاح أو الكابل قد تعطل، أحياناً بعد ملامسة سائل. يميّز الفحص التشخيصي بين زر متسخ وإطار متضرر وقطعة معطلة، ونشرح لك الإصلاح قبل البدء بأي عمل.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح أزرار iPhone؟",
            a: "يعتمد ذلك على طراز جهازك وهل يحتاج الإصلاح إلى الزر أم الكابل أم الإطار. أرسل طراز جهازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكنني استخدام iPhone دون زر جانبي يعمل؟",
            a: "نعم مؤقتاً. ميزة AssistiveTouch وخيار الإعدادات > عام > إيقاف التشغيل يغطيان معظم وظائف الزر الجانبي حتى يتم إصلاحه.",
          },
          {
            q: "لماذا علق زر iPhone بعد سقوطه؟",
            a: "انبعاج الإطار قد يضغط على الزر. وإن كان الإطار منحنياً فيمكننا إصلاحه ضمن إصلاح الهيكل، ونشرح لك ذلك بعد الفحص التشخيصي.",
          },
          {
            q: "هل أحتاج إلى نسخة احتياطية قبل إصلاح الأزرار؟",
            a: "نعم. إصلاح الأزرار لا يؤثر على بياناتك عادةً، لكن احفظ نسخة احتياطية على iCloud أو الحاسوب قبل أي إصلاح.",
          },
          {
            q: "هل يوجد ضمان على إصلاح الأزرار؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "أين أصلح زر التشغيل في iPhone في البحرين؟",
            a: "في دانة مول بالسيف أو شارع المعارض في الحورة أو شارع أم الحصم في المنامة. يمكنك الحضور مباشرة أو الاتصال أو مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح الأزرار",
        device: "iPhone",
      },
    },
  },
];

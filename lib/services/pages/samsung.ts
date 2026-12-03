import type { ServicePage } from "../types";

export const SAMSUNG_PAGES: ServicePage[] = [
  // ───────────────────────────── Hub ─────────────────────────────
  {
    slug: "samsung-repair",
    kind: "hub",
    brand: "samsung",
    topic: "general",
    image: "samsung",
    related: ["samsung-screen-repair", "samsung-fold-repair", "android-water-damage-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Samsung repair",
        title: "Samsung Galaxy Repair in Bahrain | iLab Tech Support",
        desc: "Galaxy S, A, Note, Z Fold or Z Flip giving you trouble? iLab in Bahrain repairs screens, batteries, charge ports and more, with a diagnostic scan first.",
        eyebrow: "Samsung Galaxy · Bahrain",
        h1: "Samsung Galaxy repair in Bahrain",
        intro:
          "From a cracked Galaxy S screen to a Z Flip hinge that no longer closes firmly, our team in Bahrain repairs Samsung phones across the S, A, Note and Z series. We find the fault with a diagnostic scan and explain the repair before any work begins.",
        highlights: [
          "Galaxy S, A, Note and Z foldables repaired",
          "Diagnostic scan and a clear explanation before work starts",
          "One-year waterproof warranty on battery replacement",
        ],
        symptoms: [
          {
            label: "Cracked glass or green lines on the display",
            cause: "A drop has damaged the glass, or the AMOLED panel underneath it.",
            fix: "Book a screen check. We confirm whether the panel is damaged and explain your screen repair options.",
          },
          {
            label: "Battery is empty by midday or the back is lifting",
            cause: "The battery has aged, or it is swelling and pushing the back glass out.",
            fix: "Stop charging a swollen phone and bring it in. We test the battery and replace it if needed.",
          },
          {
            label: "Charges slowly or only at a certain cable angle",
            cause: "Lint packed into the USB-C port, or a worn charging connector.",
            fix: "Try another cable and charger, then let us inspect, clean or repair the port.",
          },
          {
            label: "Fold or Flip inner screen has a line at the fold",
            cause: "Stress on the flexible inner panel, or grit caught near the hinge.",
            fix: "Avoid pressing on the area and message us your Z model for a foldable assessment.",
          },
          {
            label: "Phone got wet and now behaves strangely",
            cause: "Liquid has reached the board, port or speaker, even on a water-resistant model.",
            fix: "Power it off, do not charge it, and bring it in for a water-damage diagnostic as soon as you can.",
          },
          {
            label: "Freezes, restarts or apps keep crashing",
            cause: "A software problem, full storage, or sometimes a failing battery.",
            fix: "Back up what you can and book a diagnostic scan to separate software faults from hardware.",
          },
        ],
        steps: [
          {
            title: "Tell us your model",
            body: "Message us on WhatsApp with your Galaxy model (Settings > About phone shows it) and what is wrong, or walk into any of our three branches.",
          },
          {
            title: "Diagnostic scan",
            body: "We scan the phone to find the real fault, explain the repair we recommend, and contact you before any extra work.",
          },
          {
            title: "Repair and test",
            body: "We carry out the agreed repair, then test the screen, touch, charging, cameras and calls before handing the phone back.",
          },
        ],
        guide: [
          {
            heading: "Which Samsung repair do you need?",
            body: [
              "Most Galaxy problems fall into a few groups. Display faults show up as cracks, green or pink lines, black spots that spread, or touch that stops responding. Power faults show up as a battery that is empty by lunchtime, a phone that dies at 20 percent, or a back panel that has started to lift. Charging faults show up as slow charging, a loose cable or a moisture warning that will not clear.",
              "If your phone shows more than one of these signs, do not guess. A drop can crack the screen and loosen an internal connector at the same time, and a weak battery can look like a software fault. Our diagnostic scan shows which part has actually failed, so you only repair what is broken.",
              "Foldables are their own category. A Galaxy Z Fold or Z Flip has a flexible inner screen, a separate cover screen and a hinge with many small parts, so we assess them on their own terms and explain what each repair involves.",
            ],
          },
          {
            heading: "Galaxy S, A, Note and Z: what is different",
            body: [
              "Galaxy S and Note phones use AMOLED displays with a fingerprint sensor under the glass, and several older models have curved edges that wrap around the sides. After any screen work, register your fingerprint again for reliable unlocking. Many Galaxy A models also use AMOLED panels, while some place the fingerprint sensor in the power button instead.",
              "Galaxy Z Fold and Z Flip phones need extra care. The inner screen has a protective layer fitted at the factory, and Samsung advises against peeling it off. Dust and sand can work their way into the hinge, so a crunching sound when you open the phone is worth checking early.",
              "Not sure which model you have? Open Settings > About phone to see the model name and number. Send that to us on WhatsApp with a photo of the problem, and we can tell you what the repair involves and which branch suits you.",
            ],
          },
          {
            heading: "Before you bring your Galaxy in",
            body: [
              "Back up first if the phone still works. Samsung Smart Switch can copy your data to a computer, and Samsung Cloud or your Google account can keep photos, contacts and settings. Note your screen lock PIN and your Samsung account password, because you will need them to test and use the phone after the repair.",
              "On recent One UI versions, Maintenance mode keeps your photos, messages and accounts hidden while the phone is being worked on. You will find it in Settings under Battery and device care, or Device care on newer versions. If your screen still works, turning it on before your visit is a simple way to protect your privacy.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does Samsung repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your Galaxy model and the problem on WhatsApp for a quote.",
          },
          {
            q: "Do you repair Samsung foldable phones?",
            a: "Yes. We repair Galaxy Z Fold and Z Flip phones, including inner screens, cover screens and hinge problems. Message us your model to confirm.",
          },
          {
            q: "Which Galaxy models do you repair?",
            a: "Customers bring in Galaxy S, A, Note and Z series phones. Send us your exact model on WhatsApp to confirm we can help.",
          },
          {
            q: "Is there a warranty on Samsung repairs?",
            a: "Battery replacements come with a one-year waterproof warranty. For other repairs, ask our team about warranty details when you book.",
          },
          {
            q: "Where can I get my Samsung repaired?",
            a: "At any of our three branches: Dana Mall in Seef, Exhibition Avenue in Hoora, or Umm Al Hassam Avenue in Manama. You can also message us on WhatsApp first.",
          },
          {
            q: "Will I lose my data during a repair?",
            a: "Most repairs do not involve your stored data, but we cannot guarantee it. Back up with Smart Switch, Samsung Cloud or Google before your visit.",
          },
        ],
        issue: "Samsung repair",
        device: "Samsung Galaxy",
      },
      ar: {
        nav: "إصلاح سامسونج",
        title: "إصلاح هواتف سامسونج Galaxy في البحرين | iLab",
        desc: "هل يواجه هاتفك Galaxy من فئة S أو A أو Note أو Z مشكلة؟ تصلح iLab في البحرين الشاشات والبطاريات ومنافذ الشحن وغيرها، مع فحص تشخيصي قبل أي إصلاح.",
        eyebrow: "سامسونج Galaxy · البحرين",
        h1: "إصلاح هواتف سامسونج Galaxy في البحرين",
        intro:
          "من شاشة Galaxy S متشققة إلى مفصلة Z Flip لم تعد تُغلق بإحكام، يصلح فريقنا في البحرين هواتف سامسونج من فئات S وA وNote وZ. نحدد العطل بفحص تشخيصي، ونشرح لك الإصلاح قبل البدء بأي عمل.",
        highlights: [
          "إصلاح هواتف Galaxy S وA وNote وهواتف Z القابلة للطي",
          "فحص تشخيصي وشرح واضح قبل بدء العمل",
          "ضمان مقاوم للماء لمدة سنة على استبدال البطارية",
        ],
        symptoms: [
          {
            label: "زجاج متشقق أو خطوط خضراء على الشاشة",
            cause: "تسببت سقطة في كسر الزجاج أو إتلاف لوحة AMOLED التي تحته.",
            fix: "احجز فحصاً للشاشة. نتأكد إن كانت اللوحة تالفة ونشرح لك خيارات الإصلاح.",
          },
          {
            label: "البطارية تفرغ قبل الظهر أو الغطاء الخلفي يرتفع",
            cause: "البطارية قديمة، أو أنها منتفخة وتدفع الزجاج الخلفي إلى الخارج.",
            fix: "توقف عن شحن الهاتف المنتفخ وأحضره إلينا. نفحص البطارية ونستبدلها إن لزم.",
          },
          {
            label: "الشحن بطيء أو لا يعمل إلا بزاوية معينة للكابل",
            cause: "وبر متراكم داخل منفذ USB-C أو موصل شحن متآكل.",
            fix: "جرّب كابلاً وشاحناً آخرين، ثم دعنا نفحص المنفذ وننظفه أو نصلحه.",
          },
          {
            label: "خط على الشاشة الداخلية لهاتف Fold أو Flip عند الطي",
            cause: "ضغط على اللوحة الداخلية المرنة، أو حبيبات عالقة قرب المفصلة.",
            fix: "تجنب الضغط على المنطقة، وأرسل لنا طراز هاتف Z لتقييمه.",
          },
          {
            label: "تعرض الهاتف للماء وصار يتصرف بشكل غريب",
            cause: "وصل السائل إلى اللوحة الأم أو المنفذ أو السماعة، حتى في الطرازات المقاومة للماء.",
            fix: "أطفئ الهاتف ولا تشحنه، وأحضره لفحص أضرار السوائل في أقرب وقت.",
          },
          {
            label: "يتجمد أو يعيد التشغيل أو تتوقف التطبيقات",
            cause: "مشكلة برمجية أو امتلاء الذاكرة، وأحياناً بطارية ضعيفة.",
            fix: "انسخ ما تستطيع احتياطياً، واحجز فحصاً تشخيصياً للتمييز بين العطل البرمجي والعطل في القطع.",
          },
        ],
        steps: [
          {
            title: "أخبرنا بطراز هاتفك",
            body: "راسلنا عبر واتساب بطراز Galaxy (تجده في الإعدادات > حول الهاتف) والمشكلة، أو زر أياً من فروعنا الثلاثة مباشرة.",
          },
          {
            title: "الفحص التشخيصي",
            body: "نفحص الهاتف لتحديد العطل الحقيقي، ونشرح الإصلاح الذي نوصي به، ونتواصل معك قبل أي عمل إضافي.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "ننفذ الإصلاح المتفق عليه، ثم نختبر الشاشة واللمس والشحن والكاميرات والمكالمات قبل تسليم الهاتف.",
          },
        ],
        guide: [
          {
            heading: "أي إصلاح يحتاجه هاتف سامسونج الخاص بك؟",
            body: [
              "تنقسم معظم أعطال Galaxy إلى مجموعات قليلة. أعطال الشاشة تظهر على شكل تشققات أو خطوط خضراء أو وردية أو بقع سوداء تتسع أو لمس لا يستجيب. وأعطال الطاقة تظهر في بطارية تفرغ قبل الغداء أو هاتف ينطفئ عند 20 بالمئة أو غطاء خلفي بدأ يرتفع. أما أعطال الشحن فتظهر في شحن بطيء أو كابل مرتخٍ أو تنبيه رطوبة لا يختفي.",
              "إذا ظهرت على هاتفك أكثر من علامة، فلا تعتمد على التخمين. فقد تكسر سقطة واحدة الشاشة وتفك موصلاً داخلياً في الوقت نفسه، وقد تبدو البطارية الضعيفة كأنها مشكلة برمجية. يكشف الفحص التشخيصي القطعة التي تعطلت فعلاً، فلا تصلح إلا ما يحتاج إلى إصلاح.",
              "للهواتف القابلة للطي وضع خاص. فهاتف Galaxy Z Fold أو Z Flip يضم شاشة داخلية مرنة وشاشة خارجية منفصلة ومفصلة من أجزاء صغيرة كثيرة، لذلك نقيّمها بشكل مستقل ونشرح ما يتطلبه كل إصلاح.",
            ],
          },
          {
            heading: "الفروق بين فئات Galaxy S وA وNote وZ",
            body: [
              "تستخدم هواتف Galaxy S وNote شاشات AMOLED مع مستشعر بصمة تحت الزجاج، وبعض الطرازات الأقدم لها حواف منحنية تلتف على الجانبين. بعد أي إصلاح للشاشة، سجّل بصمتك من جديد ليعمل الفتح بشكل موثوق. كثير من طرازات Galaxy A تستخدم أيضاً لوحات AMOLED، بينما يضع بعضها مستشعر البصمة في زر التشغيل.",
              "تحتاج هواتف Galaxy Z Fold وZ Flip إلى عناية إضافية. فالشاشة الداخلية مغطاة بطبقة حماية مثبتة من المصنع، وتنصح سامسونج بعدم نزعها. كما يمكن أن يتسلل الغبار والرمل إلى المفصلة، لذا يستحق صوت الطقطقة عند فتح الهاتف فحصاً مبكراً.",
              "لست متأكداً من طراز هاتفك؟ افتح الإعدادات > حول الهاتف لترى اسم الطراز ورقمه. أرسله إلينا عبر واتساب مع صورة للمشكلة، وسنوضح لك ما يتطلبه الإصلاح.",
            ],
          },
          {
            heading: "قبل أن تحضر هاتف Galaxy",
            body: [
              "انسخ بياناتك احتياطياً أولاً إن كان الهاتف لا يزال يعمل. يمكن لتطبيق Smart Switch من سامسونج نسخ بياناتك إلى الكمبيوتر، كما تحفظ Samsung Cloud أو حساب Google الصور وجهات الاتصال والإعدادات. احتفظ برمز قفل الشاشة وكلمة مرور حساب سامسونج، فستحتاج إليهما لاختبار الهاتف واستخدامه بعد الإصلاح.",
              "في إصدارات One UI الحديثة، يخفي وضع الصيانة صورك ورسائلك وحساباتك أثناء العمل على الهاتف. تجده في الإعدادات ضمن العناية بالبطارية والجهاز، أو العناية بالجهاز في الإصدارات الأحدث. إن كانت شاشتك لا تزال تعمل، فتفعيله قبل زيارتك طريقة بسيطة لحماية خصوصيتك.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح هاتف سامسونج في البحرين؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل طراز Galaxy والمشكلة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل تصلحون هواتف سامسونج القابلة للطي؟",
            a: "نعم. نصلح هواتف Galaxy Z Fold وZ Flip، بما في ذلك الشاشات الداخلية والخارجية ومشاكل المفصلة. أرسل لنا طرازك للتأكيد.",
          },
          {
            q: "ما طرازات Galaxy التي تصلحونها؟",
            a: "يحضر إلينا العملاء هواتف من فئات Galaxy S وA وNote وZ. أرسل طرازك بالتحديد عبر واتساب لنؤكد إمكانية المساعدة.",
          },
          {
            q: "هل يوجد ضمان على إصلاح هواتف سامسونج؟",
            a: "يأتي استبدال البطارية مع ضمان مقاوم للماء لمدة سنة. أما الإصلاحات الأخرى فاسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "أين يمكنني إصلاح هاتف سامسونج؟",
            a: "في أي من فروعنا الثلاثة: دانة مول في السيف، أو شارع المعارض في الحورة، أو شارع أم الحصم في المنامة. ويمكنك مراسلتنا عبر واتساب أولاً.",
          },
          {
            q: "هل سأفقد بياناتي أثناء الإصلاح؟",
            a: "معظم الإصلاحات لا تمس بياناتك المخزنة، لكن لا يمكننا ضمان ذلك. انسخ بياناتك احتياطياً عبر Smart Switch أو Samsung Cloud أو Google قبل زيارتك.",
          },
        ],
        issue: "إصلاح سامسونج",
        device: "سامسونج Galaxy",
      },
    },
  },

  // ───────────────────────────── Screen ─────────────────────────────
  {
    slug: "samsung-screen-repair",
    kind: "repair",
    brand: "samsung",
    topic: "screen",
    parent: "samsung-repair",
    image: "samsung-screen",
    related: ["samsung-fold-repair", "samsung-battery-replacement", "samsung-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Samsung screen repair",
        title: "Samsung Screen Repair in Bahrain | Galaxy Display Fix",
        desc: "Cracked Galaxy glass, green lines or a touch screen that stopped working? iLab repairs Samsung screens in Bahrain after a diagnostic scan. WhatsApp us.",
        eyebrow: "Samsung Galaxy screens · Bahrain",
        h1: "Samsung screen repair in Bahrain",
        intro:
          "Whether your Galaxy has a spider-web crack, a green line down the middle or a black display while the phone still rings, we check the panel properly and explain the screen repair before any work begins.",
        highlights: [
          "AMOLED faults diagnosed: lines, spots, bleed and dead touch",
          "Galaxy S, A and Note screens, flat or curved",
          "Three branches in Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Green or pink line down the screen",
            cause: "The AMOLED panel or its connection has been damaged, often by a drop or pressure.",
            fix: "Lines rarely go away on their own. Bring it in so we can confirm whether the display needs replacing.",
          },
          {
            label: "Black or purple patch that keeps spreading",
            cause: "Ink bleed: the OLED layer has cracked under the glass and the damage is growing.",
            fix: "Back up now while you can still read the screen, then book a screen replacement.",
          },
          {
            label: "Screen is black but the phone still rings",
            cause: "The display or its cable has failed while the rest of the phone works.",
            fix: "Try Smart Switch on a computer to save your data, then bring it in for a diagnostic scan.",
          },
          {
            label: "Touch not responding or tapping by itself",
            cause: "A damaged touch layer under the glass, or sometimes a faulty protector or charger.",
            fix: "Remove the protector and try another charger. If the problem stays, we test the touch layer.",
          },
          {
            label: "Faint keyboard or status bar stays visible",
            cause: "Burn-in: OLED pixels age unevenly after showing the same image for a long time.",
            fix: "Burn-in is permanent on that panel. We can explain whether replacing the display makes sense.",
          },
          {
            label: "Fingerprint stopped working after a crack",
            cause: "The under-display sensor reads through the glass and panel, so damage there can block it.",
            fix: "We check the sensor and screen together. After a screen repair you register your fingerprint again.",
          },
        ],
        steps: [
          {
            title: "Back up and bring your PIN",
            body: "If the screen still shows anything, back up with Smart Switch or Samsung Cloud, and bring your lock PIN so we can test the new display.",
          },
          {
            title: "Display check",
            body: "We inspect the glass, panel, touch layer and fingerprint sensor, then explain the repair we recommend before starting.",
          },
          {
            title: "Replace and test",
            body: "After fitting the screen we test touch across the whole surface, brightness, colours, the fingerprint sensor and the front camera.",
          },
        ],
        guide: [
          {
            heading: "Cracked glass or a damaged panel?",
            body: [
              "A Galaxy display is a stack of layers bonded together: the cover glass, a touch layer and the AMOLED panel that creates the image. If the glass is cracked but the picture is clean and touch works everywhere, the panel underneath has survived. If you see lines, coloured patches, flicker or dark spots, the panel itself is damaged.",
              "Because the layers are bonded, a Galaxy screen repair usually means replacing the whole display assembly rather than the glass alone. That is also why a small crack is worth fixing early. Dust and moisture can get in through it, and pressure on a cracked area can turn a cosmetic problem into a dead panel.",
            ],
          },
          {
            heading: "AMOLED faults you should know about",
            body: [
              "Samsung AMOLED screens fail in ways that older LCD screens do not. A single green or pink line usually points to a damaged panel or connection. Black, ink-like spots that grow outward come from a crack in the OLED layer. Burn-in leaves a faint ghost of the keyboard or navigation bar that you notice on bright backgrounds.",
              "Some owners see a green line appear after a software update, with no drop at all. Restarting, checking for a newer update and testing in safe mode can rule out software. If the line stays in the same place on every screen, including the Samsung logo when the phone starts, it is a hardware fault and needs a display check.",
            ],
          },
          {
            heading: "Looking after your repaired screen",
            body: [
              "After a screen repair, register your fingerprint again in Settings > Security and privacy > Biometrics. The new panel can read your finger slightly differently, and a fresh registration usually improves unlocking. If you use a screen protector, choose one that states it supports the under-display fingerprint sensor on your model.",
              "To protect the display, use a case with a raised lip around the screen, and avoid a back pocket where the phone bends when you sit. A shorter screen timeout and dark mode also reduce the long periods of static, bright content that cause burn-in over time.",
            ],
          },
        ],
        faq: [
          {
            q: "How much is Samsung screen repair in Bahrain?",
            a: "It depends on the model and the fault. Message your Galaxy model and a photo of the screen on WhatsApp for a quote.",
          },
          {
            q: "What screen will you fit on my Galaxy?",
            a: "We explain the replacement screen for your model before any work begins, so you know what you are getting before you agree.",
          },
          {
            q: "Can you replace just the glass?",
            a: "On Galaxy phones the glass is bonded to the display, so a repair usually means replacing the screen assembly. We check yours and explain the options first.",
          },
          {
            q: "Will my fingerprint sensor work after the repair?",
            a: "We test it after the repair. You will need to register your fingerprint again, and some screen protectors can affect how well it reads.",
          },
          {
            q: "Do you repair curved Galaxy screens?",
            a: "Yes. Customers bring in curved-edge Galaxy S and Note models as well as flat screens. Message us your model to confirm.",
          },
          {
            q: "Is there a warranty on screen repair?",
            a: "Ask our team about warranty details when you book.",
          },
        ],
        issue: "Screen repair",
        device: "Samsung Galaxy",
      },
      ar: {
        nav: "إصلاح شاشة سامسونج",
        title: "إصلاح شاشة سامسونج في البحرين | شاشات Galaxy",
        desc: "زجاج Galaxy متشقق أو خطوط خضراء أو لمس توقف عن العمل؟ تصلح iLab شاشات سامسونج في البحرين بعد فحص تشخيصي يحدد العطل. راسلنا عبر واتساب بطراز هاتفك.",
        eyebrow: "شاشات سامسونج Galaxy · البحرين",
        h1: "إصلاح شاشة سامسونج في البحرين",
        intro:
          "سواء كان في هاتف Galaxy شرخ متشعب أو خط أخضر في المنتصف أو شاشة سوداء بينما الهاتف يرن، نفحص اللوحة بعناية ونشرح لك إصلاح الشاشة قبل البدء بأي عمل.",
        highlights: [
          "تشخيص أعطال AMOLED: الخطوط والبقع والتسرب وتوقف اللمس",
          "شاشات Galaxy S وA وNote المسطحة والمنحنية",
          "ثلاثة فروع في السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "خط أخضر أو وردي على طول الشاشة",
            cause: "تضررت لوحة AMOLED أو وصلتها، غالباً بسبب سقطة أو ضغط.",
            fix: "نادراً ما تختفي هذه الخطوط وحدها. أحضر الهاتف لنتأكد إن كانت الشاشة تحتاج إلى استبدال.",
          },
          {
            label: "بقعة سوداء أو بنفسجية تتسع باستمرار",
            cause: "تسرب الحبر: تشققت طبقة OLED تحت الزجاج والضرر يزداد.",
            fix: "انسخ بياناتك الآن ما دامت الشاشة مقروءة، ثم احجز استبدال الشاشة.",
          },
          {
            label: "الشاشة سوداء لكن الهاتف يرن",
            cause: "تعطلت الشاشة أو كابلها بينما بقية الهاتف تعمل.",
            fix: "جرّب Smart Switch على الكمبيوتر لحفظ بياناتك، ثم أحضره لفحص تشخيصي.",
          },
          {
            label: "اللمس لا يستجيب أو يضغط من تلقاء نفسه",
            cause: "تلف طبقة اللمس تحت الزجاج، أو أحياناً واقي شاشة أو شاحن معيب.",
            fix: "أزل الواقي وجرّب شاحناً آخر. إن استمرت المشكلة، نختبر طبقة اللمس.",
          },
          {
            label: "ظل باهت للوحة المفاتيح أو شريط الحالة يبقى ظاهراً",
            cause: "احتراق الشاشة: تتقادم بكسلات OLED بشكل غير متساوٍ بعد عرض الصورة نفسها طويلاً.",
            fix: "هذا الأثر دائم في تلك اللوحة. نوضح لك إن كان استبدال الشاشة خياراً مناسباً.",
          },
          {
            label: "توقفت البصمة بعد تشقق الشاشة",
            cause: "مستشعر البصمة يقرأ عبر الزجاج واللوحة، والتلف فيهما قد يعطله.",
            fix: "نفحص المستشعر والشاشة معاً، وبعد الإصلاح تسجّل بصمتك من جديد.",
          },
        ],
        steps: [
          {
            title: "انسخ بياناتك واحضر رمز القفل",
            body: "إن كانت الشاشة لا تزال تعرض شيئاً، انسخ بياناتك عبر Smart Switch أو Samsung Cloud، واحضر رمز القفل لنتمكن من اختبار الشاشة الجديدة.",
          },
          {
            title: "فحص الشاشة",
            body: "نفحص الزجاج واللوحة وطبقة اللمس ومستشعر البصمة، ثم نشرح الإصلاح الذي نوصي به قبل البدء.",
          },
          {
            title: "الاستبدال والاختبار",
            body: "بعد تركيب الشاشة نختبر اللمس على كامل السطح والسطوع والألوان ومستشعر البصمة والكاميرا الأمامية.",
          },
        ],
        guide: [
          {
            heading: "زجاج متشقق أم لوحة تالفة؟",
            body: [
              "شاشة Galaxy مكونة من طبقات ملتصقة ببعضها: زجاج خارجي وطبقة لمس ولوحة AMOLED التي تعرض الصورة. إذا كان الزجاج متشققاً لكن الصورة سليمة واللمس يعمل في كل مكان، فاللوحة تحته لم تتضرر. أما إذا رأيت خطوطاً أو بقعاً ملونة أو وميضاً أو نقاطاً داكنة، فاللوحة نفسها تالفة.",
              "ولأن الطبقات ملتصقة، فإن إصلاح شاشة Galaxy يعني عادةً استبدال وحدة الشاشة كاملة لا الزجاج وحده. ولهذا أيضاً يستحق الشرخ الصغير الإصلاح مبكراً، إذ يمكن أن يتسلل منه الغبار والرطوبة، وقد يحوّل الضغط على المنطقة المتشققة مشكلة شكلية إلى لوحة معطلة تماماً.",
            ],
          },
          {
            heading: "أعطال AMOLED التي يجب أن تعرفها",
            body: [
              "تتعطل شاشات AMOLED من سامسونج بطرق لا تحدث في شاشات LCD القديمة. الخط الأخضر أو الوردي المفرد يشير عادةً إلى تلف في اللوحة أو وصلتها. والبقع السوداء التي تشبه الحبر وتتسع تنتج عن شرخ في طبقة OLED. أما الاحتراق فيترك ظلاً باهتاً للوحة المفاتيح أو شريط التنقل يظهر على الخلفيات الفاتحة.",
              "يلاحظ بعض المستخدمين ظهور خط أخضر بعد تحديث برمجي دون أي سقوط. يمكن لإعادة التشغيل والبحث عن تحديث أحدث والتجربة في الوضع الآمن أن تستبعد السبب البرمجي. فإذا بقي الخط في المكان نفسه على كل الشاشات، بما فيها شعار سامسونج عند التشغيل، فالعطل في الشاشة ويحتاج إلى فحص.",
            ],
          },
          {
            heading: "العناية بالشاشة بعد إصلاحها",
            body: [
              "بعد إصلاح الشاشة، سجّل بصمتك من جديد من الإعدادات > الأمان والخصوصية > القياسات الحيوية. قد تقرأ اللوحة الجديدة إصبعك بشكل مختلف قليلاً، والتسجيل من جديد يحسّن الفتح عادةً. وإن كنت تستخدم واقي شاشة، فاختر واقياً يذكر أنه يدعم مستشعر البصمة تحت الشاشة في طرازك.",
              "لحماية الشاشة، استخدم غطاءً بحافة مرتفعة حول الشاشة، وتجنب وضع الهاتف في الجيب الخلفي حيث ينثني عند الجلوس. كما أن تقصير مهلة إطفاء الشاشة واستخدام الوضع الداكن يقللان من المحتوى الثابت الساطع الذي يسبب الاحتراق مع الوقت.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح شاشة سامسونج في البحرين؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل طراز Galaxy وصورة للشاشة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "ما الشاشة التي ستركبونها في هاتفي؟",
            a: "نشرح لك الشاشة البديلة المناسبة لطرازك قبل البدء بأي عمل، لتعرف ما ستحصل عليه قبل الموافقة.",
          },
          {
            q: "هل يمكن استبدال الزجاج فقط؟",
            a: "في هواتف Galaxy يلتصق الزجاج بالشاشة، لذا يعني الإصلاح عادةً استبدال وحدة الشاشة. نفحص هاتفك ونشرح الخيارات أولاً.",
          },
          {
            q: "هل سيعمل مستشعر البصمة بعد الإصلاح؟",
            a: "نختبره بعد الإصلاح. ستحتاج إلى تسجيل بصمتك من جديد، وقد تؤثر بعض واقيات الشاشة على دقة القراءة.",
          },
          {
            q: "هل تصلحون شاشات Galaxy المنحنية؟",
            a: "نعم. يحضر إلينا العملاء طرازات Galaxy S وNote ذات الحواف المنحنية إلى جانب الشاشات المسطحة. أرسل لنا طرازك للتأكيد.",
          },
          {
            q: "هل يوجد ضمان على إصلاح الشاشة؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
        ],
        issue: "إصلاح الشاشة",
        device: "سامسونج Galaxy",
      },
    },
  },

  // ───────────────────────────── Battery ─────────────────────────────
  {
    slug: "samsung-battery-replacement",
    kind: "repair",
    brand: "samsung",
    topic: "battery",
    parent: "samsung-repair",
    image: "android-battery",
    related: ["samsung-charge-port-repair", "samsung-screen-repair", "samsung-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Samsung battery replacement",
        title: "Samsung Battery Replacement in Bahrain | Galaxy",
        desc: "Galaxy battery draining, swelling or switching off early? Get a Samsung battery replacement in Bahrain from iLab, with a one-year waterproof warranty.",
        eyebrow: "Samsung Galaxy batteries · Bahrain",
        h1: "Samsung battery replacement in Bahrain",
        intro:
          "If your Galaxy no longer lasts the day, switches off at 20 percent or has a back panel that is starting to lift, a worn battery is a likely cause. We test it first, then replace it with a one-year waterproof warranty.",
        highlights: [
          "One-year waterproof warranty on battery replacement",
          "Battery and charging tested before anything is replaced",
          "Galaxy S, A, Note and Z models: message us yours",
        ],
        symptoms: [
          {
            label: "Battery drops from full to empty by midday",
            cause: "Lithium-ion cells lose capacity with every charge cycle.",
            fix: "Run the battery check in Samsung Members, then message us your model for a battery test.",
          },
          {
            label: "Phone switches off at 15 to 30 percent",
            cause: "An aged battery cannot hold its voltage under load, so the phone shuts down early.",
            fix: "Book a battery test. Early shutdowns are one of the clearest signs of a worn battery.",
          },
          {
            label: "Back glass lifting or screen pushed up",
            cause: "The battery is swelling as gas builds up inside the cell.",
            fix: "Stop charging and using it, do not press on it, and bring it in as soon as you can.",
          },
          {
            label: "Phone gets hot on light use or while charging",
            cause: "A worn battery, a faulty charger, or an app working hard in the background.",
            fix: "Check Settings > Battery for apps using power. If the heat continues, book a diagnostic scan.",
          },
          {
            label: "Percentage jumps around or the phone restarts",
            cause: "Battery wear, or a poor connection between the battery and the board.",
            fix: "Our diagnostic scan separates battery faults from software problems before any repair.",
          },
        ],
        steps: [
          {
            title: "Check and back up",
            body: "Run the battery status test in the Samsung Members app if you can, and back up your phone with Smart Switch or Samsung Cloud before your visit.",
          },
          {
            title: "Battery test",
            body: "We test the battery and charging system, confirm the battery is the problem, and explain the replacement before starting.",
          },
          {
            title: "Replace, seal and test",
            body: "We fit the new battery, reseal the phone, and check charging, battery readings and wireless charging on models that have it.",
          },
        ],
        guide: [
          {
            heading: "Signs your Galaxy battery is worn out",
            body: [
              "Galaxy phones use lithium-ion batteries, and every full charge cycle takes a little capacity away. After a few years of daily use, many phones no longer get through the day on one charge. You may find yourself carrying a power bank for the first time, or topping up before you leave work.",
              "The Samsung Members app includes phone diagnostics with a battery status check, which is a useful starting point. Treat any reading as a guide, though. A phone that shuts down early, restarts on its own or has a lifting back panel needs attention whatever the app says.",
            ],
          },
          {
            heading: "A swollen battery is urgent",
            body: [
              "If the back glass of your Galaxy is lifting, the screen is being pushed away from the frame, or the phone rocks on a flat table, the battery may be swelling. Gas builds up inside an ageing or damaged cell, and that pressure can crack the screen or the back glass.",
              "Stop charging the phone, keep it away from heat, and do not try to press the panel back down or pry it open. Bring it to one of our branches so the battery can be removed safely and the rest of the phone checked for damage.",
            ],
          },
          {
            heading: "Make your new battery last longer",
            body: [
              "Heat is the biggest enemy of a phone battery. Avoid leaving your Galaxy on a car dashboard in the Bahrain sun, and take off a thick case if the phone gets hot while gaming or charging. A good quality USB-C charger and cable also help.",
              "Recent Galaxy phones have a Battery protection option in battery settings, called Protect battery on some older versions, that can stop charging at a lower level such as 85 percent. If you usually charge overnight, turning it on reduces the time the battery sits at full charge, which helps it age more slowly.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does a Samsung battery replacement cost?",
            a: "It depends on the model and the fault. Message your Galaxy model on WhatsApp for a quote.",
          },
          {
            q: "Is there a warranty on Samsung battery replacement?",
            a: "Yes. Battery service and replacement come with a one-year waterproof warranty.",
          },
          {
            q: "How do I check my Galaxy battery health?",
            a: "Open the Samsung Members app and run the battery status check in phone diagnostics. Early shutdowns or swelling are clear warning signs whatever the reading.",
          },
          {
            q: "Will my phone still be water resistant afterwards?",
            a: "We reseal the phone after the battery replacement, and the work comes with a one-year waterproof warranty. Ask our team what it covers when you book.",
          },
          {
            q: "Do you replace batteries in Galaxy Z Fold and Z Flip?",
            a: "Yes. Fold and Flip phones use two battery cells, one in each half, so we explain what your model needs. Message us your exact model to confirm.",
          },
          {
            q: "Will I lose my data?",
            a: "A battery replacement does not normally affect your data, but back up with Smart Switch or Samsung Cloud before any repair to be safe.",
          },
        ],
        issue: "Battery replacement",
        device: "Samsung Galaxy",
      },
      ar: {
        nav: "استبدال بطارية سامسونج",
        title: "استبدال بطارية سامسونج في البحرين | Galaxy",
        desc: "بطارية Galaxy تفرغ بسرعة أو منتفخة أو ينطفئ الهاتف مبكراً؟ استبدل بطارية سامسونج في البحرين لدى iLab مع ضمان مقاوم للماء لمدة سنة كاملة.",
        eyebrow: "بطاريات سامسونج Galaxy · البحرين",
        h1: "استبدال بطارية سامسونج في البحرين",
        intro:
          "إذا لم يعد هاتف Galaxy يصمد طوال اليوم، أو ينطفئ عند 20 بالمئة، أو بدأ غطاؤه الخلفي يرتفع، فالبطارية المستهلكة سبب محتمل. نفحصها أولاً، ثم نستبدلها مع ضمان مقاوم للماء لمدة سنة.",
        highlights: [
          "ضمان مقاوم للماء لمدة سنة على استبدال البطارية",
          "فحص البطارية والشحن قبل استبدال أي قطعة",
          "طرازات Galaxy S وA وNote وZ: أرسل لنا طرازك",
        ],
        symptoms: [
          {
            label: "البطارية تنتقل من الامتلاء إلى الفراغ قبل الظهر",
            cause: "تفقد بطاريات الليثيوم أيون جزءاً من سعتها مع كل دورة شحن.",
            fix: "شغّل فحص البطارية في تطبيق Samsung Members، ثم أرسل لنا طرازك لاختبار البطارية.",
          },
          {
            label: "الهاتف ينطفئ عند 15 إلى 30 بالمئة",
            cause: "البطارية القديمة لا تحافظ على الجهد تحت الحمل، فينطفئ الهاتف مبكراً.",
            fix: "احجز اختباراً للبطارية. الانطفاء المبكر من أوضح علامات استهلاكها.",
          },
          {
            label: "الزجاج الخلفي يرتفع أو الشاشة تندفع للخارج",
            cause: "البطارية تنتفخ بسبب تراكم الغاز داخل الخلية.",
            fix: "توقف عن شحنه واستخدامه، ولا تضغط عليه، وأحضره إلينا في أقرب وقت.",
          },
          {
            label: "الهاتف يسخن مع استخدام بسيط أو أثناء الشحن",
            cause: "بطارية مستهلكة أو شاحن معيب أو تطبيق يعمل بكثافة في الخلفية.",
            fix: "راجع الإعدادات > البطارية لمعرفة التطبيقات المستهلكة للطاقة. إن استمرت الحرارة، احجز فحصاً تشخيصياً.",
          },
          {
            label: "النسبة تقفز أو الهاتف يعيد التشغيل",
            cause: "استهلاك البطارية أو ضعف اتصالها باللوحة الأم.",
            fix: "يميز الفحص التشخيصي بين أعطال البطارية والمشاكل البرمجية قبل أي إصلاح.",
          },
        ],
        steps: [
          {
            title: "افحص وانسخ بياناتك",
            body: "شغّل فحص حالة البطارية في تطبيق Samsung Members إن أمكن، وانسخ بياناتك عبر Smart Switch أو Samsung Cloud قبل زيارتك.",
          },
          {
            title: "اختبار البطارية",
            body: "نختبر البطارية ونظام الشحن، ونتأكد أن البطارية هي سبب المشكلة، ونشرح الاستبدال قبل البدء.",
          },
          {
            title: "الاستبدال والإحكام والاختبار",
            body: "نركّب البطارية الجديدة، ونعيد إحكام إغلاق الهاتف، ونفحص الشحن وقراءات البطارية والشحن اللاسلكي في الطرازات التي تدعمه.",
          },
        ],
        guide: [
          {
            heading: "علامات استهلاك بطارية Galaxy",
            body: [
              "تستخدم هواتف Galaxy بطاريات ليثيوم أيون، وكل دورة شحن كاملة تنقص من سعتها قليلاً. بعد بضع سنوات من الاستخدام اليومي، لا تكفي شحنة واحدة كثيراً من الهواتف ليوم كامل. قد تجد نفسك تحمل بطارية متنقلة لأول مرة، أو تشحن الهاتف قبل مغادرة العمل.",
              "يتضمن تطبيق Samsung Members أداة لتشخيص الهاتف فيها فحص لحالة البطارية، وهي نقطة بداية مفيدة. لكن تعامل مع أي قراءة كمؤشر فقط. فالهاتف الذي ينطفئ مبكراً أو يعيد التشغيل وحده أو يرتفع غطاؤه الخلفي يحتاج إلى فحص مهما كانت نتيجة التطبيق.",
            ],
          },
          {
            heading: "البطارية المنتفخة أمر عاجل",
            body: [
              "إذا كان الزجاج الخلفي لهاتف Galaxy يرتفع، أو الشاشة تنفصل عن الإطار، أو الهاتف يتأرجح على سطح مستوٍ، فقد تكون البطارية منتفخة. يتراكم الغاز داخل الخلية القديمة أو التالفة، وقد يؤدي هذا الضغط إلى كسر الشاشة أو الزجاج الخلفي.",
              "توقف عن شحن الهاتف، وأبعده عن الحرارة، ولا تحاول الضغط على الغطاء لإعادته أو فتحه بنفسك. أحضره إلى أحد فروعنا لنزيل البطارية بأمان ونفحص بقية الهاتف بحثاً عن أي ضرر.",
            ],
          },
          {
            heading: "اجعل بطاريتك الجديدة تدوم أطول",
            body: [
              "الحرارة هي العدو الأكبر لبطارية الهاتف. لا تترك هاتف Galaxy على لوحة السيارة تحت شمس البحرين، وانزع الغطاء السميك إذا سخن الهاتف أثناء اللعب أو الشحن. كما يساعد استخدام شاحن وكابل USB-C بجودة جيدة.",
              "تتضمن هواتف Galaxy الحديثة خيار حماية البطارية في إعدادات البطارية، ويمكنه إيقاف الشحن عند مستوى أقل مثل 85 بالمئة. إذا كنت تشحن هاتفك طوال الليل عادةً، فتفعيله يقلل الوقت الذي تبقى فيه البطارية ممتلئة، مما يبطئ تقادمها.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة استبدال بطارية سامسونج؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل طراز Galaxy عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يوجد ضمان على استبدال بطارية سامسونج؟",
            a: "نعم. تأتي خدمة البطارية واستبدالها مع ضمان مقاوم للماء لمدة سنة.",
          },
          {
            q: "كيف أعرف حالة بطارية هاتف Galaxy؟",
            a: "افتح تطبيق Samsung Members وشغّل فحص حالة البطارية ضمن تشخيص الهاتف. والانطفاء المبكر أو الانتفاخ علامتان واضحتان مهما كانت النتيجة.",
          },
          {
            q: "هل يبقى الهاتف مقاوماً للماء بعد الاستبدال؟",
            a: "نعيد إحكام إغلاق الهاتف بعد استبدال البطارية، ويأتي العمل مع ضمان مقاوم للماء لمدة سنة. اسأل فريقنا عما يشمله عند الحجز.",
          },
          {
            q: "هل تستبدلون بطاريات Galaxy Z Fold وZ Flip؟",
            a: "نعم. تحتوي هواتف Fold وFlip على خليتي بطارية، واحدة في كل نصف، لذا نشرح لك ما يحتاجه طرازك. أرسل لنا طرازك بالتحديد للتأكيد.",
          },
          {
            q: "هل سأفقد بياناتي؟",
            a: "لا يؤثر استبدال البطارية على بياناتك عادةً، لكن انسخها احتياطياً عبر Smart Switch أو Samsung Cloud قبل أي إصلاح للاطمئنان.",
          },
        ],
        issue: "استبدال البطارية",
        device: "سامسونج Galaxy",
      },
    },
  },

  // ───────────────────────────── Charge port ─────────────────────────────
  {
    slug: "samsung-charge-port-repair",
    kind: "repair",
    brand: "samsung",
    topic: "port",
    parent: "samsung-repair",
    image: "android-port",
    related: ["samsung-battery-replacement", "android-water-damage-repair", "samsung-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Samsung charge port repair",
        title: "Samsung Charge Port Repair in Bahrain | Galaxy USB-C",
        desc: "Galaxy not charging, losing connection or stuck on a moisture warning? iLab repairs Samsung USB-C charge ports in Bahrain. Message your model on WhatsApp.",
        eyebrow: "Samsung Galaxy charging · Bahrain",
        h1: "Samsung charge port repair in Bahrain",
        intro:
          "A loose cable, charging that stops and starts, or a moisture warning that never clears often points to the USB-C port. We check the port, cable and battery together, so you fix the part that is actually failing.",
        highlights: [
          "Port, cable and battery checked together",
          "Moisture warnings and slow charging diagnosed",
          "Walk in at Seef, Hoora or Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Charges only when the cable is held at an angle",
            cause: "Worn contacts or a loose USB-C connector inside the port.",
            fix: "Try another cable first. If it still needs holding, the port needs repair.",
          },
          {
            label: "Moisture warning won't go away",
            cause: "Liquid or sweat in the port, or corrosion left behind after it dried.",
            fix: "Unplug and let the phone dry for a few hours. If the warning returns on a dry phone, bring it in.",
          },
          {
            label: "Fast charging stopped working",
            cause: "Debris in the port, a damaged cable or charger, or a port fault.",
            fix: "Test with a charger and cable you know work, then let us inspect the port.",
          },
          {
            label: "Wireless charging works but the cable doesn't",
            cause: "The battery is charging fine, so the problem is in the port or its connection.",
            fix: "That points to the port. Book a charge port check.",
          },
          {
            label: "Cable won't click in all the way",
            cause: "Pocket lint packed into the back of the port.",
            fix: "Don't dig with metal objects. We clean it safely and check for damage.",
          },
          {
            label: "Computer doesn't detect the phone",
            cause: "Damaged data contacts in the port, or a cable that only charges.",
            fix: "Try a data cable first, then let us test the port.",
          },
        ],
        steps: [
          {
            title: "Rule out the simple causes",
            body: "Try a different cable and wall charger, restart the phone, and note any warning messages. Bring the cable you normally use.",
          },
          {
            title: "Port inspection",
            body: "We examine the port closely, clear out debris, and test charging and data before recommending a repair.",
          },
          {
            title: "Repair and charge test",
            body: "If the port needs replacing we fit it, then confirm that wired charging, fast charging and the data connection all work.",
          },
        ],
        guide: [
          {
            heading: "Port problem or something else?",
            body: [
              "Charging trouble can come from four places: the cable, the charger, the USB-C port or the battery. Start with the easy checks. Try a different cable and wall charger, then restart the phone. If your Galaxy supports wireless charging and charges normally on a pad, the battery is probably fine and the port is the likely culprit.",
              "A battery fault looks different. The phone may charge normally but drain quickly, show a percentage that jumps around, or shut down early. When it is hard to tell, our diagnostic scan checks the port and battery together, so you do not end up repairing the wrong part.",
            ],
          },
          {
            heading: "Lint, moisture and corrosion",
            body: [
              "Pocket lint is a very common reason a Galaxy cable stops clicking in. It packs into the back of the port a little at a time until the plug cannot reach the contacts. Digging it out with a pin, needle or toothpick can bend the thin centre tongue inside a USB-C port, so it is safer to let us clean it.",
              "Samsung phones show a moisture warning when the port is wet, and wired charging pauses until it dries. Sweat, rain and sea spray can all trigger it. If the warning keeps returning on a phone that is completely dry, there may be corrosion on the contacts, which needs cleaning or a port repair.",
              "On many Galaxy models the USB-C port sits on a small board separate from the main board, which often keeps a port replacement contained. We confirm the layout for your model during the diagnostic and explain the repair before starting.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does Samsung charge port repair cost?",
            a: "It depends on the model and the fault. Message your Galaxy model on WhatsApp for a quote.",
          },
          {
            q: "Can you just clean the port?",
            a: "Yes, if debris is the only problem. We inspect the port first and tell you whether cleaning is enough or it needs replacing.",
          },
          {
            q: "Is it safe to charge while the moisture warning is showing?",
            a: "No. Unplug the cable and let the port dry fully. If the warning stays on a dry phone, bring it in for a check.",
          },
          {
            q: "Could the problem be my battery instead?",
            a: "It can be. If the phone charges but drains quickly or shuts down early, the battery may be at fault. We check both before recommending a repair.",
          },
          {
            q: "Is there a warranty on charge port repair?",
            a: "Ask our team about warranty details when you book.",
          },
          {
            q: "Will I lose my data?",
            a: "A port repair does not normally affect your data, but back up with Smart Switch or Samsung Cloud before any repair to be safe.",
          },
        ],
        issue: "Charge port repair",
        device: "Samsung Galaxy",
      },
      ar: {
        nav: "إصلاح منفذ شحن سامسونج",
        title: "إصلاح منفذ شحن سامسونج في البحرين | Galaxy USB-C",
        desc: "هاتف Galaxy لا يشحن أو يفقد الاتصال بالكابل أو عالق على تنبيه الرطوبة؟ تصلح iLab منافذ شحن USB-C لهواتف سامسونج في البحرين. راسلنا بطرازك عبر واتساب.",
        eyebrow: "شحن سامسونج Galaxy · البحرين",
        h1: "إصلاح منفذ شحن سامسونج في البحرين",
        intro:
          "الكابل المرتخي، أو الشحن الذي يتوقف ويعود، أو تنبيه الرطوبة الذي لا يختفي، كلها تشير غالباً إلى منفذ USB-C. نفحص المنفذ والكابل والبطارية معاً، لتصلح القطعة المعطلة فعلاً.",
        highlights: [
          "فحص المنفذ والكابل والبطارية معاً",
          "تشخيص تنبيهات الرطوبة وبطء الشحن",
          "زرنا في السيف أو الحورة أو أم الحصم",
        ],
        symptoms: [
          {
            label: "لا يشحن إلا إذا أمسكت الكابل بزاوية معينة",
            cause: "تآكل نقاط التلامس أو ارتخاء موصل USB-C داخل المنفذ.",
            fix: "جرّب كابلاً آخر أولاً. إن بقي يحتاج إلى إمساك، فالمنفذ يحتاج إلى إصلاح.",
          },
          {
            label: "تنبيه الرطوبة لا يختفي",
            cause: "سائل أو عرق داخل المنفذ، أو تآكل بقي بعد جفافه.",
            fix: "افصل الكابل واترك الهاتف يجف بضع ساعات. إن عاد التنبيه والهاتف جاف، أحضره إلينا.",
          },
          {
            label: "الشحن السريع توقف عن العمل",
            cause: "أوساخ في المنفذ، أو كابل أو شاحن تالف، أو عطل في المنفذ.",
            fix: "جرّب شاحناً وكابلاً تعرف أنهما يعملان، ثم دعنا نفحص المنفذ.",
          },
          {
            label: "الشحن اللاسلكي يعمل لكن الكابل لا يعمل",
            cause: "البطارية تشحن بشكل طبيعي، فالمشكلة في المنفذ أو وصلته.",
            fix: "هذا يشير إلى المنفذ. احجز فحصاً لمنفذ الشحن.",
          },
          {
            label: "الكابل لا يدخل إلى النهاية",
            cause: "وبر الجيب متراكم في عمق المنفذ.",
            fix: "لا تستخدم أدوات معدنية لإخراجه. ننظفه بأمان ونفحصه بحثاً عن أي تلف.",
          },
          {
            label: "الكمبيوتر لا يتعرف على الهاتف",
            cause: "تلف نقاط نقل البيانات في المنفذ، أو كابل مخصص للشحن فقط.",
            fix: "جرّب كابل بيانات أولاً، ثم دعنا نختبر المنفذ.",
          },
        ],
        steps: [
          {
            title: "استبعد الأسباب البسيطة",
            body: "جرّب كابلاً وشاحناً جدارياً آخرين، وأعد تشغيل الهاتف، ودوّن أي رسائل تنبيه. واحضر الكابل الذي تستخدمه عادةً.",
          },
          {
            title: "فحص المنفذ",
            body: "نفحص المنفذ عن قرب، ونزيل الأوساخ، ونختبر الشحن ونقل البيانات قبل أن نوصي بأي إصلاح.",
          },
          {
            title: "الإصلاح واختبار الشحن",
            body: "إن احتاج المنفذ إلى استبدال نركّبه، ثم نتأكد من عمل الشحن السلكي والشحن السريع ونقل البيانات.",
          },
        ],
        guide: [
          {
            heading: "مشكلة في المنفذ أم في شيء آخر؟",
            body: [
              "قد تأتي مشاكل الشحن من أربعة مصادر: الكابل أو الشاحن أو منفذ USB-C أو البطارية. ابدأ بالفحوصات السهلة: جرّب كابلاً وشاحناً جدارياً آخرين، ثم أعد تشغيل الهاتف. وإذا كان هاتف Galaxy يدعم الشحن اللاسلكي ويشحن بشكل طبيعي على القاعدة، فالبطارية سليمة على الأرجح والمنفذ هو المشتبه به.",
              "عطل البطارية يبدو مختلفاً. فقد يشحن الهاتف بشكل طبيعي لكنه يفرغ بسرعة، أو تقفز النسبة، أو ينطفئ مبكراً. وعندما يصعب التمييز، يفحص الفحص التشخيصي المنفذ والبطارية معاً، حتى لا ينتهي بك الأمر بإصلاح القطعة الخطأ.",
            ],
          },
          {
            heading: "الوبر والرطوبة والتآكل",
            body: [
              "وبر الجيب سبب شائع جداً لعدم دخول كابل Galaxy إلى النهاية. فهو يتراكم في عمق المنفذ شيئاً فشيئاً حتى لا يصل القابس إلى نقاط التلامس. وقد يؤدي إخراجه بدبوس أو إبرة أو عود أسنان إلى ثني اللسان الرفيع في وسط منفذ USB-C، لذا من الأسلم أن نتولى تنظيفه.",
              "تعرض هواتف سامسونج تنبيهاً بوجود رطوبة عندما يكون المنفذ مبللاً، ويتوقف الشحن السلكي حتى يجف. يمكن أن يسببه العرق أو المطر أو رذاذ البحر. وإذا استمر التنبيه في الظهور والهاتف جاف تماماً، فقد يكون هناك تآكل على نقاط التلامس يحتاج إلى تنظيف أو إصلاح للمنفذ.",
              "في كثير من طرازات Galaxy يكون منفذ USB-C على لوحة صغيرة منفصلة عن اللوحة الأم، مما يجعل استبدال المنفذ إصلاحاً محدوداً في الغالب. نتأكد من تصميم طرازك أثناء الفحص ونشرح لك الإصلاح قبل البدء.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح منفذ شحن سامسونج؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل طراز Galaxy عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن تنظيف المنفذ فقط؟",
            a: "نعم، إذا كانت الأوساخ هي المشكلة الوحيدة. نفحص المنفذ أولاً ونخبرك إن كان التنظيف كافياً أم يحتاج إلى استبدال.",
          },
          {
            q: "هل الشحن آمن أثناء ظهور تنبيه الرطوبة؟",
            a: "لا. افصل الكابل واترك المنفذ يجف تماماً. إن بقي التنبيه والهاتف جاف، أحضره لفحصه.",
          },
          {
            q: "هل يمكن أن تكون المشكلة في البطارية؟",
            a: "نعم، هذا ممكن. إذا كان الهاتف يشحن لكنه يفرغ بسرعة أو ينطفئ مبكراً، فقد تكون البطارية هي السبب. نفحص الاثنين قبل أن نوصي بإصلاح.",
          },
          {
            q: "هل يوجد ضمان على إصلاح منفذ الشحن؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
          {
            q: "هل سأفقد بياناتي؟",
            a: "لا يؤثر إصلاح المنفذ على بياناتك عادةً، لكن انسخها احتياطياً عبر Smart Switch أو Samsung Cloud قبل أي إصلاح للاطمئنان.",
          },
        ],
        issue: "إصلاح منفذ الشحن",
        device: "سامسونج Galaxy",
      },
    },
  },

  // ───────────────────────────── Foldables ─────────────────────────────
  {
    slug: "samsung-fold-repair",
    kind: "repair",
    brand: "samsung",
    topic: "foldable",
    parent: "samsung-repair",
    image: "samsung-fold",
    related: ["samsung-screen-repair", "samsung-battery-replacement", "samsung-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "Samsung Fold & Flip repair",
        title: "Samsung Fold & Flip Repair in Bahrain | Galaxy Z",
        desc: "Galaxy Z Fold or Z Flip with a damaged inner screen, cracked cover screen or gritty hinge? iLab in Bahrain assesses foldables first. WhatsApp your model.",
        eyebrow: "Galaxy Z Fold & Z Flip · Bahrain",
        h1: "Samsung Fold and Flip repair in Bahrain",
        intro:
          "Foldables break in ways ordinary phones do not. If your Galaxy Z Fold or Z Flip has a line along the fold, a cracked cover screen, a hinge that crunches or a protector that is peeling, we assess it and explain the repair before anything is opened.",
        highlights: [
          "Inner screens, cover screens and hinges assessed",
          "Galaxy Z Fold and Z Flip repairs",
          "A clear repair plan before any work starts",
        ],
        symptoms: [
          {
            label: "Line or dead pixels along the fold",
            cause: "The flexible inner panel has been stressed or punctured, often by pressure or grit.",
            fix: "Stop pressing on the area and back up. Bring it in for an inner screen assessment.",
          },
          {
            label: "Inner screen protector bubbling or peeling",
            cause: "The factory protective layer is lifting at the edges, often near the hinge.",
            fix: "Do not peel it off, as it protects the delicate panel. Let us check it before it causes damage.",
          },
          {
            label: "Cover screen cracked",
            cause: "The outer display took a drop or a knock.",
            fix: "The phone may still work when open. Message us your model to discuss a cover screen repair.",
          },
          {
            label: "Hinge crunches, feels gritty or won't hold its angle",
            cause: "Sand or dust inside the hinge, or wear in its mechanism.",
            fix: "Avoid forcing it open or shut and bring it in for a hinge check.",
          },
          {
            label: "Screen flickers or goes black as you open it",
            cause: "A strained flex cable running through the hinge between the two halves.",
            fix: "Note the angle where it happens and book a diagnostic scan.",
          },
          {
            label: "Phone no longer closes flat",
            cause: "Something trapped between the halves, hinge wear, or a swelling battery.",
            fix: "Check nothing is caught inside, then let us look. A swelling battery needs attention promptly.",
          },
        ],
        steps: [
          {
            title: "Send photos and your model",
            body: "Message us on WhatsApp with your exact Z Fold or Z Flip model, photos of the damage and when it started.",
          },
          {
            title: "Foldable assessment",
            body: "We check the inner screen, cover screen, hinge and flex cables, explain the repair, and contact you before any extra work.",
          },
          {
            title: "Repair and fold test",
            body: "After the repair we open and close the phone repeatedly, testing touch across the fold, both screens, the cameras and Flex mode.",
          },
        ],
        guide: [
          {
            heading: "Inner screen, cover screen or hinge?",
            body: [
              "A Galaxy Z Fold or Z Flip has two displays. The inner screen folds in half and is built from a flexible panel with ultra thin glass and a protective top layer. The cover screen on the outside is a conventional rigid display. A crack on the outside does not mean the inner screen is damaged, and the reverse is also true.",
              "The hinge joins the two halves and carries the flex cables that connect them. When the hinge wears or collects grit, you may hear crunching, feel uneven resistance, or notice the phone no longer holds a half-open angle. Flicker that appears only at certain angles often points to those cables rather than the screen itself.",
            ],
          },
          {
            heading: "The crease and the screen protector",
            body: [
              "Every Galaxy foldable has a visible crease where the inner screen bends. That is normal, and newer models tend to make it less noticeable. What is not normal is a crease that suddenly deepens, a bump you can feel with your finger, or a line of dead pixels running along it. Those signs suggest damage to the panel or pressure from inside.",
              "The inner screen comes with a protective layer fitted at the factory, and Samsung advises users not to remove it because the panel underneath is delicate. If it starts to bubble or lift, avoid peeling it or pressing it flat with a fingernail. Bring the phone in so we can check whether the layer or the panel beneath needs attention.",
            ],
          },
          {
            heading: "Protecting a foldable day to day",
            body: [
              "Keep your foldable away from sand and fine dust. A trip to the beach or a dusty car can introduce grit that grinds inside the hinge and can mark the inner screen when you close it. Foldables have limited dust protection compared with standard Galaxy phones, so a clean pocket or a case is safer than a bag of loose items.",
              "Never close the phone on anything, including a card, an earbud or a pen. Avoid pressing the inner screen with fingernails or sharp objects, and only use an S Pen made for the Fold models that support one. Before you hand it over for any repair, back up with Smart Switch or Samsung Cloud.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does a Galaxy Z Fold or Z Flip repair cost?",
            a: "It depends on the model and the fault. Message your exact model and photos of the damage on WhatsApp for a quote.",
          },
          {
            q: "Can you replace only the cover screen?",
            a: "The cover screen is a separate display, so it can often be repaired on its own. We confirm the damage is limited to it during the assessment.",
          },
          {
            q: "Is the crease on my Fold a fault?",
            a: "A light crease is normal on every foldable. A crease that deepens suddenly, a raised bump or dead pixels along it should be checked.",
          },
          {
            q: "Can I remove the inner screen protector myself?",
            a: "Samsung advises against it, because the layer protects the delicate panel underneath. If it is peeling, let us check it.",
          },
          {
            q: "Which foldables do you repair?",
            a: "Customers bring in Galaxy Z Fold and Z Flip models from several generations. Message us your exact model to confirm.",
          },
          {
            q: "Is there a warranty on foldable repairs?",
            a: "Ask our team about warranty details when you book.",
          },
        ],
        issue: "Fold/Flip repair",
        device: "Samsung Galaxy Z Fold / Z Flip",
      },
      ar: {
        nav: "إصلاح سامسونج Fold وFlip",
        title: "إصلاح سامسونج Fold وFlip في البحرين | Galaxy Z",
        desc: "هاتف Galaxy Z Fold أو Z Flip بشاشة داخلية تالفة أو شاشة خارجية متشققة أو مفصلة خشنة؟ تقيّم iLab في البحرين الهواتف القابلة للطي أولاً. راسلنا بطرازك.",
        eyebrow: "Galaxy Z Fold وZ Flip · البحرين",
        h1: "إصلاح سامسونج Fold وFlip في البحرين",
        intro:
          "تتعطل الهواتف القابلة للطي بطرق لا تعرفها الهواتف العادية. إذا ظهر في هاتف Galaxy Z Fold أو Z Flip خط على امتداد الطية، أو تشققت الشاشة الخارجية، أو صارت المفصلة تطقطق، أو بدأ الواقي يتقشر، نقيّم الهاتف ونشرح الإصلاح قبل فتحه.",
        highlights: [
          "تقييم الشاشات الداخلية والخارجية والمفصلات",
          "إصلاح هواتف Galaxy Z Fold وZ Flip",
          "خطة إصلاح واضحة قبل بدء أي عمل",
        ],
        symptoms: [
          {
            label: "خط أو بكسلات ميتة على امتداد الطية",
            cause: "تعرضت اللوحة الداخلية المرنة لضغط أو ثقب، غالباً بسبب ضغطة أو حبيبات رمل.",
            fix: "توقف عن الضغط على المنطقة وانسخ بياناتك. أحضره لتقييم الشاشة الداخلية.",
          },
          {
            label: "واقي الشاشة الداخلية فيه فقاعات أو يتقشر",
            cause: "طبقة الحماية المثبتة من المصنع ترتفع من الحواف، غالباً قرب المفصلة.",
            fix: "لا تنزعها، فهي تحمي اللوحة الحساسة. دعنا نفحصها قبل أن تسبب ضرراً.",
          },
          {
            label: "الشاشة الخارجية متشققة",
            cause: "تعرضت الشاشة الخارجية لسقطة أو صدمة.",
            fix: "قد يعمل الهاتف وهو مفتوح. أرسل لنا طرازك لنناقش إصلاح الشاشة الخارجية.",
          },
          {
            label: "المفصلة تطقطق أو خشنة أو لا تثبت على زاوية",
            cause: "رمل أو غبار داخل المفصلة، أو تآكل في آليتها.",
            fix: "لا تفتحه أو تغلقه بالقوة، وأحضره لفحص المفصلة.",
          },
          {
            label: "الشاشة ترمش أو تنطفئ عند الفتح",
            cause: "إجهاد في الكابل المرن الذي يمر عبر المفصلة بين النصفين.",
            fix: "لاحظ الزاوية التي يحدث عندها ذلك، واحجز فحصاً تشخيصياً.",
          },
          {
            label: "الهاتف لم يعد يُغلق بشكل مستوٍ",
            cause: "شيء عالق بين النصفين، أو تآكل المفصلة، أو بطارية منتفخة.",
            fix: "تأكد من عدم وجود شيء عالق، ثم دعنا نفحصه. البطارية المنتفخة تحتاج إلى معالجة سريعة.",
          },
        ],
        steps: [
          {
            title: "أرسل الصور والطراز",
            body: "راسلنا عبر واتساب بطراز Z Fold أو Z Flip بالتحديد، مع صور للضرر ومتى بدأ.",
          },
          {
            title: "تقييم الهاتف القابل للطي",
            body: "نفحص الشاشة الداخلية والخارجية والمفصلة والكابلات المرنة، ونشرح الإصلاح، ونتواصل معك قبل أي عمل إضافي.",
          },
          {
            title: "الإصلاح واختبار الطي",
            body: "بعد الإصلاح نفتح الهاتف ونغلقه مرات عديدة، ونختبر اللمس على امتداد الطية والشاشتين والكاميرات ووضع Flex.",
          },
        ],
        guide: [
          {
            heading: "الشاشة الداخلية أم الخارجية أم المفصلة؟",
            body: [
              "يحتوي هاتف Galaxy Z Fold أو Z Flip على شاشتين. الشاشة الداخلية تنطوي إلى نصفين، وهي مصنوعة من لوحة مرنة مع زجاج فائق الرقة وطبقة حماية علوية. أما الشاشة الخارجية فهي شاشة صلبة تقليدية. تشقق الشاشة الخارجية لا يعني تضرر الداخلية، والعكس صحيح أيضاً.",
              "تربط المفصلة بين النصفين وتمر عبرها الكابلات المرنة التي تصل بينهما. عندما تتآكل المفصلة أو تتجمع فيها الحبيبات، قد تسمع طقطقة، أو تشعر بمقاومة غير متساوية، أو تلاحظ أن الهاتف لم يعد يثبت نصف مفتوح. والوميض الذي يظهر عند زوايا معينة فقط يشير غالباً إلى تلك الكابلات لا إلى الشاشة نفسها.",
            ],
          },
          {
            heading: "الطية وواقي الشاشة",
            body: [
              "لكل هاتف Galaxy قابل للطي طية ظاهرة حيث تنثني الشاشة الداخلية. هذا أمر طبيعي، والطرازات الأحدث تجعلها أقل وضوحاً. أما غير الطبيعي فهو طية تزداد عمقاً فجأة، أو نتوء تشعر به بإصبعك، أو خط من البكسلات الميتة على امتدادها. هذه العلامات تشير إلى تلف في اللوحة أو ضغط من الداخل.",
              "تأتي الشاشة الداخلية مع طبقة حماية مثبتة من المصنع، وتنصح سامسونج المستخدمين بعدم نزعها لأن اللوحة تحتها حساسة. إذا بدأت تظهر فيها فقاعات أو ترتفع، فلا تنزعها ولا تضغطها بظفرك. أحضر الهاتف لنتحقق إن كانت الطبقة أو اللوحة تحتها تحتاج إلى معالجة.",
            ],
          },
          {
            heading: "حماية الهاتف القابل للطي يومياً",
            body: [
              "أبعد هاتفك القابل للطي عن الرمل والغبار الناعم. فرحلة إلى الشاطئ أو سيارة مغبرة قد تُدخل حبيبات تحتك داخل المفصلة وقد تخدش الشاشة الداخلية عند الإغلاق. حماية الهواتف القابلة للطي من الغبار محدودة مقارنة بهواتف Galaxy العادية، لذا فالجيب النظيف أو الغطاء أكثر أماناً من حقيبة مليئة بالأغراض.",
              "لا تغلق الهاتف على أي شيء، سواء كان بطاقة أو سماعة أذن أو قلماً. تجنب الضغط على الشاشة الداخلية بالأظافر أو الأدوات الحادة، ولا تستخدم إلا قلم S Pen المخصص لطرازات Fold التي تدعمه. وقبل تسليمه لأي إصلاح، انسخ بياناتك عبر Smart Switch أو Samsung Cloud.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح Galaxy Z Fold أو Z Flip؟",
            a: "تعتمد على الطراز ونوع العطل. أرسل طرازك بالتحديد وصوراً للضرر عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن استبدال الشاشة الخارجية فقط؟",
            a: "الشاشة الخارجية منفصلة، لذا يمكن غالباً إصلاحها وحدها. نتأكد أثناء التقييم أن الضرر يقتصر عليها.",
          },
          {
            q: "هل الطية في هاتف Fold عطل؟",
            a: "الطية الخفيفة طبيعية في كل الهواتف القابلة للطي. أما الطية التي تزداد عمقاً فجأة أو النتوء أو البكسلات الميتة على امتدادها فتحتاج إلى فحص.",
          },
          {
            q: "هل يمكنني نزع واقي الشاشة الداخلية بنفسي؟",
            a: "تنصح سامسونج بعدم ذلك، لأن هذه الطبقة تحمي اللوحة الحساسة تحتها. إذا كانت تتقشر، دعنا نفحصها.",
          },
          {
            q: "ما الهواتف القابلة للطي التي تصلحونها؟",
            a: "يحضر إلينا العملاء طرازات Galaxy Z Fold وZ Flip من أجيال مختلفة. أرسل لنا طرازك بالتحديد للتأكيد.",
          },
          {
            q: "هل يوجد ضمان على إصلاح الهواتف القابلة للطي؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز.",
          },
        ],
        issue: "إصلاح Fold/Flip",
        device: "سامسونج Galaxy Z Fold / Z Flip",
      },
    },
  },
];

import type { ServicePage } from "../types";

export const DEVICE_PAGES: ServicePage[] = [
  {
    slug: "ipad-repair",
    kind: "hub",
    brand: "ipad",
    topic: "general",
    image: "ipad",
    related: ["iphone-repair", "macbook-repair", "airpods-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "iPad repair",
        title: "iPad & Tablet Repair in Bahrain | Screen, Battery | iLab",
        desc: "Cracked iPad screen, fast battery drain or a tablet that won't charge? iLab finds the fault first and explains the repair. Visit any of our 3 Bahrain branches.",
        eyebrow: "iPad & tablets · Bahrain",
        h1: "iPad and tablet repair in Bahrain",
        intro:
          "From cracked glass to batteries that no longer last a school day, iLab repairs iPads and other tablets at three service centers in Bahrain. We find the fault first and explain the repair before any work begins.",
        highlights: [
          "iPad and tablet repairs, from screens to charge ports",
          "Diagnostic scan first, repair explained before work starts",
          "Three branches: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Glass is cracked but the picture still looks fine",
            cause:
              "On some iPads the touch glass sits above a separate display, so the glass can break while the display survives. On laminated models the two are one part.",
            fix: "Message us your iPad model. The diagnostic shows which part needs replacing before we talk about the repair.",
          },
          {
            label: "Screen is lifting away from the frame",
            cause:
              "A swelling battery can push the display up from the inside. A frame bent in a drop can do the same.",
            fix: "Stop charging it and bring it in. We check the battery and the frame before anything else.",
          },
          {
            label: "Battery drops fast or the iPad shuts down early",
            cause:
              "Ageing battery cells, or an app or setting keeping the iPad busy in the background.",
            fix: "Check Settings > Battery for the apps using the most power. If the drain continues, book a diagnostic scan.",
          },
          {
            label: "Won't charge, or only charges at an angle",
            cause:
              "Lint packed into the Lightning or USB-C port, a worn cable, or a damaged port.",
            fix: "Try a different cable and adapter. If it still won't charge, bring it in so we can inspect the port.",
          },
          {
            label: "Touch is jumpy or parts of the screen don't respond",
            cause:
              "A damaged touch layer, a display connector loosened by a drop, or a software freeze.",
            fix: "Restart the iPad first. If dead zones remain, our diagnostic finds whether it is the glass or something deeper.",
          },
          {
            label: "Stuck on the Apple logo or failing to update",
            cause:
              "A failed iPadOS update, storage that is almost full or, less often, a hardware fault.",
            fix: "Free up storage and back up if you can, then message us. We look at the software before suggesting hardware work.",
          },
        ],
        steps: [
          {
            title: "Send us your model",
            body: "Message us on WhatsApp with your iPad or tablet model and what happened. On an iPad, the model name is in Settings > General > About.",
          },
          {
            title: "Back up, then diagnose",
            body: "Back up to iCloud or a computer if the iPad still works. At the branch, a diagnostic scan finds the fault and we explain the repair before starting.",
          },
          {
            title: "Repair and test",
            body: "Once you approve, we carry out the repair and test touch, charging, cameras and buttons before handing it back. If anything extra comes up, we contact you first.",
          },
        ],
        guide: [
          {
            heading: "Which iPad repair do you need?",
            body: [
              "Most iPad visits come down to a handful of faults: broken glass, a tired battery, a charge port that has stopped connecting, or software that will not start. Family iPads tend to arrive with cracked corners from drops, while work iPads more often show battery wear after years of daily charging. Knowing which one you have makes the conversation easier and the quote clearer.",
              "Screens are the most common iPad repair. On the standard iPad, the touch glass and the display underneath are often separate layers. On recent iPad Air, iPad Pro and iPad mini models they are laminated together, so a crack usually means replacing the whole display assembly. That is why we always ask for your exact model before discussing the repair.",
              "Not sure what is wrong? That is fine. The diagnostic scan checks the battery, charging, display and buttons, so you are not replacing a part the iPad does not need. We then explain the options in plain words and wait for your approval before any work begins.",
            ],
          },
          {
            heading: "Other tablets we repair",
            body: [
              "iLab offers tablet repair beyond iPad too. People bring in Android tablets such as Samsung Galaxy Tab models with cracked screens, batteries that drain overnight and charge ports that have worn loose. The faults are similar to phones, but tablets have larger panels and more adhesive holding them together, so opening one takes patience and care.",
              "Tablet parts vary a lot between brands and even between generations of the same model. Message us your brand and exact model first, which you will usually find in the settings menu under About tablet or About device. We will confirm whether we can help and what the repair involves before you make the trip.",
            ],
          },
          {
            heading: "Before you bring your iPad in",
            body: [
              "Back up if the iPad still turns on. Go to Settings, tap your name, then iCloud > iCloud Backup, and choose Back Up Now while on Wi-Fi. You can also back up to a Mac or PC with a cable. A repair is not meant to touch your data, but a backup protects you if the fault itself gets worse.",
              "Bring the charger and cable you normally use, especially if the complaint is charging, and take off any thick case so the frame can be checked. If the screen is lifting or the casing looks bulged, stop charging and keep the iPad away from heat. A swelling battery should be looked at soon, not left for later.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does iPad screen repair cost in Bahrain?",
            a: "It depends on the model and the fault, since some iPads need only the glass and others need the full display. Message your model on WhatsApp for a quote.",
          },
          {
            q: "Do you repair other tablets as well as iPad?",
            a: "Yes, we offer tablet repair. Send us the brand and model and we will confirm before you visit.",
          },
          {
            q: "Will I lose my data during the repair?",
            a: "A repair is not meant to touch your data, but we always recommend an iCloud or computer backup first. We cannot guarantee data on a device with a serious fault.",
          },
          {
            q: "Is there a warranty on iPad repairs?",
            a: "Ask our team about warranty details when you book, as they depend on the repair.",
          },
          {
            q: "Where can I bring my iPad in Bahrain?",
            a: "Dana Mall in Seef, Exhibition Avenue in Hoora, or Umm Al Hassam Avenue in Manama. You can walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "iPad / tablet repair",
        device: "iPad",
      },
      ar: {
        nav: "إصلاح iPad",
        title: "إصلاح iPad والأجهزة اللوحية في البحرين | iLab",
        desc: "شاشة iPad مكسورة أو بطارية تنفد بسرعة أو جهاز لوحي لا يشحن؟ تكشف iLab العطل أولاً وتشرح لك الإصلاح قبل البدء. زرنا في أحد فروعنا الثلاثة في البحرين.",
        eyebrow: "iPad والأجهزة اللوحية · البحرين",
        h1: "إصلاح iPad والأجهزة اللوحية في البحرين",
        intro:
          "من الزجاج المكسور إلى البطارية التي لم تعد تصمد يوماً دراسياً كاملاً، تصلح iLab أجهزة iPad وغيرها من الأجهزة اللوحية في ثلاثة مراكز خدمة في البحرين. نكشف العطل أولاً ونشرح الإصلاح قبل أي عمل.",
        highlights: [
          "إصلاح iPad والأجهزة اللوحية، من الشاشة إلى منفذ الشحن",
          "فحص تشخيصي أولاً وشرح الإصلاح قبل البدء",
          "ثلاثة فروع: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "الزجاج متشقق لكن الصورة ما زالت سليمة",
            cause:
              "في بعض أجهزة iPad يكون زجاج اللمس طبقة مستقلة فوق الشاشة، فينكسر الزجاج وتبقى الشاشة سليمة. أما في الطرازات ذات الشاشة الملتصقة فهما قطعة واحدة.",
            fix: "أرسل لنا طراز جهازك. يوضح الفحص التشخيصي القطعة التي تحتاج إلى استبدال قبل أن نتحدث عن الإصلاح.",
          },
          {
            label: "الشاشة ترتفع وتنفصل عن الإطار",
            cause:
              "قد تدفع البطارية المنتفخة الشاشة من الداخل، وقد يحدث الشيء نفسه مع إطار انثنى بعد سقوط.",
            fix: "توقف عن شحن الجهاز وأحضره إلينا. نفحص البطارية والإطار قبل أي شيء آخر.",
          },
          {
            label: "الشحن ينخفض بسرعة أو يطفأ الجهاز مبكراً",
            cause:
              "خلايا بطارية تقدّم بها العمر، أو تطبيق أو إعداد يُبقي الجهاز مشغولاً في الخلفية.",
            fix: "افتح الإعدادات > البطارية لمعرفة التطبيقات الأكثر استهلاكاً. وإذا استمر الاستنزاف فاحجز فحصاً تشخيصياً.",
          },
          {
            label: "لا يشحن، أو يشحن فقط عند إمالة الكابل",
            cause:
              "وبر متراكم داخل منفذ Lightning أو USB-C، أو كابل تالف، أو منفذ متضرر.",
            fix: "جرّب كابلاً ومحولاً آخرين. وإذا بقي لا يشحن فأحضره لنفحص المنفذ.",
          },
          {
            label: "اللمس يقفز أو أجزاء من الشاشة لا تستجيب",
            cause:
              "طبقة لمس متضررة، أو موصل شاشة ارتخى بعد سقوط، أو تعليق في النظام.",
            fix: "أعد تشغيل الجهاز أولاً. وإذا بقيت مناطق لا تستجيب، يحدد الفحص التشخيصي هل المشكلة في الزجاج أم أعمق منه.",
          },
          {
            label: "عالق على شعار آبل أو يفشل في التحديث",
            cause:
              "تحديث iPadOS لم يكتمل، أو مساحة تخزين شبه ممتلئة، أو عطل في القطع في حالات أقل.",
            fix: "حرّر بعض المساحة وخذ نسخة احتياطية إن أمكن، ثم راسلنا. نفحص النظام قبل أن نقترح أي عمل على القطع.",
          },
        ],
        steps: [
          {
            title: "أرسل لنا الطراز",
            body: "راسلنا عبر واتساب بطراز iPad أو الجهاز اللوحي وبما حدث. تجد اسم طراز iPad في الإعدادات > عام > حول.",
          },
          {
            title: "نسخة احتياطية ثم تشخيص",
            body: "خذ نسخة احتياطية على iCloud أو على الكمبيوتر إن كان الجهاز يعمل. في الفرع يكشف الفحص التشخيصي العطل، ونشرح لك الإصلاح قبل البدء.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "بعد موافقتك ننفذ الإصلاح ونختبر اللمس والشحن والكاميرات والأزرار قبل تسليم الجهاز. وإذا ظهر أي عمل إضافي نتواصل معك أولاً.",
          },
        ],
        guide: [
          {
            heading: "أي إصلاح يحتاجه جهاز iPad لديك؟",
            body: [
              "معظم زيارات iPad تعود إلى أعطال قليلة: زجاج مكسور، أو بطارية متعبة، أو منفذ شحن توقف عن التوصيل، أو نظام لا يكمل الإقلاع. أجهزة العائلة تصلنا غالباً بزوايا متشققة بسبب السقوط، بينما تظهر على أجهزة العمل علامات تآكل البطارية بعد سنوات من الشحن اليومي. معرفة نوع العطل تجعل الحديث أسهل وعرض السعر أوضح.",
              "الشاشة هي أكثر إصلاحات iPad شيوعاً. في جهاز iPad العادي يكون زجاج اللمس والشاشة تحته طبقتين منفصلتين في الغالب. أما في طرازات iPad Air وiPad Pro وiPad mini الحديثة فهما ملتصقتان، لذلك يعني الشرخ عادةً استبدال وحدة الشاشة كاملة. ولهذا نسألك دائماً عن الطراز بالتحديد قبل مناقشة الإصلاح.",
              "لست متأكداً من العطل؟ لا بأس. يفحص الفحص التشخيصي البطارية والشحن والشاشة والأزرار، حتى لا تستبدل قطعة لا يحتاجها جهازك. بعدها نشرح لك الخيارات بكلمات بسيطة، وننتظر موافقتك قبل أن نبدأ أي عمل.",
            ],
          },
          {
            heading: "أجهزة لوحية أخرى نصلحها",
            body: [
              "تقدم iLab إصلاح الأجهزة اللوحية إلى جانب iPad. يحضر إلينا العملاء أجهزة أندرويد اللوحية مثل طرازات Galaxy Tab من سامسونج، بشاشات متشققة أو بطاريات تفرغ خلال الليل أو منافذ شحن ارتخت مع الوقت. الأعطال تشبه أعطال الهواتف، لكن الأجهزة اللوحية أكبر حجماً وتثبَّت بكمية أكبر من اللاصق، لذلك يحتاج فتحها إلى صبر وعناية.",
              "تختلف قطع الأجهزة اللوحية كثيراً بين العلامات التجارية، بل بين أجيال الطراز نفسه. أرسل لنا العلامة والطراز بالتحديد أولاً، وتجدهما عادةً في الإعدادات تحت حول الجهاز اللوحي أو حول الهاتف. سنؤكد لك إن كنا نستطيع المساعدة وما يتضمنه الإصلاح قبل أن تأتي إلينا.",
            ],
          },
          {
            heading: "قبل أن تحضر جهاز iPad",
            body: [
              "خذ نسخة احتياطية إن كان الجهاز ما زال يعمل. افتح الإعدادات، واضغط على اسمك، ثم iCloud > نسخ iCloud الاحتياطي، واختر النسخ الاحتياطي الآن وأنت متصل بشبكة Wi-Fi. ويمكنك أيضاً النسخ إلى جهاز Mac أو كمبيوتر بالكابل. الإصلاح لا يُفترض أن يمس بياناتك، لكن النسخة الاحتياطية تحميك إذا ساء العطل نفسه.",
              "أحضر الشاحن والكابل اللذين تستخدمهما عادةً، خاصة إذا كانت المشكلة في الشحن، وانزع أي غطاء سميك ليمكن فحص الإطار. وإذا كانت الشاشة ترتفع أو بدا الهيكل منتفخاً، فتوقف عن الشحن وأبعد الجهاز عن الحرارة. البطارية المنتفخة تحتاج إلى فحص قريب، لا إلى التأجيل.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح شاشة iPad في البحرين؟",
            a: "تعتمد على الطراز والعطل، فبعض الأجهزة تحتاج إلى الزجاج فقط وبعضها إلى الشاشة كاملة. أرسل طرازك عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل تصلحون أجهزة لوحية أخرى غير iPad؟",
            a: "نعم، نقدم إصلاح الأجهزة اللوحية. أرسل لنا العلامة والطراز وسنؤكد لك قبل زيارتك.",
          },
          {
            q: "هل سأفقد بياناتي أثناء الإصلاح؟",
            a: "الإصلاح لا يُفترض أن يمس بياناتك، لكننا ننصح دائماً بنسخة احتياطية على iCloud أو الكمبيوتر أولاً. ولا يمكننا ضمان البيانات في جهاز به عطل كبير.",
          },
          {
            q: "هل يوجد ضمان على إصلاح iPad؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز، فهي تختلف حسب الإصلاح.",
          },
          {
            q: "أين أحضر جهاز iPad في البحرين؟",
            a: "إلى دانة مول في السيف، أو شارع المعارض في الحورة، أو شارع أم الحصم في المنامة. يمكنك الحضور مباشرة أو الاتصال أو مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح iPad / جهاز لوحي",
        device: "iPad",
      },
    },
  },
  {
    slug: "macbook-repair",
    kind: "hub",
    brand: "macbook",
    topic: "general",
    image: "macbook",
    related: ["ipad-repair", "iphone-repair", "airpods-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "MacBook repair",
        title: "MacBook Repair & Service in Bahrain | iLab Tech Support",
        desc: "MacBook slow, not charging or hit by a spill? iLab runs a diagnostic scan first and explains the repair before any work. Visit one of three Bahrain branches.",
        eyebrow: "MacBook Air & MacBook Pro · Bahrain",
        h1: "MacBook repair and service in Bahrain",
        intro:
          "iLab services MacBook Air and MacBook Pro as part of our care for Apple products. Tell us what your Mac is doing, and we find the fault before we talk about any repair.",
        highlights: [
          "MacBook service for batteries, charging, spills and software",
          "Diagnostic scan finds the fault first",
          "Walk in at Seef, Hoora or Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Battery shows Service Recommended",
            cause:
              "macOS flags the battery when it holds noticeably less charge than it did new. Age and cycle count both play a part.",
            fix: "Check System Settings > Battery, then message us your model so we can talk through battery service.",
          },
          {
            label: "Trackpad stopped clicking or the case looks raised",
            cause:
              "The battery sits under the trackpad. When it swells, it can push the trackpad up or lift the bottom case.",
            fix: "Stop using it on charge and bring it in soon. A swollen battery should not be left in use.",
          },
          {
            label: "Won't charge with the usual charger",
            cause:
              "A faulty adapter or cable, debris in a port, or a charging fault on the logic board.",
            fix: "Try another USB-C or MagSafe charger and a different port first. If nothing changes, book a diagnostic.",
          },
          {
            label: "Spilled a drink on the keyboard",
            cause:
              "Liquid can run under the keys and reach the logic board, where corrosion keeps building after it dries.",
            fix: "Shut it down, unplug it and do not switch it on to test it. Bring it in so we can open and inspect it.",
          },
          {
            label: "Slow, freezing or stuck during a macOS update",
            cause:
              "Storage that is nearly full, a failed update, too many apps opening at login, or a failing drive.",
            fix: "Back up with Time Machine if you can, then message us. We check the software before recommending hardware work.",
          },
          {
            label: "Keys repeating, sticking or not typing",
            cause:
              "Crumbs or dust under the keys, residue from an old spill, or worn key mechanisms.",
            fix: "Clean around the keys with compressed air. If they still misbehave, book a diagnostic scan.",
          },
        ],
        steps: [
          {
            title: "Tell us the model and symptoms",
            body: "Message us on WhatsApp with your MacBook model and what is happening. You will find the model under Apple menu > About This Mac.",
          },
          {
            title: "Back up, then diagnose",
            body: "Back up with Time Machine or iCloud if the Mac still starts, and bring your charger. A diagnostic scan finds the fault and we explain the repair before starting.",
          },
          {
            title: "Repair and check",
            body: "Once you agree, we carry out the work and test charging, keyboard, trackpad and display. If we find something extra along the way, we contact you before doing it.",
          },
        ],
        guide: [
          {
            heading: "Common MacBook problems and what they usually mean",
            body: [
              "Battery wear is one of the main reasons a MacBook comes in. To check yours, open System Settings > Battery and look at Battery Health. For the cycle count, hold Option, click the Apple menu, choose System Information and select Power. A battery marked Service Recommended still works, but it holds less charge and may shut the Mac down early.",
              "Charging faults are often simpler than they look. MacBooks charge over USB-C or MagSafe, so try a different adapter, cable and port before assuming the worst. If the Mac charges from one port but not another, or not at all with a charger you know is good, the fault may be in a port or on the logic board. The diagnostic pins that down.",
              "Slowness and freezing usually point to software or storage. A Mac with almost no free space struggles to install updates and run apps smoothly. Check your storage under System Settings > General > Storage. If clearing space does not help, a diagnostic scan tells you whether the drive or another part is at fault.",
            ],
          },
          {
            heading: "Spills and drops: what to do right away",
            body: [
              "If liquid hits your MacBook, shut it down and unplug the charger straight away. Do not keep using it to see whether it still works, and do not reach for a hair dryer. Wipe off what you can, stand it open in a tent shape with the keyboard facing down so liquid can drain, and bring it in. Sugary drinks leave a residue that keeps causing damage after the liquid dries.",
              "Damage after a drop often shows as a cracked or flickering display, a dented corner that stops the lid closing flat, or a port that no longer holds a cable firmly. The diagnostic scan checks all of these together. We will be honest about what can be repaired, and we cannot promise that every liquid-damaged Mac can be saved.",
            ],
          },
          {
            heading: "Protect your files before any repair",
            body: [
              "On most recent MacBooks, the storage is built onto the logic board rather than fitted as a separate drive. That makes a current backup important before any repair, and especially after a spill. Time Machine to an external drive is the simplest option, and iCloud Drive can keep your Desktop and Documents folders synced as well.",
              "Note down any symptoms that come and go, such as a fan that roars only during heavy work or a display that flickers at certain lid angles. Intermittent faults are much easier to find when you can tell us exactly when they happen. Bring the charger you use every day too, so we can test with it.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does MacBook repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your MacBook model and the symptoms on WhatsApp for a quote.",
          },
          {
            q: "Do you replace MacBook batteries?",
            a: "Battery service is part of our MacBook service. Message us your model on WhatsApp and we will confirm the details for your Mac.",
          },
          {
            q: "Can you fix a MacBook after a liquid spill?",
            a: "Often, but not always. Bring it in as soon as you can without switching it back on, and the diagnostic will show how far the liquid reached and what can be done.",
          },
          {
            q: "Will my files be safe during the repair?",
            a: "A repair is not meant to touch your files, but please back up first. We cannot guarantee data recovery on a Mac with a board or storage fault.",
          },
          {
            q: "Is there a warranty on MacBook repairs?",
            a: "Ask our team about warranty details when you book, as they depend on the repair.",
          },
          {
            q: "Where can I bring my MacBook?",
            a: "Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. Walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "MacBook repair",
        device: "MacBook",
      },
      ar: {
        nav: "إصلاح MacBook",
        title: "صيانة وإصلاح MacBook في البحرين | iLab Tech Support",
        desc: "جهاز MacBook بطيء أو لا يشحن أو انسكب عليه سائل؟ تبدأ iLab بفحص تشخيصي وتشرح لك الإصلاح قبل أي عمل. زرنا في أحد فروعنا الثلاثة في البحرين أو راسلنا عبر واتساب.",
        eyebrow: "MacBook Air وMacBook Pro · البحرين",
        h1: "صيانة وإصلاح MacBook في البحرين",
        intro:
          "تقدم iLab صيانة MacBook Air وMacBook Pro ضمن عنايتنا بمنتجات آبل. أخبرنا بما يفعله جهازك، وسنكشف العطل قبل أن نتحدث عن أي إصلاح.",
        highlights: [
          "صيانة MacBook للبطارية والشحن والسوائل والبرمجيات",
          "الفحص التشخيصي يكشف العطل أولاً",
          "زيارة مباشرة في السيف أو الحورة أو أم الحصم",
        ],
        symptoms: [
          {
            label: "البطارية تُظهر رسالة Service Recommended",
            cause:
              "ينبّه نظام macOS عندما تحتفظ البطارية بشحن أقل بوضوح مما كانت عليه وهي جديدة. ويؤثر في ذلك عمرها وعدد دورات الشحن.",
            fix: "افتح إعدادات النظام > البطارية، ثم أرسل لنا طراز جهازك لنتحدث معك عن خدمة البطارية.",
          },
          {
            label: "لوحة التتبع لا تنقر أو الغطاء السفلي مرتفع",
            cause:
              "تقع البطارية تحت لوحة التتبع، وعندما تنتفخ قد ترفع اللوحة أو تدفع الغطاء السفلي إلى الخارج.",
            fix: "لا تستخدم الجهاز وهو على الشاحن وأحضره قريباً. لا ينبغي الاستمرار في استخدام بطارية منتفخة.",
          },
          {
            label: "لا يشحن بالشاحن المعتاد",
            cause:
              "محول أو كابل معطل، أو أوساخ داخل المنفذ، أو عطل في دائرة الشحن على اللوحة الأم.",
            fix: "جرّب شاحن USB-C أو MagSafe آخر ومنفذاً مختلفاً أولاً. وإذا لم يتغير شيء فاحجز فحصاً تشخيصياً.",
          },
          {
            label: "انسكب مشروب على لوحة المفاتيح",
            cause:
              "قد يتسرب السائل تحت المفاتيح ويصل إلى اللوحة الأم، حيث يستمر التآكل حتى بعد أن يجف.",
            fix: "أطفئ الجهاز وافصل الشاحن ولا تشغّله لتجربته. أحضره إلينا لنفتحه ونفحصه.",
          },
          {
            label: "بطء أو تعليق أو توقف أثناء تحديث macOS",
            cause:
              "مساحة تخزين شبه ممتلئة، أو تحديث لم يكتمل، أو تطبيقات كثيرة تعمل عند تسجيل الدخول، أو وحدة تخزين متعبة.",
            fix: "خذ نسخة احتياطية عبر Time Machine إن أمكن، ثم راسلنا. نفحص النظام قبل أن ننصح بأي عمل على القطع.",
          },
          {
            label: "مفاتيح تتكرر أو تعلق أو لا تكتب",
            cause:
              "فتات أو غبار تحت المفاتيح، أو بقايا سائل قديم، أو آلية مفاتيح تآكلت.",
            fix: "نظّف حول المفاتيح بالهواء المضغوط. وإذا استمرت المشكلة فاحجز فحصاً تشخيصياً.",
          },
        ],
        steps: [
          {
            title: "أخبرنا بالطراز والأعراض",
            body: "راسلنا عبر واتساب بطراز MacBook وما يحدث معه. تجد الطراز من قائمة Apple > حول هذا الـMac.",
          },
          {
            title: "نسخة احتياطية ثم تشخيص",
            body: "خذ نسخة احتياطية عبر Time Machine أو iCloud إن كان الجهاز يعمل، وأحضر الشاحن معك. يكشف الفحص التشخيصي العطل ونشرح الإصلاح قبل البدء.",
          },
          {
            title: "الإصلاح والفحص",
            body: "بعد موافقتك ننفذ العمل ونختبر الشحن ولوحة المفاتيح ولوحة التتبع والشاشة. وإذا وجدنا أمراً إضافياً أثناء العمل نتواصل معك قبل تنفيذه.",
          },
        ],
        guide: [
          {
            heading: "أعطال MacBook الشائعة وما تعنيه عادةً",
            body: [
              "تآكل البطارية من أبرز أسباب زيارة أصحاب MacBook لنا. لفحص بطاريتك افتح إعدادات النظام > البطارية وانظر إلى حالة البطارية. ولمعرفة عدد الدورات اضغط مع الاستمرار على مفتاح Option، وانقر قائمة Apple، واختر معلومات النظام ثم الطاقة. البطارية التي تظهر لها رسالة Service Recommended ما زالت تعمل، لكنها تحتفظ بشحن أقل وقد تطفئ الجهاز مبكراً.",
              "أعطال الشحن أبسط مما تبدو في أحيان كثيرة. يشحن MacBook عبر USB-C أو MagSafe، فجرّب محولاً وكابلاً ومنفذاً مختلفاً قبل أن تفترض الأسوأ. وإذا كان الجهاز يشحن من منفذ دون آخر، أو لا يشحن إطلاقاً بشاحن تعرف أنه سليم، فقد يكون العطل في المنفذ أو على اللوحة الأم، والفحص التشخيصي يحدد ذلك.",
              "البطء والتعليق يشيران عادةً إلى النظام أو التخزين. جهاز Mac بلا مساحة فارغة تقريباً يتعثر في تثبيت التحديثات وتشغيل التطبيقات بسلاسة. راجع المساحة من إعدادات النظام > عام > التخزين. وإذا لم يساعد تحرير المساحة، يخبرك الفحص التشخيصي هل العطل في وحدة التخزين أم في قطعة أخرى.",
            ],
          },
          {
            heading: "السوائل والسقوط: ماذا تفعل فوراً",
            body: [
              "إذا انسكب سائل على MacBook فأطفئه وافصل الشاحن فوراً. لا تستمر في استخدامه لترى إن كان يعمل، ولا تستخدم مجفف الشعر. امسح ما تستطيع، وأوقف الجهاز مفتوحاً على شكل خيمة ولوحة المفاتيح إلى الأسفل ليتسرب السائل، ثم أحضره إلينا. المشروبات المحلاة تترك بقايا تواصل الإضرار بالجهاز بعد جفاف السائل.",
              "الضرر بعد السقوط يظهر غالباً في شاشة متشققة أو ترمش، أو زاوية منبعجة تمنع إغلاق الغطاء بإحكام، أو منفذ لم يعد يمسك الكابل جيداً. يفحص الفحص التشخيصي كل ذلك معاً. سنكون صريحين معك بشأن ما يمكن إصلاحه، ولا يمكننا أن نعد بإنقاذ كل جهاز Mac تضرر بالسوائل.",
            ],
          },
          {
            heading: "احمِ ملفاتك قبل أي إصلاح",
            body: [
              "في معظم أجهزة MacBook الحديثة تكون وحدة التخزين مثبتة على اللوحة الأم وليست قرصاً منفصلاً. لذلك تصبح النسخة الاحتياطية الحديثة مهمة قبل أي إصلاح، وخصوصاً بعد انسكاب سائل. أبسط خيار هو Time Machine على قرص خارجي، ويمكن لخدمة iCloud Drive أيضاً مزامنة مجلدي سطح المكتب والمستندات.",
              "دوّن الأعراض التي تظهر وتختفي، مثل مروحة يعلو صوتها فقط أثناء العمل الثقيل، أو شاشة ترمش عند زوايا معينة للغطاء. الأعطال المتقطعة أسهل بكثير في الاكتشاف عندما تخبرنا بالضبط متى تحدث. وأحضر معك الشاحن الذي تستخدمه يومياً لنختبر الجهاز به.",
            ],
          },
        ],
        faq: [
          {
            q: "كم تكلفة إصلاح MacBook في البحرين؟",
            a: "تعتمد على الطراز والعطل. أرسل طراز جهازك والأعراض عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل تستبدلون بطاريات MacBook؟",
            a: "خدمة البطارية جزء من صيانة MacBook لدينا. أرسل طرازك عبر واتساب وسنؤكد لك التفاصيل الخاصة بجهازك.",
          },
          {
            q: "هل يمكن إصلاح MacBook بعد انسكاب سائل عليه؟",
            a: "في كثير من الأحيان، لكن ليس دائماً. أحضره بأسرع ما يمكن دون أن تشغّله، وسيوضح الفحص التشخيصي إلى أين وصل السائل وما الذي يمكن فعله.",
          },
          {
            q: "هل ستكون ملفاتي آمنة أثناء الإصلاح؟",
            a: "الإصلاح لا يُفترض أن يمس ملفاتك، لكن خذ نسخة احتياطية أولاً من فضلك. ولا يمكننا ضمان استعادة البيانات من جهاز به عطل في اللوحة أو وحدة التخزين.",
          },
          {
            q: "هل يوجد ضمان على إصلاح MacBook؟",
            a: "اسأل فريقنا عن تفاصيل الضمان عند الحجز، فهي تختلف حسب الإصلاح.",
          },
          {
            q: "أين أحضر جهاز MacBook؟",
            a: "إلى دانة مول في السيف، أو شارع المعارض في الحورة، أو شارع أم الحصم في المنامة. احضر مباشرة أو اتصل بنا أو راسلنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح MacBook",
        device: "MacBook",
      },
    },
  },
  {
    slug: "playstation-repair",
    kind: "hub",
    brand: "playstation",
    topic: "general",
    image: "playstation",
    guideImages: ["playstation-board", "playstation-ps4", "playstation-controller"],
    related: ["iphone-repair", "ipad-repair", "samsung-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "PlayStation repair",
        title: "PlayStation Repair in Bahrain | iLab Tech Support",
        desc: "PlayStation won't turn on, runs hot or shows no picture? iLab diagnoses the fault first and explains the repair. Message your console model or visit a branch.",
        eyebrow: "PlayStation consoles · Bahrain",
        h1: "PlayStation repair in Bahrain",
        intro:
          "If your PlayStation won't start, runs hot and loud, or has stopped showing a picture, iLab's technicians can diagnose it. We explain what the repair involves before any work starts.",
        highlights: [
          "PlayStation service from professional technicians",
          "Diagnostic scan finds the fault first",
          "Three branches: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "Console won't power on at all",
            cause:
              "A power supply fault, a damaged power cable or socket, or a problem on the main board.",
            fix: "Try a different power cable and wall socket first. If there is still no light or beep, bring it in for a diagnostic.",
          },
          {
            label: "Turns on, then shuts off mid-game",
            cause:
              "Often overheating from dust-clogged vents or a struggling fan, though a power fault can look similar.",
            fix: "Move it to an open, hard surface away from walls and cabinets. If it keeps shutting off, book a diagnostic.",
          },
          {
            label: "Fan is roaring or there's a grinding noise",
            cause:
              "Dust making the fan work harder, a fan that is wearing out, or, during disc play, the disc drive.",
            fix: "Note when the noise happens, in games, with discs or on the home screen, and tell us. It helps the diagnosis.",
          },
          {
            label: "No picture on the TV",
            cause:
              "An HDMI cable, TV input or video setting problem, or damage to the console's HDMI port.",
            fix: "Try another HDMI cable and TV input, then Safe Mode. If the screen stays black, message us your model.",
          },
          {
            label: "Won't connect to Wi-Fi or the controller won't pair",
            cause:
              "Router or network settings, a software fault, or in some cases a hardware problem inside the console.",
            fix: "Restart your router and try pairing the controller with a USB cable. If it still fails, our diagnostic checks the console.",
          },
        ],
        steps: [
          {
            title: "Message your model",
            body: "Send your PlayStation model and what it is doing on WhatsApp. A short video of the fault, such as the lights or the noise, can help us understand it.",
          },
          {
            title: "Bring the console in",
            body: "Bring the console with its power cable, and the controller too if the problem is pairing. A diagnostic scan finds the fault and we explain the repair before starting.",
          },
          {
            title: "Repair and test",
            body: "After you approve, we carry out the work and test the console before you collect it. If anything extra turns up, we contact you first.",
          },
        ],
        guide: [
          {
            heading: "Why PlayStation consoles stop working",
            body: [
              "Most console faults fall into three groups: power, heat and connections. Power problems show up as a console that does nothing when you press the button, or one that starts and then cuts out. Heat problems build slowly, with the fan getting louder over months until the console starts switching itself off in the middle of a game.",
              "Connection problems are the hardest to judge at home, because the cause can sit outside the console. A black screen might be the HDMI cable, the TV input or a damaged HDMI port. Wi-Fi drops might be the router. That is why the diagnostic scan comes first: it tells you whether the console itself needs work before you spend anything on it.",
            ],
          },
          {
            heading: "What to try before you bring it in",
            body: [
              "Unplug the console for a minute, then try a different power cable and socket. Swap the HDMI cable and TV input if there is no picture. On PS5 and PS4 you can start in Safe Mode: switch the console off, hold the power button until you hear a second beep, then connect the controller with a USB cable. Safe Mode lets you change the video output or rebuild the database without deleting your games.",
              "If your saves matter to you, check they are backed up. PlayStation Plus members can upload saved data to cloud storage, and many saves can also be copied to a USB drive from the console's settings. A repair is not meant to touch your games, but a backup takes a few minutes and protects your progress if the storage itself is faulty.",
            ],
          },
          {
            heading: "Keeping your console cool",
            body: [
              "Heat is a common enemy of consoles, and a Bahrain summer makes it worse. Give your PlayStation space on all sides, keep it out of closed TV cabinets, and stand it on a hard surface rather than carpet. Dust pulled in through the vents coats the fan and heatsink over time, so a console that has run for years in a dusty room will run hotter than it did new.",
              "If the fan has become noticeably louder, or the console feels very hot around the vents, do not wait for it to start shutting down. Bring it in for a diagnostic and we will tell you what is causing the heat and what the fix involves. PS5 and PS4 owners can message us the model first to confirm.",
            ],
          },
        ],
        faq: [
          {
            q: "Do you repair PS5 and PS4 consoles?",
            a: "We service PlayStation consoles, and people bring in both PS5 and PS4 models. Message us your exact model to confirm before you visit.",
          },
          {
            q: "How much does PlayStation repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your console model and what it is doing on WhatsApp for a quote.",
          },
          {
            q: "Will I lose my games or saves?",
            a: "A repair is not meant to touch your games, but we cannot guarantee data if the storage is faulty. Back up saves to cloud storage or a USB drive first if you can.",
          },
          {
            q: "How do I find out what is wrong with my console?",
            a: "A diagnostic scan identifies the fault before any repair, and we explain what it involves before starting.",
          },
          {
            q: "Where can I bring my PlayStation?",
            a: "Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. You can walk in, call, or message us on WhatsApp first.",
          },
        ],
        issue: "PlayStation repair",
        device: "PlayStation",
      },
      ar: {
        nav: "إصلاح PlayStation",
        title: "إصلاح PlayStation في البحرين | iLab Tech Support",
        desc: "جهاز PlayStation لا يعمل أو يسخن أو لا يعرض صورة؟ تكشف iLab العطل أولاً وتشرح لك الإصلاح قبل البدء. أرسل طراز جهازك عبر واتساب أو زر أحد فروعنا.",
        eyebrow: "أجهزة PlayStation · البحرين",
        h1: "إصلاح PlayStation في البحرين",
        intro:
          "إذا كان جهاز PlayStation لا يعمل، أو يسخن ويعلو صوته، أو توقف عن عرض الصورة، يستطيع فنيو iLab تشخيص المشكلة. ونشرح لك ما يتضمنه الإصلاح قبل البدء بأي عمل.",
        highlights: [
          "خدمة PlayStation على أيدي فنيين محترفين",
          "الفحص التشخيصي يكشف العطل أولاً",
          "ثلاثة فروع: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "الجهاز لا يعمل إطلاقاً",
            cause:
              "عطل في وحدة الطاقة، أو كابل كهرباء أو مقبس متضرر، أو مشكلة في اللوحة الرئيسية.",
            fix: "جرّب كابل كهرباء ومقبساً آخرين أولاً. وإذا لم يظهر ضوء أو صوت تنبيه، فأحضره لفحص تشخيصي.",
          },
          {
            label: "يعمل ثم ينطفئ في منتصف اللعب",
            cause:
              "غالباً ارتفاع الحرارة بسبب فتحات تهوية مسدودة بالغبار أو مروحة متعبة، وقد يبدو عطل الطاقة مشابهاً.",
            fix: "ضعه على سطح صلب ومفتوح بعيداً عن الجدران والخزائن. وإذا استمر في الانطفاء فاحجز فحصاً تشخيصياً.",
          },
          {
            label: "صوت المروحة عالٍ أو هناك صوت احتكاك",
            cause:
              "غبار يجعل المروحة تعمل بجهد أكبر، أو مروحة بدأت تتآكل، أو محرك الأقراص أثناء تشغيل الأقراص.",
            fix: "لاحظ متى يظهر الصوت، أثناء الألعاب أو مع الأقراص أو في الشاشة الرئيسية، وأخبرنا بذلك. هذا يساعد في التشخيص.",
          },
          {
            label: "لا تظهر صورة على التلفزيون",
            cause:
              "مشكلة في كابل HDMI أو مدخل التلفزيون أو إعدادات الفيديو، أو تلف في منفذ HDMI بالجهاز.",
            fix: "جرّب كابل HDMI ومدخلاً آخر في التلفزيون، ثم الوضع الآمن. وإذا بقيت الشاشة سوداء فأرسل لنا طراز جهازك.",
          },
          {
            label: "لا يتصل بشبكة Wi-Fi أو لا تقترن يد التحكم",
            cause:
              "إعدادات الراوتر أو الشبكة، أو عطل في النظام، أو في بعض الحالات مشكلة في القطع داخل الجهاز.",
            fix: "أعد تشغيل الراوتر وجرّب إقران يد التحكم بكابل USB. وإذا استمرت المشكلة يفحص التشخيص الجهاز نفسه.",
          },
        ],
        steps: [
          {
            title: "أرسل الطراز",
            body: "أرسل طراز PlayStation وما يحدث معه عبر واتساب. مقطع فيديو قصير للعطل، مثل الأضواء أو الصوت، قد يساعدنا على فهمه.",
          },
          {
            title: "أحضر الجهاز",
            body: "أحضر الجهاز مع كابل الكهرباء، ويد التحكم أيضاً إذا كانت المشكلة في الإقران. يكشف الفحص التشخيصي العطل ونشرح الإصلاح قبل البدء.",
          },
          {
            title: "الإصلاح والاختبار",
            body: "بعد موافقتك ننفذ العمل ونختبر الجهاز قبل أن تستلمه. وإذا ظهر أي عمل إضافي نتواصل معك أولاً.",
          },
        ],
        guide: [
          {
            heading: "لماذا تتوقف أجهزة PlayStation عن العمل",
            body: [
              "تنقسم معظم أعطال الأجهزة إلى ثلاث مجموعات: الطاقة والحرارة والاتصال. تظهر مشاكل الطاقة في جهاز لا يستجيب عند الضغط على الزر، أو يعمل ثم ينقطع. أما مشاكل الحرارة فتتراكم ببطء، إذ يعلو صوت المروحة على مدى أشهر حتى يبدأ الجهاز في إطفاء نفسه وسط اللعب.",
              "مشاكل الاتصال هي الأصعب في الحكم عليها في المنزل، لأن السبب قد يكون خارج الجهاز. الشاشة السوداء قد تعود إلى كابل HDMI أو مدخل التلفزيون أو منفذ HDMI متضرر. وانقطاع Wi-Fi قد يكون من الراوتر. لهذا يأتي الفحص التشخيصي أولاً، فهو يخبرك هل الجهاز نفسه يحتاج إلى عمل قبل أن تنفق عليه شيئاً.",
            ],
          },
          {
            heading: "ما تجربه قبل أن تحضره إلينا",
            body: [
              "افصل الجهاز عن الكهرباء لمدة دقيقة، ثم جرّب كابلاً ومقبساً مختلفين. وإذا لم تظهر صورة فبدّل كابل HDMI ومدخل التلفزيون. في PS5 وPS4 يمكنك التشغيل في الوضع الآمن: أطفئ الجهاز، واضغط على زر التشغيل مع الاستمرار حتى تسمع الصافرة الثانية، ثم صِل يد التحكم بكابل USB. يتيح لك الوضع الآمن تغيير مخرج الفيديو أو إعادة بناء قاعدة البيانات دون حذف ألعابك.",
              "إذا كانت ملفات الحفظ مهمة لك فتأكد من وجود نسخة احتياطية. يستطيع مشتركو PlayStation Plus رفع البيانات المحفوظة إلى التخزين السحابي، ويمكن نسخ كثير من ملفات الحفظ إلى ذاكرة USB من إعدادات الجهاز. الإصلاح لا يُفترض أن يمس ألعابك، لكن النسخة الاحتياطية تستغرق دقائق وتحمي تقدمك إذا كان العطل في وحدة التخزين نفسها.",
            ],
          },
          {
            heading: "حافظ على برودة جهازك",
            body: [
              "الحرارة عدو شائع لأجهزة الألعاب، وصيف البحرين يزيد الأمر سوءاً. اترك مساحة حول جهاز PlayStation من كل الجهات، وأبعده عن خزائن التلفزيون المغلقة، وضعه على سطح صلب لا على السجاد. الغبار الذي يدخل من فتحات التهوية يغطي المروحة ومشتت الحرارة مع الوقت، لذلك يعمل الجهاز الذي قضى سنوات في غرفة مغبرة بحرارة أعلى مما كان عليه وهو جديد.",
              "إذا أصبح صوت المروحة أعلى بوضوح، أو صار الجهاز ساخناً جداً عند فتحات التهوية، فلا تنتظر حتى يبدأ في الانطفاء. أحضره لفحص تشخيصي وسنخبرك بسبب الحرارة وما يتطلبه الإصلاح. ويمكن لأصحاب PS5 وPS4 إرسال الطراز أولاً للتأكيد.",
            ],
          },
        ],
        faq: [
          {
            q: "هل تصلحون أجهزة PS5 وPS4؟",
            a: "نقدم خدمة أجهزة PlayStation، ويحضر إلينا العملاء طرازات PS5 وPS4. أرسل لنا طراز جهازك بالتحديد للتأكيد قبل زيارتك.",
          },
          {
            q: "كم تكلفة إصلاح PlayStation في البحرين؟",
            a: "تعتمد على الطراز والعطل. أرسل طراز جهازك وما يحدث معه عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل سأفقد ألعابي أو ملفات الحفظ؟",
            a: "الإصلاح لا يُفترض أن يمس ألعابك، لكن لا يمكننا ضمان البيانات إذا كان العطل في وحدة التخزين. خذ نسخة من ملفات الحفظ على التخزين السحابي أو ذاكرة USB أولاً إن أمكن.",
          },
          {
            q: "كيف أعرف ما عطل جهازي؟",
            a: "يحدد الفحص التشخيصي العطل قبل أي إصلاح، ونشرح لك ما يتضمنه قبل البدء.",
          },
          {
            q: "أين أحضر جهاز PlayStation؟",
            a: "إلى دانة مول في السيف، أو شارع المعارض في الحورة، أو شارع أم الحصم في المنامة. يمكنك الحضور مباشرة أو الاتصال أو مراسلتنا عبر واتساب أولاً.",
          },
        ],
        issue: "إصلاح PlayStation",
        device: "PlayStation",
      },
    },
  },
  {
    slug: "airpods-repair",
    kind: "hub",
    brand: "airpods",
    topic: "general",
    image: "airpods",
    related: ["iphone-repair", "iphone-speaker-mic-repair", "ipad-repair"],
    updated: "2026-12-03",
    text: {
      en: {
        nav: "AirPods repair",
        title: "AirPods Repair & Service in Bahrain | iLab Tech Support",
        desc: "AirPods not charging, crackling or one side silent? Message your model to iLab first. We diagnose the fault and tell you honestly what can be done in Bahrain.",
        eyebrow: "AirPods & Apple headsets · Bahrain",
        h1: "AirPods repair and service in Bahrain",
        intro:
          "AirPods are small, sealed and hard to open, so not every fault can be repaired. iLab diagnoses AirPods and Apple headsets first and tells you honestly what can be done before any work starts.",
        highlights: [
          "Diagnosis and service for AirPods and Apple headsets",
          "Message your model first for an honest answer",
          "Three branches: Seef, Hoora and Umm Al Hassam",
        ],
        symptoms: [
          {
            label: "One AirPod is quieter than the other",
            cause:
              "Earwax or dust in the speaker mesh, or the audio balance set off-centre on your iPhone.",
            fix: "Check Settings > Accessibility > Audio & Visual > Balance, and clean the mesh with a dry cotton swab. If it stays quiet, message us.",
          },
          {
            label: "Crackling or static in one ear",
            cause:
              "Debris or moisture near the speaker, a firmware glitch, or a speaker that is starting to fail.",
            fix: "Clean the mesh, then reset your AirPods. If the crackling continues, bring them in for a diagnosis.",
          },
          {
            label: "Case won't charge or its light stays off",
            cause:
              "Lint in the charging port, a worn cable, or a fault in the case's battery or board.",
            fix: "Try another cable and charger, and check the port for lint. If the case still won't charge, message us your model.",
          },
          {
            label: "One earbud won't charge in the case",
            cause:
              "Dirt on the earbud's contacts or on the contacts inside the case, or a worn earbud battery.",
            fix: "Wipe the contacts with a dry, lint-free cloth. If one side still won't charge, bring both earbuds and the case.",
          },
          {
            label: "Keeps disconnecting or won't pair",
            cause:
              "Usually a pairing or firmware problem rather than a hardware fault.",
            fix: "Forget the AirPods in your iPhone's Bluetooth settings and reset them from the case. If they still drop out, we can check them.",
          },
          {
            label: "Battery runs out far sooner than it used to",
            cause:
              "AirPods batteries wear with age and are sealed inside, which makes them hard to service.",
            fix: "Message us your model. We will tell you plainly whether service makes sense for your pair.",
          },
        ],
        steps: [
          {
            title: "Message your model first",
            body: "Send your AirPods or headset model and the problem on WhatsApp before you come in. On your iPhone, open Settings > Bluetooth and tap the info button next to your AirPods to see the model.",
          },
          {
            title: "Bring everything",
            body: "Bring both earbuds and the charging case, or the headset with its cable, since many faults involve more than one part. A diagnosis finds the cause and we explain the options.",
          },
          {
            title: "Service or honest advice",
            body: "If a repair or service makes sense, we explain it first and contact you before any extra work. If it does not, we tell you, so you can decide what to do next.",
          },
        ],
        guide: [
          {
            heading: "What can and cannot be fixed on AirPods",
            body: [
              "AirPods are built very differently from a phone. The earbuds are sealed and glued, with a tiny battery and speaker packed inside, so opening them without damage is difficult. That means some faults, especially a worn-out earbud battery, may not be practical to repair. We would rather tell you that up front than promise a fix that is not realistic.",
              "Other problems are more hopeful. Many sound, pairing and charging complaints come from dirt, firmware or settings rather than broken parts, and the charging case is a common source of trouble, from a blocked port to dirty contacts. A diagnosis separates these, so you know whether you need service, a clean, a settings change, or whether replacing the earbud or case is the better route.",
            ],
          },
          {
            heading: "Try these steps first",
            body: [
              "Clean before anything else. Use a dry cotton swab on the speaker mesh and a soft, dry, lint-free cloth on the earbuds and case. Do not use sharp objects or run them under water, and check the case's charging port for lint. Quiet or non-charging AirPods often improve after careful cleaning, so this is worth doing before you message us.",
              "Next, reset them. Put both earbuds in the case, close the lid and wait 30 seconds. Open the lid, go to Settings > Bluetooth on your iPhone, tap the info button next to your AirPods and choose Forget This Device. Then hold the setup button on the back of the case, on models that have one, until the light flashes amber and then white, and pair again.",
              "Keep your iPhone up to date, because AirPods firmware updates install automatically while they charge near a connected iPhone. Several AirPods models are rated sweat and water resistant, but none are waterproof. If yours went through the wash, dry them fully before putting them back in the case or charging them, then message us if they still misbehave.",
            ],
          },
          {
            heading: "AirPods Max and Apple headsets",
            body: [
              "Over-ear headsets such as AirPods Max have more room inside than earbuds, along with removable magnetic ear cushions and a charging port on the bottom of the right ear cup. Common complaints include a port that has stopped charging, sound cutting out on one side, and controls that no longer respond when pressed or turned.",
              "As with AirPods, message us the model and what is happening first. Some headset faults turn out to be settings or firmware, some need a closer look on the bench, and a few are not practical to repair. After the diagnosis we will tell you which applies to yours and explain the options before any work begins.",
            ],
          },
        ],
        faq: [
          {
            q: "Can you replace an AirPods battery?",
            a: "AirPods batteries are sealed inside and are often not practical to replace. Message us your model and we will tell you honestly what is possible for your pair.",
          },
          {
            q: "How much does AirPods repair cost in Bahrain?",
            a: "It depends on the model and the fault. Message your AirPods model and the problem on WhatsApp for a quote.",
          },
          {
            q: "Can you fix just one AirPod?",
            a: "Tell us which side is faulty and your model. After a diagnosis we will explain whether that earbud can be serviced or what your other options are.",
          },
          {
            q: "Do you service AirPods Max?",
            a: "Yes, we look at Apple headsets including AirPods Max. Send us the model and the fault on WhatsApp so we can tell you what to expect.",
          },
          {
            q: "My AirPods got wet. What should I do?",
            a: "Wipe them, leave them out of the case to dry, and do not charge them until they are fully dry. If they still misbehave, message us, though we cannot promise water-damaged AirPods can be saved.",
          },
          {
            q: "Where can I bring my AirPods?",
            a: "Dana Mall in Seef, Exhibition Avenue in Hoora or Umm Al Hassam Avenue in Manama. We suggest messaging your model on WhatsApp first.",
          },
        ],
        issue: "AirPods service",
        device: "AirPods",
      },
      ar: {
        nav: "إصلاح AirPods",
        title: "صيانة وإصلاح AirPods في البحرين | iLab Tech Support",
        desc: "سماعات AirPods لا تشحن أو فيها تشويش أو جانب لا يعمل؟ أرسل طرازك إلى iLab عبر واتساب أولاً. نشخّص العطل ونخبرك بصراحة بما يمكن فعله في البحرين.",
        eyebrow: "AirPods وسماعات آبل · البحرين",
        h1: "صيانة وإصلاح AirPods في البحرين",
        intro:
          "سماعات AirPods صغيرة ومغلقة بإحكام ويصعب فتحها، لذلك لا يمكن إصلاح كل عطل فيها. تشخّص iLab سماعات AirPods وسماعات آبل أولاً، وتخبرك بصراحة بما يمكن فعله قبل البدء بأي عمل.",
        highlights: [
          "تشخيص وخدمة لسماعات AirPods وسماعات آبل الرأسية",
          "أرسل طرازك أولاً لتحصل على إجابة صريحة",
          "ثلاثة فروع: السيف والحورة وأم الحصم",
        ],
        symptoms: [
          {
            label: "سماعة صوتها أخفض من الأخرى",
            cause:
              "شمع أذن أو غبار في شبكة السماعة، أو توازن الصوت مضبوط على جانب واحد في iPhone.",
            fix: "راجع الإعدادات > تسهيلات الاستخدام > الصوت والمرئيات > التوازن، ونظّف الشبكة بعود قطني جاف. وإذا بقي الصوت منخفضاً فراسلنا.",
          },
          {
            label: "طقطقة أو تشويش في أذن واحدة",
            cause:
              "أوساخ أو رطوبة قرب السماعة، أو خلل في البرنامج الثابت، أو سماعة بدأت تتعطل.",
            fix: "نظّف الشبكة ثم أعد ضبط السماعات. وإذا استمرت الطقطقة فأحضرها للتشخيص.",
          },
          {
            label: "العلبة لا تشحن أو ضوؤها لا يضيء",
            cause:
              "وبر داخل منفذ الشحن، أو كابل تالف، أو عطل في بطارية العلبة أو لوحتها.",
            fix: "جرّب كابلاً وشاحناً آخرين وافحص المنفذ من الوبر. وإذا بقيت العلبة لا تشحن فأرسل لنا طرازك.",
          },
          {
            label: "سماعة واحدة لا تشحن داخل العلبة",
            cause:
              "أوساخ على نقاط التلامس في السماعة أو داخل العلبة، أو بطارية سماعة تآكلت.",
            fix: "امسح نقاط التلامس بقطعة قماش جافة خالية من الوبر. وإذا بقي جانب لا يشحن فأحضر السماعتين والعلبة معاً.",
          },
          {
            label: "تنقطع باستمرار أو لا تقترن",
            cause:
              "غالباً مشكلة في الإقران أو البرنامج الثابت وليست عطلاً في القطع.",
            fix: "انسَ السماعات من إعدادات Bluetooth في iPhone وأعد ضبطها من العلبة. وإذا استمر الانقطاع يمكننا فحصها.",
          },
          {
            label: "البطارية تنفد أسرع بكثير من السابق",
            cause:
              "بطاريات AirPods تتآكل مع الوقت وهي مغلقة داخل السماعة، مما يجعل صيانتها صعبة.",
            fix: "أرسل لنا طرازك، وسنخبرك بوضوح هل الصيانة مجدية لسماعاتك.",
          },
        ],
        steps: [
          {
            title: "أرسل طرازك أولاً",
            body: "أرسل طراز AirPods أو السماعة الرأسية والمشكلة عبر واتساب قبل الحضور. في iPhone افتح الإعدادات > Bluetooth واضغط زر المعلومات بجانب سماعاتك لترى الطراز.",
          },
          {
            title: "أحضر كل القطع",
            body: "أحضر السماعتين وعلبة الشحن، أو السماعة الرأسية مع كابلها، لأن كثيراً من الأعطال يشمل أكثر من قطعة. يكشف التشخيص السبب ونشرح لك الخيارات.",
          },
          {
            title: "خدمة أو نصيحة صريحة",
            body: "إذا كان الإصلاح أو الصيانة مجدياً نشرحه أولاً ونتواصل معك قبل أي عمل إضافي. وإن لم يكن مجدياً نخبرك بذلك لتقرر خطوتك التالية.",
          },
        ],
        guide: [
          {
            heading: "ما يمكن إصلاحه وما لا يمكن في AirPods",
            body: [
              "تختلف سماعات AirPods في تصميمها كثيراً عن الهاتف. فالسماعات مغلقة ومثبتة باللاصق، وفي داخلها بطارية وسماعة صغيرتان جداً، لذلك يصعب فتحها دون ضرر. وهذا يعني أن بعض الأعطال، خاصة بطارية السماعة التي استُهلكت، قد لا يكون إصلاحها عملياً. ونفضّل أن نخبرك بذلك من البداية على أن نعدك بإصلاح غير واقعي.",
              "أعطال أخرى تبعث على التفاؤل أكثر. فكثير من شكاوى الصوت والإقران والشحن سببها الأوساخ أو البرنامج الثابت أو الإعدادات وليس قطعاً معطلة، وعلبة الشحن مصدر شائع للمشاكل، من منفذ مسدود إلى نقاط تلامس متسخة. يفصل التشخيص بين هذه الحالات، فتعرف هل تحتاج إلى صيانة أو تنظيف أو تعديل في الإعدادات، أم أن استبدال السماعة أو العلبة هو الخيار الأنسب.",
            ],
          },
          {
            heading: "جرّب هذه الخطوات أولاً",
            body: [
              "ابدأ بالتنظيف قبل أي شيء. استخدم عوداً قطنياً جافاً لشبكة السماعة، وقطعة قماش ناعمة وجافة وخالية من الوبر للسماعات والعلبة. لا تستخدم أدوات حادة ولا تضعها تحت الماء، وافحص منفذ الشحن في العلبة بحثاً عن الوبر. كثيراً ما تتحسن السماعات الخافتة أو التي لا تشحن بعد تنظيف دقيق، لذلك يستحق الأمر التجربة قبل مراسلتنا.",
              "بعدها أعد ضبط السماعات. ضع السماعتين في العلبة، وأغلق الغطاء وانتظر 30 ثانية. افتح الغطاء، وانتقل إلى الإعدادات > Bluetooth في iPhone، واضغط زر المعلومات بجانب سماعاتك واختر نسيان هذا الجهاز. ثم اضغط مع الاستمرار على زر الإعداد في خلف العلبة، في الطرازات التي تحتوي عليه، حتى يومض الضوء بالكهرماني ثم بالأبيض، وأعد الإقران.",
              "حافظ على تحديث iPhone، لأن تحديثات البرنامج الثابت لسماعات AirPods تُثبَّت تلقائياً أثناء شحنها قرب iPhone متصل بها. بعض طرازات AirPods مقاومة للعرق والماء، لكن لا شيء منها مضاد للماء. وإذا مرت سماعاتك بالغسالة فجففها تماماً قبل إعادتها إلى العلبة أو شحنها، ثم راسلنا إذا استمر الخلل.",
            ],
          },
          {
            heading: "AirPods Max وسماعات آبل الرأسية",
            body: [
              "السماعات الرأسية مثل AirPods Max فيها مساحة داخلية أكبر من السماعات الصغيرة، ولها وسائد أذن مغناطيسية قابلة للفك، ومنفذ شحن أسفل الأذن اليمنى. ومن الشكاوى الشائعة منفذ توقف عن الشحن، وانقطاع الصوت في جانب واحد، وأزرار تحكم لم تعد تستجيب عند الضغط أو التدوير.",
              "كما في AirPods، أرسل لنا الطراز وما يحدث أولاً. بعض أعطال السماعات الرأسية يتضح أنها إعدادات أو برنامج ثابت، وبعضها يحتاج إلى فحص أدق على طاولة العمل، وقليل منها لا يكون إصلاحه عملياً. بعد التشخيص نخبرك بما ينطبق على سماعتك ونشرح الخيارات قبل أي عمل.",
            ],
          },
        ],
        faq: [
          {
            q: "هل يمكنكم استبدال بطارية AirPods؟",
            a: "بطاريات AirPods مغلقة داخل السماعة، وكثيراً ما يكون استبدالها غير عملي. أرسل لنا طرازك وسنخبرك بصراحة بما هو ممكن لسماعاتك.",
          },
          {
            q: "كم تكلفة إصلاح AirPods في البحرين؟",
            a: "تعتمد على الطراز والعطل. أرسل طراز سماعاتك والمشكلة عبر واتساب لتحصل على عرض سعر.",
          },
          {
            q: "هل يمكن إصلاح سماعة واحدة فقط؟",
            a: "أخبرنا بالجانب المعطل وبطرازك. بعد التشخيص نوضح لك هل يمكن صيانة تلك السماعة أو ما الخيارات الأخرى المتاحة.",
          },
          {
            q: "هل تقدمون خدمة AirPods Max؟",
            a: "نعم، نفحص سماعات آبل الرأسية ومنها AirPods Max. أرسل لنا الطراز والعطل عبر واتساب لنخبرك بما تتوقعه.",
          },
          {
            q: "تعرضت سماعات AirPods للماء، ماذا أفعل؟",
            a: "امسحها واتركها خارج العلبة لتجف، ولا تشحنها حتى تجف تماماً. وإذا استمر الخلل فراسلنا، مع أننا لا نستطيع أن نعد بإنقاذ سماعات تضررت بالماء.",
          },
          {
            q: "أين أحضر سماعات AirPods؟",
            a: "إلى دانة مول في السيف، أو شارع المعارض في الحورة، أو شارع أم الحصم في المنامة. ننصحك بإرسال طرازك عبر واتساب أولاً.",
          },
        ],
        issue: "صيانة AirPods",
        device: "AirPods",
      },
    },
  },
];

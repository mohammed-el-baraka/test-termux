/* =========================================================
   Galaxy S24 Ultra — interactions + i18n (EN / FR / AR)
   ========================================================= */
(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* ignore */ } }
  };

  /* ---------------- Translations ---------------- */
  const I18N = {
    en: {
      "nav.overview": "Overview",
      "nav.ai": "Galaxy AI",
      "nav.camera": "Camera",
      "nav.performance": "Performance",
      "nav.design": "Design",
      "nav.specs": "Specs",
      "subnav.cta": "Tech Specs",
      "hero.title": "Galaxy AI<br />is here.",
      "hero.sub": "Titanium. 200MP. Built-in S Pen. The most epic Galaxy yet.",
      "hero.cta1": "Discover",
      "hero.cta2": "See all specs",
      "hl.title": "Get the highlights.",
      "hl.s1": "A <strong>200MP camera</strong> that turns night into day.",
      "hl.s2": "<strong>Circle to Search.</strong> Anything you see, instantly.",
      "hl.s3": "<strong>Built-in S Pen.</strong> Write, sketch, sign — precisely.",
      "hl.s4": "<strong>Titanium frame.</strong> Light. Strong. Iconic.",
      "hl.s5": "A flat <strong>6.8″ display</strong> with 2,600 nits peak.",
      "statement": "Titanium on the outside. Galaxy AI on the inside. A phone that sees, thinks and creates like nothing before it.",
      "cam.eyebrow": "Camera",
      "cam.title": "Zoom in.<br />Way in.",
      "cam.lead": "A <strong>200MP</strong> main sensor, a new <strong>50MP 5x optical</strong> telephoto and the AI-powered ProVisual Engine. From the moon to faces across the stadium — every detail, sharp.",
      "cam.s1": "Wide camera",
      "cam.s2": "Space Zoom",
      "cam.s3": "50MP optical zoom",
      "cam.s4": "Video recording",
      "ai.eyebrow": "Galaxy AI",
      "ai.title": "Your phone just got<br /><span class=\"ai-text\">a lot smarter.</span>",
      "ai.c1t": "Circle to Search with Google",
      "ai.c1d": "Circle, highlight or scribble on anything on your screen to search it — without switching apps.",
      "ai.c2t": "Live Translate",
      "ai.c2d": "Two-way, real-time voice translation of your calls.",
      "ai.c3t": "Generative Edit",
      "ai.c3d": "Move, remove or resize objects. AI fills in the rest.",
      "ai.c4t": "Note Assist",
      "ai.c4d": "Auto-format, summarize and translate your notes in a tap.",
      "ai.c5t": "Interpreter",
      "ai.c5d": "Split-screen conversations in another language — even offline.",
      "ai.c6t": "Chat Assist",
      "ai.c6d": "The right tone for every message, every time.",
      "perf.eyebrow": "Performance",
      "perf.title": "The fastest Galaxy.<br /><span class=\"gold-text\">Ever.</span>",
      "perf.lead": "Snapdragon® 8 Gen 3 for Galaxy powers on-device AI, ray-traced gaming and all-day battery — kept cool by a vapor chamber 1.9× larger.",
      "perf.s1": "Larger vapor chamber",
      "perf.s2": "mAh battery",
      "perf.s3": "Super Fast Charging",
      "perf.s4": "Years of OS updates",
      "spen.eyebrow": "S Pen",
      "spen.title": "The pen is<br />mightier.",
      "spen.lead": "Built right in. Sketch, take notes, sign documents and Circle to Search with pixel-perfect precision.",
      "disp.eyebrow": "Display",
      "disp.title": "Brilliant<br />in any light.",
      "disp.lead": "A flat 6.8″ QHD+ Dynamic AMOLED 2X with Corning® Gorilla® Armor cuts reflections by up to 75%. Up to 2,600 nits, 1–120Hz adaptive.",
      "col.eyebrow": "Design",
      "col.title": "Forged in titanium.<br />Four finishes.",
      "col.gray": "Titanium Gray",
      "col.black": "Titanium Black",
      "col.violet": "Titanium Violet",
      "col.yellow": "Titanium Yellow",
      "spec.title": "Tech specs.",
      "spec.display": "Display",
      "spec.displayV": "6.8″ QHD+ Dynamic AMOLED 2X, 1–120Hz, 2,600 nits peak, Gorilla® Armor",
      "spec.chip": "Processor",
      "spec.rear": "Rear cameras",
      "spec.rearV": "200MP wide · 50MP 5× telephoto · 10MP 3× telephoto · 12MP ultra-wide",
      "spec.front": "Front camera",
      "spec.mem": "Memory & storage",
      "spec.memV": "12GB RAM · 256GB / 512GB / 1TB",
      "spec.bat": "Battery",
      "spec.batV": "5,000mAh · 45W wired · wireless charging",
      "spec.dur": "Durability",
      "spec.durV": "Titanium frame · IP68 water & dust resistance",
      "spec.os": "Software",
      "spec.osV": "Android 14 · One UI 6.1 · 7 years of OS & security updates",
      "spec.size": "Size & weight",
      "spec.sizeV": "162.3 × 79 × 8.6 mm · 232 g",
      "final.title": "Epic,<br />just like that.",
      "final.cta": "Back to top",
      "footer.note": "Fan-made showcase. Not affiliated with Samsung. Galaxy, S Pen and Galaxy AI are trademarks of Samsung Electronics.",
      "footer.photos": "Photos:",
      "footer.render": "Product render © Samsung."
    },

    fr: {
      "nav.overview": "Aperçu",
      "nav.ai": "Galaxy AI",
      "nav.camera": "Appareil photo",
      "nav.performance": "Performances",
      "nav.design": "Design",
      "nav.specs": "Caractéristiques",
      "subnav.cta": "Fiche technique",
      "hero.title": "Galaxy AI<br />est là.",
      "hero.sub": "Titane. 200 MP. S Pen intégré. Le Galaxy le plus épique à ce jour.",
      "hero.cta1": "Découvrir",
      "hero.cta2": "Voir la fiche technique",
      "hl.title": "L’essentiel en un coup d’œil.",
      "hl.s1": "Un <strong>appareil photo 200 MP</strong> qui transforme la nuit en jour.",
      "hl.s2": "<strong>Entourer pour chercher.</strong> Tout ce que vous voyez, instantanément.",
      "hl.s3": "<strong>S Pen intégré.</strong> Écrivez, dessinez, signez — avec précision.",
      "hl.s4": "<strong>Cadre en titane.</strong> Léger. Robuste. Iconique.",
      "hl.s5": "Un <strong>écran plat de 6,8″</strong> jusqu’à 2 600 nits.",
      "statement": "Du titane à l’extérieur. Galaxy AI à l’intérieur. Un smartphone qui voit, pense et crée comme aucun autre avant lui.",
      "cam.eyebrow": "Appareil photo",
      "cam.title": "Zoomez.<br />Encore plus.",
      "cam.lead": "Un capteur principal de <strong>200 MP</strong>, un nouveau téléobjectif <strong>50 MP zoom optique 5x</strong> et le ProVisual Engine boosté à l’IA. De la Lune aux visages au fond du stade — chaque détail est net.",
      "cam.s1": "Grand-angle",
      "cam.s2": "Space Zoom",
      "cam.s3": "Zoom optique 50 MP",
      "cam.s4": "Enregistrement vidéo",
      "ai.eyebrow": "Galaxy AI",
      "ai.title": "Votre téléphone est devenu<br /><span class=\"ai-text\">bien plus intelligent.</span>",
      "ai.c1t": "Entourer pour chercher avec Google",
      "ai.c1d": "Entourez, surlignez ou griffonnez sur n’importe quel élément de l’écran pour le rechercher — sans changer d’app.",
      "ai.c2t": "Traduction en direct",
      "ai.c2d": "Traduction vocale bidirectionnelle de vos appels, en temps réel.",
      "ai.c3t": "Retouche générative",
      "ai.c3d": "Déplacez, supprimez ou redimensionnez des objets. L’IA complète le reste.",
      "ai.c4t": "Assistant de notes",
      "ai.c4d": "Mettez en forme, résumez et traduisez vos notes en un geste.",
      "ai.c5t": "Interprète",
      "ai.c5d": "Des conversations en écran partagé dans une autre langue — même hors ligne.",
      "ai.c6t": "Assistant de chat",
      "ai.c6d": "Le ton juste pour chaque message, à chaque fois.",
      "perf.eyebrow": "Performances",
      "perf.title": "Le Galaxy le plus rapide.<br /><span class=\"gold-text\">De tous les temps.</span>",
      "perf.lead": "Le Snapdragon® 8 Gen 3 for Galaxy propulse l’IA embarquée, les jeux en ray tracing et une autonomie d’une journée — refroidi par une chambre à vapeur 1,9× plus grande.",
      "perf.s1": "Chambre à vapeur plus grande",
      "perf.s2": "mAh de batterie",
      "perf.s3": "Charge super rapide",
      "perf.s4": "Ans de mises à jour",
      "spen.eyebrow": "S Pen",
      "spen.title": "La plume est<br />plus forte.",
      "spen.lead": "Intégré au téléphone. Dessinez, prenez des notes, signez des documents et entourez pour chercher avec une précision au pixel près.",
      "disp.eyebrow": "Écran",
      "disp.title": "Éblouissant<br />sous toutes les lumières.",
      "disp.lead": "Un écran plat Dynamic AMOLED 2X QHD+ de 6,8″ avec Corning® Gorilla® Armor qui réduit les reflets jusqu’à 75 %. Jusqu’à 2 600 nits, 1–120 Hz adaptatif.",
      "col.eyebrow": "Design",
      "col.title": "Forgé dans le titane.<br />Quatre finitions.",
      "col.gray": "Titane Gris",
      "col.black": "Titane Noir",
      "col.violet": "Titane Violet",
      "col.yellow": "Titane Jaune",
      "spec.title": "Fiche technique.",
      "spec.display": "Écran",
      "spec.displayV": "6,8″ QHD+ Dynamic AMOLED 2X, 1–120 Hz, 2 600 nits max, Gorilla® Armor",
      "spec.chip": "Processeur",
      "spec.rear": "Caméras arrière",
      "spec.rearV": "Grand-angle 200 MP · Téléobjectif 50 MP 5× · Téléobjectif 10 MP 3× · Ultra grand-angle 12 MP",
      "spec.front": "Caméra avant",
      "spec.mem": "Mémoire et stockage",
      "spec.memV": "12 Go de RAM · 256 Go / 512 Go / 1 To",
      "spec.bat": "Batterie",
      "spec.batV": "5 000 mAh · Charge filaire 45 W · Charge sans fil",
      "spec.dur": "Résistance",
      "spec.durV": "Cadre en titane · Étanchéité IP68 à l’eau et à la poussière",
      "spec.os": "Logiciel",
      "spec.osV": "Android 14 · One UI 6.1 · 7 ans de mises à jour système et sécurité",
      "spec.size": "Dimensions et poids",
      "spec.sizeV": "162,3 × 79 × 8,6 mm · 232 g",
      "final.title": "Épique,<br />tout simplement.",
      "final.cta": "Retour en haut",
      "footer.note": "Vitrine réalisée par un fan. Non affiliée à Samsung. Galaxy, S Pen et Galaxy AI sont des marques de Samsung Electronics.",
      "footer.photos": "Photos :",
      "footer.render": "Rendu produit © Samsung."
    },

    ar: {
      "nav.overview": "نظرة عامة",
      "nav.ai": "Galaxy AI",
      "nav.camera": "الكاميرا",
      "nav.performance": "الأداء",
      "nav.design": "التصميم",
      "nav.specs": "المواصفات",
      "subnav.cta": "المواصفات التقنية",
      "hero.title": "Galaxy AI<br />وصل.",
      "hero.sub": "تيتانيوم. ‎200 ميغابكسل. قلم S Pen مدمج. أروع هاتف Galaxy حتى الآن.",
      "hero.cta1": "اكتشف",
      "hero.cta2": "كل المواصفات",
      "hl.title": "أبرز المزايا.",
      "hl.s1": "<strong>كاميرا ‎200 ميغابكسل</strong> تحوّل الليل إلى نهار.",
      "hl.s2": "<strong>ارسم دائرة للبحث.</strong> ابحث عن أي شيء تراه، فورًا.",
      "hl.s3": "<strong>قلم S Pen مدمج.</strong> اكتب، ارسم، ووقّع — بدقة.",
      "hl.s4": "<strong>إطار من التيتانيوم.</strong> خفيف. متين. أيقوني.",
      "hl.s5": "<strong>شاشة مسطّحة ‎6.8 إنش</strong> بسطوع يصل إلى ‎2600 شمعة.",
      "statement": "تيتانيوم من الخارج. Galaxy AI من الداخل. هاتف يرى ويفكّر ويبدع كما لم يفعل أي هاتف من قبل.",
      "cam.eyebrow": "الكاميرا",
      "cam.title": "قرّب.<br />أكثر فأكثر.",
      "cam.lead": "مستشعر رئيسي بدقة <strong>‎200 ميغابكسل</strong>، وعدسة تقريب جديدة <strong>‎50 ميغابكسل بتقريب بصري 5x</strong>، ومحرّك ProVisual المدعوم بالذكاء الاصطناعي. من القمر إلى الوجوه في آخر الملعب — كل التفاصيل واضحة.",
      "cam.s1": "الكاميرا العريضة",
      "cam.s2": "تقريب Space Zoom",
      "cam.s3": "تقريب بصري ‎50 ميغابكسل",
      "cam.s4": "تسجيل الفيديو",
      "ai.eyebrow": "Galaxy AI",
      "ai.title": "هاتفك أصبح<br /><span class=\"ai-text\">أذكى بكثير.</span>",
      "ai.c1t": "ارسم دائرة للبحث مع Google",
      "ai.c1d": "ارسم دائرة أو ظلّل أو اكتب على أي شيء في شاشتك للبحث عنه — دون مغادرة التطبيق.",
      "ai.c2t": "الترجمة الفورية",
      "ai.c2d": "ترجمة صوتية فورية في الاتجاهين أثناء مكالماتك.",
      "ai.c3t": "التعديل التوليدي",
      "ai.c3d": "حرّك العناصر أو احذفها أو غيّر حجمها، والذكاء الاصطناعي يكمل الباقي.",
      "ai.c4t": "مساعد الملاحظات",
      "ai.c4d": "نسّق ملاحظاتك ولخّصها وترجمها بلمسة واحدة.",
      "ai.c5t": "المترجم الفوري",
      "ai.c5d": "محادثات بشاشة مقسومة بلغة أخرى — حتى دون اتصال بالإنترنت.",
      "ai.c6t": "مساعد الدردشة",
      "ai.c6d": "النبرة المناسبة لكل رسالة، في كل مرة.",
      "perf.eyebrow": "الأداء",
      "perf.title": "أسرع هاتف Galaxy.<br /><span class=\"gold-text\">على الإطلاق.</span>",
      "perf.lead": "معالج Snapdragon® 8 Gen 3 for Galaxy يشغّل الذكاء الاصطناعي على الجهاز، والألعاب بتقنية تتبّع الأشعة، وبطارية تدوم طوال اليوم — مع غرفة تبريد بخارية أكبر بـ‎1.9 مرة.",
      "perf.s1": "غرفة تبريد أكبر",
      "perf.s2": "ملي أمبير بطارية",
      "perf.s3": "شحن فائق السرعة",
      "perf.s4": "سنوات من التحديثات",
      "spen.eyebrow": "S Pen",
      "spen.title": "القلم<br />أقوى.",
      "spen.lead": "مدمج في الهاتف. ارسم، دوّن الملاحظات، وقّع المستندات، وابحث بالدائرة بدقة متناهية.",
      "disp.eyebrow": "الشاشة",
      "disp.title": "تألّق<br />في كل إضاءة.",
      "disp.lead": "شاشة مسطّحة ‎6.8 إنش Dynamic AMOLED 2X بدقة QHD+‎ مع زجاج Corning® Gorilla® Armor يقلّل الانعكاسات حتى ‎75%. سطوع يصل إلى ‎2600 شمعة ومعدّل تحديث متكيّف ‎1–120 هرتز.",
      "col.eyebrow": "التصميم",
      "col.title": "مصنوع من التيتانيوم.<br />بأربعة ألوان.",
      "col.gray": "تيتانيوم رمادي",
      "col.black": "تيتانيوم أسود",
      "col.violet": "تيتانيوم بنفسجي",
      "col.yellow": "تيتانيوم أصفر",
      "spec.title": "المواصفات التقنية.",
      "spec.display": "الشاشة",
      "spec.displayV": "‎6.8 إنش QHD+‎ Dynamic AMOLED 2X، ‏1–120 هرتز، سطوع ‎2600 شمعة، Gorilla® Armor",
      "spec.chip": "المعالج",
      "spec.rear": "الكاميرات الخلفية",
      "spec.rearV": "عريضة ‎200 ميغابكسل · تقريب 5× ‏50 ميغابكسل · تقريب 3× ‏10 ميغابكسل · فائقة الاتساع 12 ميغابكسل",
      "spec.front": "الكاميرا الأمامية",
      "spec.mem": "الذاكرة والتخزين",
      "spec.memV": "‎12 غيغابايت رام · 256 غيغابايت / 512 غيغابايت / 1 تيرابايت",
      "spec.bat": "البطارية",
      "spec.batV": "‎5000 ملي أمبير · شحن سلكي 45 واط · شحن لاسلكي",
      "spec.dur": "المتانة",
      "spec.durV": "إطار تيتانيوم · مقاومة للماء والغبار IP68",
      "spec.os": "البرمجيات",
      "spec.osV": "Android 14 · One UI 6.1 · سبع سنوات من تحديثات النظام والأمان",
      "spec.size": "الأبعاد والوزن",
      "spec.sizeV": "‎162.3 × 79 × 8.6 مم · 232 غرام",
      "final.title": "مذهل،<br />بكل بساطة.",
      "final.cta": "العودة للأعلى",
      "footer.note": "موقع عرض من إنشاء أحد المعجبين، غير تابع لشركة Samsung. ‏Galaxy و S Pen و Galaxy AI علامات تجارية لشركة Samsung Electronics.",
      "footer.photos": "الصور:",
      "footer.render": "صورة المنتج © Samsung."
    }
  };

  const TRANSLATE_WORDS = ["Hello", "Bonjour", "مرحبا", "Hola", "Ciao", "こんにちは", "Hallo", "안녕하세요"];
  const LOCALES = { en: "en-US", fr: "fr-FR", ar: "ar" };

  let currentLang = "en";

  /* ---------------- Language ---------------- */
  function detectLang() {
    const saved = store.get("s24u-lang");
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : "en";
  }

  function applyLang(lang, animate) {
    const dict = I18N[lang] || I18N.en;
    const run = () => {
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const v = dict[el.dataset.i18n];
        if (v != null) el.textContent = v;
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const v = dict[el.dataset.i18nHtml];
        if (v != null) el.innerHTML = v;
      });

      document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === lang);
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      });

      // keep active color name translated
      const activeSw = document.querySelector(".sw.active");
      if (activeSw) setColorName(activeSw.dataset.color);

      splitStatement();
      updateClock();
      buildDots();
      resetCarouselPosition();
      onScroll();
    };

    if (animate && !reduceMotion) {
      document.body.classList.add("lang-switching");
      setTimeout(() => {
        run();
        requestAnimationFrame(() => document.body.classList.remove("lang-switching"));
      }, 180);
    } else {
      run();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;
      store.set("s24u-lang", lang);
      applyLang(lang, true);
    });
  });

  /* ---------------- Mobile menu ---------------- */
  const burger = document.getElementById("burger");
  const links = document.getElementById("gnav-links");
  const closeMenu = () => {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMenu(); });

  /* ---------------- Lock-screen clock ---------------- */
  function updateClock() {
    const now = new Date();
    const loc = LOCALES[currentLang];
    const t = document.getElementById("lock-time");
    const d = document.getElementById("lock-date");
    if (t) t.textContent = now.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false });
    if (d) d.textContent = now.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" });
  }
  setInterval(updateClock, 15000);

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        if (e.target.matches("[data-count]")) countUp(e.target);
        io.unobserve(e.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------------- Count-up numbers ---------------- */
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- Statement word-lighting ---------------- */
  const statementEl = document.getElementById("statement-text");
  let words = [];
  function splitStatement() {
    if (!statementEl) return;
    const text = statementEl.textContent.trim();
    statementEl.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
    words = Array.from(statementEl.querySelectorAll(".w"));
  }

  /* ---------------- Scroll-driven effects ---------------- */
  const heroPhone = document.getElementById("hero-phone");
  const camSection = document.getElementById("camera");
  const camImg = document.getElementById("cam-img");
  const zoomNum = document.getElementById("zoom-num");
  const ZOOM_STOPS = [1, 2, 3, 5, 10, 30, 100];

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight;

      // Hero phone parallax
      if (heroPhone && !reduceMotion) {
        const y = Math.min(window.scrollY, vh);
        heroPhone.style.transform = `translateY(${y * -0.12}px) scale(${1 + y * 0.00025})`;
      }

      // Statement words
      if (words.length && statementEl) {
        const r = statementEl.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
        const lit = Math.round(p * words.length);
        for (let i = 0; i < words.length; i++) words[i].classList.toggle("lit", i < lit);
      }

      // Camera zoom
      if (camSection && camImg) {
        const r = camSection.getBoundingClientRect();
        const total = r.height - vh;
        const p = clamp(-r.top / total, 0, 1);
        if (!reduceMotion) camImg.style.transform = `scale(${1 + p * 2.2})`;
        // logarithmic 1x → 100x
        const z = Math.pow(100, p);
        let shown = ZOOM_STOPS[0];
        for (const s of ZOOM_STOPS) if (z >= s * 0.92) shown = s;
        if (zoomNum && zoomNum.textContent !== String(shown)) zoomNum.textContent = shown;
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------------- Highlights carousel ---------------- */
  const track = document.getElementById("track");
  const slides = Array.from(track.querySelectorAll(".slide"));
  const dotsWrap = document.getElementById("dots");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  let activeIdx = 0;

  function buildDots() {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.className = "dot" + (i === activeIdx ? " active" : "");
      b.setAttribute("aria-label", `Slide ${i + 1}`);
      b.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(b);
    });
  }

  function slideStep() {
    if (slides.length < 2) return track.clientWidth;
    return Math.abs(slides[1].offsetLeft - slides[0].offsetLeft);
  }

  function goTo(i) {
    i = clamp(i, 0, slides.length - 1);
    const sign = document.documentElement.dir === "rtl" ? -1 : 1;
    track.scrollTo({ left: sign * i * slideStep(), behavior: reduceMotion ? "auto" : "smooth" });
  }

  function updateActive() {
    const idx = clamp(Math.round(Math.abs(track.scrollLeft) / slideStep()), 0, slides.length - 1);
    activeIdx = idx;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle("active", i === idx));
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === slides.length - 1;
  }

  function resetCarouselPosition() {
    activeIdx = 0;
    track.scrollLeft = 0;
    updateActive();
  }

  let scrollT;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(scrollT);
    scrollT = requestAnimationFrame(updateActive);
  }, { passive: true });
  prevBtn.addEventListener("click", () => goTo(activeIdx - 1));
  nextBtn.addEventListener("click", () => goTo(activeIdx + 1));

  /* ---------------- Live Translate demo ---------------- */
  const tw = document.getElementById("translate-word");
  let twIdx = 0;
  if (tw && !reduceMotion) {
    setInterval(() => {
      tw.classList.add("out");
      setTimeout(() => {
        twIdx = (twIdx + 1) % TRANSLATE_WORDS.length;
        tw.textContent = TRANSLATE_WORDS[twIdx];
        tw.classList.remove("out");
      }, 450);
    }, 1900);
  }

  /* ---------------- Color picker ---------------- */
  const stage = document.querySelector(".color-stage");
  const colorName = document.getElementById("color-name");
  function setColorName(color) {
    const key = "col." + color;
    colorName.dataset.i18n = key;
    colorName.textContent = (I18N[currentLang] || I18N.en)[key];
  }
  document.querySelectorAll(".sw").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".sw").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      stage.dataset.color = sw.dataset.color;
      stage.classList.add("bump");
      setTimeout(() => stage.classList.remove("bump"), 250);
      setColorName(sw.dataset.color);
    });
  });

  /* ---------------- Init ---------------- */
  applyLang(detectLang(), false);
})();

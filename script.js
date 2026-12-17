const TRANSLATIONS = {
  ru: {
    "meta.title": "PJK — Nocta Anye · 暗夜",
    "meta.desc":
      "PJK — визуальная новелла в разработке от Nocta Anye (暗夜). Единая кодовая база для ПК и Android, авторский звук, кастомные шейдеры и интерактивные механики.",
    skip: "Перейти к содержимому",
    "nav.aria": "Основная навигация",
    "nav.about": "О проекте",
    "nav.features": "Особенности",
    "lang.aria": "Выбор языка",
    "hero.badge": "В разработке · ПК и Android",
    "hero.eyebrow": "Визуальная новелла · Ren'Py 8",
    "hero.lead":
      "Авторская история на стыке атмосферного повествования и интерактивных систем. Единая кодовая база под десктоп и мобильные устройства, выверенный звук и кастомный движок без единого спойлера.",
    "hero.cta": "Узнать о проекте",
    "hero.by": "от",
    "metrics.aria": "Масштаб проекта",
    "about.kicker": "01 / О проекте",
    "about.summary":
      "PJK создаётся как цельный кроссплатформенный проект: сценарий, оригинальная звуковая среда и нестандартные игровые механики собираются в единую систему с вниманием к деталям интерфейса на каждом экране.",
    "metrics.lines": "Строк сценария и логики",
    "metrics.audio": "Мастерированных аудиоассетов",
    "metrics.achievements": "Сюжетных и скрытых достижений",
    "metrics.platforms": "Целевые платформы: ПК и Android",
    "features.kicker": "02 / Архитектура и фичи",
    "features.title": "Техническая сторона новеллы",
    "features.subtitle":
      "Всё, что формирует ритм и тактильность PJK — без раскрытия сюжета, персонажей и развилок.",
    "f1.title": "Единая кодовая база под ПК и Android",
    "f1.desc":
      "Альбомный интерфейс 1920×1080 адаптирован как под мышь и клавиатуру, так и под сенсорное управление. Шейдеры оптимизированы под OpenGL ES, а графика интерфейса синхронизируется между десктопным и мобильным билдами.",
    "f2.title": "Единый звуковой пайплайн",
    "f2.desc":
      "Более сотни звуковых эффектов, бесшовных эмбиентов и музыкальных тем сведены по единому стандарту громкости для ровной и глубокой звуковой сцены.",
    "f3.title": "Интерактивные механики и шейдеры",
    "f3.desc":
      "Помимо классического чтения, в новеллу вплетены 2D-физика, нестандартные мини-игры, динамические текстовые эффекты, визуальные трансформации интерфейса и управление откатом времени.",
    "f4.title": "Встроенная система достижений",
    "f4.desc":
      "Собственная система оверлей-уведомлений с очередью тостов, отдельной звуковой дорожкой, историей открытий с отметками времени и экраном прогресса.",
    "f5.title": "Асинхронный Discord Rich Presence",
    "f5.desc":
      "Нативная интеграция на базе IPC без сторонних зависимостей: работает в фоновом потоке на ПК, динамически отражает текущий этап и полностью изолирована от мобильной сборки.",
    "f6.tag": "АКТИВНАЯ ФАЗА",
    "f6.title": "Текущий фокус разработки",
    "f6.desc":
      "Каркас сценария, звуковая архитектура, встроенные инструменты плейтеста и ключевые системы уже работают. Сейчас фокус смещён на замену временных фонов и спрайтов финальным артом, полировку баланса и подготовку тестовой Android-сборки.",
  },
  en: {
    "meta.title": "PJK — Nocta Anye · 暗夜",
    "meta.desc":
      "PJK — a visual novel in development by Nocta Anye (暗夜). Unified PC and Android codebase, mastered audio pipeline, custom shaders, and interactive mechanics.",
    skip: "Skip to content",
    "nav.aria": "Primary navigation",
    "nav.about": "About",
    "nav.features": "Features",
    "lang.aria": "Language selector",
    "hero.badge": "In Development · PC & Android",
    "hero.eyebrow": "Visual Novel · Ren'Py 8",
    "hero.lead":
      "An original story at the intersection of atmospheric narrative and interactive systems. One unified codebase for desktop and mobile, mastered audio, and custom engine work — zero spoilers.",
    "hero.cta": "Explore the build",
    "hero.by": "by",
    "metrics.aria": "Project scale",
    "about.kicker": "01 / Overview",
    "about.summary":
      "PJK is engineered as a cohesive cross-platform experience: narrative scripting, tailored sound design, and custom gameplay mechanics woven into a responsive interface crafted for every screen.",
    "metrics.lines": "Lines of script and logic",
    "metrics.audio": "Mastered audio assets",
    "metrics.achievements": "Story & hidden achievements",
    "metrics.platforms": "Target platforms: PC & Android",
    "features.kicker": "02 / Engine & Craft",
    "features.title": "Under the hood of PJK",
    "features.subtitle":
      "Everything shaping the pacing and tactile feel of the novel — without spoiling plot, characters, or branches.",
    "f1.title": "Unified PC & Android Codebase",
    "f1.desc":
      "Built on a 1920×1080 landscape layout tuned for both mouse/keyboard and touch gestures. Custom shaders target OpenGL ES compatibility, while GUI assets stay synchronized across desktop and mobile builds.",
    "f2.title": "Unified Audio Pipeline",
    "f2.desc":
      "Over a hundred sound effects, seamless ambients, and music tracks normalized to consistent loudness targets for a balanced, immersive soundstage.",
    "f3.title": "Interactive Mechanics & Shaders",
    "f3.desc":
      "Beyond standard reading, the novel weaves in 2D physics interactions, custom mini-games, kinetic text shaders, UI transformations, and deliberate rollback control.",
    "f4.title": "Built-In Achievement System",
    "f4.desc":
      "A custom overlay engine with queued animated toasts, a dedicated audio channel, timestamped unlock history, and a structured progress screen.",
    "f5.title": "Async Discord Rich Presence",
    "f5.desc":
      "Zero-dependency native IPC integration running on a background thread on desktop, reflecting progress dynamically while remaining isolated from mobile builds.",
    "f6.tag": "ACTIVE STAGE",
    "f6.title": "Current Development Focus",
    "f6.desc":
      "Core narrative scaffolding, sound architecture, in-game playtest tooling, and primary systems are in place. Focus is now on replacing placeholders with final art, tuning balance, and preparing the Android test build.",
  },
};

const STORAGE_KEY = "noctaanye_lang";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyLanguage(lang, animate = false) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;

  const commit = () => {
    document.documentElement.lang = lang;
    document.title = dict["meta.title"];

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict["meta.desc"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  if (animate && !prefersReducedMotion) {
    document.body.classList.add("is-switching");
    window.setTimeout(() => {
      commit();
      document.body.classList.remove("is-switching");
    }, 110);
  } else {
    commit();
  }

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function initLanguageSwitcher() {
  let initial = "ru";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ru" || saved === "en") {
      initial = saved;
    }
  } catch {
    // Keep default "ru"
  }

  applyLanguage(initial, false);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.langBtn;
      if (target && target !== document.documentElement.lang) {
        applyLanguage(target, true);
      }
    });
  });
}

function initHeaderElevation() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initCardSpotlights() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

function formatMetric(value, formatMode, suffix) {
  const base =
    formatMode === "space"
      ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")
      : String(value);
  return `${base}${suffix || ""}`;
}

function animateMetric(el) {
  if (el.dataset.counted === "true") return;
  el.dataset.counted = "true";

  const target = Number(el.dataset.countTarget);
  const suffix = el.dataset.countSuffix || "";
  const formatMode = el.dataset.format || "";
  if (!Number.isFinite(target) || prefersReducedMotion) {
    el.textContent = formatMetric(target, formatMode, suffix);
    return;
  }

  const duration = target > 100 ? 1100 : 750;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = formatMetric(current, formatMode, suffix);
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

function initScrollReveals() {
  const revealNodes = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.delay || 0);
        window.setTimeout(() => {
          el.classList.add("is-visible");
          const metricValue = el.querySelector("[data-count-target]");
          if (metricValue) animateMetric(metricValue);
        }, delay);
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function initTwilightCanvas() {
  const canvas = document.getElementById("twilight-canvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = 0;

  const createParticles = () => {
    const count = Math.min(48, Math.max(20, Math.floor((width * height) / 36000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.06 - Math.random() * 0.16,
      alpha: 0.15 + Math.random() * 0.45,
      twinkleSpeed: 0.006 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
    }));
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += p.twinkleSpeed;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const glow = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(216, 198, 255, ${glow.toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  };

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(render);
    }
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  rafId = requestAnimationFrame(render);
}

initLanguageSwitcher();
initHeaderElevation();
initCardSpotlights();
initScrollReveals();
initTwilightCanvas();

// Данные хода разработки, метрик, вех и релиза v1.1 сайта noctaanye.xyz (RU + EN).
// Обновляйте этот файл при синхронизации с новеллой PJK (`tools/sync_index.py --json --no-write`).

export const RELEASE_CONFIG = {
  version: "1.1",
  tag: "v1.1",
  repo: "MrMostliker/noctaanye.xyz",
  unlockAtIso: "2027-01-01T00:00:00+02:00",
  apiUrl: "https://api.github.com/repos/MrMostliker/noctaanye.xyz/releases/tags/v1.1",
  releasePageUrl: "https://github.com/MrMostliker/noctaanye.xyz/releases/tag/v1.1",
  windows: {
    filename: "PJK-1.1-win.zip",
    sizeRu: "150 МБ · .zip",
    sizeEn: "150 MB · .zip",
    sha256: "0D30718F39ECFD511D58EC455C75FE5DF5EAE24BE52E2F02D90EFC386FE903A6",
    url: "https://github.com/MrMostliker/noctaanye.xyz/releases/download/v1.1/PJK-1.1-win.zip",
  },
  android: {
    filename: "PJK-1.1-android.apk",
    sizeRu: "175 МБ · .apk",
    sizeEn: "175 MB · .apk",
    sha256: "E8831E817A86795F6BD2829010E2A1E11715C9406D7065B4532C5E850049E214",
    url: "https://github.com/MrMostliker/noctaanye.xyz/releases/download/v1.1/PJK-1.1-android.apk",
  },
};

export const SITE_PROGRESS = {
  meta: {
    ru: {
      desc: "PJK v1.1 — визуальная новелла от Nocta Anye (暗夜). От завода в Венгрии до крестового похода по Коцубынии: 23 500+ строк, 11 концовок, 18 достижений, Windows и Android. Релиз 01.01.2027.",
    },
    en: {
      desc: "PJK v1.1 — a visual novel by Nocta Anye (暗夜). From a Hungarian factory press to a crusade across Kotsyk: 23,500+ lines, 11 endings, 18 achievements, Windows & Android. Release Jan 1, 2027.",
    },
  },
  audioCardDesc: {
    ru: "28 музыкальных тем и титров, 17 бесшовных crossfade-эмбиентов и 98 SFX (145 файлов) сведены по стандарту громкости, чтобы диалоги, пуши и ночные сцены звучали ровно.",
    en: "28 music & credits tracks, 17 seamless crossfade ambients, and 98 SFX (145 files) mastered to consistent LUFS targets so dialogue, pings, and night scenes stay balanced.",
  },
  playtestBanner: {
    ru: "Финальная версия v1.1 полностью проверена на Windows (все 11 концовок и развилки) и Android. Публичная загрузка откроется 1 января 2027 в 00:00 (Киев / UTC+2).",
    en: "Final v1.1 build is fully verified on Windows (all 11 endings & branches) and Android. Public downloads unlock on January 1, 2027 at 00:00 (Kyiv / UTC+2).",
  },
  metrics: [
    {
      id: "m1",
      target: 23500,
      suffix: "+",
      format: "space",
      delay: 40,
      ru: "Строк сценария и кода (33 .rpy)",
      en: "Lines of script & logic (33 .rpy files)",
    },
    {
      id: "m2",
      target: 145,
      suffix: "",
      format: "plain",
      delay: 100,
      ru: "Сведённых аудиофайлов (-16 / -20 / -24 LUFS)",
      en: "Mastered audio files (-16 / -20 / -24 LUFS)",
    },
    {
      id: "m3",
      target: 11,
      suffix: "",
      format: "plain",
      delay: 160,
      ru: "Концовок и 18 достижений (4 скрытых)",
      en: "Endings & 18 achievements (4 secret)",
    },
    {
      id: "m4",
      target: 2,
      suffix: "",
      format: "plain",
      delay: 220,
      ru: "Готовые сборки: Windows и Android",
      en: "Release builds ready: Windows & Android",
    },
  ],
  bars: [
    {
      id: "p1",
      pct: 100,
      ru: "Сценарий и ветвление (11 концовок, 23 500+ строк, ~32 200 слов)",
      en: "Script & branching (11 endings, 23,500+ lines, ~32,200 words)",
    },
    {
      id: "p2",
      pct: 100,
      ru: "Звуковой пайплайн и сведение (145 файлов, бесшовные циклы, LUFS)",
      en: "Audio pipeline & mastering (145 files, seamless loops, LUFS)",
    },
    {
      id: "p3",
      pct: 100,
      ru: "Системы, динамическое меню, мини-игры, титры и UI (ПК + Mobile)",
      en: "Systems, dynamic menu, mini-games, credits & UI (PC + Mobile)",
    },
    {
      id: "p4",
      pct: 100,
      ru: "Финальная графика (84 фона, 14 CG, 40 спрайтов + 7 NPC)",
      en: "Final artwork (84 BGs, 14 CGs, 40 sprites + 7 NPCs)",
    },
    {
      id: "p5",
      pct: 100,
      ru: "Релизные сборки v1.1 (Windows ZIP и Android APK проверены)",
      en: "Release builds v1.1 (Windows ZIP & Android APK verified)",
    },
  ],
  devlog: [
    {
      id: "d1",
      tag: "RELEASE",
      titleRu: "Финальный релиз v1.1 готов — открытие 01.01.2027 в 00:00",
      titleEn: "Final v1.1 release ready — unlocks Jan 1, 2027 at 00:00",
      descRu: "Проверены все 11 концовок, развилки, мини-игры и экраны меню на Windows-билде 1.1 и реальном Android-устройстве. Автопубликация в новогоднюю ночь.",
      descEn: "All 11 endings, branches, mini-games, and menu screens verified on Windows v1.1 and a real Android device. Auto-publishes on New Year's night.",
    },
    {
      id: "d2",
      tag: "ART",
      titleRu: "84 фона, 14 CG (KS V1), все 40 спрайтов персонажей и 7 NPC",
      titleEn: "84 BGs, 14 CGs (KS V1), all 40 character sprites & 7 NPCs",
      descRu: "Закрыты все фоны (включая ночные дороги и финальную локацию), обновлены спрайты NPC и персонажей в едином стиле.",
      descEn: "All backgrounds complete (including night roads and the final location) alongside updated NPC and character sprites in a unified style.",
    },
    {
      id: "d3",
      tag: "UI / UX",
      titleRu: "Динамическое главное меню (13 тем) и титры в стиле Marvel",
      titleEn: "Dynamic main menu (13 unlockable themes) & Marvel-style credits",
      descRu: "Стартовое интро, Title Screen с параллаксом, пасхалка «Классическое меню» и 11 синхронизированных тем титров.",
      descEn: "Intro sequence, parallax Title Screen, 'Classic Menu' easter egg, and 11 synced credits themes.",
    },
    {
      id: "d4",
      tag: "AUDIO",
      titleRu: "145 сведённых аудиофайлов и бесшовные crossfade-циклы",
      titleEn: "145 mastered audio files & seamless crossfade loops",
      descRu: "28 музыкальных тем, 17 бесшовных эмбиентов и 98 SFX (включая финальные эффекты переходов и тем сцен).",
      descEn: "28 music & credits tracks, 17 seamless ambients, and 98 SFX including final scene cues and transitions.",
    },
    {
      id: "d5",
      tag: "SYSTEMS",
      titleRu: "Мини-игры 60 FPS GLES, Discord RPC и защита от случайного отката",
      titleEn: "60 FPS GLES mini-games, Discord RPC & pre-choice autosave",
      descRu: "Полная упаковка ресурсов в .rpa, чистый релиз без dev-меню, адаптивные иконки Android и пережатые видео спецрежимов.",
      descEn: "Clean .rpa-packaged release without dev tools, adaptive Android icons, and lightweight special-mode video loops.",
    },
  ],
};

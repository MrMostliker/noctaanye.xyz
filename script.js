import { SITE_PROGRESS, RELEASE_CONFIG } from "./progress-data.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  lang: "ru",
  activeChannel: "top",
  castFilter: "all",
  selectedCastId: "vlad",
  selectedEmotionIndex: 0,
  platformPreview: "pc",
  besShaderActive: true,
  zFilterActive: false,
  moonClicks: 0,
  secrets: loadSecrets(),
  trackIndex: 0,
  isPlaying: false,
};

const I18N = {
  ru: {
    "meta.title": "PJK — Nocta Anye · 暗夜",
    "meta.desc": SITE_PROGRESS.meta.ru.desc,
    skip: "Перейти к содержимому",
    "brand.moonAria": "Ночной знак Nocta Anye",
    "nav.aria": "Основная навигация",
    "nav.story": "История",
    "nav.cast": "Компания",
    "nav.features": "Системы",
    "nav.progress": "Прогресс",
    "nav.download": "Скачать",
    "nav.playtest": "Плейтест",
    "nav.audio": "Звуковая комната",
    "nav.toggleAria": "Открыть меню",
    "lang.aria": "Выбор языка",
    "audio.headerAria": "Включить или поставить на паузу музыку",
    "audio.headerLabel": "Звук",
    "audio.headerPlaying": "Играет",
    "hero.badge": "Релиз v1.1 · 01.01.2027",
    "hero.badgeLive": "Релиз v1.1 доступен · ПК и Android",
    "hero.eyebrow": "ВИЗУАЛЬНАЯ НОВЕЛЛА · REN'PY 8.5 · КОЦЫК & ЧЕРНИГОВ",
    "hero.tagline": "От сломанного станка в Венгрии до крестового похода по Коцубынии",
    "hero.lead": "История компании из Коцыка на стыке атмосферного slice-of-life, суржика, абсурда и внезапной тревоги. Сделана в шутку для друзей — но на серьёзном кроссплатформенном движке и без единого спойлера.",
    "hero.ctaPrimary": "Завязка и мир",
    "hero.ctaDownload": "Скачать v1.1",
    "hero.ctaAudio": "Слушать тему",
    "hero.ctaAudioPause": "Пауза темы",
    "hero.by": "от",
    "hero.crestAria": "Герб PJK",
    "hero.chip1": "Абсурд",
    "hero.chip2": "Slice of Life",
    "hero.chip3": "Хоррор?",
    "hero.chip4": "11 концовок",
    "hero.ping": '<span class="discord-mention">@everyone</span> кто идёт крестовым походом по коцубынии?',
    "story.eyebrow": "01 / ЗАВЯЗКА И МИР",
    "story.title": "Обычный вторник, один Snickers и дорога в Коцык",
    "story.subtitle": "Всё начинается как бытовая драмеди без перспектив, а дальше ветвится между ностальгией, локальными мемами, трагедией и комедией.",
    "story.s1.tag": "Завод в Венгрии",
    "story.s1.title": "Роковой батончик у станка",
    "story.s1.desc": "Влад батрачит в венгерской глубинке, пока коллега не угощает его тем самым Snickers. Дикая аллергия на арахис, сорванный аварийный рычаг, космический штраф — и статус персоны нон грата в ЕС.",
    "story.s2.tag": "Фура и Discord",
    "story.s2.title": "Побег домой и ночной пинг",
    "story.s2.desc": "Обратная дорога через границу без денег и плана на жизнь. В самый пустой момент телефон взрывается уведомлением из голосовых каналов — тех самых, с кем знаком только по микрофону.",
    "story.s3.tag": "Михайло-Коцюбинское",
    "story.s3.title": "Остановка у SPAR в Коцыке",
    "story.s3.desc": "Хрущёвки, маршрутка, пригород Чернигова и первые встречи вживую. Два голосовых канала зовут к себе — и от одного клика зависит, чем обернётся эта ночь.",
    "fork.kicker": "РАЗВИЛКА В DISCORD",
    "fork.title": "Выбери голосовой канал",
    "fork.tabsAria": "Каналы Discord",
    "fork.top.tab": "Дрочильня короля",
    "fork.bottom.tab": "Гоблинская пещера",
    "fork.membersLabel": "Участники канала",
    "fork.goCast": "Смотреть досье канала ↓",
    "cast.eyebrow": "02 / КОМПАНИЯ",
    "cast.title": "Те, кого ты раньше слышал только в Discord",
    "cast.subtitle": "Бесспойлерные досье ключевых лиц с готовыми игровыми спрайтами. У некоторых образ ещё дорисовывается — но характеры давно вписаны в код.",
    "cast.filterAria": "Фильтр персонажей",
    "cast.filter.all": "Все",
    "cast.filter.top": "Верхний канал",
    "cast.filter.bottom": "Нижний канал",
    "cast.filter.other": "По пути",
    "features.eyebrow": "03 / СИСТЕМЫ И «ПОД КАПОТОМ»",
    "features.title": "Серьёзный движок для несерьёзных приключений",
    "features.subtitle": "За самоиронией и мемами скрыта полноценная техническая база: пробуй интерактивные элементы прямо в карточках.",
    "f1.title": "Единая кодовая база под ПК и Android",
    "f1.desc": 'Альбомный интерфейс 1920×1080 сразу проектируется под два билда: мышь и горячие клавиши на ПК, крупные сенсорные зоны и адаптивная вёрстка variant "small" на Android, плюс GLES-совместимые шейдеры.',
    "f1.pcSpec": "1920×1080 · Горячие клавиши F9/F10 · Нативный Discord IPC активен",
    "f1.mobileSpec": "variant 'small' · Тач-кнопки от 60–75 px · GLES-шейдеры · IPC изолирован",
    "f2.title": "Единый звуковой пайплайн",
    "f2.desc": SITE_PROGRESS.audioCardDesc.ru,
    "f2.cta": "Послушать в Sound Deck",
    "f3.title": "Механики, шейдеры и мини-игры",
    "f3.desc": "2D-физика, три неожиданные мини-игры внутри сюжета, динамические эффекты текста и встряска интерфейса — всё без спойлеров заранее.",
    "f3.shaderBtn": "Шейдер {bes}",
    "f3.quotePre": "Кличка пса:",
    "f3.besWord": "БЕС",
    "f4.title": "Достижения в стиле Steam",
    "f4.desc": "Собственный оверлей с очередью тостов, бликом, отдельным звуковым каналом и отметками времени: 14 открытых и 4 секретных ачивки.",
    "f4.cta": "Запустить пример тоста",
    "f5.title": "Асинхронный Discord Rich Presence",
    "f5.desc": "Нативный IPC в фоновом потоке без сторонних библиотек: 22 динамических статуса по этапам сюжета на ПК и полная изоляция на Android.",
    "f5.rpcDetail": "Выбирает канал в Discord",
    "f5.rpcTime": "Прошло 00:42",
    "f6.title": "Скрытые спецрежимы для самых стойких",
    "f6.desc": "В настройках спрятана пара абсурдных переключателей для тех, кому мало обычного чтения и хочется перегрузить концентрацию на 200%.",
    "f6.btn": "Тест «Секретного фильтра»",
    "f6.btnOff": "Вернуть нормальный текст",
    "f6.sample": "«Кто идёт крестовым походом по Коцубынии?»",
    "audio.eyebrow": "04 / ЗВУКОВАЯ КОМНАТА",
    "audio.title": "Ночная аудиодека",
    "audio.subtitle": "Отобранные треки без авторских прав · сведены под игровой баланс громкости, чтобы держать нужное настроение ночью.",
    "audio.nowPlaying": "СЕЙЧАС В ДЕКЕ",
    "audio.prevAria": "Предыдущий трек",
    "audio.playAria": "Воспроизвести или пауза",
    "audio.nextAria": "Следующий трек",
    "audio.seekAria": "Перемотка трека",
    "audio.muteAria": "Выключить или включить звук",
    "audio.volAria": "Громкость",
    "audio.errMsg": "Не удалось воспроизвести трек. Проверь звук в браузере.",
    "progress.eyebrow": "05 / ПРОГРЕСС И ДЕВЛОГ",
    "progress.title": "Живой статус разработки",
    "progress.subtitle": "Реальная картина по ключевым модулям: что уже работает в сборках, а что сейчас дорисовывается.",
    "progress.barsTitle": "Готовность по направлениям",
    "progress.devlogTitle": "Последние вехи",
    "download.eyebrow": "06 / РЕЛИЗ v1.1 · ЗАГРУЗКА",
    "download.title": "Скачать PJK v1.1",
    "download.subtitle": "Полная версия для Windows и Android с прямой загрузкой с GitHub Releases и проверкой целостности SHA-256.",
    "download.countdownLabel": "Открытие загрузки: 1 января 2027, 00:00 (Киев / UTC+2)",
    "download.countdownLive": "Релиз v1.1 открыт — приятного прохождения!",
    "download.countdownPublishing": "Наступило время релиза — завершаем автопубликацию…",
    "download.days": "дней",
    "download.hours": "часов",
    "download.minutes": "минут",
    "download.seconds": "секунд",
    "download.lockedNote": "Архивы уже загружены в закрытый черновик и откроются автоматически в новогоднюю ночь — кнопки активируются сами без перезагрузки страницы.",
    "download.publishingNote": "GitHub Actions уже снимает статус черновика (обычно это занимает до 15 минут). Проверяем доступность каждые 30 секунд.",
    "download.liveNote": "Оба билда доступны напрямую с CDN GitHub Releases. Если нужно — сверь SHA-256 под кнопкой.",
    "download.win.title": "Версия для ПК",
    "download.win.desc": "Чистый портативный архив без установщика — распакуй папку и запусти <code>PJK.exe</code>. Включены все ресурсы в <code>.rpa</code> и Discord Rich Presence.",
    "download.apk.title": "Версия для Android",
    "download.apk.desc": "Подписанный релизный APK с альбомной вёрсткой <code>variant \"small\"</code>, крупными тач-кнопками и GLES-шейдерами.",
    "download.btnLocked": "Откроется 01.01.2027",
    "download.btnWinLive": "Скачать для Windows (.zip)",
    "download.btnApkLive": "Скачать для Android (.apk)",
    "download.copySha": "Копировать",
    "download.copiedSha": "Скопировано!",
    "download.notes.title": "Безопасность и установка",
    "download.notes.winTitle": "Windows SmartScreen",
    "download.notes.winDesc": "Это чистый <code>.zip</code> с движком Ren'Py 8.5.3 (без самораспаковывающихся установщиков). У нового инди-файла нет платной цифровой подписи, поэтому Windows может показать синее окно SmartScreen: нажми «Подробнее» → «Выполнить в любом случае».",
    "download.notes.apkTitle": "Установка на Android",
    "download.notes.apkDesc": "APK подписан релизным ключом. При установке вне Google Play система попросит разрешить установку из этого источника (браузера или проводника) — это стандартное поведение Android.",
    "playtest.eyebrow": "07 / ДЛЯ ПЛЕЙТЕСТЕРОВ",
    "playtest.title": "Встроенный режим тестирования",
    "playtest.subtitle": "Если тебе прилетел тестовый билд в Discord или Telegram — не нужно скринить опечатки и кривые паузы вручную. Всё уже встроено в игру.",
    "playtest.or": "или",
    "playtest.hudBtn": "+ Заметка",
    "playtest.histBtn": "История",
    "playtest.noteBtn": "Заметка",
    "playtest.listBtn": "Заметки",
    "playtest.c1.title": "Быстрая заметка прямо в сцене",
    "playtest.c1.desc": "Открывает окно комментария на текущей реплике и само сохраняет файл, номер строки, сюжетную метку и контекст диалога.",
    "playtest.c2.title": "Привязка к прошедшим репликам",
    "playtest.c2.desc": "Пролистал диалог дальше? Открой экран «История» и нажми кнопку заметки напротив нужной фразы — привязка останется точной.",
    "playtest.c3.title": "6 категорий и экспорт отчёта",
    "playtest.c3.desc": "Текст, Опечатка, Звук, Графика, Баг или Идея. Заметки можно отфильтровать, скопировать одним кликом или забрать из <code>playtest_feedback.md</code>.",
    "playtest.banner": SITE_PROGRESS.playtestBanner.ru,
    "footer.note": "Визуальная новелла · Ren'Py 8",
    "secrets.pill": "Секреты сайта:",
    "secrets.popoverTitle": "Пасхалки страницы:",
    "secrets.s1": "Нажать 5 раз на луну или герб PJK",
    "secrets.s2": "Запустить пример Steam-тоста в разделе систем",
    "secrets.s3": "Проверить «Секретный фильтр» в карточке спецрежимов",
    "toast.kicker": "Достижение получено",
    "toast.demo.title": "Тестовый тост",
    "toast.demo.desc": "Оверлей, блик и отдельный канал звука работают как в игре.",
    "toast.night.title": "Ночной наблюдатель",
    "toast.night.desc": "暗夜 — ты докликался до луны Nocta Anye 5 раз.",
    "toast.brain.title": "Мозг на 200%",
    "toast.brain.desc": "ZZZZZZZ... Поздравляем, секретный фильтр активирован.",
  },
  en: {
    "meta.title": "PJK — Nocta Anye · 暗夜",
    "meta.desc": SITE_PROGRESS.meta.en.desc,
    skip: "Skip to content",
    "brand.moonAria": "Nocta Anye crescent emblem",
    "nav.aria": "Primary navigation",
    "nav.story": "Story",
    "nav.cast": "Cast",
    "nav.features": "Systems",
    "nav.progress": "Progress",
    "nav.download": "Download",
    "nav.playtest": "Playtest",
    "nav.audio": "Sound Deck",
    "nav.toggleAria": "Open navigation menu",
    "lang.aria": "Language switcher",
    "audio.headerAria": "Toggle soundtrack playback",
    "audio.headerLabel": "Audio",
    "audio.headerPlaying": "Playing",
    "hero.badge": "Release v1.1 · Jan 1, 2027",
    "hero.badgeLive": "Release v1.1 Live · PC & Android",
    "hero.eyebrow": "VISUAL NOVEL · REN'PY 8.5 · KOTSYK & CHERNIHIV",
    "hero.tagline": "From a broken factory press in Hungary to a midnight crusade across Kotsyk",
    "hero.lead": "A Kotsyk squad story blending atmospheric slice-of-life, surzhyk banter, absurdity, and sudden late-night tension. Built as a playful gift for friends — powered by a serious cross-platform engine with zero spoilers.",
    "hero.ctaPrimary": "Premise & World",
    "hero.ctaDownload": "Download v1.1",
    "hero.ctaAudio": "Play Theme",
    "hero.ctaAudioPause": "Pause Theme",
    "hero.by": "by",
    "hero.crestAria": "PJK Crest",
    "hero.chip1": "Absurd",
    "hero.chip2": "Slice of Life",
    "hero.chip3": "Horror?",
    "hero.chip4": "11 Endings",
    "hero.ping": '<span class="discord-mention">@everyone</span> who is joining the crusade through Kotsubynia?',
    "story.eyebrow": "01 / PREMISE & WORLD",
    "story.title": "An ordinary Tuesday, one Snickers, and the road to Kotsyk",
    "story.subtitle": "It opens as a dead-end work dramedy and branches between nostalgia, local memes, tragedy, and comedy.",
    "story.s1.tag": "Factory in Hungary",
    "story.s1.title": "The fateful candy bar",
    "story.s1.desc": "Vlad grinds away in rural Hungary until a coworker shares a Snickers. Severe peanut allergy, a ripped emergency lever, a brutal fine — and a swift exit from the EU.",
    "story.s2.tag": "Truck & Discord",
    "story.s2.title": "Hitchhiking home & a midnight ping",
    "story.s2.desc": "Crossing back into Ukraine broke and directionless — right when Discord lights up with a ping from the voice-chat crew he has only ever known through headphones.",
    "story.s3.tag": "Mykhailo-Kotsiubynske",
    "story.s3.title": "SPAR stop in Kotsyk",
    "story.s3.desc": "Post-Soviet flats, local marshrutka buses, Chernihiv outskirts, and meeting everyone IRL. Two voice channels are calling — and one choice sets the tone for the whole night.",
    "fork.kicker": "DISCORD CROSSROADS",
    "fork.title": "Pick a voice channel",
    "fork.tabsAria": "Discord voice channels",
    "fork.top.tab": "King's Lair",
    "fork.bottom.tab": "Goblin Cave",
    "fork.membersLabel": "Channel regulars",
    "fork.goCast": "Inspect channel cast ↓",
    "cast.eyebrow": "02 / THE CREW",
    "cast.title": "Voices you only knew from Discord",
    "cast.subtitle": "Spoiler-free dossiers with finished in-game sprites. One character is still on the easel — every personality is already wired into the script.",
    "cast.filterAria": "Filter characters",
    "cast.filter.all": "All",
    "cast.filter.top": "Upper Channel",
    "cast.filter.bottom": "Lower Channel",
    "cast.filter.other": "Along the Way",
    "features.eyebrow": "03 / ENGINE & CRAFT",
    "features.title": "Serious engineering for deeply unserious adventures",
    "features.subtitle": "Behind the self-irony and inside jokes sits a real cross-platform codebase — try the live interactive widgets inside the cards.",
    "f1.title": "Unified PC & Android Codebase",
    "f1.desc": 'A 1920×1080 landscape UI engineered simultaneously for desktop mouse/hotkeys and Android touch layouts (variant "small") with OpenGL ES-safe shaders.',
    "f1.pcSpec": "1920×1080 · F9/F10 Playtest Hotkeys · Native Discord IPC Active",
    "f1.mobileSpec": "variant 'small' · 60–75 px Touch Targets · GLES Shaders · IPC Isolated",
    "f2.title": "Unified Audio Pipeline",
    "f2.desc": SITE_PROGRESS.audioCardDesc.en,
    "f2.cta": "Listen in Sound Deck",
    "f3.title": "Mechanics, Shaders & Mini-Games",
    "f3.desc": "2D physics, three unexpected genre-bending mini-games woven into the routes, kinetic text shaders, and UI transformations — kept completely spoiler-free.",
    "f3.shaderBtn": "{bes} Shader",
    "f3.quotePre": "Dog's name:",
    "f3.besWord": "BES",
    "f4.title": "Steam-Style Achievement Overlay",
    "f4.desc": "Custom queued toast notifications with metallic sheen sweep, dedicated audio channel, timestamps, and progress tracking: 14 open + 4 secret awards.",
    "f4.cta": "Trigger sample toast",
    "f5.title": "Async Discord Rich Presence",
    "f5.desc": "Zero-dependency native IPC running on a background thread on desktop with 22 dynamic story states, cleanly isolated from mobile builds.",
    "f5.rpcDetail": "Choosing a Discord channel",
    "f5.rpcTime": "00:42 elapsed",
    "f6.title": "Hidden Special Modes for the Brave",
    "f6.desc": "Tucked inside Settings are absurd toggles for players who want their attention span tested at 200% capacity.",
    "f6.btn": "Test 'Secret Filter'",
    "f6.btnOff": "Restore normal text",
    "f6.sample": '"Who is joining the crusade through Kotsubynia?"',
    "audio.eyebrow": "04 / SOUND DECK",
    "audio.title": "Nocturnal Audio Deck",
    "audio.subtitle": "Curated no-copyright tracks normalized to in-game loudness targets to carry the midnight atmosphere.",
    "audio.nowPlaying": "NOW IN DECK",
    "audio.prevAria": "Previous track",
    "audio.playAria": "Play or pause",
    "audio.nextAria": "Next track",
    "audio.seekAria": "Seek track",
    "audio.muteAria": "Mute or unmute audio",
    "audio.volAria": "Volume",
    "audio.errMsg": "Could not play audio track. Check browser audio permissions.",
    "progress.eyebrow": "05 / PROGRESS & DEVLOG",
    "progress.title": "Live Development Status",
    "progress.subtitle": "An honest snapshot of the build: what already runs in playtests and what art is still being painted.",
    "progress.barsTitle": "Completion by Module",
    "progress.devlogTitle": "Recent Milestones",
    "download.eyebrow": "06 / RELEASE v1.1 · DOWNLOAD",
    "download.title": "Download PJK v1.1",
    "download.subtitle": "Full release for Windows and Android hosted directly on GitHub Releases with SHA-256 checksums.",
    "download.countdownLabel": "Unlocks on January 1, 2027 at 00:00 (Kyiv / UTC+2)",
    "download.countdownLive": "Release v1.1 is live — enjoy the ride!",
    "download.countdownPublishing": "Release time reached — finishing auto-publication…",
    "download.days": "days",
    "download.hours": "hours",
    "download.minutes": "minutes",
    "download.seconds": "seconds",
    "download.lockedNote": "Both archives are already staged in a private draft release and unlock automatically on New Year's night — buttons activate live with no refresh needed.",
    "download.publishingNote": "GitHub Actions is flipping the draft release live (usually takes up to 15 minutes). Rechecking automatically every 30 seconds.",
    "download.liveNote": "Both builds are served straight from GitHub Releases CDN. Feel free to verify the SHA-256 hashes below.",
    "download.win.title": "Windows Build (PC)",
    "download.win.desc": "Clean portable archive with no installer — unzip the folder and launch <code>PJK.exe</code>. Includes packed <code>.rpa</code> assets and Discord Rich Presence.",
    "download.apk.title": "Android Build (APK)",
    "download.apk.desc": "Release-signed APK featuring landscape <code>variant \"small\"</code> layout, large touch targets, and GLES-safe shaders.",
    "download.btnLocked": "Unlocks Jan 1, 2027",
    "download.btnWinLive": "Download for Windows (.zip)",
    "download.btnApkLive": "Download for Android (.apk)",
    "download.copySha": "Copy",
    "download.copiedSha": "Copied!",
    "download.notes.title": "Security & Installation",
    "download.notes.winTitle": "Windows SmartScreen",
    "download.notes.winDesc": "This is a clean <code>.zip</code> powered by Ren'Py 8.5.3 (no self-extracting installer). Because a new indie build lacks a paid code-signing certificate, Windows may show a SmartScreen prompt: click \"More info\" → \"Run anyway\".",
    "download.notes.apkTitle": "Installing on Android",
    "download.notes.apkDesc": "The APK is signed with our release keystore. Installing outside Google Play triggers the standard Android prompt to allow installs from your browser or file manager.",
    "playtest.eyebrow": "07 / FOR PLAYTESTERS",
    "playtest.title": "Built-In Playtest Mode",
    "playtest.subtitle": "Got a test build in Discord or Telegram? No need to screenshot typos or awkward pauses manually — feedback tools are wired right into the UI.",
    "playtest.or": "or",
    "playtest.hudBtn": "+ Note",
    "playtest.histBtn": "History",
    "playtest.noteBtn": "Note",
    "playtest.listBtn": "Notes",
    "playtest.c1.title": "Instant note in any scene",
    "playtest.c1.desc": "Opens a comment modal on the active line and automatically records file path, line number, story label, and dialogue context.",
    "playtest.c2.title": "Pin notes to past lines",
    "playtest.c2.desc": "Clicked too fast? Open the History screen and hit the note button next to any past line — exact source context is preserved.",
    "playtest.c3.title": "6 categories & instant export",
    "playtest.c3.desc": "Text, Typo, Audio, Art, Bug, or Idea. Filter notes, copy to clipboard in one click, or grab the exported <code>playtest_feedback.md</code>.",
    "playtest.banner": SITE_PROGRESS.playtestBanner.en,
    "footer.note": "Visual Novel · Ren'Py 8",
    "secrets.pill": "Site secrets:",
    "secrets.popoverTitle": "Page Easter Eggs:",
    "secrets.s1": "Click the moon or PJK crest 5 times",
    "secrets.s2": "Trigger the sample Steam toast in Systems",
    "secrets.s3": "Test the 'Secret Filter' in Special Modes",
    "toast.kicker": "Achievement Unlocked",
    "toast.demo.title": "Overlay Check",
    "toast.demo.desc": "Animated sheen, icon pop, and dedicated audio channel working cleanly.",
    "toast.night.title": "Night Watcher",
    "toast.night.desc": "暗夜 — you clicked the Nocta Anye night emblem 5 times.",
    "toast.brain.title": "200% Brainpower",
    "toast.brain.desc": "ZZZZZZZ... Secret chaos filter successfully tested.",
  },
};

const CHANNELS = {
  top: {
    ru: {
      desc: "Верхний голосовой канал. Прогулка по Коцыку, визит к Денису на настолку, знакомство с легендарным псом по кличке <span class=\"bes-fire is-burning\">Бес</span> и попытка не застрять в чужих проблемах на всю ночь.",
      tags: ["Михайло-Коцюбинское", "Настолки и чифир", "Напряжение ↗", "Несколько развилок"],
    },
    en: {
      desc: "The upper voice channel. A walk through Kotsyk, dropping by Denis's place for a board game, meeting the infamous dog <span class=\"bes-fire is-burning\">Bes</span>, and trying not to get tangled up until dawn.",
      tags: ["Kotsyk Streets", "Board Games", "Rising Tension ↗", "Multiple Branches"],
    },
    members: [
      { id: "artem", nameRu: "Артём", nameEn: "Artem", color: "#9e2432" },
      { id: "denis", nameRu: "Денис", nameEn: "Denis", color: "#98c9a3" },
      { id: "dima", nameRu: "Дима", nameEn: "Dima", color: "#e2f1f8" },
      { id: "dimchik", nameRu: "Димчик", nameEn: "Dimchik", color: "#ffb3c6" },
      { id: "roma", nameRu: "Рома", nameEn: "Roma", color: "#8da9c4" },
    ],
  },
  bottom: {
    ru: {
      desc: "Нижний голосовой канал. Турнички и озеро в Левковичах, старенькая Opel Ascona 1982 года, ночные трассы под Черниговом и ощущение, что даже простая поездка может свернуть не туда.",
      tags: ["Левковичи и озеро", "Opel Ascona '82", "Черниговские трассы", "Абсурд и вайб"],
    },
    en: {
      desc: "The lower voice channel. Pull-up bars and a lake in Levkovychi, a beat-up 1982 Opel Ascona, late-night roads toward Chernihiv, and the creeping sense that an ordinary ride is about to go sideways.",
      tags: ["Levkovychi Lake", "Opel Ascona '82", "Chernihiv Roads", "Absurd Vibes"],
    },
    members: [
      { id: "bogdan", nameRu: "Богдан", nameEn: "Bogdan", color: "#d4b24c" },
      { id: "yarik", nameRu: "Ярик", nameEn: "Yarik", color: "#d4722a" },
      { id: "roma", nameRu: "Рома", nameEn: "Roma", color: "#8da9c4" },
      { id: "sasha", nameRu: "Саша", nameEn: "Sasha", color: "#386fa4" },
    ],
  },
};

const CHARACTERS = [
  {
    id: "vlad",
    channels: ["other", "top", "bottom"],
    color: "#b8b8b8",
    nameRu: "Влад",
    nameEn: "Vlad",
    roleRu: "Главный герой · POV от первого лица",
    roleEn: "Protagonist · First-Person POV",
    channelRu: "Точка входа",
    channelEn: "Point of View",
    bioRu: "Социофобный, вечно извиняющийся бедолага с дикой аллергией на арахис. После катастрофы со Snickers на венгерском заводе оказывается в Коцыке, пытаясь просто пережить эту неделю и не облажаться перед знакомыми из Discord.",
    bioEn: "An overly apologetic introvert with a lethal peanut allergy. After a Snickers-fueled disaster at a Hungarian factory, he lands in Kotsyk just trying to survive the week without embarrassing himself in front of his Discord friends.",
    traitsRu: ["Суржик и рефлексия", "Ноль гривен в кармане", "Спрайт не нужен (POV)"],
    traitsEn: ["Surzhyk & overthinking", "Zero cash on hand", "POV (no sprite)"],
    sprites: [],
    placeholderStatusRu: "POV · Вид от первого лица",
    placeholderStatusEn: "POV · First-Person View",
  },
  {
    id: "artem",
    channels: ["top"],
    color: "#9e2432",
    nameRu: "Артём",
    nameEn: "Artem",
    roleRu: "Он же Кагормен · Лидер верхнего канала",
    roleEn: "Aka Kagormen · Upper Channel Lead",
    channelRu: "Верхний канал",
    channelEn: "Upper Channel",
    bioRu: "Человек, чей ночной @everyone запускает весь крестовый поход по Коцубынии. Харизматичный, громкий, уверенный в своей «богоподобности» — и всегда готовый затащить компанию в очередную авантюру.",
    bioEn: "The man whose 2 AM @everyone kicks off the entire Kotsubynia crusade. Loud, charismatic, convinced of his own divine greatness — and always ready to drag the squad into another questionable scheme.",
    traitsRu: ["Пинг @everyone", "Красный мост и общага", "Эпичные речи"],
    traitsEn: ["@everyone ping", "Red Bridge & dorm", "Grand speeches"],
    sprites: [
      { src: "./assets/img/sprites/artem-happy.webp", labelRu: "Бодрый", labelEn: "Happy" },
      { src: "./assets/img/sprites/artem-clever.webp", labelRu: "Хитрый", labelEn: "Clever" },
    ],
  },
  {
    id: "denis",
    channels: ["top"],
    color: "#98c9a3",
    nameRu: "Денис",
    nameEn: "Denis",
    roleRu: "Хозяин дома в Коцыке",
    roleEn: "Host in Kotsyk",
    channelRu: "Верхний канал",
    channelEn: "Upper Channel",
    bioRu: "С виду спокойный и гостеприимный парень, который зовёт на зелёный чай и настолку. Но чем дольше остаёшься у него дома, тем чаще замечаешь, что правила гостеприимства здесь работают немного иначе.",
    bioEn: "Seems calm and welcoming — invites you over for green tea and a board game. Yet the longer you stay at his place, the more you notice the house rules work a little differently.",
    traitsRu: ["Зелёный чай", "Пёс по кличке Бес", "Гостеприимство?"],
    traitsEn: ["Green tea", "Dog named Bes", "Hospitality?"],
    sprites: [
      { src: "./assets/img/sprites/denis-normal.webp", labelRu: "Спокойный", labelEn: "Normal" },
      { src: "./assets/img/sprites/denis-sus.webp", labelRu: "Прищур", labelEn: "Sus" },
    ],
  },
  {
    id: "bogdan",
    channels: ["bottom"],
    color: "#d4b24c",
    nameRu: "Богдан",
    nameEn: "Bogdan",
    roleRu: "Пилот Opel Ascona 1982",
    roleEn: "1982 Opel Ascona Pilot",
    channelRu: "Нижний канал",
    channelEn: "Lower Channel",
    bioRu: "Ходячая харизма в тёмных очках и главный водитель ночных рейсов по трассам вокруг Чернигова. С ним любая обычная поездка способна перерасти в приключение на грани абсурда.",
    bioEn: "Walking charisma in dark shades and the designated late-night driver around Chernihiv. With him behind the wheel, even a routine ride can veer straight into absurdity.",
    traitsRu: ["Opel Ascona '82", "Блик на зубах", "Ночные трассы"],
    traitsEn: ["Opel Ascona '82", "Sparkling grin", "Midnight highways"],
    sprites: [
      { src: "./assets/img/sprites/bogdan-cool.webp", labelRu: "Крутой", labelEn: "Cool" },
      { src: "./assets/img/sprites/bogdan-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
    ],
  },
  {
    id: "roma",
    channels: ["top", "bottom"],
    color: "#8da9c4",
    nameRu: "Рома",
    nameEn: "Roma",
    roleRu: "Мост между двумя каналами",
    roleEn: "Bridge Between Channels",
    channelRu: "Оба канала",
    channelEn: "Both Channels",
    bioRu: "Единственный, кто органично вписывается и в «Дрочильню короля», и в «Гоблинскую пещеру». Вечно немного сонный, с неизменной колой после очередных дел по хозяйству — но в нужный момент включает стойку уровня JoJo.",
    bioEn: "The only guy equally at home in both King's Lair and Goblin Cave. Perpetually half-asleep with a bottle of cola in hand — until the moment calls for a full JoJo pose.",
    traitsRu: ["Обе тусовки", "Поза JoJo", "Кола и спокойствие"],
    traitsEn: ["Both squads", "JoJo stance", "Cola & chill"],
    sprites: [
      { src: "./assets/img/sprites/roma-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
      { src: "./assets/img/sprites/roma-jojo.webp", labelRu: "JoJo", labelEn: "JoJo" },
    ],
  },
  {
    id: "dimchik",
    channels: ["top"],
    color: "#ffb3c6",
    nameRu: "Димчик",
    nameEn: "Dimchik",
    roleRu: "Генератор «королевского нахрюка»",
    roleEn: "Master of Chaos Banter",
    channelRu: "Верхний канал",
    channelEn: "Upper Channel",
    bioRu: "Самый шумный катализатор угара в верхнем канале. Без его смеха и внезапных комментариев ни одна сходка у SPAR не ощущалась бы по-настоящему родной.",
    bioEn: "The loudest catalyst of chaos in the upper channel. Without his laugh and out-of-pocket commentary, no meetup outside SPAR would feel complete.",
    traitsRu: ["Королевский смех", "Душа сходки", "Без тормозов"],
    traitsEn: ["Infectious laugh", "Meetup energy", "Zero filter"],
    sprites: [
      { src: "./assets/img/sprites/dimchik-laugh.webp", labelRu: "Смеётся", labelEn: "Laugh" },
      { src: "./assets/img/sprites/dimchik-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
    ],
  },
  {
    id: "sasha",
    channels: ["bottom"],
    color: "#386fa4",
    nameRu: "Саша",
    nameEn: "Sasha",
    roleRu: "Леньков · Старожил Левковичей",
    roleEn: "Lenkov · Levkovychi Regular",
    channelRu: "Нижний канал",
    channelEn: "Lower Channel",
    bioRu: "Сдержанный и слегка уставший от всего происходящего участник «Гоблинской пещеры». Пока остальные разгоняют суету, Саша смотрит на этот цирк с максимально трезвым лицом.",
    bioEn: "The deadpan, slightly exhausted realist of Goblin Cave. While everyone else escalates the nonsense, Sasha watches the circus unfold with unimpressed precision.",
    traitsRu: ["Холодный взгляд", "Турнички", "Озеро в Левковичах"],
    traitsEn: ["Deadpan look", "Pull-up bars", "Levkovychi lake"],
    sprites: [
      { src: "./assets/img/sprites/sasha-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
      { src: "./assets/img/sprites/sasha-bored.webp", labelRu: "Скука", labelEn: "Bored" },
    ],
  },
  {
    id: "dima",
    channels: ["top"],
    color: "#e2f1f8",
    nameRu: "Дима",
    nameEn: "Dima",
    roleRu: "Одесский след · Цвет Белого Монстра",
    roleEn: "White Monster Energy Palette",
    channelRu: "Верхний канал",
    channelEn: "Upper Channel",
    bioRu: "Постоянный голос верхнего канала и человек, чья ветка скрывает отдельный мета-сюрприз для внимательных игроков. Его спрайт ещё дорисовывается — о чём в сценарии даже успели пошутить.",
    bioEn: "A staple voice of the upper channel whose branch hides a meta-surprise for attentive players. His sprite is still on the easel — a fact the script itself playfully acknowledges.",
    traitsRu: ["Белый Монстр", "Свой юмор", "Секрет ветки"],
    traitsEn: ["White Monster", "Dry humor", "Branch secret"],
    sprites: [
      { src: "./assets/img/sprites/dima-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
      { src: "./assets/img/sprites/dima-crushed.webp", labelRu: "Помятый", labelEn: "Crushed" },
    ],
    placeholderStatusRu: "Спрайт в производстве · Белый Монстр",
    placeholderStatusEn: "Sprite in Progress · White Monster",
  },
  {
    id: "yarik",
    channels: ["bottom"],
    color: "#d4722a",
    nameRu: "Ярик",
    nameEn: "Yarik",
    roleRu: "Завсегдатай нижнего канала",
    roleEn: "Lower Channel Regular",
    channelRu: "Нижний канал",
    channelEn: "Lower Channel",
    bioRu: "Энергичный и неожиданно заботливый завсегдатай «Гоблинской пещеры». Рядом с ним Влад постоянно ловит странные душевные тяготы и смятение, в которых упорно не хочет признаваться даже самому себе.",
    bioEn: "An energetic and unexpectedly caring Goblin Cave regular. Around him, Vlad keeps getting caught in unspoken emotional turmoil and quiet heartache he refuses to admit even to himself.",
    traitsRu: ["Нижний канал", "Турники и забота", "Душевные метания Влада"],
    traitsEn: ["Lower channel", "Pull-ups & care", "Vlad's inner turmoil"],
    sprites: [
      { src: "./assets/img/sprites/yaruk-normal.webp", labelRu: "Обычный", labelEn: "Normal" },
      { src: "./assets/img/sprites/yaruk-happy.webp", labelRu: "Радостный", labelEn: "Happy" },
      { src: "./assets/img/sprites/yaruk-shy.webp", labelRu: "Смущённый", labelEn: "Shy" },
      { src: "./assets/img/sprites/yaruk-phone.webp", labelRu: "На телефоне", labelEn: "On Phone" },
    ],
  },
  {
    id: "vika",
    channels: ["other"],
    color: "#d175eb",
    nameRu: "Вика",
    nameEn: "Vika",
    roleRu: "Встреча в Чернигове",
    roleEn: "Chernihiv Meetup",
    channelRu: "По пути",
    channelEn: "Along the Way",
    bioRu: "Эффектная знакомая, встреча с которой в черниговской пиццерии сначала кажется редким подарком судьбы для социофобного Влада. Но в PJK случайная удача редко бывает бесплатной.",
    bioEn: "A striking acquaintance whose meetup at a Chernihiv pizzeria initially feels like a rare stroke of luck for awkward Vlad. In PJK, though, easy luck rarely comes free.",
    traitsRu: ["Пиццерия в Чернигове", "Флирт", "Хитрый прищур"],
    traitsEn: ["Chernihiv pizzeria", "Flirty vibe", "Hidden angle"],
    sprites: [
      { src: "./assets/img/sprites/vika-normal.webp", labelRu: "Обычная", labelEn: "Normal" },
      { src: "./assets/img/sprites/vika-flirting.webp", labelRu: "Кокетство", labelEn: "Flirt" },
    ],
  },
  {
    id: "katya",
    channels: ["other"],
    color: "#e06d3b",
    nameRu: "Катя",
    nameEn: "Katya",
    roleRu: "Знакомая у дома Димы",
    roleEn: "Outside Dima's Place",
    channelRu: "По пути",
    channelEn: "Along the Way",
    bioRu: "Спокойная рыжая девушка, появляющаяся в самый переломный вечерний момент. Её появление добавляет истории человеческого тепла посреди сплошного безумия.",
    bioEn: "A laid-back redhead who crosses paths with the crew at a pivotal evening moment, bringing a grounded human beat into the middle of total madness.",
    traitsRu: ["Спокойный вайб", "Вечерний Коцык", "Неожиданная встреча"],
    traitsEn: ["Chill vibe", "Evening Kotsyk", "Key encounter"],
    sprites: [
      { src: "./assets/img/sprites/katya-normal.webp", labelRu: "Обычная", labelEn: "Normal" },
      { src: "./assets/img/sprites/katya-chill.webp", labelRu: "На чилле", labelEn: "Chill" },
    ],
  },
  {
    id: "yulia",
    channels: ["other"],
    color: "#ff9b7a",
    nameRu: "Юля",
    nameEn: "Yulia",
    roleRu: "Подруга из компании",
    roleEn: "Squad Friend",
    channelRu: "По пути",
    channelEn: "Along the Way",
    bioRu: "Участница черниговской встречи, которая наблюдает за происходящим чуть со стороны и разряжает неловкие паузы меткими репликами.",
    bioEn: "Part of the Chernihiv meetup who watches the chaos unfold from slightly off-center and cuts through awkward silences with sharp timing.",
    traitsRu: ["Чернигов", "Наблюдательность", "Тёплый акцент"],
    traitsEn: ["Chernihiv", "Observant", "Sharp timing"],
    sprites: [
      { src: "./assets/img/sprites/yulia-normal.webp", labelRu: "Обычная", labelEn: "Normal" },
    ],
  },
];

const TRACKS = [
  {
    src: "./assets/audio/raindrops.mp3",
    title: "Raindrops",
    moodRu: "Главная тема меню · ночная дорога в Коцык",
    moodEn: "Main menu theme · midnight road to Kotsyk",
  },
  {
    src: "./assets/audio/feeling-good.mp3",
    title: "Feeling Good",
    moodRu: "Спокойные дневные и компанейские сцены",
    moodEn: "Chill daytime & squad hangouts",
  },
  {
    src: "./assets/audio/trapped-in-dreams.mp3",
    title: "Trapped in Dreams",
    moodRu: "Ночная прогулка по Коцыку и тихие улицы",
    moodEn: "Late-night walk through quiet Kotsyk streets",
  },
];

const audioEl = new Audio();
audioEl.preload = "metadata";
audioEl.volume = 0.65;

const sfxEl = new Audio("./assets/audio/steam-achievement.mp3");
sfxEl.preload = "none";
sfxEl.volume = 0.4;

function loadSecrets() {
  try {
    const raw = localStorage.getItem("pjk_site_secrets");
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch {
    return {};
  }
}

function saveSecrets() {
  try {
    localStorage.setItem("pjk_site_secrets", JSON.stringify(state.secrets));
  } catch {
    // Ignore storage quota errors
  }
}

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.ru[key] ?? key;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function showSteamToast(title, desc, iconPath = "./assets/img/achievements/ach-kotsyk.webp", playSound = true) {
  const stack = document.getElementById("steam-toast-stack");
  if (!stack) return;

  if (playSound) {
    sfxEl.currentTime = 0;
    sfxEl.play().catch(() => {});
  }

  const toast = document.createElement("div");
  toast.className = "steam-toast";

  const img = document.createElement("img");
  img.className = "steam-toast-icon";
  img.src = iconPath;
  img.alt = "";
  img.width = 52;
  img.height = 52;

  const content = document.createElement("div");
  const kicker = document.createElement("div");
  kicker.className = "steam-toast-kicker";
  kicker.textContent = t("toast.kicker");

  const heading = document.createElement("div");
  heading.className = "steam-toast-title";
  heading.textContent = title;

  const sub = document.createElement("div");
  sub.className = "steam-toast-desc";
  sub.textContent = desc;

  content.append(kicker, heading, sub);
  toast.append(img, content);
  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 260);
  }, 4200);
}

function unlockSecret(id, titleKey, descKey, iconPath) {
  const isNew = !state.secrets[id];
  if (isNew) {
    state.secrets[id] = true;
    saveSecrets();
    renderSecretTracker();
  }
  showSteamToast(t(titleKey), t(descKey), iconPath, true);
}

function renderSecretTracker() {
  const btn = document.getElementById("secret-counter-btn");
  const popover = document.getElementById("secret-hint-popover");
  if (!btn || !popover) return;

  const total = 3;
  const count = ["night_watcher", "overlay_tester", "brain_200"].filter((k) => state.secrets[k]).length;
  btn.textContent = `${t("secrets.pill")} ${count} / ${total}`;

  popover.innerHTML = "";
  const title = document.createElement("strong");
  title.textContent = t("secrets.popoverTitle");
  const list = document.createElement("ul");

  [
    { id: "night_watcher", key: "secrets.s1" },
    { id: "overlay_tester", key: "secrets.s2" },
    { id: "brain_200", key: "secrets.s3" },
  ].forEach((item) => {
    const li = document.createElement("li");
    li.textContent = t(item.key);
    if (state.secrets[item.id]) li.classList.add("is-unlocked");
    list.appendChild(li);
  });

  popover.append(title, list);
}

function renderChannelFork() {
  const panel = document.getElementById("fork-panel");
  if (!panel) return;

  const ch = CHANNELS[state.activeChannel];
  const copy = ch[state.lang];

  document.querySelectorAll(".fork-tab").forEach((tab) => {
    const active = tab.dataset.channel === state.activeChannel;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  panel.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "fork-panel-grid";

  const left = document.createElement("div");
  const desc = document.createElement("p");
  desc.className = "fork-panel-desc";
  desc.innerHTML = copy.desc;

  const tags = document.createElement("div");
  tags.className = "fork-tags";
  copy.tags.forEach((label) => {
    const span = document.createElement("span");
    span.className = "fork-tag";
    span.textContent = label;
    tags.appendChild(span);
  });
  left.append(desc, tags);

  const right = document.createElement("div");
  right.className = "fork-side";

  const label = document.createElement("div");
  label.className = "fork-members-label";
  label.textContent = t("fork.membersLabel");

  const members = document.createElement("div");
  members.className = "fork-members";
  ch.members.forEach((m) => {
    const chip = document.createElement("span");
    chip.className = "member-dot-chip";
    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.style.backgroundColor = m.color;
    const text = document.createElement("span");
    text.textContent = state.lang === "ru" ? m.nameRu : m.nameEn;
    chip.append(dot, text);
    members.appendChild(chip);
  });

  const action = document.createElement("button");
  action.type = "button";
  action.className = "mini-action-btn";
  action.textContent = t("fork.goCast");
  action.addEventListener("click", () => {
    state.castFilter = state.activeChannel;
    const filtered = getFilteredCast();
    if (filtered.length) {
      state.selectedCastId = filtered[0].id;
      state.selectedEmotionIndex = 0;
    }
    renderCast();
    document.getElementById("cast")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  right.append(label, members, action);
  grid.append(left, right);
  panel.appendChild(grid);
}

function getFilteredCast() {
  if (state.castFilter === "all") return CHARACTERS;
  return CHARACTERS.filter((c) => c.channels.includes(state.castFilter));
}

function renderCast() {
  const rosterEl = document.getElementById("cast-roster");
  const stageEl = document.getElementById("cast-stage");
  if (!rosterEl || !stageEl) return;

  document.querySelectorAll("[data-cast-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.castFilter === state.castFilter);
  });

  const filtered = getFilteredCast();
  if (!filtered.some((c) => c.id === state.selectedCastId)) {
    state.selectedCastId = filtered[0]?.id ?? CHARACTERS[0].id;
    state.selectedEmotionIndex = 0;
  }

  rosterEl.innerHTML = "";
  filtered.forEach((char) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "roster-item";
    btn.setAttribute("role", "option");
    const isActive = char.id === state.selectedCastId;
    btn.setAttribute("aria-selected", String(isActive));
    if (isActive) btn.classList.add("is-active");
    btn.style.setProperty("--char-color", char.color);

    const left = document.createElement("span");
    left.className = "roster-item-left";
    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.style.backgroundColor = char.color;
    const name = document.createElement("span");
    name.className = "roster-name";
    name.textContent = state.lang === "ru" ? char.nameRu : char.nameEn;
    left.append(dot, name);

    const role = document.createElement("span");
    role.className = "roster-role";
    role.textContent = state.lang === "ru" ? char.channelRu : char.channelEn;

    btn.append(left, role);
    btn.addEventListener("click", () => {
      state.selectedCastId = char.id;
      state.selectedEmotionIndex = 0;
      renderCast();
    });
    rosterEl.appendChild(btn);
  });

  const activeChar = CHARACTERS.find((c) => c.id === state.selectedCastId) || CHARACTERS[0];
  stageEl.innerHTML = "";
  stageEl.style.setProperty("--char-color", activeChar.color);

  const portrait = document.createElement("div");
  portrait.className = "portrait-frame";

  if (activeChar.sprites.length > 0) {
    const safeIdx = Math.min(state.selectedEmotionIndex, activeChar.sprites.length - 1);
    const spriteObj = activeChar.sprites[safeIdx];

    if (activeChar.sprites.length > 1) {
      const emoBar = document.createElement("div");
      emoBar.className = "emotion-bar";
      activeChar.sprites.forEach((sp, idx) => {
        const emoBtn = document.createElement("button");
        emoBtn.type = "button";
        emoBtn.className = "emotion-btn";
        if (idx === safeIdx) emoBtn.classList.add("is-active");
        emoBtn.textContent = state.lang === "ru" ? sp.labelRu : sp.labelEn;
        emoBtn.addEventListener("click", () => {
          state.selectedEmotionIndex = idx;
          renderCast();
        });
        emoBar.appendChild(emoBtn);
      });
      portrait.appendChild(emoBar);
    }

    const img = document.createElement("img");
    img.className = "portrait-img";
    img.src = spriteObj.src;
    img.alt = `${state.lang === "ru" ? activeChar.nameRu : activeChar.nameEn} — ${state.lang === "ru" ? spriteObj.labelRu : spriteObj.labelEn}`;
    img.loading = "lazy";
    portrait.appendChild(img);
  } else {
    const sil = document.createElement("div");
    sil.className = "portrait-silhouette";
    const badge = document.createElement("div");
    badge.className = "silhouette-badge";
    const nameStr = state.lang === "ru" ? activeChar.nameRu : activeChar.nameEn;
    badge.textContent = nameStr.slice(0, 1);

    const status = document.createElement("div");
    status.className = "silhouette-status";
    status.textContent = state.lang === "ru" ? activeChar.placeholderStatusRu : activeChar.placeholderStatusEn;

    sil.append(badge, status);
    portrait.appendChild(sil);
  }

  const body = document.createElement("div");
  body.className = "dossier-body";

  const chBadge = document.createElement("span");
  chBadge.className = "dossier-channel";
  chBadge.textContent = state.lang === "ru" ? activeChar.channelRu : activeChar.channelEn;

  const h3 = document.createElement("h3");
  h3.className = "dossier-name";
  h3.textContent = state.lang === "ru" ? activeChar.nameRu : activeChar.nameEn;

  const roleP = document.createElement("p");
  roleP.className = "dossier-role";
  roleP.textContent = state.lang === "ru" ? activeChar.roleRu : activeChar.roleEn;

  const bioP = document.createElement("p");
  bioP.className = "dossier-bio";
  bioP.textContent = state.lang === "ru" ? activeChar.bioRu : activeChar.bioEn;

  const traitsWrap = document.createElement("div");
  traitsWrap.className = "dossier-traits";
  const traits = state.lang === "ru" ? activeChar.traitsRu : activeChar.traitsEn;
  traits.forEach((tr) => {
    const chip = document.createElement("span");
    chip.className = "trait-chip";
    chip.textContent = tr;
    traitsWrap.appendChild(chip);
  });

  body.append(chBadge, h3, roleP, bioP, traitsWrap);
  stageEl.append(portrait, body);
}

function renderPlatformSpec() {
  const spec = document.getElementById("platform-spec");
  if (!spec) return;
  document.querySelectorAll("[data-platform-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.platformBtn === state.platformPreview);
  });
  spec.textContent = state.platformPreview === "pc" ? t("f1.pcSpec") : t("f1.mobileSpec");
}

function renderShaderAndFilterDemos() {
  const besBtn = document.getElementById("bes-shader-btn");
  const besWord = document.getElementById("bes-demo-word");
  if (besBtn && besWord) {
    besBtn.setAttribute("aria-pressed", String(state.besShaderActive));
    besBtn.classList.toggle("is-active", state.besShaderActive);
    besWord.classList.toggle("is-burning", state.besShaderActive);
  }

  const zBtn = document.getElementById("z-filter-btn");
  const zSample = document.getElementById("z-sample-text");
  if (zBtn && zSample) {
    zBtn.setAttribute("aria-pressed", String(state.zFilterActive));
    zBtn.classList.toggle("is-active", state.zFilterActive);
    zBtn.textContent = state.zFilterActive ? t("f6.btnOff") : t("f6.btn");

    const baseQuote = t("f6.sample");
    zSample.textContent = state.zFilterActive
      ? baseQuote.replace(/[А-Яа-яЁёЇїІіЄєҐґA-Za-z]/g, "Z")
      : baseQuote;
  }
}

function renderAudioUI() {
  const track = TRACKS[state.trackIndex];
  const titleEl = document.getElementById("audio-track-title");
  const moodEl = document.getElementById("audio-track-mood");
  const playBtn = document.getElementById("audio-play");
  const headerBtn = document.getElementById("header-audio-btn");
  const headerLabel = headerBtn?.querySelector(".header-audio-label");
  const heroBtn = document.getElementById("hero-play-btn");
  const heroIcon = heroBtn?.querySelector(".btn-play-icon");
  const heroText = heroBtn?.querySelector("[data-i18n]");
  const viz = document.getElementById("audio-visualizer");
  const playlist = document.getElementById("audio-playlist");

  if (titleEl) titleEl.textContent = track.title;
  if (moodEl) moodEl.textContent = state.lang === "ru" ? track.moodRu : track.moodEn;

  if (playBtn) playBtn.textContent = state.isPlaying ? "⏸" : "▶";
  if (viz) viz.classList.toggle("is-playing", state.isPlaying);

  if (headerBtn) {
    headerBtn.classList.toggle("is-playing", state.isPlaying);
    headerBtn.setAttribute("aria-pressed", String(state.isPlaying));
  }
  if (headerLabel) {
    headerLabel.textContent = state.isPlaying ? t("audio.headerPlaying") : t("audio.headerLabel");
  }

  if (heroBtn) heroBtn.classList.toggle("is-playing", state.isPlaying);
  if (heroIcon) heroIcon.textContent = state.isPlaying ? "⏸" : "▶";
  if (heroText) heroText.textContent = state.isPlaying ? t("hero.ctaAudioPause") : t("hero.ctaAudio");

  if (playlist) {
    playlist.innerHTML = "";
    TRACKS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track-btn";
      if (idx === state.trackIndex) btn.classList.add("is-active");

      const left = document.createElement("span");
      const ttl = document.createElement("span");
      ttl.className = "track-btn-title";
      ttl.textContent = item.title;
      const sub = document.createElement("span");
      sub.className = "track-btn-sub";
      sub.textContent = state.lang === "ru" ? item.moodRu : item.moodEn;
      left.append(ttl, sub);

      const num = document.createElement("span");
      num.className = "track-btn-num";
      num.textContent = idx === state.trackIndex && state.isPlaying ? "▶" : `0${idx + 1}`;

      btn.append(left, num);
      btn.addEventListener("click", () => loadAndPlayTrack(idx, true));
      playlist.appendChild(btn);
    });
  }
}

function loadAndPlayTrack(index, shouldPlay) {
  const normalized = (index + TRACKS.length) % TRACKS.length;
  const changed = normalized !== state.trackIndex || !audioEl.src;
  state.trackIndex = normalized;

  const statusNote = document.getElementById("audio-status-note");
  if (statusNote) statusNote.textContent = "";

  if (changed) {
    audioEl.src = TRACKS[normalized].src;
    audioEl.load();
  }

  if (shouldPlay) {
    audioEl
      .play()
      .then(() => {
        state.isPlaying = true;
        renderAudioUI();
      })
      .catch(() => {
        state.isPlaying = false;
        if (statusNote) statusNote.textContent = t("audio.errMsg");
        renderAudioUI();
      });
  } else {
    renderAudioUI();
  }
}

function togglePlayPause() {
  if (!audioEl.src) {
    loadAndPlayTrack(state.trackIndex, true);
    return;
  }
  if (audioEl.paused) {
    loadAndPlayTrack(state.trackIndex, true);
  } else {
    audioEl.pause();
    state.isPlaying = false;
    renderAudioUI();
  }
}

function renderMetrics() {
  const grid = document.getElementById("metrics-grid");
  if (!grid) return;

  if (!grid.dataset.hydrated) {
    grid.innerHTML = "";
    SITE_PROGRESS.metrics.forEach((item) => {
      const card = document.createElement("article");
      card.className = "metric-card reveal";
      card.dataset.delay = String(item.delay);

      const val = document.createElement("div");
      val.className = "metric-value";
      val.dataset.countTarget = String(item.target);
      val.dataset.countSuffix = item.suffix;
      val.dataset.format = item.format;
      val.textContent = formatMetric(item.target, item.format, item.suffix);

      const label = document.createElement("div");
      label.className = "metric-label";
      label.dataset.metricId = item.id;
      label.textContent = state.lang === "ru" ? item.ru : item.en;

      card.append(val, label);
      grid.appendChild(card);
    });
    grid.dataset.hydrated = "true";
    return;
  }

  SITE_PROGRESS.metrics.forEach((item) => {
    const label = grid.querySelector(`[data-metric-id="${item.id}"]`);
    if (label) label.textContent = state.lang === "ru" ? item.ru : item.en;
  });
}

function renderProgressAndDevlog() {
  const list = document.getElementById("progress-list");
  if (list) {
    if (!list.dataset.hydrated) {
      list.innerHTML = "";
      SITE_PROGRESS.bars.forEach((bar) => {
        const item = document.createElement("div");
        item.className = "progress-item";

        const meta = document.createElement("div");
        meta.className = "progress-meta";

        const label = document.createElement("span");
        label.dataset.barId = bar.id;
        label.textContent = state.lang === "ru" ? bar.ru : bar.en;

        const pct = document.createElement("span");
        pct.className = "progress-pct";
        pct.textContent = `${bar.pct}%`;

        meta.append(label, pct);

        const track = document.createElement("div");
        track.className = "progress-track";
        const fill = document.createElement("div");
        fill.className = "progress-fill";
        fill.dataset.progress = String(bar.pct);
        track.appendChild(fill);

        item.append(meta, track);
        list.appendChild(item);
      });
      list.dataset.hydrated = "true";
    } else {
      SITE_PROGRESS.bars.forEach((bar) => {
        const label = list.querySelector(`[data-bar-id="${bar.id}"]`);
        if (label) label.textContent = state.lang === "ru" ? bar.ru : bar.en;
      });
    }
  }

  const devlog = document.getElementById("devlog-list");
  if (devlog) {
    if (!devlog.dataset.hydrated) {
      devlog.innerHTML = "";
      SITE_PROGRESS.devlog.forEach((entry) => {
        const li = document.createElement("li");
        li.className = "devlog-item";

        const tag = document.createElement("span");
        tag.className = "devlog-tag";
        tag.textContent = entry.tag;

        const body = document.createElement("div");
        const title = document.createElement("strong");
        title.dataset.devlogTitle = entry.id;
        title.textContent = state.lang === "ru" ? entry.titleRu : entry.titleEn;

        const desc = document.createElement("p");
        desc.dataset.devlogDesc = entry.id;
        desc.textContent = state.lang === "ru" ? entry.descRu : entry.descEn;

        body.append(title, desc);
        li.append(tag, body);
        devlog.appendChild(li);
      });
      devlog.dataset.hydrated = "true";
    } else {
      SITE_PROGRESS.devlog.forEach((entry) => {
        const title = devlog.querySelector(`[data-devlog-title="${entry.id}"]`);
        const desc = devlog.querySelector(`[data-devlog-desc="${entry.id}"]`);
        if (title) title.textContent = state.lang === "ru" ? entry.titleRu : entry.titleEn;
        if (desc) desc.textContent = state.lang === "ru" ? entry.descRu : entry.descEn;
      });
    }
  }
}

function applyLanguage(lang, animate = false) {
  state.lang = lang === "en" ? "en" : "ru";
  document.documentElement.lang = state.lang;
  document.title = t("meta.title");

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

  if (animate) {
    document.body.classList.add("is-switching");
    window.setTimeout(() => document.body.classList.remove("is-switching"), 150);
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (
      key === "hero.ping" ||
      key === "playtest.c3.desc" ||
      key === "download.win.desc" ||
      key === "download.apk.desc" ||
      key === "download.notes.winDesc"
    ) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  renderMetrics();
  renderProgressAndDevlog();
  renderChannelFork();
  renderCast();
  renderPlatformSpec();
  renderShaderAndFilterDemos();
  renderAudioUI();
  renderSecretTracker();
  renderReleaseUI();
}

function initInteractions() {
  // Language switcher
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.langBtn !== state.lang) {
        applyLanguage(btn.dataset.langBtn, true);
      }
    });
  });

  // Mobile menu
  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Channel tabs
  document.querySelectorAll(".fork-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeChannel = tab.dataset.channel;
      renderMetrics();
  renderProgressAndDevlog();
  renderChannelFork();
    });
  });

  // Cast filters
  document.querySelectorAll("[data-cast-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.castFilter = btn.dataset.castFilter;
      state.selectedEmotionIndex = 0;
      renderCast();
    });
  });

  // Platform preview toggle
  document.querySelectorAll("[data-platform-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.platformPreview = btn.dataset.platformBtn;
      renderPlatformSpec();
    });
  });

  // Bes shader toggle
  document.getElementById("bes-shader-btn")?.addEventListener("click", () => {
    state.besShaderActive = !state.besShaderActive;
    renderShaderAndFilterDemos();
  });

  // Z filter toggle (Easter egg #3)
  document.getElementById("z-filter-btn")?.addEventListener("click", () => {
    state.zFilterActive = !state.zFilterActive;
    renderShaderAndFilterDemos();
    if (state.zFilterActive) {
      unlockSecret("brain_200", "toast.brain.title", "toast.brain.desc", "./assets/img/achievements/ach-belous.webp");
    }
  });

  // Sample Steam toast button (Easter egg #2)
  document.getElementById("trigger-toast-btn")?.addEventListener("click", () => {
    unlockSecret("overlay_tester", "toast.demo.title", "toast.demo.desc", "./assets/img/achievements/ach-hungary.webp");
  });

  // Moon / Crest 5-click Easter egg (#1)
  const handleNightClick = () => {
    state.moonClicks += 1;
    if (state.moonClicks >= 5) {
      state.moonClicks = 0;
      unlockSecret("night_watcher", "toast.night.title", "toast.night.desc", "./assets/img/achievements/ach-kotsyk.webp");
    }
  };
  document.getElementById("moon-trigger")?.addEventListener("click", handleNightClick);
  document.getElementById("crest-trigger")?.addEventListener("click", handleNightClick);

  // Secret popover toggle
  const secretBtn = document.getElementById("secret-counter-btn");
  const secretPop = document.getElementById("secret-hint-popover");
  if (secretBtn && secretPop) {
    secretBtn.addEventListener("click", () => {
      const open = secretBtn.getAttribute("aria-expanded") === "true";
      secretBtn.setAttribute("aria-expanded", String(!open));
      secretPop.hidden = open;
    });
    document.addEventListener("click", (e) => {
      if (!secretBtn.contains(e.target) && !secretPop.contains(e.target)) {
        secretBtn.setAttribute("aria-expanded", "false");
        secretPop.hidden = true;
      }
    });
  }

  // Audio controls
  document.getElementById("header-audio-btn")?.addEventListener("click", togglePlayPause);
  document.getElementById("hero-play-btn")?.addEventListener("click", togglePlayPause);
  document.getElementById("audio-play")?.addEventListener("click", togglePlayPause);
  document.getElementById("audio-prev")?.addEventListener("click", () => loadAndPlayTrack(state.trackIndex - 1, true));
  document.getElementById("audio-next")?.addEventListener("click", () => loadAndPlayTrack(state.trackIndex + 1, true));
  document.getElementById("jump-audio-btn")?.addEventListener("click", () => {
    document.getElementById("audio")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    if (!state.isPlaying) loadAndPlayTrack(state.trackIndex, true);
  });

  const seekEl = document.getElementById("audio-seek");
  const curEl = document.getElementById("audio-current");
  const durEl = document.getElementById("audio-duration");
  const volEl = document.getElementById("audio-volume");
  const muteBtn = document.getElementById("audio-mute");

  audioEl.addEventListener("loadedmetadata", () => {
    if (durEl) durEl.textContent = formatTime(audioEl.duration);
  });
  audioEl.addEventListener("timeupdate", () => {
    if (curEl) curEl.textContent = formatTime(audioEl.currentTime);
    if (seekEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      seekEl.value = String((audioEl.currentTime / audioEl.duration) * 100);
    }
  });
  audioEl.addEventListener("ended", () => loadAndPlayTrack(state.trackIndex + 1, true));

  seekEl?.addEventListener("input", () => {
    if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      audioEl.currentTime = (Number(seekEl.value) / 100) * audioEl.duration;
    }
  });

  volEl?.addEventListener("input", () => {
    audioEl.volume = Number(volEl.value);
    audioEl.muted = audioEl.volume === 0;
    if (muteBtn) muteBtn.textContent = audioEl.muted ? "🔇" : "🔊";
  });

  muteBtn?.addEventListener("click", () => {
    audioEl.muted = !audioEl.muted;
    muteBtn.textContent = audioEl.muted ? "🔇" : "🔊";
  });
}

function initHeaderAndScrollProgress() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");

  const update = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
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
  const base = formatMode === "space" ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(value);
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

  const duration = target > 100 ? 1050 : 720;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatMetric(Math.round(target * eased), formatMode, suffix);
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function initScrollReveals() {
  const revealNodes = document.querySelectorAll(".reveal");
  const progressFills = document.querySelectorAll(".progress-fill[data-progress]");

  const fillBars = () => {
    progressFills.forEach((bar) => {
      bar.style.width = `${bar.dataset.progress}%`;
    });
  };

  const revealNode = (el) => {
    if (el.classList.contains("is-visible")) return;
    el.classList.add("is-visible");
    const metricValue = el.querySelector("[data-count-target]");
    if (metricValue) animateMetric(metricValue);
    if (el.classList.contains("progress-bars-card")) fillBars();
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach(revealNode);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Math.min(Number(el.dataset.delay || 0), 140);
        window.setTimeout(() => revealNode(el), delay);
        observer.unobserve(el);

        // Reveal sibling items in the same section smoothly so no half-hidden grid rows appear
        const parentSection = el.closest("section");
        if (parentSection && el.classList.contains("section-header")) {
          parentSection.querySelectorAll(".reveal").forEach((sib) => {
            const sibDelay = Math.min(Number(sib.dataset.delay || 0), 180);
            window.setTimeout(() => revealNode(sib), sibDelay);
            observer.unobserve(sib);
          });
        }
      });
    },
    { threshold: 0.02, rootMargin: "80px 0px 80px 0px" }
  );

  revealNodes.forEach((node) => observer.observe(node));

  const revealVisibleOnScroll = () => {
    const thresholdY = window.innerHeight + 100;
    revealNodes.forEach((node) => {
      if (node.classList.contains("is-visible")) return;
      const rect = node.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        revealNode(node);
        observer.unobserve(node);
      }
    });
  };

  window.addEventListener("hashchange", () => window.setTimeout(revealVisibleOnScroll, 60));
  window.addEventListener("scroll", revealVisibleOnScroll, { passive: true });
  revealVisibleOnScroll();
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
    const count = Math.min(52, Math.max(20, Math.floor((width * height) / 34000)));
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

const releaseState = {
  mode: "locked", // "locked" | "publishing" | "live"
  preview: new URLSearchParams(window.location.search).get("preview_release") === "1",
  timerId: 0,
  pollId: 0,
  initialized: false,
};

function renderReleaseUI() {
  const card = document.getElementById("release-countdown-card");
  if (!card) return;

  const isRu = state.lang === "ru";
  const heroStatus = document.getElementById("hero-status-text");
  const label = document.getElementById("release-countdown-label");
  const grid = document.getElementById("countdown-grid");
  const note = document.getElementById("release-status-note");

  const winCard = document.getElementById("dl-win-card");
  const apkCard = document.getElementById("dl-apk-card");
  const winBtn = document.getElementById("dl-win-btn");
  const apkBtn = document.getElementById("dl-apk-btn");
  const winText = document.getElementById("dl-win-btn-text");
  const apkText = document.getElementById("dl-apk-btn-text");
  const winSize = document.getElementById("dl-win-size");
  const apkSize = document.getElementById("dl-apk-size");

  if (winSize) winSize.textContent = isRu ? RELEASE_CONFIG.windows.sizeRu : RELEASE_CONFIG.windows.sizeEn;
  if (apkSize) apkSize.textContent = isRu ? RELEASE_CONFIG.android.sizeRu : RELEASE_CONFIG.android.sizeEn;

  const isLive = releaseState.mode === "live";
  const isPublishing = releaseState.mode === "publishing";

  card.classList.toggle("is-live", isLive);
  if (winCard) winCard.classList.toggle("is-locked", !isLive);
  if (apkCard) apkCard.classList.toggle("is-locked", !isLive);

  if (heroStatus) {
    heroStatus.textContent = isLive ? t("hero.badgeLive") : t("hero.badge");
  }

  if (isLive) {
    if (label) label.textContent = t("download.countdownLive");
    if (grid) grid.hidden = true;
    if (note) note.textContent = t("download.liveNote");

    if (winBtn) {
      winBtn.setAttribute("href", RELEASE_CONFIG.windows.url);
      winBtn.setAttribute("download", RELEASE_CONFIG.windows.filename);
      winBtn.setAttribute("aria-disabled", "false");
      winBtn.removeAttribute("tabindex");
    }
    if (apkBtn) {
      apkBtn.setAttribute("href", RELEASE_CONFIG.android.url);
      apkBtn.setAttribute("download", RELEASE_CONFIG.android.filename);
      apkBtn.setAttribute("aria-disabled", "false");
      apkBtn.removeAttribute("tabindex");
    }
    if (winText) winText.textContent = t("download.btnWinLive");
    if (apkText) apkText.textContent = t("download.btnApkLive");
  } else {
    if (label) label.textContent = isPublishing ? t("download.countdownPublishing") : t("download.countdownLabel");
    if (grid) grid.hidden = isPublishing;
    if (note) note.textContent = isPublishing ? t("download.publishingNote") : t("download.lockedNote");

    if (winBtn) {
      winBtn.removeAttribute("href");
      winBtn.removeAttribute("download");
      winBtn.setAttribute("aria-disabled", "true");
      winBtn.setAttribute("tabindex", "-1");
    }
    if (apkBtn) {
      apkBtn.removeAttribute("href");
      apkBtn.removeAttribute("download");
      apkBtn.setAttribute("aria-disabled", "true");
      apkBtn.setAttribute("tabindex", "-1");
    }
    if (winText) winText.textContent = t("download.btnLocked");
    if (apkText) apkText.textContent = t("download.btnLocked");
  }
}

function initReleaseDownload() {
  if (releaseState.initialized) return;
  releaseState.initialized = true;

  const unlockMs = Date.parse(RELEASE_CONFIG.unlockAtIso);
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");

  // Copy SHA-256 handlers
  document.querySelectorAll("[data-copy-sha]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kind = btn.dataset.copySha;
      const hash = kind === "apk" ? RELEASE_CONFIG.android.sha256 : RELEASE_CONFIG.windows.sha256;
      try {
        await navigator.clipboard.writeText(hash);
        const orig = t("download.copySha");
        btn.textContent = t("download.copiedSha");
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch (_err) {
        const valEl = document.getElementById(kind === "apk" ? "sha-apk-val" : "sha-win-val");
        if (valEl) {
          const range = document.createRange();
          range.selectNodeContents(valEl);
          const sel = window.getSelection();
          if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
          }
        }
      }
    });
  });

  if (releaseState.preview) {
    releaseState.mode = "live";
    renderReleaseUI();
    return;
  }

  const checkReleaseLive = async () => {
    try {
      const res = await fetch(RELEASE_CONFIG.apiUrl, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && !data.draft) {
          releaseState.mode = "live";
          if (releaseState.pollId) window.clearInterval(releaseState.pollId);
          renderReleaseUI();
          return;
        }
      } else if (res.status !== 404 && Date.now() >= unlockMs + 20 * 60 * 1000) {
        // Fallback for rate-limited shared IPs well after the scheduled unlock window
        releaseState.mode = "live";
        if (releaseState.pollId) window.clearInterval(releaseState.pollId);
        renderReleaseUI();
        return;
      }
    } catch (_err) {
      if (Date.now() >= unlockMs + 20 * 60 * 1000) {
        releaseState.mode = "live";
        if (releaseState.pollId) window.clearInterval(releaseState.pollId);
        renderReleaseUI();
        return;
      }
    }

    if (releaseState.mode !== "publishing") {
      releaseState.mode = "publishing";
      renderReleaseUI();
    }
  };

  const updateCountdown = () => {
    const diff = unlockMs - Date.now();
    if (diff <= 0) {
      if (releaseState.timerId) {
        window.clearInterval(releaseState.timerId);
        releaseState.timerId = 0;
      }
      checkReleaseLive();
      if (!releaseState.pollId) {
        releaseState.pollId = window.setInterval(checkReleaseLive, 30000);
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
    if (cdHours) cdHours.textContent = String(hours).padStart(2, "0");
    if (cdMinutes) cdMinutes.textContent = String(minutes).padStart(2, "0");
    if (cdSeconds) cdSeconds.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  if (releaseState.mode === "locked") {
    releaseState.timerId = window.setInterval(updateCountdown, 1000);
  }
  renderReleaseUI();
}

applyLanguage("ru", false);
initReleaseDownload();
initInteractions();
initHeaderAndScrollProgress();
initCardSpotlights();
initScrollReveals();
initTwilightCanvas();

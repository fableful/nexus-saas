/* ============================================================
   NEXUS — i18n.js
   Lightweight client-side translation engine + dictionary.
   Languages: EN (source) · RU · UZ (Latin).
   How it works:
     - Walks every text node once, remembers the original English.
     - On switch, looks the normalized string up in DICT and swaps
       it in place (keeps surrounding whitespace, skips code/pre).
     - Choice persists in localStorage across pages.
   Loaded AFTER shared.js so the injected nav/footer already exist.
   ============================================================ */
(function () {
  'use strict';

  var STORE_KEY = 'nexus-lang';

  /* DICT["English"] = ["Русский", "O'zbekcha"] */
  var DICT = {

    /* ---------- shared chrome: nav, drawer, footer ---------- */
    "Skip to content": ["К содержимому", "Kontentga o'tish"],
    "Home": ["Главная", "Bosh sahifa"],
    "Product": ["Продукт", "Mahsulot"],
    "Pricing": ["Цены", "Narxlar"],
    "Customers": ["Клиенты", "Mijozlar"],
    "Company": ["Компания", "Kompaniya"],
    "Docs": ["Документация", "Hujjatlar"],
    "Changelog": ["Обновления", "Yangilanishlar"],
    "Blog": ["Блог", "Blog"],
    "Contact": ["Контакты", "Aloqa"],
    "Sign in": ["Войти", "Kirish"],
    "Get Started →": ["Начать →", "Boshlash →"],
    "The AI analytics platform built for modern teams. Ship insights 10× faster.": ["AI-платформа аналитики для современных команд. Инсайты в 10× быстрее.", "Zamonaviy jamoalar uchun AI-tahlil platformasi. Xulosalar 10× tezroq."],
    "Work email": ["Рабочий email", "Ish emaili"],
    "Features": ["Возможности", "Imkoniyatlar"],
    "Integrations": ["Интеграции", "Integratsiyalar"],
    "About": ["О нас", "Biz haqimizda"],
    "Careers": ["Вакансии", "Bo'sh ish o'rinlari"],
    "Documentation": ["Документация", "Hujjatlar"],
    "API Reference": ["Справочник API", "API ma'lumotnomasi"],
    "System Status": ["Статус системы", "Tizim holati"],
    "Community": ["Сообщество", "Hamjamiyat"],
    "Support": ["Поддержка", "Yordam"],
    "Legal": ["Право", "Huquqiy"],
    "Privacy": ["Конфиденциальность", "Maxfiylik"],
    "Terms": ["Условия", "Shartlar"],
    "Security": ["Безопасность", "Xavfsizlik"],
    "Compliance": ["Соответствие", "Muvofiqlik"],
    "Resources": ["Ресурсы", "Resurslar"],
    "© 2026 NEXUS Inc. · San Francisco": ["© 2026 NEXUS Inc. · Сан-Франциско", "© 2026 NEXUS Inc. · San-Fransisko"],

    /* ---------- common buttons & phrases ---------- */
    "Start free trial →": ["Начать бесплатно →", "Bepul sinovni boshlash →"],
    "Talk to sales": ["Связаться с отделом продаж", "Sotuv bo'limi bilan bog'laning"],
    "Talk to sales →": ["Связаться с продажами →", "Sotuv bo'limiga yozing →"],
    "Contact sales": ["Связаться с продажами", "Sotuv bo'limiga murojaat"],
    "Learn more →": ["Подробнее →", "Batafsil →"],
    "Connect →": ["Подключить →", "Ulash →"],
    "No credit card required · 14-day trial · Cancel anytime": ["Банковская карта не нужна · 14 дней бесплатно · Отмена в любой момент", "Bank kartasi shart emas · 14 kunlik sinov · Istalgan vaqtda bekor qilish"],
    "Most popular": ["Самый популярный", "Eng ommabop"],
    "▶ Watch demo": ["▶ Смотреть демо", "▶ Demo ko'rish"],
    "Read the docs →": ["Читать документацию →", "Hujjatlarni o'qish →"],
    "Monthly": ["Помесячно", "Oylik"],
    "Yearly": ["За год", "Yillik"],
    "Copy": ["Копировать", "Nusxalash"],

    /* ---------- index: hero ---------- */
    "🎉 NEXUS 3.0 is here — See what's new →": ["🎉 Вышел NEXUS 3.0 — смотрите, что нового →", "🎉 NEXUS 3.0 chiqdi — yangiliklarni ko'ring →"],
    "The AI analytics platform": ["AI-платформа аналитики,", "Zamonaviy jamoalar uchun"],
    "built for modern teams.": ["созданная для современных команд.", "yaratilgan AI-tahlil platformasi."],
    "Ship insights 10x faster with AI-powered dashboards, real-time collaboration, and workflows that just work.": ["Получайте инсайты в 10 раз быстрее: AI-дашборды, совместная работа в реальном времени и автоматизации, которые просто работают.", "AI-dashboardlar, real vaqtdagi hamkorlik va shunchaki ishlaydigan avtomatlashtirishlar bilan xulosalarni 10 barobar tez oling."],
    "Trusted by 5,000+ teams": ["Нам доверяют 5 000+ команд", "5 000+ jamoa ishonadi"],
    "GDPR compliant": ["Соответствие GDPR", "GDPR talablariga mos"],
    "99.99% uptime": ["Аптайм 99,99%", "99,99% ishlash vaqti"],
    "Trusted by teams at": ["Нам доверяют команды из", "Bizga ishonadigan jamoalar"],

    /* ---------- index: bento ---------- */
    "01 — Platform": ["01 — Платформа", "01 — Platforma"],
    "Everything you need.": ["Всё, что вам нужно.", "Kerak bo'lgan hamma narsa."],
    "Zero complexity.": ["Ноль сложности.", "Nol murakkablik."],
    "AI-powered insights": ["Инсайты на базе AI", "AI asosidagi xulosalar"],
    "Ask questions in plain language and get charts, anomaly alerts, and narratives back in seconds. Nexus AI reads your whole stack, not just one table.": ["Задавайте вопросы обычным языком и получайте графики, оповещения об аномалиях и выводы за секунды. Nexus AI читает весь ваш стек, а не одну таблицу.", "Savollarni oddiy tilda bering — soniyalarda grafiklar, anomaliya ogohlantirishlari va xulosalar oling. Nexus AI bitta jadvalni emas, butun stekni o'qiydi."],
    "Real-time collab": ["Совместная работа", "Real vaqtda hamkorlik"],
    "Multiplayer dashboards with cursors, comments, and instant presence.": ["Многопользовательские дашборды с курсорами, комментариями и присутствием.", "Kursorlar, izohlar va onlayn ishtirok bilan ko'p foydalanuvchili dashboardlar."],
    "50+ integrations": ["50+ интеграций", "50+ integratsiya"],
    "One-click connections to the tools you already use.": ["Подключение в один клик к инструментам, которыми вы уже пользуетесь.", "Siz ishlatayotgan vositalarga bir bosishda ulanish."],
    "Enterprise security": ["Корпоративная безопасность", "Korporativ xavfsizlik"],
    "Your data encrypted at rest and in transit, audited yearly.": ["Данные зашифрованы при хранении и передаче, ежегодный аудит.", "Ma'lumotlar saqlashda ham, uzatishda ham shifrlanadi; har yili audit."],
    "Automation workflows": ["Рабочие процессы", "Avtomatlashtirish oqimlari"],
    "Trigger alerts, sequences, and syncs from any signal in your data — no code required.": ["Запускайте оповещения, цепочки и синхронизации от любого сигнала в данных — без кода.", "Ma'lumotlaringizdagi istalgan signaldan ogohlantirish, ketma-ketlik va sinxronizatsiyalarni kodsiz ishga tushiring."],
    "uptime": ["аптайм", "ishlash vaqti"],
    "Multi-region, self-healing infrastructure with a public status page.": ["Мультирегиональная самовосстанавливающаяся инфраструктура с публичной страницей статуса.", "Ko'p mintaqali, o'z-o'zini tiklaydigan infratuzilma va ochiq holat sahifasi."],

    /* ---------- index: showcases ---------- */
    "Analytics": ["Аналитика", "Analitika"],
    "Analytics that": ["Аналитика, в которой", "Ma'nosi bor"],
    "make sense.": ["есть смысл.", "analitika."],
    "Most analytics tools bury the answer under forty filters. NEXUS starts with the answer — revenue, retention, conversion — and lets you drill into the why with one click.": ["Большинство аналитических инструментов прячут ответ за сорока фильтрами. NEXUS начинает с ответа — выручка, удержание, конверсия — и позволяет одним кликом разобраться в причинах.", "Ko'p tahlil vositalari javobni qirq filtr ostiga yashiradi. NEXUS javobdan boshlaydi — daromad, ushlab qolish, konversiya — va sababini bir bosishda ochib beradi."],
    "Every chart is live, every metric is defined once and reused everywhere, so your team finally argues about decisions instead of numbers.": ["Каждый график живой, каждая метрика определяется один раз и используется везде — команда наконец спорит о решениях, а не о цифрах.", "Har bir grafik jonli, har bir metrika bir marta aniqlanib hamma joyda qo'llanadi — jamoa raqamlar emas, qarorlar haqida bahslashadi."],
    "Real-time dashboards that update in under a second": ["Дашборды в реальном времени с обновлением быстрее секунды", "Bir soniyadan tez yangilanadigan real vaqt dashboardlari"],
    "Metric layer: define KPIs once, trust them everywhere": ["Слой метрик: определите KPI один раз — доверяйте им везде", "Metrika qatlami: KPI'ni bir marta aniqlang, hamma joyda ishoning"],
    "Cohorts, funnels, and retention out of the box": ["Когорты, воронки и удержание из коробки", "Kogortalar, voronkalar va ushlab qolish — tayyor holda"],
    "Anomaly detection that pings you before customers do": ["Поиск аномалий, который напишет вам раньше клиентов", "Mijozlardan oldin sizga xabar beradigan anomaliya aniqlash"],
    "AI": ["AI", "AI"],
    "Chat with": ["Общайтесь со", "Ma'lumotlaringiz bilan"],
    "your data.": ["своими данными.", "suhbatlashing."],
    "\"Why did churn spike in November?\" is a full analysis project in most tools. In NEXUS it's a sentence. The AI joins your billing, product, and support data, shows its sources, and answers with charts — not hallucinations.": ["«Почему в ноябре вырос отток?» — в большинстве инструментов это целый проект. В NEXUS — одно предложение. AI объединяет данные биллинга, продукта и поддержки, показывает источники и отвечает графиками, а не галлюцинациями.", "«Nega noyabrda churn oshdi?» — ko'p vositalarda bu butun loyiha. NEXUS'da bu bitta jumla. AI billing, mahsulot va yordam ma'lumotlarini birlashtirib, manbalarni ko'rsatadi va grafiklar bilan javob beradi."],
    "Natural-language queries across every connected source": ["Запросы на естественном языке ко всем подключённым источникам", "Barcha ulangan manbalarga oddiy tildagi so'rovlar"],
    "Cited answers — every number links back to raw data": ["Ответы с источниками — каждая цифра ведёт к сырым данным", "Manbali javoblar — har bir raqam xom ma'lumotga bog'lanadi"],
    "One-click follow-ups: campaigns, exports, alerts": ["Действия в один клик: кампании, экспорт, оповещения", "Bir bosishda davomi: kampaniyalar, eksport, ogohlantirishlar"],
    "Scheduled AI digests delivered to Slack or email": ["AI-дайджесты по расписанию в Slack или на почту", "Slack yoki emailga rejali AI-dayjestlar"],
    "Explore Nexus AI →": ["Изучить Nexus AI →", "Nexus AI bilan tanishing →"],
    "Collaboration": ["Совместная работа", "Hamkorlik"],
    "Work like": ["Работайте как", "Yagona jamoa kabi"],
    "one team.": ["одна команда.", "ishlang."],
    "Insights die in screenshots. NEXUS keeps analysis where the work happens — shared boards, live cursors, comments on any datapoint, and tasks that link straight to the chart that spawned them.": ["Инсайты умирают в скриншотах. NEXUS держит аналитику там, где идёт работа: общие доски, живые курсоры, комментарии к любой точке данных и задачи со ссылкой на график-источник.", "Xulosalar skrinshotlarda o'lib qoladi. NEXUS tahlilni ish joyida saqlaydi: umumiy doskalar, jonli kursorlar, istalgan nuqtaga izohlar va grafikka bog'langan vazifalar."],
    "Multiplayer editing with presence and live cursors": ["Совместное редактирование с присутствием и живыми курсорами", "Ishtirok va jonli kursorlar bilan birgalikda tahrirlash"],
    "Comment threads pinned to specific datapoints": ["Ветки комментариев, закреплённые за точками данных", "Aniq ma'lumot nuqtalariga biriktirilgan izoh zanjirlari"],
    "Kanban boards connected to metrics and goals": ["Канбан-доски, связанные с метриками и целями", "Metrikalar va maqsadlarga ulangan kanban doskalari"],
    "Granular sharing: team, org, or public link": ["Гибкий доступ: команда, организация или публичная ссылка", "Moslashuvchan ulashish: jamoa, tashkilot yoki ochiq havola"],
    "See collaboration →": ["Смотреть совместную работу →", "Hamkorlikni ko'rish →"],

    /* ---------- index: workflow / stats / dev ---------- */
    "02 — Automation": ["02 — Автоматизация", "02 — Avtomatlashtirish"],
    "Build automations": ["Создавайте автоматизации", "Avtomatlashtirishlarni"],
    "without code.": ["без кода.", "kodsiz yarating."],
    "Drag, drop, deploy. If your data can detect it, a NEXUS workflow can act on it.": ["Перетащили, отпустили, запустили. Если данные это видят — процесс NEXUS может на это отреагировать.", "Torting, tashlang, ishga tushiring. Ma'lumotlaringiz sezgan narsaga NEXUS oqimi javob bera oladi."],
    "Any trigger": ["Любой триггер", "Istalgan trigger"],
    "Metric thresholds, anomalies, schedules, webhooks — start from any signal.": ["Пороги метрик, аномалии, расписания, вебхуки — старт от любого сигнала.", "Metrika chegaralari, anomaliyalar, jadval, webhooklar — istalgan signaldan boshlang."],
    "Branching logic": ["Ветвление логики", "Tarmoqlanuvchi mantiq"],
    "If/else conditions, delays, and AI steps compose into real business logic.": ["Условия if/else, задержки и AI-шаги складываются в настоящую бизнес-логику.", "If/else shartlari, kechikishlar va AI qadamlari haqiqiy biznes mantiqqa aylanadi."],
    "50+ actions": ["50+ действий", "50+ amal"],
    "Slack, email, CRM updates, tickets — or call your own API with a webhook.": ["Slack, почта, обновления CRM, тикеты — или вызов вашего API через вебхук.", "Slack, email, CRM yangilash, tiketlar — yoki webhook orqali o'z API'ingizni chaqiring."],
    "Faster shipping": ["Быстрее релизы", "Tezroq yetkazish"],
    "Teams onboard": ["Команд с нами", "Jamoalar biz bilan"],
    "Uptime SLA": ["SLA по аптайму", "Ishlash vaqti SLA"],
    "Global support": ["Глобальная поддержка", "Global yordam"],
    "Developers": ["Разработчикам", "Dasturchilar uchun"],
    "Built for": ["Создано для", "Dasturchilar uchun"],
    "developers.": ["разработчиков.", "yaratilgan."],
    "Instrument once with a type-safe SDK, deploy dashboards from CI, and query everything over GraphQL or REST. Your schema is the source of truth — events autocomplete in your editor.": ["Один раз подключите типобезопасный SDK, деплойте дашборды из CI и запрашивайте всё через GraphQL или REST. Схема — источник истины: события автодополняются прямо в редакторе.", "Tipga xavfsiz SDK'ni bir marta ulang, dashboardlarni CI'dan joylang, hammasini GraphQL yoki REST orqali so'rang. Sxema — haqiqat manbai: hodisalar muharririnigizda avtoto'ldiriladi."],
    "Type-safe SDKs for TypeScript, Python, Go, and Ruby": ["Типобезопасные SDK для TypeScript, Python, Go и Ruby", "TypeScript, Python, Go va Ruby uchun tipga xavfsiz SDK'lar"],
    "GraphQL + REST APIs with 99.99% uptime SLA": ["GraphQL + REST API с SLA 99,99%", "99,99% SLA bilan GraphQL + REST API"],
    "CLI for schema sync, previews, and deploys": ["CLI для синхронизации схем, превью и деплоев", "Sxema sinxronizatsiyasi, oldindan ko'rish va deploy uchun CLI"],
    "Webhooks and an OpenAPI 3.1 spec for everything": ["Вебхуки и спецификация OpenAPI 3.1 для всего", "Webhooklar va hamma narsa uchun OpenAPI 3.1 spetsifikatsiyasi"],

    /* ---------- index: testimonials / steps / integrations ---------- */
    "03 — Customers": ["03 — Клиенты", "03 — Mijozlar"],
    "Loved by teams": ["Нас любят команды", "Butun dunyo jamoalari"],
    "worldwide.": ["по всему миру.", "bizni yaxshi ko'radi."],
    "\"We replaced three tools with NEXUS and our weekly reporting went from a day to eleven minutes.\"": ["«Мы заменили три инструмента на NEXUS, и еженедельная отчётность сократилась с целого дня до одиннадцати минут».", "«Uchta vositani NEXUS bilan almashtirdik — haftalik hisobot bir kundan o'n bir daqiqaga tushdi»."],
    "\"The SDK is the best I've used. Typed events, instant deploys, zero drift between code and dashboards.\"": ["«Лучший SDK, с которым я работал. Типизированные события, мгновенные деплои, ноль расхождений между кодом и дашбордами».", "«Men ishlatgan eng yaxshi SDK. Tiplangan hodisalar, oniy deploylar, kod va dashboardlar orasida nol farq»."],
    "\"Nexus AI caught a churn pattern we'd missed for two quarters. It paid for itself in a week.\"": ["«Nexus AI нашёл паттерн оттока, который мы упускали два квартала. Окупился за неделю».", "«Nexus AI biz ikki chorak sezmagan churn naqshini topdi. Bir haftada o'zini oqladi»."],
    "Head of Product, Lumen": ["Директор по продукту, Lumen", "Mahsulot bo'yicha direktor, Lumen"],
    "Staff Engineer, Vertex": ["Ведущий инженер, Vertex", "Bosh muhandis, Vertex"],
    "Founder & CEO, Aria Labs": ["Основатель и CEO, Aria Labs", "Asoschi va CEO, Aria Labs"],
    "04 — Getting started": ["04 — Начало работы", "04 — Ishni boshlash"],
    "Get started": ["Запуститесь", "Bir necha daqiqada"],
    "in minutes.": ["за минуты.", "ishga tushing."],
    "Connect your data": ["Подключите данные", "Ma'lumotlarni ulang"],
    "Plug into 50+ sources — warehouses, billing, product events — with guided one-click setup.": ["Подключайтесь к 50+ источникам — хранилища, биллинг, продуктовые события — с настройкой в один клик.", "50+ manbaga ulaning — omborlar, billing, mahsulot hodisalari — bir bosishli yo'riqnoma bilan."],
    "Configure workflows": ["Настройте процессы", "Oqimlarni sozlang"],
    "Drag, drop, deploy. Alerts, digests, and automations live in the same canvas as your data.": ["Перетащите, отпустите, запустите. Оповещения, дайджесты и автоматизации живут на одном холсте с данными.", "Torting, tashlang, ishga tushiring. Ogohlantirishlar, dayjestlar va avtomatlashtirishlar ma'lumotlar bilan bitta kanvasda."],
    "Ship insights": ["Доставляйте инсайты", "Xulosalarni yetkazing"],
    "Real-time dashboards for your whole team — in the app, in Slack, or embedded in your product.": ["Дашборды в реальном времени для всей команды — в приложении, в Slack или внутри вашего продукта.", "Butun jamoa uchun real vaqt dashboardlari — ilovada, Slack'da yoki mahsulotingiz ichida."],
    "05 — Integrations": ["05 — Интеграции", "05 — Integratsiyalar"],
    "Works with": ["Работает с", "Sizning stekingiz bilan"],
    "your stack.": ["вашим стеком.", "ishlaydi."],

    /* ---------- index: pricing teaser ---------- */
    "06 — Pricing": ["06 — Цены", "06 — Narxlar"],
    "Simple, transparent": ["Простые и прозрачные", "Oddiy va shaffof"],
    "pricing.": ["цены.", "narxlar."],
    "Starter": ["Starter", "Starter"],
    "For personal projects": ["Для личных проектов", "Shaxsiy loyihalar uchun"],
    "/mo": ["/мес", "/oy"],
    "1 user, 3 projects": ["1 пользователь, 3 проекта", "1 foydalanuvchi, 3 loyiha"],
    "10K events / month": ["10 тыс. событий / месяц", "Oyiga 10 ming hodisa"],
    "Community support": ["Поддержка сообщества", "Hamjamiyat yordami"],
    "Free forever": ["Бесплатно навсегда", "Abadiy bepul"],
    "For growing teams": ["Для растущих команд", "O'sayotgan jamoalar uchun"],
    "/user/mo": ["/польз./мес", "/foyd./oy"],
    "Unlimited users & projects": ["Безлимит пользователей и проектов", "Cheksiz foydalanuvchi va loyihalar"],
    "1M events / month + AI features": ["1 млн событий / месяц + AI-функции", "Oyiga 1 mln hodisa + AI funksiyalar"],
    "All integrations, priority support": ["Все интеграции, приоритетная поддержка", "Barcha integratsiyalar, ustuvor yordam"],
    "Try free →": ["Попробовать бесплатно →", "Bepul sinash →"],
    "For scale": ["Для масштаба", "Katta miqyos uchun"],
    "Custom": ["Индивидуально", "Kelishilgan"],
    "Everything in Pro": ["Всё из Pro", "Pro'dagi hamma narsa"],
    "SSO, SLA, audit logs": ["SSO, SLA, журналы аудита", "SSO, SLA, audit jurnallari"],
    "Dedicated CSM": ["Персональный менеджер", "Shaxsiy menejer (CSM)"],
    "See full pricing comparison →": ["Смотреть полное сравнение тарифов →", "To'liq narx taqqoslashini ko'rish →"],

    /* ---------- index: security / mobile / faq / cta ---------- */
    "Enterprise-grade": ["Безопасность", "Korporativ darajadagi"],
    "security.": ["корпоративного уровня.", "xavfsizlik."],
    "Your data is your business. Ours is protecting it — with encryption everywhere, audited controls, and residency options that keep legal happy.": ["Ваши данные — ваш бизнес. Наш — их защита: шифрование повсюду, аудируемые контроли и резидентность данных, которая радует юристов.", "Ma'lumotlaringiz — sizning biznesingiz. Bizniki — ularni himoya qilish: hamma joyda shifrlash, auditdan o'tgan nazorat va yuristlarni xursand qiladigan rezidentlik."],
    "SOC 2 Type II, ISO 27001, GDPR, HIPAA-ready": ["SOC 2 Type II, ISO 27001, GDPR, готовность к HIPAA", "SOC 2 Type II, ISO 27001, GDPR, HIPAA'ga tayyor"],
    "AES-256 at rest, TLS 1.3 in transit, HSM-backed keys": ["AES-256 при хранении, TLS 1.3 при передаче, ключи в HSM", "Saqlashda AES-256, uzatishda TLS 1.3, HSM kalitlari"],
    "SAML SSO, SCIM, role-based access, full audit logs": ["SAML SSO, SCIM, ролевой доступ, полные журналы аудита", "SAML SSO, SCIM, rolga asoslangan kirish, to'liq audit jurnallari"],
    "EU and US data residency": ["Резидентность данных в ЕС и США", "Ma'lumotlar YeI va AQShda saqlanishi"],
    "Security overview →": ["Обзор безопасности →", "Xavfsizlik sharhi →"],
    "Mobile": ["Мобильное", "Mobil"],
    "Take NEXUS": ["Берите NEXUS", "NEXUS'ni o'zingiz bilan"],
    "anywhere.": ["с собой.", "olib yuring."],
    "Your KPIs, AI digests, and anomaly alerts — in your pocket. Approve workflows and answer \"how are we doing?\" from the airport lounge.": ["Ваши KPI, AI-дайджесты и оповещения об аномалиях — в кармане. Подтверждайте процессы и отвечайте «как у нас дела?» из зала ожидания аэропорта.", "KPI'laringiz, AI-dayjestlar va anomaliya ogohlantirishlari — cho'ntagingizda. Oqimlarni tasdiqlang va «ishlarimiz qanday?» degan savolga aeroportdan javob bering."],
    "07 — FAQ": ["07 — Вопросы", "07 — Savollar"],
    "Common": ["Частые", "Ko'p so'raladigan"],
    "questions.": ["вопросы.", "savollar."],
    "How long does setup take?": ["Сколько занимает настройка?", "Sozlash qancha vaqt oladi?"],
    "Most teams see their first live dashboard within 15 minutes. Connect a source, pick a template, done. Warehouse connections (Snowflake, BigQuery, Redshift) take a bit longer if your security review is involved.": ["Большинство команд видят первый живой дашборд за 15 минут: подключите источник, выберите шаблон — готово. Подключение хранилищ (Snowflake, BigQuery, Redshift) занимает дольше, если требуется проверка безопасности.", "Ko'p jamoalar birinchi jonli dashboardni 15 daqiqada ko'radi: manbani ulang, shablon tanlang — tayyor. Ombor ulanishlari (Snowflake, BigQuery, Redshift) xavfsizlik tekshiruvi bo'lsa biroz ko'proq vaqt oladi."],
    "Do I need to know SQL?": ["Нужно ли знать SQL?", "SQL bilish kerakmi?"],
    "No. Ask questions in plain language and Nexus AI writes the queries. SQL power users get a full editor with autocomplete against your live schema whenever they want it.": ["Нет. Задавайте вопросы обычным языком — Nexus AI сам напишет запросы. Опытным пользователям SQL доступен полноценный редактор с автодополнением по живой схеме.", "Yo'q. Savollarni oddiy tilda bering — so'rovlarni Nexus AI yozadi. SQL biluvchilar uchun jonli sxema bo'yicha avtoto'ldiruvchi to'liq muharrir bor."],
    "How is my data secured?": ["Как защищены мои данные?", "Ma'lumotlarim qanday himoyalanadi?"],
    "AES-256 encryption at rest, TLS 1.3 in transit, SOC 2 Type II and ISO 27001 certified, with EU or US data residency. Enterprise plans add customer-managed keys and a signed DPA.": ["Шифрование AES-256 при хранении, TLS 1.3 при передаче, сертификаты SOC 2 Type II и ISO 27001, резидентность в ЕС или США. Enterprise добавляет клиентские ключи и подписанный DPA.", "Saqlashda AES-256, uzatishda TLS 1.3, SOC 2 Type II va ISO 27001 sertifikatlari, ma'lumotlar YeI yoki AQShda. Enterprise rejasida mijoz boshqaradigan kalitlar va imzolangan DPA qo'shiladi."],
    "Can I try Pro before paying?": ["Можно ли попробовать Pro до оплаты?", "Pro'ni to'lashdan oldin sinab ko'rsam bo'ladimi?"],
    "Yes — every workspace starts with a 14-day Pro trial. No credit card required. When it ends you keep your data and drop to the free Starter plan unless you upgrade.": ["Да — каждое рабочее пространство начинается с 14-дневного триала Pro. Карта не нужна. По окончании данные сохраняются, и вы переходите на бесплатный Starter, если не обновитесь.", "Ha — har bir ish maydoni 14 kunlik Pro sinovi bilan boshlanadi. Karta shart emas. Tugagach ma'lumotlar saqlanadi va yangilamasangiz bepul Starter'ga o'tasiz."],
    "What counts as an event?": ["Что считается событием?", "Nima hodisa hisoblanadi?"],
    "Any row ingested through the SDK, API, or an integration — a page view, a payment, a support ticket. Warehouse-native queries don't consume events at all.": ["Любая строка, полученная через SDK, API или интеграцию: просмотр страницы, платёж, тикет поддержки. Запросы warehouse-native события не расходуют вовсе.", "SDK, API yoki integratsiya orqali kelgan har qanday qator: sahifa ko'rish, to'lov, yordam tiketi. Warehouse-native so'rovlar hodisalarni umuman sarflamaydi."],
    "Does the AI train on my data?": ["Обучается ли AI на моих данных?", "AI mening ma'lumotlarimda o'qitiladimi?"],
    "No. Your data is never used to train models. AI queries run in an isolated context, and Enterprise plans can pin inference to a specific region.": ["Нет. Ваши данные никогда не используются для обучения моделей. AI-запросы выполняются в изолированном контексте, а Enterprise может закрепить инференс за конкретным регионом.", "Yo'q. Ma'lumotlaringiz hech qachon model o'qitishda ishlatilmaydi. AI so'rovlari izolyatsiyalangan kontekstda ishlaydi, Enterprise'da inferensni muayyan mintaqaga biriktirish mumkin."],
    "Can I embed dashboards in my product?": ["Можно ли встроить дашборды в мой продукт?", "Dashboardlarni mahsulotimga joylashtira olamanmi?"],
    "Yes. Embedded analytics with row-level security is included in Pro. White-label embedding (your logo, your domain) is available as an add-on.": ["Да. Встраиваемая аналитика с защитой на уровне строк включена в Pro. White-label (ваш логотип, ваш домен) доступен как дополнение.", "Ha. Qator darajasidagi xavfsizlik bilan o'rnatilgan analitika Pro'ga kiradi. White-label (logotipingiz, domeningiz) qo'shimcha sifatida mavjud."],
    "What happens if I cancel?": ["Что будет при отмене подписки?", "Bekor qilsam nima bo'ladi?"],
    "You keep read access to your dashboards for 30 days and can export everything — data, definitions, and workflow configs — at any time. No lock-in, no exit fees.": ["Доступ на чтение к дашбордам сохраняется 30 дней, экспортировать можно всё — данные, определения, конфигурации процессов — в любой момент. Никакого lock-in и платы за выход.", "Dashboardlarni o'qish huquqi 30 kun saqlanadi, hammasini — ma'lumotlar, ta'riflar, oqim konfiguratsiyalarini — istalgan payt eksport qilish mumkin. Bog'lanib qolish yo'q, chiqish to'lovi yo'q."],
    "Ready to ship": ["Готовы работать", "Tezroq yetkazishga"],
    "faster?": ["быстрее?", "tayyormisiz?"],
    "Join 5,000+ teams already using NEXUS.": ["Присоединяйтесь к 5 000+ команд, уже использующих NEXUS.", "NEXUS'dan foydalanayotgan 5 000+ jamoaga qo'shiling."],

    /* ---------- product page ---------- */
    "One platform.": ["Одна платформа.", "Bitta platforma."],
    "Every workflow.": ["Все рабочие процессы.", "Barcha ish jarayonlari."],
    "Analytics, AI, automation, and collaboration — designed as one system instead of five tools taped together.": ["Аналитика, AI, автоматизация и совместная работа — как одна система, а не пять инструментов на скотче.", "Analitika, AI, avtomatlashtirish va hamkorlik — skotch bilan ulangan beshta vosita emas, yagona tizim."],
    "Overview": ["Обзор", "Umumiy ko'rinish"],
    "Automation": ["Автоматизация", "Avtomatlashtirish"],
    "01 — Overview": ["01 — Обзор", "01 — Umumiy ko'rinish"],
    "Your entire data story,": ["Вся история ваших данных", "Butun ma'lumotlar tarixingiz —"],
    "one canvas.": ["на одном холсте.", "bitta kanvasda."],
    "NEXUS unifies product analytics, revenue metrics, and operational data into a single workspace. One metric layer feeds every dashboard, every alert, and every AI answer — so the number on the exec dashboard is the number in the engineer's terminal.": ["NEXUS объединяет продуктовую аналитику, метрики выручки и операционные данные в одном пространстве. Единый слой метрик питает каждый дашборд, оповещение и ответ AI — цифра у руководителя совпадает с цифрой в терминале инженера.", "NEXUS mahsulot analitikasi, daromad metrikalari va operatsion ma'lumotlarni yagona maydonda birlashtiradi. Bitta metrika qatlami har bir dashboard, ogohlantirish va AI javobini ta'minlaydi — rahbar ko'rgan raqam muhandis terminalidagi raqam bilan bir xil."],
    "Workspaces mirror how your company actually works: teams, projects, and goals, each with their own boards and permissions, all sharing the same trusted definitions.": ["Рабочие пространства повторяют устройство вашей компании: команды, проекты и цели со своими досками и правами — и общими проверенными определениями.", "Ish maydonlari kompaniyangiz tuzilishini aks ettiradi: jamoalar, loyihalar va maqsadlar — har biri o'z doskalari va huquqlari bilan, ammo umumiy ishonchli ta'riflar asosida."],
    "Unified metric layer across all sources": ["Единый слой метрик по всем источникам", "Barcha manbalar bo'ylab yagona metrika qatlami"],
    "Team workspaces with granular permissions": ["Командные пространства с гибкими правами", "Nozik sozlanadigan huquqli jamoa maydonlari"],
    "Templates for SaaS, e-commerce, and marketplaces": ["Шаблоны для SaaS, e-commerce и маркетплейсов", "SaaS, e-commerce va marketpleyslar uchun shablonlar"],
    "Version history on every dashboard": ["История версий каждого дашборда", "Har bir dashboardning versiya tarixi"],
    "Public sharing and embedded analytics": ["Публичный доступ и встраиваемая аналитика", "Ochiq ulashish va o'rnatilgan analitika"],
    "02 — Analytics": ["02 — Аналитика", "02 — Analitika"],
    "From raw events to": ["От сырых событий", "Xom hodisalardan"],
    "revenue truth.": ["к правде о выручке.", "daromad haqiqatigacha."],
    "Sub-second queries over billions of events. Funnels, cohorts, retention, and attribution are first-class citizens — not SQL you maintain in a wiki.": ["Запросы быстрее секунды по миллиардам событий. Воронки, когорты, удержание и атрибуция — полноценные инструменты, а не SQL из вики.", "Milliardlab hodisalar bo'yicha soniyadan tez so'rovlar. Voronkalar, kogortalar, ushlab qolish va atributsiya — wiki'da saqlanadigan SQL emas, birinchi darajali vositalar."],
    "Anomaly detection watches every metric around the clock and explains what moved, not just that something did.": ["Поиск аномалий следит за каждой метрикой круглосуточно и объясняет, что именно изменилось, а не просто фиксирует факт.", "Anomaliya aniqlash har bir metrikani kechayu kunduz kuzatadi va nimadir o'zgarganini emas, aynan nima o'zgarganini tushuntiradi."],
    "Real-time ingestion — events queryable in <1s": ["Приём в реальном времени — события доступны за <1 с", "Real vaqtda qabul — hodisalar <1 soniyada so'ralishi mumkin"],
    "Funnels, cohorts, retention, and path analysis": ["Воронки, когорты, удержание и анализ путей", "Voronkalar, kogortalar, ushlab qolish va yo'l tahlili"],
    "Geographic and device breakdowns built in": ["Разбивки по географии и устройствам из коробки", "Geografiya va qurilmalar bo'yicha tayyor taqsimotlar"],
    "Automatic anomaly detection with root-cause hints": ["Автопоиск аномалий с подсказками о причинах", "Sabab ishoralari bilan avtomatik anomaliya aniqlash"],
    "Warehouse-native mode for Snowflake & BigQuery": ["Режим warehouse-native для Snowflake и BigQuery", "Snowflake va BigQuery uchun warehouse-native rejim"],
    "CSV, API, and reverse-ETL exports": ["Экспорт в CSV, API и reverse-ETL", "CSV, API va reverse-ETL eksportlari"],
    "03 — Automation": ["03 — Автоматизация", "03 — Avtomatlashtirish"],
    "Insights that": ["Инсайты, которые", "O'zi harakat qiladigan"],
    "act on themselves.": ["действуют сами.", "xulosalar."],
    "A dashboard nobody checks is a report that never happened. NEXUS workflows turn signals into actions: alert the right person, kick off the right sequence, update the right system — automatically.": ["Дашборд, который никто не открывает, — это отчёт, которого не было. Процессы NEXUS превращают сигналы в действия: оповестить нужного человека, запустить нужную цепочку, обновить нужную систему — автоматически.", "Hech kim ochmaydigan dashboard — bo'lmagan hisobot. NEXUS oqimlari signallarni harakatga aylantiradi: kerakli odamni ogohlantiradi, kerakli ketma-ketlikni boshlaydi, kerakli tizimni yangilaydi — avtomatik."],
    "Build visually with triggers, conditions, delays, and AI steps. Test with real historical data before you publish.": ["Собирайте визуально из триггеров, условий, задержек и AI-шагов. Тестируйте на реальных исторических данных до публикации.", "Triggerlar, shartlar, kechikishlar va AI qadamlaridan vizual yig'ing. Nashrdan oldin haqiqiy tarixiy ma'lumotlarda sinang."],
    "Visual builder with if/else branching and delays": ["Визуальный конструктор с ветвлением if/else и задержками", "If/else tarmoqlanish va kechikishlar bilan vizual konstruktor"],
    "Metric, anomaly, schedule, and webhook triggers": ["Триггеры: метрики, аномалии, расписания, вебхуки", "Metrika, anomaliya, jadval va webhook triggerlari"],
    "AI steps: summarize, classify, draft content": ["AI-шаги: суммаризация, классификация, черновики", "AI qadamlari: xulosalash, tasniflash, matn qoralamalari"],
    "Dry-run mode against historical data": ["Режим dry-run на исторических данных", "Tarixiy ma'lumotlarda dry-run rejimi"],
    "Full run history with per-step logs": ["Полная история запусков с логами по шагам", "Har bir qadam jurnallari bilan to'liq ishga tushirish tarixi"],
    "04 — Nexus AI": ["04 — Nexus AI", "04 — Nexus AI"],
    "An analyst that": ["Аналитик, который", "Hech qachon uxlamaydigan"],
    "never sleeps.": ["никогда не спит.", "tahlilchi."],
    "Nexus AI is grounded in your metric layer — it answers with your definitions and shows its sources. No hallucinated numbers, no \"as an AI\" hedging. Ask, drill, act.": ["Nexus AI опирается на ваш слой метрик: отвечает вашими определениями и показывает источники. Без выдуманных цифр и оговорок «как ИИ». Спросите, углубитесь, действуйте.", "Nexus AI metrika qatlamingizga tayanadi: sizning ta'riflaringiz bilan javob beradi va manbalarni ko'rsatadi. To'qilgan raqamlar yo'q. So'rang, chuqurlashing, harakat qiling."],
    "Plain-language questions across every source": ["Вопросы обычным языком ко всем источникам", "Barcha manbalarga oddiy tildagi savollar"],
    "Every answer cites tables, filters, and time ranges": ["Каждый ответ ссылается на таблицы, фильтры и периоды", "Har bir javob jadval, filtr va davrlarni ko'rsatadi"],
    "Proactive digests: anomalies explained overnight": ["Проактивные дайджесты: аномалии объяснены за ночь", "Proaktiv dayjestlar: anomaliyalar tunda izohlanadi"],
    "Draft dashboards and workflows from a prompt": ["Черновики дашбордов и процессов из промпта", "Promptdan dashboard va oqim qoralamalari"],
    "Your data is never used for model training": ["Ваши данные никогда не идут на обучение моделей", "Ma'lumotlaringiz hech qachon model o'qitishda ishlatilmaydi"],
    "Plays well with": ["Дружит со", "Hamma narsa bilan"],
    "everything.": ["всем.", "chiqishadi."],
    "50+ native integrations, two-way where it matters. Pull data in from your warehouse and billing, push insights out to Slack, CRM, and ticketing. If we don't have it, the API and webhooks do.": ["50+ нативных интеграций, двусторонних там, где это важно. Забирайте данные из хранилища и биллинга, отправляйте инсайты в Slack, CRM и тикеты. Чего нет — закроют API и вебхуки.", "50+ tabiiy integratsiya, kerak joyda ikki tomonlama. Ombor va billingdan ma'lumot oling, xulosalarni Slack, CRM va tiketlarga yuboring. Qolganini API va webhooklar yopadi."],
    "Warehouses: Snowflake, BigQuery, Redshift, Postgres": ["Хранилища: Snowflake, BigQuery, Redshift, Postgres", "Omborlar: Snowflake, BigQuery, Redshift, Postgres"],
    "Billing: Stripe, Chargebee, Paddle": ["Биллинг: Stripe, Chargebee, Paddle", "Billing: Stripe, Chargebee, Paddle"],
    "Comms: Slack, Teams, email, webhooks": ["Коммуникации: Slack, Teams, почта, вебхуки", "Aloqa: Slack, Teams, email, webhooklar"],
    "Work: Linear, Jira, Notion, GitHub": ["Работа: Linear, Jira, Notion, GitHub", "Ish: Linear, Jira, Notion, GitHub"],
    "CDP: Segment, RudderStack, Amplitude import": ["CDP: Segment, RudderStack, импорт из Amplitude", "CDP: Segment, RudderStack, Amplitude import"],
    "Browse the API docs →": ["Открыть документацию API →", "API hujjatlarini ko'rish →"],
    "06 — Security": ["06 — Безопасность", "06 — Xavfsizlik"],
    "Secure by": ["Безопасность", "Sukut bo'yicha"],
    "default.": ["по умолчанию.", "xavfsiz."],
    "Security isn't a plan tier at NEXUS — it's the foundation. Every workspace gets encryption, audit logging, and 2FA. Enterprise adds the controls your compliance team dreams about.": ["Безопасность в NEXUS — не тариф, а фундамент. Каждое пространство получает шифрование, журналы аудита и 2FA. Enterprise добавляет контроли, о которых мечтает ваш комплаенс.", "NEXUS'da xavfsizlik tarif emas — poydevor. Har bir maydon shifrlash, audit jurnallari va 2FA oladi. Enterprise komplayens jamoangiz orzu qilgan nazoratlarni qo'shadi."],
    "AES-256 at rest · TLS 1.3 in transit": ["AES-256 при хранении · TLS 1.3 при передаче", "Saqlashda AES-256 · uzatishda TLS 1.3"],
    "SAML SSO, SCIM provisioning, RBAC": ["SAML SSO, SCIM-провижининг, RBAC", "SAML SSO, SCIM ta'minoti, RBAC"],
    "Immutable audit logs with export": ["Неизменяемые журналы аудита с экспортом", "Eksport bilan o'zgarmas audit jurnallari"],
    "EU / US data residency, customer-managed keys": ["Резидентность ЕС/США, клиентские ключи", "YeI/AQSh rezidentligi, mijoz kalitlari"],
    "Annual pentests and a public trust center": ["Ежегодные пентесты и публичный trust-центр", "Yillik pentestlar va ochiq ishonch markazi"],
    "07 — Compare": ["07 — Сравнение", "07 — Taqqoslash"],
    "Compare with": ["Сравните с", "Muqobillar bilan"],
    "alternatives.": ["альтернативами.", "taqqoslang."],
    "Capability": ["Возможность", "Imkoniyat"],
    "Legacy BI suites": ["Классические BI-пакеты", "Eski BI to'plamlari"],
    "Point analytics tools": ["Точечные инструменты", "Nuqtaviy tahlil vositalari"],
    "Time to first dashboard": ["Время до первого дашборда", "Birinchi dashboardgacha vaqt"],
    "~15 minutes": ["~15 минут", "~15 daqiqa"],
    "Weeks of setup": ["Недели настройки", "Haftalab sozlash"],
    "Hours": ["Часы", "Soatlar"],
    "AI that cites your data": ["AI со ссылками на ваши данные", "Ma'lumotlaringizga tayanadigan AI"],
    "✓ Built in": ["✓ Встроено", "✓ O'rnatilgan"],
    "✗ Bolt-on chatbot": ["✗ Прикрученный чат-бот", "✗ Taqilgan chatbot"],
    "✗ None": ["✗ Нет", "✗ Yo'q"],
    "No-code automation workflows": ["Автоматизации без кода", "Kodsiz avtomatlashtirish oqimlari"],
    "✓ Native": ["✓ Нативно", "✓ Tabiiy"],
    "✗ Requires ETL team": ["✗ Нужна команда ETL", "✗ ETL jamoasi kerak"],
    "Limited alerts only": ["Только простые оповещения", "Faqat oddiy ogohlantirishlar"],
    "Real-time collaboration": ["Совместная работа в реальном времени", "Real vaqtda hamkorlik"],
    "✓ Multiplayer": ["✓ Многопользовательская", "✓ Ko'p foydalanuvchili"],
    "✗ Static reports": ["✗ Статичные отчёты", "✗ Statik hisobotlar"],
    "Comments only": ["Только комментарии", "Faqat izohlar"],
    "Transparent pricing": ["Прозрачные цены", "Shaffof narxlar"],
    "✓ Public, per user": ["✓ Публичные, за пользователя", "✓ Ochiq, foydalanuvchi boshiga"],
    "✗ \"Call us\"": ["✗ «Позвоните нам»", "✗ «Bizga qo'ng'iroq qiling»"],
    "✓ Public": ["✓ Публичные", "✓ Ochiq"],
    "Interactive demo": ["Интерактивное демо", "Interaktiv demo"],
    "See NEXUS with your own data —": ["Посмотрите NEXUS на своих данных —", "NEXUS'ni o'z ma'lumotlaringizda ko'ring —"],
    "no signup.": ["без регистрации.", "ro'yxatdan o'tmasdan."],
    "Explore a live sandbox workspace seeded with realistic SaaS data. Break anything you like; it resets every hour.": ["Изучите живую песочницу с реалистичными SaaS-данными. Ломайте что угодно — она сбрасывается каждый час.", "Realistik SaaS ma'lumotlari bilan to'ldirilgan jonli sinov maydonini o'rganing. Xohlaganingizni buzing — har soatda tiklanadi."],
    "Launch sandbox →": ["Открыть песочницу →", "Sinov maydonini ochish →"],
    "Stop stitching tools.": ["Хватит сшивать инструменты.", "Vositalarni yamashni bas qiling."],
    "Start shipping.": ["Начните выпускать.", "Yetkazishni boshlang."],

    /* ---------- pricing page ---------- */
    "Start free. Scale when you're ready. Cancel anytime — your data leaves with you.": ["Начните бесплатно. Масштабируйтесь, когда будете готовы. Отменяйте когда угодно — данные уходят с вами.", "Bepul boshlang. Tayyor bo'lganda kengaytiring. Istalgan payt bekor qiling — ma'lumotlar siz bilan ketadi."],
    "Save 20% with yearly billing": ["Экономьте 20% при годовой оплате", "Yillik to'lovda 20% tejang"],
    "For personal projects & explorers": ["Для личных проектов и экспериментов", "Shaxsiy loyihalar va izlanuvchilar uchun"],
    "/mo, forever": ["/мес, навсегда", "/oy, abadiy"],
    "1 user": ["1 пользователь", "1 foydalanuvchi"],
    "3 projects": ["3 проекта", "3 loyiha"],
    "7-day data retention": ["Хранение данных 7 дней", "7 kunlik ma'lumot saqlash"],
    "Core dashboards & charts": ["Базовые дашборды и графики", "Asosiy dashboardlar va grafiklar"],
    "Start for free": ["Начать бесплатно", "Bepul boshlash"],
    "1M events / month included": ["1 млн событий / месяц включено", "Oyiga 1 mln hodisa kiritilgan"],
    "Unlimited data retention": ["Безлимитное хранение данных", "Cheksiz ma'lumot saqlash"],
    "Nexus AI: chat, digests, anomaly alerts": ["Nexus AI: чат, дайджесты, оповещения об аномалиях", "Nexus AI: chat, dayjestlar, anomaliya ogohlantirishlari"],
    "All 50+ integrations": ["Все 50+ интеграций", "Barcha 50+ integratsiya"],
    "Embedded analytics": ["Встраиваемая аналитика", "O'rnatilgan analitika"],
    "Priority support": ["Приоритетная поддержка", "Ustuvor yordam"],
    "Try Pro free →": ["Попробовать Pro бесплатно →", "Pro'ni bepul sinash →"],
    "For scale, security & procurement": ["Для масштаба, безопасности и закупок", "Miqyos, xavfsizlik va xaridlar uchun"],
    "SAML SSO & SCIM": ["SAML SSO и SCIM", "SAML SSO va SCIM"],
    "99.99% uptime SLA": ["SLA 99,99% аптайма", "99,99% ishlash SLA"],
    "Customer-managed keys, residency": ["Клиентские ключи, резидентность", "Mijoz kalitlari, rezidentlik"],
    "Audit logs & DPA": ["Журналы аудита и DPA", "Audit jurnallari va DPA"],
    "Dedicated CSM & onboarding": ["Персональный CSM и онбординг", "Shaxsiy CSM va onboarding"],
    "Custom contracts & invoicing": ["Индивидуальные договоры и счета", "Maxsus shartnomalar va hisob-fakturalar"],
    "Compare plans": ["Сравнение тарифов", "Tariflarni taqqoslash"],
    "Every feature,": ["Каждая функция", "Har bir funksiya —"],
    "side by side.": ["бок о бок.", "yonma-yon."],
    "Feature": ["Функция", "Funksiya"],
    "Usage": ["Использование", "Foydalanish"],
    "Users": ["Пользователи", "Foydalanuvchilar"],
    "Unlimited": ["Безлимит", "Cheksiz"],
    "Projects": ["Проекты", "Loyihalar"],
    "Events / month": ["События / месяц", "Hodisalar / oy"],
    "1M included": ["1 млн включено", "1 mln kiritilgan"],
    "Custom volume": ["Индивидуальный объём", "Kelishilgan hajm"],
    "Data retention": ["Хранение данных", "Ma'lumot saqlash"],
    "7 days": ["7 дней", "7 kun"],
    "API rate limit": ["Лимит запросов API", "API so'rov chegarasi"],
    "Dashboards & charts": ["Дашборды и графики", "Dashboardlar va grafiklar"],
    "Funnels & cohorts": ["Воронки и когорты", "Voronkalar va kogortalar"],
    "Retention analysis": ["Анализ удержания", "Ushlab qolish tahlili"],
    "Anomaly detection": ["Поиск аномалий", "Anomaliya aniqlash"],
    "Warehouse-native mode": ["Режим warehouse-native", "Warehouse-native rejimi"],
    "AI chat with cited answers": ["AI-чат с ответами по источникам", "Manbali javoblar bilan AI-chat"],
    "AI digests & alerts": ["AI-дайджесты и оповещения", "AI-dayjestlar va ogohlantirishlar"],
    "AI dashboard generation": ["Генерация дашбордов AI", "AI dashboard yaratish"],
    "Region-pinned inference": ["Инференс в заданном регионе", "Belgilangan mintaqada inferens"],
    "Workflows": ["Процессы", "Oqimlar"],
    "100 runs/day": ["100 запусков/день", "Kuniga 100 ishga tushirish"],
    "AI workflow steps": ["AI-шаги в процессах", "Oqimlardagi AI qadamlari"],
    "Webhooks": ["Вебхуки", "Webhooklar"],
    "Multiplayer editing": ["Совместное редактирование", "Birgalikda tahrirlash"],
    "Comments & tasks": ["Комментарии и задачи", "Izohlar va vazifalar"],
    "Public share links": ["Публичные ссылки", "Ochiq havolalar"],
    "Security & support": ["Безопасность и поддержка", "Xavfsizlik va yordam"],
    "Audit logs": ["Журналы аудита", "Audit jurnallari"],
    "30 days": ["30 дней", "30 kun"],
    "Unlimited + export": ["Безлимит + экспорт", "Cheksiz + eksport"],
    "Data residency (EU/US)": ["Резидентность данных (ЕС/США)", "Ma'lumot rezidentligi (YeI/AQSh)"],
    "Priority email & chat": ["Приоритетные почта и чат", "Ustuvor email va chat"],
    "Dedicated CSM, 24/7": ["Персональный CSM, 24/7", "Shaxsiy CSM, 24/7"],
    "Add-ons": ["Дополнения", "Qo'shimchalar"],
    "Extend when": ["Расширяйтесь, когда", "Kerak bo'lganda"],
    "you need to.": ["это нужно.", "kengaytiring."],
    "Extra events": ["Дополнительные события", "Qo'shimcha hodisalar"],
    "$10 per additional 100K events/month. Volume discounts kick in automatically past 10M.": ["$10 за каждые дополнительные 100 тыс. событий в месяц. После 10 млн скидки за объём включаются автоматически.", "Oyiga har qo'shimcha 100 ming hodisa uchun $10. 10 mln'dan keyin hajm chegirmalari avtomatik qo'shiladi."],
    "White-label": ["White-label", "White-label"],
    "Your logo, colors, and domain on embedded dashboards. $199/mo per workspace.": ["Ваши логотип, цвета и домен на встроенных дашбордах. $199/мес за пространство.", "O'rnatilgan dashboardlarda logotipingiz, ranglaringiz va domeningiz. Har maydon uchun oyiga $199."],
    "Custom domain": ["Свой домен", "Shaxsiy domen"],
    "Serve shared dashboards from insights.yourcompany.com. $49/mo.": ["Отдавайте общие дашборды с insights.yourcompany.com. $49/мес.", "Umumiy dashboardlarni insights.yourcompany.com orqali bering. Oyiga $49."],
    "Priority support+": ["Приоритетная поддержка+", "Ustuvor yordam+"],
    "1-hour response target, quarterly reviews, and a named support engineer. $499/mo.": ["Ответ за час, ежеквартальные обзоры и именной инженер поддержки. $499/мес.", "Bir soatlik javob, choraklik ko'rib chiqishlar va shaxsiy yordam muhandisi. Oyiga $499."],
    "Rolling out to 200+ seats, or need procurement paperwork?": ["Внедряете на 200+ мест или нужны документы для закупки?", "200+ o'ringa joriy qilyapsizmi yoki xarid hujjatlari kerakmi?"],
    "We'll handle security review, custom terms, migration from your current stack, and onboarding for every team. Typical enterprise rollout: 3 weeks.": ["Мы возьмём на себя проверку безопасности, индивидуальные условия, миграцию с текущего стека и онбординг каждой команды. Типичное внедрение: 3 недели.", "Xavfsizlik tekshiruvi, maxsus shartlar, joriy stekdan migratsiya va har bir jamoa onboardingini biz zimmamizga olamiz. Odatiy joriy etish: 3 hafta."],
    "How does the 14-day trial work?": ["Как работает 14-дневный триал?", "14 kunlik sinov qanday ishlaydi?"],
    "Every new workspace gets full Pro features for 14 days, no credit card required. When the trial ends you keep all your data and drop to Starter unless you upgrade.": ["Каждое новое пространство получает все функции Pro на 14 дней без карты. По окончании триала данные сохраняются, и вы переходите на Starter, если не обновитесь.", "Har yangi maydon 14 kunga to'liq Pro funksiyalarini oladi, karta shart emas. Sinov tugagach ma'lumotlar saqlanadi va yangilamasangiz Starter'ga o'tasiz."],
    "What happens if I go over my event limit?": ["Что будет, если я превышу лимит событий?", "Hodisa chegarasidan oshsam nima bo'ladi?"],
    "We never silently bill overages. You get a warning at 80%, and past 100% we keep ingesting for 72 hours while you decide: add an event pack, upgrade, or let excess events drop.": ["Мы никогда не списываем за превышение молча. Предупреждение на 80%, после 100% мы продолжаем приём ещё 72 часа, пока вы решаете: докупить пакет, обновиться или отбрасывать лишнее.", "Oshib ketganda hech qachon indamay pul yechmaymiz. 80%da ogohlantirasiz, 100%dan keyin 72 soat qabul davom etadi: paket qo'shasizmi, yangilaysizmi yoki ortiqchasini tashlab yuborasizmi — o'zingiz hal qilasiz."],
    "Is yearly billing really 20% cheaper?": ["Годовая оплата правда на 20% дешевле?", "Yillik to'lov rostdan 20% arzonmi?"],
    "Yes — Pro drops from $29 to $23.20 per user per month when billed annually (we show $23 in the toggle; the cent lives in the invoice). You can switch periods at any renewal.": ["Да — при годовой оплате Pro стоит $23,20 вместо $29 за пользователя в месяц (в переключателе показываем $23, центы — в счёте). Период можно сменить при любом продлении.", "Ha — yillik to'lovda Pro har foydalanuvchi uchun oyiga $29 o'rniga $23,20 bo'ladi. Davrni istalgan uzaytirishda almashtirish mumkin."],
    "Do viewers count as paid users?": ["Считаются ли читатели платными пользователями?", "Ko'ruvchilar pullik foydalanuvchi hisoblanadimi?"],
    "No. Read-only viewers are free and unlimited on Pro and Enterprise. You only pay for members who can build dashboards, edit workflows, or query with AI.": ["Нет. Читатели бесплатны и безлимитны в Pro и Enterprise. Платите только за тех, кто строит дашборды, редактирует процессы или спрашивает AI.", "Yo'q. Faqat o'qiydigan ko'ruvchilar Pro va Enterprise'da bepul va cheksiz. Faqat dashboard quruvchi, oqim tahrirlaydigan yoki AI'dan so'raydiganlar uchun to'laysiz."],
    "Can I pay by invoice?": ["Можно ли оплатить по счёту?", "Hisob-faktura orqali to'lasam bo'ladimi?"],
    "Enterprise plans support annual invoicing with NET-30 terms, POs, and procurement portals. Pro is card-only (Visa, Mastercard, Amex) to keep the price low.": ["Enterprise поддерживает годовые счета с NET-30, PO и порталами закупок. Pro — только карты (Visa, Mastercard, Amex), чтобы держать цену низкой.", "Enterprise'da NET-30, PO va xarid portallari bilan yillik hisob-faktura bor. Pro — narxni past saqlash uchun faqat karta (Visa, Mastercard, Amex)."],
    "Do you offer startup or nonprofit discounts?": ["Есть ли скидки стартапам и НКО?", "Startap yoki notijorat chegirmalari bormi?"],
    "Startups under $5M raised get 50% off Pro for the first year. Registered nonprofits and educational institutions get 40% off, always. Apply from the billing page.": ["Стартапы с инвестициями до $5 млн получают 50% скидку на Pro в первый год. НКО и образовательные учреждения — 40% всегда. Заявка на странице биллинга.", "$5 mln'dan kam jalb qilgan startaplar birinchi yil Pro'ga 50% chegirma oladi. Ro'yxatdan o'tgan notijorat va ta'lim muassasalari — doim 40%. Billing sahifasidan ariza bering."],
    "What's your refund policy?": ["Какова политика возвратов?", "Pul qaytarish siyosati qanday?"],
    "Monthly plans can be cancelled anytime and end at the period close. Annual plans have a 30-day full-refund window. If we badly miss our SLA on Enterprise, credits are automatic.": ["Месячные планы отменяются в любой момент и действуют до конца периода. У годовых — 30 дней на полный возврат. При серьёзном нарушении SLA на Enterprise компенсации начисляются автоматически.", "Oylik rejalar istalgan payt bekor qilinadi va davr oxirigacha amal qiladi. Yillik rejalarda 30 kunlik to'liq qaytarish oynasi bor. Enterprise'da SLA jiddiy buzilsa, kompensatsiya avtomatik."],
    "Can I self-host NEXUS?": ["Можно ли развернуть NEXUS у себя?", "NEXUS'ni o'zimda joylashtira olamanmi?"],
    "Not today. We offer single-tenant cloud deployments and customer-managed keys on Enterprise, which satisfies most security teams' requirements without the operational burden.": ["Пока нет. На Enterprise доступны single-tenant облако и клиентские ключи — это закрывает требования большинства команд безопасности без операционной нагрузки.", "Hozircha yo'q. Enterprise'da single-tenant bulut va mijoz kalitlari bor — bu ko'p xavfsizlik jamoalari talablarini operatsion yuk siz qondiradi."],
    "How do seats work mid-cycle?": ["Как считаются места в середине периода?", "Davr o'rtasida o'rinlar qanday hisoblanadi?"],
    "Adding a member prorates from the day they join. Removing one credits the remainder to your next invoice. No emails to support, ever — it's all in the billing page.": ["Новый участник оплачивается пропорционально со дня добавления. При удалении остаток зачисляется в следующий счёт. Никаких писем в поддержку — всё на странице биллинга.", "Yangi a'zo qo'shilgan kunidan mutanosib hisoblanadi. O'chirilsa, qoldiq keyingi hisobga o'tadi. Yordamga xat yozish shart emas — hammasi billing sahifasida."],
    "What happens to my data if I cancel?": ["Что будет с данными при отмене?", "Bekor qilsam ma'lumotlarim nima bo'ladi?"],
    "You have 30 days of read access to export everything: raw events, metric definitions, dashboard configs, and workflow specs. After 90 days data is permanently deleted.": ["30 дней доступа на чтение, чтобы выгрузить всё: сырые события, определения метрик, конфигурации дашбордов и процессов. Через 90 дней данные удаляются безвозвратно.", "Hammasini eksport qilish uchun 30 kun o'qish huquqi: xom hodisalar, metrika ta'riflari, dashboard va oqim konfiguratsiyalari. 90 kundan keyin ma'lumotlar butunlay o'chiriladi."],
    "Start free.": ["Начните бесплатно.", "Bepul boshlang."],
    "Grow fearless.": ["Растите без страха.", "Qo'rqmasdan o'sing."],

    /*__MORE__*/
    "": ["", ""]
  };

  /* ---------- engine ---------- */
  var textNodes = null;
  var attrEls = null;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function collect() {
    textNodes = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !norm(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest('script,style,pre,code,.mono,.loader,[data-count],[data-monthly]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) textNodes.push({ node: n, orig: n.nodeValue });
    attrEls = [];
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      attrEls.push({ el: el, attr: 'placeholder', orig: el.getAttribute('placeholder') });
    });
  }

  function applyLang(lang) {
    if (!textNodes) collect();
    var idx = lang === 'ru' ? 0 : lang === 'uz' ? 1 : -1;
    textNodes.forEach(function (t) {
      if (idx < 0) { t.node.nodeValue = t.orig; return; }
      var tr = DICT[norm(t.orig)];
      if (tr && tr[idx]) {
        var lead = (t.orig.match(/^\s*/) || [''])[0];
        var trail = (t.orig.match(/\s*$/) || [''])[0];
        t.node.nodeValue = lead + tr[idx] + trail;
      } else {
        t.node.nodeValue = t.orig;
      }
    });
    attrEls.forEach(function (a) {
      if (idx < 0) { a.el.setAttribute(a.attr, a.orig); return; }
      var tr = DICT[norm(a.orig)];
      a.el.setAttribute(a.attr, (tr && tr[idx]) ? tr[idx] : a.orig);
    });
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    /* open accordions: re-measure so translated text isn't clipped */
    document.querySelectorAll('.acc-item.open .acc-body').forEach(function (bd) {
      bd.style.maxHeight = bd.scrollHeight + 'px';
    });
    if (window.ScrollTrigger) try { ScrollTrigger.refresh(); } catch (e) {}
  }

  function buildSwitcher() {
    var html = '<div class="lang-switch" role="group" aria-label="Language">' +
      ['en', 'ru', 'uz'].map(function (l) {
        return '<button type="button" data-lang="' + l + '">' + l.toUpperCase() + '</button>';
      }).join('') + '</div>';
    var actions = document.querySelector('.nav-actions');
    if (actions) actions.insertAdjacentHTML('afterbegin', html);
    var drawer = document.getElementById('mobile-drawer');
    if (drawer) {
      var cta = drawer.querySelector('.drawer-cta');
      if (cta) cta.insertAdjacentHTML('beforebegin', html);
      else drawer.insertAdjacentHTML('beforeend', html);
    }
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
  }

  function init() {
    buildSwitcher();
    var saved = 'en';
    try { saved = localStorage.getItem(STORE_KEY) || 'en'; } catch (e) {}
    collect();
    applyLang(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.NexusI18n = { apply: applyLang, dict: DICT };
})();

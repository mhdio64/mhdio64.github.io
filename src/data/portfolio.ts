import type {
  EducationItem,
  ExperienceItem,
  FlagshipProject,
  GitHubSnapshot,
  StackDomain,
} from '@/lib/types';

export const PROFILE = {
  name: { en: 'Mahdi Mohammadi', fa: 'مهدی محمدی' },
  shortName: { en: 'Mahdi', fa: 'مهدی' },
  handle: 'mhdio64',
  hostPrompt: 'mahdi@ops:~$',
  role: {
    en: 'Linux SysAdmin & AI Engineer',
    fa: 'مدیر سیستم لینوکس و مهندس AI',
  },
  subRole: {
    en: 'Building simple, hardened systems and fast local-first tools.',
    fa: 'طراحی سیستم‌های ساده و امن و ساخت ابزارهای سریع و local-first.',
  },
  location: { en: 'Iran (UTC+3:30)', fa: 'ایران (UTC+3:30)' },
  email: 'mhdio.mail@gmail.com',
  githubUrl: 'https://github.com/mhdio64',
  linkedinUrl: 'https://www.linkedin.com/in/mahdi-mohammdi-72b72049/',
  motto: {
    en: 'Systems that scale, simply.',
    fa: 'سیستم‌هایی که ساده مقیاس‌پذیر می‌شوند.',
  },
  bio: {
    en: 'Connecting the dots in the terminal. I administer Linux infrastructure, harden production servers with Ansible, and build fast local-first desktop and CLI tools with real Persian/BiDi support.',
    fa: 'وصل کردن نقاط در ترمینال. زیرساخت لینوکس را مدیریت می‌کنم، سرورهای پروداکشن را با Ansible امن‌سازی می‌کنم و ابزارهای سریع و local-first دسکتاپ و خط فرمان با پشتیبانی واقعی فارسی و BiDi می‌سازم.',
  },
  philosophy: [
    {
      key: 'kiss',
      title: { en: 'KISS over cleverness', fa: 'سادگی به‌جای پیچیدگی' },
      body: {
        en: 'Unnecessary complexity is the enemy of stability. Every role, container, and binary should do one job cleanly.',
        fa: 'پیچیدگی اضافی دشمن پایداری است. هر نقش، کانتینر و باینری باید یک کار را تمیز و قابل پیش‌بینی انجام دهد.',
      },
    },
    {
      key: 'zerotrust',
      title: { en: 'Pragmatic Zero Trust', fa: 'Zero Trust عمل‌گرایانه' },
      body: {
        en: 'Lock down the perimeter with native nftables, transactional SSH changes with rollback, and local zero-knowledge encryption where data lives.',
        fa: 'محدودسازی دقیق دسترسی با nftables بومی، تغییرات تراکنشی SSH همراه با rollback و رمزنگاری صفر-دانش در ابزارهای محلی.',
      },
    },
    {
      key: 'safety',
      title: { en: 'Atomic & reversible', fa: 'اتمیک و قابل بازگشت' },
      body: {
        en: 'Whether hardening a Debian host or saving a file in zeno, every write verifies identity, avoids partial state, and leaves a clean rollback path.',
        fa: 'چه هنگام امن‌سازی سرور Debian و چه هنگام ذخیره یک فایل در zeno، هر تغییر هویت را بررسی می‌کند و مسیر بازگشت امن دارد.',
      },
    },
    {
      key: 'bidi',
      title: { en: 'First-class BiDi craft', fa: 'پشتیبانی اصیل BiDi' },
      body: {
        en: 'Mixed Persian and technical English text should never break alignment or jump cursors, inside GUIs or inside a terminal emulator.',
        fa: 'ترکیب متن فارسی و اصطلاحات فنی انگلیسی نباید نظم خط یا مکان‌نما را به هم بریزد، چه در محیط گرافیکی و چه داخل ترمینال.',
      },
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'webuto',
    role: { en: 'System Administrator', fa: 'مدیر سیستم (System Administrator)' },
    company: 'Webuto Agency',
    period: { en: 'Mar 2023 to Present', fa: 'اسفند ۱۴۰۱ تا امروز' },
    location: { en: 'Iran', fa: 'ایران' },
    type: { en: 'Full-time', fa: 'تمام‌وقت' },
    summary: {
      en: 'Day-to-day administration, hardening, virtualization, and deployment automation for production Linux infrastructure.',
      fa: 'مدیریت روزمره، امن‌سازی، مجازی‌سازی و اتوماسیون استقرار روی زیرساخت لینوکسی پروداکشن.',
    },
    highlights: {
      en: [
        'Linux server administration, virtualization on VMware ESXi, and containerized services with Docker.',
        'GitLab CI/CD workflows and reproducible host baselines with Ansible.',
      ],
      fa: [
        'مدیریت سرورهای لینوکس، مجازی‌سازی روی VMware ESXi و اجرای سرویس‌های کانتینری با Docker.',
        'راه‌اندازی جریان‌های کاری GitLab و ساخت پیکربندی‌های تکرارپذیر سرور با Ansible.',
      ],
    },
  },
  {
    id: 'myjob',
    role: { en: 'Frontend Developer', fa: 'توسعه‌دهنده فرانت‌اند' },
    company: 'MyJob',
    period: { en: '2020', fa: '۱۳۹۹' },
    location: { en: 'Qom, Iran (On-site)', fa: 'قم، ایران (حضوری)' },
    type: { en: 'Full-time', fa: 'تمام‌وقت' },
    summary: {
      en: 'Built web user interfaces and collaborated closely with product and backend engineering.',
      fa: 'توسعه رابط‌های کاربری وب و همکاری نزدیک با تیم‌های محصول و بک‌اند.',
    },
    highlights: {
      en: [
        'Delivered responsive UI views and maintainable frontend components.',
        'Early hands-on grounding that now shapes local-first desktop apps in React and TypeScript.',
      ],
      fa: [
        'پیاده‌سازی صفحات واکنش‌گرا و کامپوننت‌های قابل نگهداری.',
        'تجربه‌ای که امروز پایه رابط‌های سریع دسکتاپ با React و TypeScript است.',
      ],
    },
  },
  {
    id: 'hiweb',
    role: { en: 'Network Technician', fa: 'کارشناس فنی شبکه' },
    company: 'HiWEB',
    period: { en: '2019', fa: '۱۳۹۸' },
    location: { en: 'Qom, Iran (On-site)', fa: 'قم، ایران (حضوری)' },
    type: { en: 'Full-time', fa: 'تمام‌وقت' },
    summary: {
      en: 'Troubleshooting connectivity, routing fundamentals, and customer-facing network operations.',
      fa: 'عیب‌یابی ارتباطات، مفاهیم پایه مسیریابی و عملیات فنی شبکه.',
    },
    highlights: {
      en: [
        'Field and remote network diagnostics under SLA expectations.',
        'Built strong low-level intuition for packets, latency, and firewalling.',
      ],
      fa: [
        'عیب‌یابی حضوری و راه‌دور شبکه در چارچوب SLA.',
        'پایه‌گذاری درک عمیق از بسته‌ها، تاخیر شبکه و فایروال.',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      en: 'M.Sc. in Computer Architecture',
      fa: 'کارشناسی ارشد معماری کامپیوتر',
    },
    institution: {
      en: 'Islamic Azad University',
      fa: 'دانشگاه آزاد اسلامی',
    },
  },
  {
    degree: {
      en: 'B.Sc. in Computer Software Engineering',
      fa: 'کارشناسی مهندسی نرم‌افزار کامپیوتر',
    },
    institution: {
      en: 'Islamic Azad University',
      fa: 'دانشگاه آزاد اسلامی',
    },
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'infra',
    title: { en: 'Infrastructure & DevOps', fa: 'زیرساخت و DevOps' },
    subtitle: {
      en: 'Hardened baselines, virtualization, containers, and delivery pipelines.',
      fa: 'سرورهای امن‌شده، مجازی‌سازی، کانتینرها و پایپ‌لاین‌های استقرار.',
    },
    items: [
      { name: 'Linux (Debian / Ubuntu)', note: { en: 'Daily production admin', fa: 'مدیریت روزمره سرور' } },
      { name: 'Ansible', note: { en: 'Idempotent hardening roles', fa: 'نقش‌های تکرارپذیر امن‌سازی' } },
      { name: 'Docker', note: { en: 'Isolated service runtimes', fa: 'اجرای ایزوله سرویس‌ها' } },
      { name: 'GitLab & Git', note: { en: 'Source control and CI/CD', fa: 'کنترل نسخه و CI/CD' } },
      { name: 'VMware ESXi', note: { en: 'Hypervisor & VM operations', fa: 'مجازی‌سازی و مدیریت VM' } },
      { name: 'nftables / Fail2ban', note: { en: 'Native perimeter defense', fa: 'دفاع لایه شبکه' } },
    ],
  },
  {
    id: 'systems',
    title: { en: 'Systems & CLI', fa: 'سیستم و ابزارهای ترمینال' },
    subtitle: {
      en: 'Native binaries focused on low latency, safe I/O, and predictable keymaps.',
      fa: 'باینری‌های بومی با تمرکز روی سرعت بالا، I/O امن و رفتار قابل پیش‌بینی.',
    },
    items: [
      { name: 'Rust (ratatui, crossterm)', note: { en: 'zeno terminal editor', fa: 'ویرایشگر ترمینال zeno' } },
      { name: 'C++', note: { en: 'antigravity-manager Linux GUI', fa: 'مدیریت‌کننده بومی لینوکس' } },
      { name: 'Shell / POSIX', note: { en: 'Automation & installers', fa: 'اسکریپت‌نویسی و نصب خودکار' } },
      { name: 'memmap2 / ropey', note: { en: 'Lazy large-file indexing', fa: 'ایندکس تنبل فایل‌های حجیم' } },
    ],
  },
  {
    id: 'apps',
    title: { en: 'Desktop & Web Apps', fa: 'اپلیکیشن‌های دسکتاپ و وب' },
    subtitle: {
      en: 'Local-first shells with crisp BiDi typography and zero-knowledge storage.',
      fa: 'برنامه‌های local-first با تایپوگرافی دقیق BiDi و ذخیره‌سازی امن.',
    },
    items: [
      { name: 'TypeScript / JavaScript', note: { en: 'Primary app language', fa: 'زبان اصلی اپلیکیشن‌ها' } },
      { name: 'Tauri v2', note: { en: 'Lightweight Rust + Web desktop', fa: 'دسکتاپ سبک Rust و وب' } },
      { name: 'Electron', note: { en: 'Hardened WebContentsView apps', fa: 'اپلیکیشن‌های چندپلتفرمه' } },
      { name: 'React / Next.js', note: { en: 'UI architecture & editors', fa: 'معماری رابط کاربری' } },
      { name: 'TipTap / ProseMirror', note: { en: 'Live Preview editing engine', fa: 'موتور ویرایش Live Preview' } },
      { name: 'FFmpeg', note: { en: 'Media conversion pipelines', fa: 'پردازش و تبدیل ویدیو' } },
    ],
  },
  {
    id: 'ml',
    title: { en: 'Python & AI / ML', fa: 'پایتون و هوش مصنوعی' },
    subtitle: {
      en: 'Practical machine learning, Persian NLP experiments, and automation workflows.',
      fa: 'یادگیری ماشین کاربردی، پردازش زبان فارسی و جریان‌های خودکارسازی.',
    },
    items: [
      { name: 'Python', note: { en: 'Scripting & ML tooling', fa: 'اسکریپت و ابزارهای ML' } },
      { name: 'Scikit-Learn', note: { en: 'Classical ML pipelines', fa: 'مدل‌های کلاسیک ML' } },
      { name: 'ParsBERT fine-tuning', note: { en: 'Persian NLP repository', fa: 'تجربه روی NLP فارسی' } },
      { name: 'Agentic workflows', note: { en: 'MCP & coding automation', fa: 'ابزارهای MCP و اتوماسیون' } },
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'zeno',
    name: 'zeno',
    repo: 'mhdio64/zeno',
    githubUrl: 'https://github.com/mhdio64/zeno',
    releaseUrl: 'https://github.com/mhdio64/zeno/releases',
    category: 'systems',
    language: 'Rust',
    license: 'MIT',
    featured: true,
    diagramType: 'zeno',
    tagline: {
      en: 'Non-modal terminal text editor built in Rust to replace nano, with instant open and native Persian/RTL shaping.',
      fa: 'ویرایشگر متن ترمینال غیرمدال با Rust به‌عنوان جایگزین سریع nano، با بازشدن آنی و پشتیبانی بومی فارسی/RTL.',
    },
    problem: {
      en: 'Quick SSH edits usually force a trade-off between limited nano and modal editors with steep muscle memory, while large files stall startup and break Persian text shaping.',
      fa: 'ویرایش سریع فایل‌ها روی SSH معمولاً بین nano محدود و ویرایشگرهای مدال پیچیده خلاصه می‌شود؛ ضمن اینکه فایل‌های حجیم استارتاپ را کند می‌کنند و متن فارسی در ترمینال به هم می‌ریزد.',
    },
    solution: {
      en: 'A single native Rust binary combining lazy memory mapping (memmap2), ropey buffers, off-thread syntect highlighting, Unicode Forms-B Persian shaping, and atomic identity-checked saves.',
      fa: 'یک باینری بومی Rust با ترکیب memmap2 تنبل، بافر ropey، هایلایت در ترد پس‌زمینه، شکل‌دهی یونیکد فارسی و ذخیره اتمیک با بررسی هویت فایل.',
    },
    architectureHighlights: {
      en: [
        'CI-enforced performance budget: < 50 ms first frame for any file size, < 16 ms keystroke latency.',
        '24 documented ADRs covering physical-key chord resolution, journaled undo, and real PTY E2E tests.',
        'Atomic save preserves POSIX permissions, BOM, encoding, and line endings while guarding against external overwrites.',
      ],
      fa: [
        'بودجه کارایی اجباری در CI: فریم اول زیر ۵۰ میلی‌ثانیه برای هر حجم فایل و تاخیر تایپ زیر ۱۶ میلی‌ثانیه.',
        '۲۴ سند ADR واقعی شامل تشخیص کلید فیزیکی، undo ژورنالی و تست‌های واقعی PTY.',
        'ذخیره اتمیک با حفظ مجوزهای POSIX، انکودینگ و پایان خطوط و محافظت در برابر بازنویسی ناخواسته.',
      ],
    },
    stack: ['Rust', 'ratatui', 'crossterm', 'ropey', 'syntect', 'memmap2'],
    adrs: [
      {
        id: 'ADR-0001',
        title: { en: 'Rust + ratatui + ropey stack', fa: 'انتخاب Rust، ratatui و ropey' },
        summary: {
          en: 'Chose a single native binary with predictable low latency over interpreted or heavy runtime stacks.',
          fa: 'انتخاب یک باینری بومی مستقل با تاخیر پایین و قابل پیش‌بینی به‌جای رانتایم‌های سنگین.',
        },
      },
      {
        id: 'ADR-0002',
        title: { en: 'Strictly non-modal editing', fa: 'ویرایش کاملاً غیرمدال' },
        summary: {
          en: 'No normal/insert/visual modes under any keybinding. Standard shortcuts (Ctrl+S, Ctrl+F, Ctrl+Z) always work.',
          fa: 'بدون هیچ مد normal/insert/visual؛ کلیدهای آشنا مثل Ctrl+S و Ctrl+F همیشه مستقیم کار می‌کنند.',
        },
      },
      {
        id: 'ADR-0004',
        title: { en: 'Lazy memmap2 indexing', fa: 'ایندکس تنبل با memmap2' },
        summary: {
          en: 'Memory-maps files and discovers line offsets progressively in the background instead of blocking frame one.',
          fa: 'نگاشت فایل در حافظه و یافتن خطوط در پس‌زمینه تا فریم اول هرگز معطل حجم فایل نشود.',
        },
      },
      {
        id: 'ADR-0009',
        title: { en: 'Atomic format-preserving save', fa: 'ذخیره اتمیک با حفظ فرمت' },
        summary: {
          en: 'Writes a sibling temp file, checks file identity against external changes, preserves POSIX bits, and atomically renames.',
          fa: 'نوشتن روی فایل موقت، بررسی هویت فایل، حفظ مجوزهای POSIX و rename اتمیک روی فایل اصلی.',
        },
      },
      {
        id: 'ADR-0018',
        title: { en: 'Off-thread viewport highlighting', fa: 'رنگ‌آمیزی نحو خارج از ترد اصلی' },
        summary: {
          en: 'Syntax coloring runs on a background worker so typing remains unblocked even across 48k+ line source files.',
          fa: 'پردازش syntax highlighting روی worker پس‌زمینه انجام می‌شود تا تایپ روی فایل‌های ۴۸ هزار خطی قفل نشود.',
        },
      },
    ],
  },
  {
    slug: 'zap',
    name: 'Zap',
    category: 'desktop',
    language: 'WebRTC / PWA',
    featured: true,
    diagramType: 'zap',
    gallery: [
      {
        src: '/projects/zap-landing.png',
        caption: {
          en: 'Instant room entry with no registration, standard or disposable rooms, and one-click video call.',
          fa: 'ورود فوری بدون ثبت‌نام، انتخاب اتاق معمولی یا یک‌بارمصرف و شروع مستقیم تماس ویدیویی.',
        },
      },
      {
        src: '/projects/zap-chat.png',
        caption: {
          en: 'Self-destructing chat room with live countdown timer, voice/file messages, and full wipe.',
          fa: 'اتاق چت خودنابودشونده با تایمر زنده، ارسال صدا و فایل، و پاک‌سازی کامل.',
        },
      },
      {
        src: '/projects/zap-video.png',
        caption: {
          en: 'Google Meet-style dark video call pre-join stage with camera and microphone controls.',
          fa: 'پیش‌نمایش تماس ویدیویی به سبک Google Meet با کنترل دوربین و میکروفون قبل از ورود.',
        },
      },
      {
        src: '/projects/zap-admin.png',
        caption: {
          en: 'Admin dashboard with 2FA, upload limits (up to 1 GB chunked), blocked executables, and extension allowlists.',
          fa: 'پنل مدیریت با 2FA، کنترل حجم آپلود تا ۱ گیگابایت، مسدودسازی فایل‌های اجرایی و لیست پسوندهای مجاز.',
        },
      },
    ],
    tagline: {
      en: 'No-signup ephemeral messenger with self-destructing encrypted rooms, Google Meet-style video calls, and a 2FA admin panel.',
      fa: 'پیام‌رسان بدون ثبت‌نام با اتاق‌های خودنابودشونده، تماس ویدیویی شبیه Google Meet و پنل مدیریت مجهز به 2FA.',
    },
    problem: {
      en: 'Quick team syncs or private conversations usually force everyone to create accounts, leave permanent message history behind, and juggle separate tools for chat and video.',
      fa: 'گفت‌وگوهای سریع و خصوصی معمولاً کاربران را مجبور به ثبت‌نام، باقی گذاشتن تاریخچه دائمی پیام‌ها و جابه‌جایی بین ابزارهای جداگانه چت و ویدیو می‌کنند.',
    },
    solution: {
      en: 'An installable PWA messenger where anyone enters a room strictly by room name, sends text/voice/files inside an expiring encrypted session, switches into a built-in video room, and enforces security rules from a 2FA-protected admin console.',
      fa: 'یک پیام‌رسان PWA قابل نصب که فقط با نام اتاق فعال می‌شود، پیام‌های متنی/صوتی/فایل را با تاریخ انقضا و پاک‌سازی کامل نگه می‌دارد، تماس ویدیویی داخلی دارد و سیاست‌های امنیتی را از پنل ادمین با 2FA مدیریت می‌کند.',
    },
    architectureHighlights: {
      en: [
        'Zero-registration flow supporting both standard rooms and single-use disposable rooms.',
        'Self-destructing rooms with visible countdown timers, ephemeral encryption, and instant full wipe.',
        'Built-in Google Meet-style video call pre-join stage and live camera/mic controls.',
        'Hardened admin panel with 2FA, chunked upload limits (up to 1 GB), automatic executable blocking, and allowlist rules.',
      ],
      fa: [
        'ورود کاملاً بدون ثبت‌نام با پشتیبانی از اتاق‌های معمولی و یک‌بارمصرف.',
        'اتاق‌های خودنابودشونده با تایمر زنده، رمزنگاری موقت و قابلیت پاک‌سازی کامل.',
        'تماس ویدیویی داخلی شبیه Google Meet همراه با پیش‌نمایش و کنترل دوربین/میکروفون.',
        'پنل مدیریت امن با 2FA، تنظیم سقف آپلود تا ۱ گیگابایت، مسدودسازی همیشگی فایل‌های اجرایی و لیست مجاز پسوندها.',
      ],
    },
    stack: ['PWA', 'WebRTC', 'Ephemeral Chat', 'BiDi (FA/EN)', '2FA Admin'],
    adrs: [],
  },
  {
    slug: 'marko',
    name: 'Marko',
    repo: 'mhdio64/marko',
    githubUrl: 'https://github.com/mhdio64/marko',
    releaseUrl: 'https://github.com/mhdio64/marko/releases',
    category: 'desktop',
    language: 'TypeScript',
    license: 'MIT',
    featured: true,
    icon: '/projects/marko-icon.png',
    diagramType: 'marko',
    tagline: {
      en: 'Cross-platform Markdown viewer and editor with Obsidian-style Live Preview and first-class Persian BiDi typography.',
      fa: 'نمایشگر و ویرایشگر کراس‌پلتفرم Markdown با Live Preview شبیه Obsidian و تایپوگرافی درجه‌یک فارسی و BiDi.',
    },
    problem: {
      en: 'Most Markdown editors force split panes or raw markup, and break alignment, punctuation, and cursor movement when Persian and technical English appear in the same document.',
      fa: 'اغلب ویرایشگرهای Markdown کاربر را مجبور به استفاده از دو پنل هم‌زمان می‌کنند و در ترکیب فارسی و انگلیسی فنی دچار پرش مکان‌نما و برعکس‌شدن علائم می‌شوند.',
    },
    solution: {
      en: 'A lightweight Tauri v2 + React 19 desktop app running a unified TipTap/ProseMirror Live Preview engine with per-block BiDi auto-direction, syntax folding, and atomic multi-tab persistence.',
      fa: 'یک اپ دسکتاپ سبک با Tauri v2 و React 19 مجهز به موتور Live Preview یکپارچه روی TipTap/ProseMirror با تشخیص خودکار جهت هر بلوک و ذخیره اتمیک تب‌ها.',
    },
    architectureHighlights: {
      en: [
        'Single unified surface that folds Markdown syntax when reading and expands delimiters inline under the cursor.',
        'Per-block BiDi auto-direction with HTML-tag stripping so Persian READMEs render cleanly.',
        '12 documented ADRs covering unified header geometry, floating island toolbar, and flush-on-close persistence.',
      ],
      fa: [
        'یک سطح یکپارچه که هنگام خواندن، نشانگرهای Markdown را می‌پوشاند و زیر مکان‌نما باز می‌کند.',
        'تشخیص خودکار جهت هر بلوک با پاک‌سازی تگ‌های HTML برای نمایش دقیق READMEهای فارسی.',
        '۱۲ سند ADR برای معماری Tauri، نوار ابزار شناور و جداسازی مسئولیت ذخیره فایل‌ها.',
      ],
    },
    stack: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'TipTap', 'ProseMirror'],
    adrs: [
      {
        id: 'ADR-0001',
        title: { en: 'Tauri v2 + Rust core', fa: 'هسته Tauri v2 و Rust' },
        summary: {
          en: 'Instant startup, small binary footprint, and native feel across Linux, macOS, and Windows without Electron overhead.',
          fa: 'اجرای سریع، حجم کم و مصرف حافظه پایین بدون سربار Electron.',
        },
      },
      {
        id: 'ADR-0004',
        title: { en: 'Per-block BiDi auto-direction', fa: 'تشخیص خودکار جهت برای هر بلوک' },
        summary: {
          en: 'Detects first strong Unicode character per block rather than forcing global RTL that breaks code blocks and English prose.',
          fa: 'تشخیص جهت بر اساس اولین کاراکتر قوی یونیکد در هر بلوک تا بلوک‌های کد و متن انگلیسی خراب نشوند.',
        },
      },
      {
        id: 'ADR-0010',
        title: { en: 'Unified Live Preview surface', fa: 'ویرایشگر یکپارچه Live Preview' },
        summary: {
          en: 'Replaced split WYSIWYG vs raw textarea modes with seamless inline syntax folding and expansion.',
          fa: 'حذف تفکیک خشک بین حالت نمایش و سورس و جایگزینی با باز/بسته‌شدن آنی نحو در همان سطح متن.',
        },
      },
      {
        id: 'ADR-0011',
        title: { en: 'Workspace persistence seam', fa: 'یکپارچه‌سازی ذخیره فایل‌ها' },
        summary: {
          en: 'Moved auto-save ownership out of unmounting editor components to prevent silent data loss on tab switches.',
          fa: 'انتقال مدیریت auto-save به لایه workspace برای جلوگیری از از بین رفتن تغییرات هنگام تعویض تب.',
        },
      },
    ],
  },
  {
    slug: 'ubuntu-debian-bootstrap',
    name: 'ubuntu-debian-bootstrap',
    repo: 'mhdio64/ubuntu-debian-bootstrap',
    githubUrl: 'https://github.com/mhdio64/ubuntu-debian-bootstrap',
    category: 'infra',
    language: 'Ansible / Jinja',
    featured: true,
    diagramType: 'bootstrap',
    tagline: {
      en: 'Automated Ansible bootstrap and hardening baseline for Debian 11/12 and Ubuntu 22.04/24.04 with anti-lockout rollback.',
      fa: 'فریم‌ورک خودکار Ansible برای آماده‌سازی و امن‌سازی سرورهای Debian 11/12 و Ubuntu 22.04/24.04 همراه با مکانیزم ضد قفل‌شدن SSH.',
    },
    problem: {
      en: 'Fresh servers arrive in inconsistent access states, and rigid CIS Level 2 scripts frequently break container runtimes or lock operators out of SSH mid-change.',
      fa: 'سرورهای تازه وضعیت دسترسی یکسانی ندارند و اسکریپت‌های خشک امن‌سازی اغلب سرویس‌ها یا Docker را از کار می‌اندازند یا دسترسی SSH را قطع می‌کنند.',
    },
    solution: {
      en: 'A two-phase idempotent Ansible architecture with modular policy roles, transactional SSH port/cipher migration, and native nftables + Fail2ban perimeter defense reaching Lynis 87+.',
      fa: 'معماری دوفازی idempotent در Ansible با نقش‌های ماژولار، مهاجرت تراکنشی SSH همراه با rollback و فایروال بومی nftables + Fail2ban با امتیاز Lynis بالای ۸۷.',
    },
    architectureHighlights: {
      en: [
        'Achieves verified Lynis Hardening Index 87+ on both Debian 12 and Ubuntu LTS without breaking operations.',
        'Native nftables + Fail2ban defense (ADR-0011) replaced UFW after-rules injection hacks.',
        'Dual-port ingress handshake and automated rollback prevent administrative SSH lockouts.',
      ],
      fa: [
        'دستیابی به امتیاز امنیتی Lynis بالای ۸۷ روی Debian 12 و Ubuntu LTS بدون اختلال در سرویس‌ها.',
        'جایگزینی UFW با nftables بومی و Fail2ban (ADR-0011) برای حذف هک‌های متنی فایروال.',
        'مهاجرت دوپورت SSH و بازگشت خودکار برای جلوگیری از قطع دسترسی ادمین.',
      ],
    },
    stack: ['Ansible', 'Jinja2', 'Debian 11/12', 'Ubuntu 22.04/24.04', 'nftables', 'Fail2ban', 'Lynis'],
    adrs: [
      {
        id: 'ADR-0001',
        title: { en: 'Two-phase bootstrap & ops split', fa: 'جداسازی دو فاز Bootstrap و Operations' },
        summary: {
          en: 'Separates one-time initial access normalization from repeatable day-2 hardening playbooks.',
          fa: 'جداسازی آماده‌سازی اولیه دسترسی از پلی‌بوک‌های تکرارپذیر امن‌سازی و نگهداری.',
        },
      },
      {
        id: 'ADR-0003',
        title: { en: 'Pragmatic hardening over strict CIS', fa: 'امن‌سازی عمل‌گرا به‌جای CIS سخت‌گیرانه' },
        summary: {
          en: 'Defense-in-depth tuned for real production diagnostics and container compatibility (Lynis 87+).',
          fa: 'دفاع چندلایه بدون تخریب ابزارهای دیباگ و رانتایم‌های کانتینری (Lynis 87+).',
        },
      },
      {
        id: 'ADR-0006',
        title: { en: 'Transactional SSH hardening', fa: 'امن‌سازی تراکنشی SSH' },
        summary: {
          en: 'Validates syntax and connectivity before committing SSH changes, with automated rollback on failure.',
          fa: 'تست سینتکس و اتصال پیش از نهایی کردن تغییر SSH و بازگشت خودکار در صورت خطا.',
        },
      },
      {
        id: 'ADR-0011',
        title: { en: 'Native nftables replacing UFW', fa: 'جایگزینی UFW با nftables بومی' },
        summary: {
          en: 'Supersedes ADR-0002/0007 to eliminate UFW wrapper overhead and fragile `/etc/ufw/after.rules` injections.',
          fa: 'حذف سربار UFW و ویرایش‌های شکننده قوانین برای داشتن فایروال پاک و یکپارچه.',
        },
      },
    ],
  },
  {
    slug: 'socialize',
    name: 'Socialize',
    repo: 'mhdio64/socialize',
    githubUrl: 'https://github.com/mhdio64/socialize',
    category: 'desktop',
    language: 'TypeScript',
    featured: false,
    icon: '/projects/socialize-icon.png',
    diagramType: 'socialize',
    tagline: {
      en: '100% local desktop shell hosting isolated official web sessions behind a zero-knowledge Vault and Strict Lock.',
      fa: 'پوسته دسکتاپ کاملاً محلی برای اجرای ایزوله وب‌اپ‌های پیام‌رسان پشت گاوصندوق صفر-دانش و قفل سخت.',
    },
    problem: {
      en: 'Running Telegram, WhatsApp, X, Instagram, Reddit, Bale, Eitaa, and Facebook in one regular browser leaks cookies, mixes profiles, and leaves sessions exposed on idle machines.',
      fa: 'اجرای هم‌زمان شبکه‌ها و پیام‌رسان‌ها در یک مرورگر عادی باعث نشت کوکی‌ها، تداخل پروفایل‌ها و باز ماندن نشست‌ها روی سیستم‌های مشترک می‌شود.',
    },
    solution: {
      en: 'Electron app using hardened WebContentsView partitions, a zero-knowledge Master Password Vault, Strict Lock unmounting on idle/sleep, and encrypted session archives in private tmpfs.',
      fa: 'اپلیکیشن Electron با پارتیشن‌های ایزوله WebContentsView، گاوصندوق صفر-دانش، قفل سخت هنگام بیکاری/اسلیپ و آرشیو رمزنگاری‌شده نشست‌ها در tmpfs.',
    },
    architectureHighlights: {
      en: [
        'Supports Instagram, Facebook, WhatsApp, X, Telegram, Bale, Eitaa, and Reddit via official web clients.',
        'BoardUI shell with Persian RTL default and instant English LTR toggle.',
        'Encrypted Session Archive clears decryption keys from memory on Strict Lock.',
      ],
      fa: [
        'پشتیبانی از اینستاگرام، واتس‌اپ، ایکس، تلگرام، بله، ایتا، ردیت و فیس‌بوک با کلاینت رسمی وب.',
        'رابط BoardUI با فارسی RTL پیش‌فرض و تغییر سریع به انگلیسی LTR.',
        'پاک‌سازی کلید رمزگشایی از حافظه هنگام فعال شدن Strict Lock.',
      ],
    },
    stack: ['Electron', 'TypeScript', 'React', 'Tailwind CSS v4', 'WebContentsView', 'Vitest'],
    adrs: [
      {
        id: 'ADR-0001',
        title: { en: 'Official web sessions over APIs', fa: 'استفاده از نشست رسمی وب به‌جای API غیررسمی' },
        summary: {
          en: 'Avoids fragile scrapers and account-ban risks by hosting each platform inside an isolated official web session.',
          fa: 'حذف خطر بن‌شدن و شکنندگی اسکرپرها با میزبانی مستقیم نسخه وب رسمی در کانتینر ایزوله.',
        },
      },
      {
        id: 'ADR-0002',
        title: { en: 'Electron WebContentsView over Tauri', fa: 'انتخاب Electron WebContentsView' },
        summary: {
          en: 'Selected Electron specifically for mature multi-partition Chromium isolation and controllable view lifecycle.',
          fa: 'انتخاب Electron به‌دلیل ایزوله‌سازی بالغ پارتیشن‌های Chromium و کنترل دقیق چرخه حیات هر تب.',
        },
      },
      {
        id: 'ADR-0003',
        title: { en: 'Strict Lock & zero-knowledge Vault', fa: 'قفل سخت و گاوصندوق صفر-دانش' },
        summary: {
          en: 'Idle timeout, hotkey, or system sleep immediately unmounts all views and wipes the Vault key from memory.',
          fa: 'هنگام قفل دستی یا اسلیپ سیستم، همه viewها unmount و کلید رمزگشایی از رم پاک می‌شود.',
        },
      },
      {
        id: 'ADR-0004',
        title: { en: 'Encrypted archive in private tmpfs', fa: 'آرشیو رمزنگاری‌شده در tmpfs' },
        summary: {
          en: 'Protects full Chromium partitions (cookies, IndexedDB, localStorage) with a user passphrase rather than relying solely on OS keyring.',
          fa: 'رمزنگاری کامل پارتیشن مرورگر با گذرواژه کاربر به‌جای تکیه محدود به keychain سیستم‌عامل.',
        },
      },
    ],
  },
  {
    slug: 'antigravity-manager',
    name: 'Antigravity Manager',
    repo: 'mhdio64/antigravity-manager',
    githubUrl: 'https://github.com/mhdio64/antigravity-manager',
    category: 'systems',
    language: 'C++',
    featured: true,
    icon: '/projects/antigravity-icon.svg',
    diagramType: 'antigravity',
    tagline: {
      en: 'Bilingual Linux GUI utility to install, update, rollback, and RTL-patch Antigravity App and IDE independently.',
      fa: 'ابزار گرافیکی دوزبانه لینوکس برای نصب، به‌روزرسانی، بازگردانی و فعال‌سازی راست‌چین برای Antigravity App و IDE.',
    },
    problem: {
      en: 'Linux tarball releases require manual extraction, desktop menu entries, update tracking, and keeping prior builds around safely for rollback.',
      fa: 'نسخه‌های فشرده لینوکس نیاز به اکسترکت دستی، ساخت میان‌بر منو، بررسی مداوم آپدیت و نگهداری دستی نسخه قبلی برای rollback دارند.',
    },
    solution: {
      en: 'A single-window manager that fetches official Google builds into user space, waits for running processes before swapping, retains one rollback version, and toggles RTL support.',
      fa: 'یک برنامه تک‌پنجره که نسخه رسمی را در فضای کاربر نصب می‌کند، تا بسته‌شدن برنامه صبر می‌کند، یک نسخه قبلی را برای بازگردانی نگه می‌دارد و RTL را مدیریت می‌کند.',
    },
    architectureHighlights: {
      en: [
        'Independent lifecycle management for Antigravity App and Antigravity IDE.',
        'Non-destructive uninstall keeps user settings and projects intact.',
        'Bilingual Persian/English interface with optional RTL patching.',
      ],
      fa: [
        'مدیریت مستقل چرخه عمر نسخه App و IDE در یک پنجره.',
        'حذف امن بدون دست زدن به تنظیمات و پروژه‌های کاربر.',
        'رابط دوزبانه فارسی و انگلیسی همراه با پچ اختیاری راست‌چین.',
      ],
    },
    stack: ['C++', 'Linux Desktop', 'POSIX', 'Node.js 22+ (RTL patch)'],
    adrs: [],
  },
  {
    slug: 'bigblue-downloader',
    name: 'BigBlueButton Downloader',
    repo: 'mhdio64/bigblue-downloader',
    githubUrl: 'https://github.com/mhdio64/bigblue-downloader',
    releaseUrl: 'https://github.com/mhdio64/bigblue-downloader/releases',
    category: 'desktop',
    language: 'JavaScript',
    license: 'MIT',
    featured: true,
    icon: '/projects/bigblue-icon.png',
    screenshot: '/projects/bigblue-screenshot.png',
    diagramType: 'bigblue',
    tagline: {
      en: 'Desktop utility turning BigBlueButton recorded sessions into HD MP4 videos, PDF slide booklets, and chat logs.',
      fa: 'اپلیکیشن دسکتاپ برای تبدیل جلسات ضبط‌شده BigBlueButton به ویدیوی HD MP4، جزوه PDF اسلایدها و لاگ چت.',
    },
    problem: {
      en: 'Online BigBlueButton replays split webcam, screen share, slides, and chat across separate web streams that are hard to archive or watch offline.',
      fa: 'جلسات ضبط‌شده BBB ویدیو، صفحه، اسلایدها و چت را جدا از هم پخش می‌کنند و آرشیو یا مشاهده آفلاین آن‌ها دشوار است.',
    },
    solution: {
      en: 'An Electron + FFmpeg desktop pipeline that downloads session assets and compiles crisp MP4 video, merged presentation PDF booklets, and clean chat transcripts.',
      fa: 'پایپ‌لاین دسکتاپ با Electron و FFmpeg برای دانلود منابع جلسه و تولید ویدیوی MP4، فایل PDF اسلایدها و خروجی چت.',
    },
    architectureHighlights: {
      en: [
        'Automated release builds published via GitHub Actions.',
        'Bundles video, slide booklet PDF, and public chat logs in one flow.',
        'Clean desktop interface built for students and teams archiving lectures.',
      ],
      fa: [
        'ساخت و انتشار خودکار نسخه‌های دسکتاپ با GitHub Actions.',
        'خروجی یکپارچه ویدیو، جزوه PDF اسلایدها و تاریخچه چت.',
        'رابط کاربری ساده برای آرشیو آفلاین کلاس‌ها و جلسات.',
      ],
    },
    stack: ['Electron', 'JavaScript', 'FFmpeg', 'GitHub Actions'],
    adrs: [],
  },
];

export const STATIC_GITHUB_SNAPSHOT: GitHubSnapshot = {
  username: 'mhdio64',
  followers: 2,
  publicRepos: 13,
  originalRepos: 9,
  totalStars: 1,
  fetchedAt: '2027-01-01T12:45:00Z',
  source: 'snapshot',
  repos: [
    {
      name: 'marko',
      description: 'High-performance, cross-platform Markdown viewer and editor with Obsidian-style Live Preview and first-class Persian BiDi support.',
      language: 'TypeScript',
      stars: 1,
      forks: 0,
      pushedAt: '2026-12-28T00:00:00Z',
      url: 'https://github.com/mhdio64/marko',
      fork: false,
    },
    {
      name: 'zeno',
      description: 'A blazingly fast, non-modal terminal text editor in Rust to replace nano. Instant open, zero input lag, universal keymap, and native Persian/RTL support.',
      language: 'Rust',
      stars: 0,
      forks: 0,
      pushedAt: '2026-12-20T00:00:00Z',
      url: 'https://github.com/mhdio64/zeno',
      fork: false,
    },
    {
      name: 'ubuntu-debian-bootstrap',
      description: 'Automated Ansible bootstrap and hardening baseline for Debian 11/12 & Ubuntu 22.04/24.04 (Lynis 87+, anti-lockout rollback).',
      language: 'Jinja',
      stars: 0,
      forks: 0,
      pushedAt: '2026-11-30T00:00:00Z',
      url: 'https://github.com/mhdio64/ubuntu-debian-bootstrap',
      fork: false,
    },
    {
      name: 'socialize',
      description: '100% local desktop shell hosting isolated official web sessions protected by a zero-knowledge Vault and Strict Lock.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      pushedAt: '2026-12-12T00:00:00Z',
      url: 'https://github.com/mhdio64/socialize',
      fork: false,
    },
    {
      name: 'antigravity-manager',
      description: 'Bilingual Linux GUI app for installing, updating, rolling back, and RTL-patching Antigravity App and IDE.',
      language: 'C++',
      stars: 0,
      forks: 0,
      pushedAt: '2026-12-10T00:00:00Z',
      url: 'https://github.com/mhdio64/antigravity-manager',
      fork: false,
    },
    {
      name: 'bigblue-downloader',
      description: 'Electron + FFmpeg desktop app converting BigBlueButton sessions into HD MP4 videos, PDF booklets, and chat logs.',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      pushedAt: '2026-10-15T00:00:00Z',
      url: 'https://github.com/mhdio64/bigblue-downloader',
      fork: false,
    },
    {
      name: 'pars-bert-fine-tune',
      description: 'Persian NLP fine-tuning experiments with ParsBERT.',
      language: 'Python',
      stars: 0,
      forks: 0,
      pushedAt: '2026-09-20T00:00:00Z',
      url: 'https://github.com/mhdio64/pars-bert-fine-tune',
      fork: false,
    },
    {
      name: 'web-record',
      description: 'Lightweight browser recording utility.',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      pushedAt: '2026-08-18T00:00:00Z',
      url: 'https://github.com/mhdio64/web-record',
      fork: false,
    },
  ],
};

export const LEARNING_PATH = [
  {
    phase: { en: '2019 · Networks', fa: '۱۳۹۸ · شبکه' },
    detail: {
      en: 'Started with connectivity, routing, and SLA diagnostics at HiWEB.',
      fa: 'شروع با عیب‌یابی شبکه، مسیریابی و عملیات فنی در HiWEB.',
    },
  },
  {
    phase: { en: '2020 · Frontend & UI', fa: '۱۳۹۹ · فرانت‌اند و رابط کاربری' },
    detail: {
      en: 'Built responsive web interfaces at MyJob, shaping later desktop apps in React and TypeScript.',
      fa: 'ساخت رابط‌های کاربری وب در MyJob که پایه اپ‌های بعدی با React و TypeScript شد.',
    },
  },
  {
    phase: { en: '2023 to Present · Linux & Security', fa: '۱۴۰۱ تا امروز · لینوکس و امنیت' },
    detail: {
      en: 'Production Linux admin, VMware ESXi, Docker, Ansible hardening (Lynis 87+), and native nftables at Webuto Agency.',
      fa: 'مدیریت سرورهای لینوکس، VMware ESXi، Docker، امن‌سازی با Ansible و nftables در Webuto Agency.',
    },
  },
  {
    phase: { en: 'Current Focus · AI & Systems Tools', fa: 'تمرکز فعلی · هوش مصنوعی و ابزارهای سیستمی' },
    detail: {
      en: 'Exploring practical AI/ML workflows (Python, Scikit-Learn, ParsBERT) alongside fast Rust and BiDi local-first tools.',
      fa: 'کار روی جریان‌های کاربردی AI/ML (پایتون، Scikit-Learn، ParsBERT) در کنار ابزارهای سریع Rust و local-first با پشتیبانی BiDi.',
    },
  },
];

export const INTERESTS = {
  en: [
    'Linux kernel & pragmatic server hardening',
    'Applied AI/ML & Persian NLP',
    'Low-latency CLI & terminal UI design',
    'First-class Persian/BiDi typography',
    'Local-first privacy & zero-knowledge tools',
    'Automation & reproducible infrastructure',
  ],
  fa: [
    'لینوکس و امن‌سازی عمل‌گرایانه سرور',
    'هوش مصنوعی کاربردی و پردازش زبان فارسی',
    'طراحی ابزارهای سریع خط فرمان و ترمینال',
    'تایپوگرافی دقیق فارسی و BiDi',
    'حریم خصوصی محلی و ابزارهای رمزنگاری‌شده',
    'اتوماسیون و زیرساخت تکرارپذیر',
  ],
};

export const NAV_ITEMS = [
  { href: '/', key: 'overview', cmd: '~/', label: { en: 'Overview', fa: 'نمای کلی' } },
  { href: '/about', key: 'about', cmd: '~/about', label: { en: 'About', fa: 'درباره من' } },
  { href: '/systems', key: 'systems', cmd: '~/skills', label: { en: 'Skills & Stack', fa: 'مهارت‌ها و استک' } },
  { href: '/projects', key: 'projects', cmd: '~/projects', label: { en: 'Projects', fa: 'پروژه‌ها' } },
  { href: '/log', key: 'log', cmd: '~/log', label: { en: 'Build Log', fa: 'گزارش فعالیت' } },
  { href: '/resume', key: 'resume', cmd: '~/resume', label: { en: 'Resume', fa: 'رزومه' } },
  { href: '/contact', key: 'contact', cmd: '~/contact', label: { en: 'Contact', fa: 'تماس' } },
] as const;

export const OPS_PIPELINE_STAGES = [
  {
    id: 'provision',
    title: { en: 'Provision', fa: 'آماده‌سازی' },
    cmd: 'ansible-playbook bootstrap.yml',
    summary: {
      en: 'Normalize fresh Debian 11/12 or Ubuntu LTS hosts, SSH keys, and base operator access.',
      fa: 'یکپارچه‌سازی سرورهای خام Debian 11/12 و Ubuntu LTS، کلیدهای SSH و دسترسی پایه.',
    },
    tools: ['Debian', 'Ubuntu LTS', 'VMware ESXi', 'Ansible'],
  },
  {
    id: 'harden',
    title: { en: 'Harden', fa: 'امن‌سازی' },
    cmd: 'lynis audit system --quick',
    summary: {
      en: 'Apply native nftables, Fail2ban, kernel sysctl policy, and transactional SSH migration with rollback.',
      fa: 'اعمال nftables بومی، Fail2ban، سیاست‌های کرنل و مهاجرت تراکنشی SSH همراه با rollback.',
    },
    tools: ['nftables', 'Fail2ban', 'OpenSSH', 'Lynis 87+'],
  },
  {
    id: 'containerize',
    title: { en: 'Containerize', fa: 'کانتینرسازی' },
    cmd: 'docker compose up -d --remove-orphans',
    summary: {
      en: 'Package isolated services cleanly with explicit resource boundaries and firewall isolation.',
      fa: 'بسته‌بندی ایزوله سرویس‌ها با محدودیت منابع شفاف و جداسازی شبکه فایروال.',
    },
    tools: ['Docker', 'Compose', 'Linux Namespaces'],
  },
  {
    id: 'ship',
    title: { en: 'Ship & Maintain', fa: 'استقرار و نگهداری' },
    cmd: 'gitlab-runner verify && unattended-upgrades',
    summary: {
      en: 'Automate releases via GitLab CI/GitHub Actions and keep hosts patched with unattended upgrades.',
      fa: 'انتشار خودکار با GitLab CI / GitHub Actions و به‌روزرسانی امن دوره‌ای سیستم‌ها.',
    },
    tools: ['GitLab CI', 'GitHub Actions', 'APT Policy'],
  },
];

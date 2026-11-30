export interface EssaySection {
  headingEn: string
  headingAr: string
  paragraphsEn: string[]
  paragraphsAr: string[]
  codeSnippet?: string
  codeLang?: string
}

export interface Essay {
  id: string
  topic: "architecture" | "performance" | "rtl" | "seo"
  readMinutes: number
  date: string
  authorEn: string
  authorAr: string
  titleEn: string
  titleAr: string
  deckEn: string
  deckAr: string
  sections: EssaySection[]
}

export const SITE_URL = "https://qalam-press.vercel.app"
export const REPO_URL = "https://github.com/MahmoudAbdalrhmanMohamed/qalam-press"
export const STUDIO_URL = "https://ruxio-site.vercel.app"

export const ESSAYS: Essay[] = [
  {
    id: "html-first-resumability",
    topic: "architecture",
    readMinutes: 6,
    date: "2026-11-28",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Why HTML Should Arrive Finished Before JavaScript Runs",
    titleAr: "لماذا يجب أن يصل HTML مكتملاً قبل تشغيل أي جافاسكريبت",
    deckEn: "Hydration replays work the server already performed. Resumability serializes reactive boundaries on the server and wakes handlers strictly on user interaction.",
    deckAr: "تعيد عملية التمييه (Hydration) حساب ما أنجزه الخادم بالفعل، بينما يحفظ الاستئناف حالة الخادم ويُوقظ الشيفرة لحظة تفاعل المستخدم فقط.",
    sections: [
      {
        headingEn: "The Hidden Tax of Re-Running Templates on Load",
        headingAr: "الضريبة الخفية لإعادة تشغيل القوالب عند فتح الصفحة",
        paragraphsEn: [
          "On mid-tier mobile CPUs over 4G connections, downloading a 250 KB application bundle forces the browser to parse, compile, and walk the entire component tree just to attach event listeners that the visitor may not touch for several seconds.",
          "Even when server rendering produces complete markup in 80 milliseconds, traditional hydration freezes the main thread between First Contentful Paint (FCP) and Time to Interactive. Fast clicks or filter taps queue behind hydration work, degrading Interaction to Next Paint (INP)."
        ],
        paragraphsAr: [
          "على الهواتف المتوسطة وشبكات 4G، يجبر تحميل حزمة جافاسكريبت بحجم 250 كيلوبايت المتصفح على تحليل وتشغيل شجرة المكوّنات بالكامل لمجرد ربط مستمعي الأحداث التي قد لا ينقر عليها الزائر إلا بعد ثوانٍ.",
          "حتى مع وجود تصيير خادم يرسل HTML في 80 مللي ثانية، يؤدي التمييه التقليدي إلى تجميد الخيط الرئيسي، فتتأخر النقرات وتنخفض استجابة INP."
        ]
      },
      {
        headingEn: "Resuming Directly from Server-Serialized State",
        headingAr: "الاستئناف المباشر من الحالة المحفوظة على الخادم",
        paragraphsEn: [
          "An HTML-first resumable architecture separates readable content delivery from interactive wiring: navigation links, structured headings, and media paint immediately with zero initialization loop.",
          "Only when a visitor actually interacts—such as saving an essay or filtering topics—does a compact delegated dispatcher fetch and invoke the exact handler bound to that node."
        ],
        paragraphsAr: [
          "تفصل المعمارية المعتمدة على HTML أولاً بين توصيل المحتوى المقروء وتشغيل التفاعلات؛ فتظهر الروابط والعناوين والصور فوراً دون حلقة تهيئة ثقيلة.",
          "وعندما يتفاعل الزائر فعلياً—مثل حفظ مقال أو تصفية الموضوعات—يجلب الموزّع المدمج المعالج الدقيق المرتبط بذلك العنصر فقط وينفذه."
        ],
        codeLang: "ts",
        codeSnippet: `// Server resolves HTML + serialized boundaries in one pass
// Client executes zero component tree traversal until click/input
export function handleTopicFilter(topic: EssayTopic, setTopic: (t: EssayTopic) => void) {
  setTopic(topic)
}`
      }
    ]
  },
  {
    id: "zero-shift-editorial",
    topic: "performance",
    readMinutes: 5,
    date: "2026-11-24",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Designing Zero-Shift Editorial Layouts at Any Screen Width",
    titleAr: "تصميم صفحات نشر رقمية بلا قفزات بصرية عبر كل الشاشات",
    deckEn: "Readers lose trust when headlines and paragraphs jump mid-scroll. Predictable CSS geometry, font preloading, and explicit media dimensions keep reading calm.",
    deckAr: "يفقد القارئ تركيزه عندما تتحرك العناوين والفقرات أثناء التمرير. الهندسة الثابتة للمساحات وتحميل الخطوط المسبق يحافظان على هدوء القراءة.",
    sections: [
      {
        headingEn: "Measure, Aspect Ratios, and Preloaded Typography",
        headingAr: "طول السطر والأبعاد الصريحة والخطوط المحملة مسبقاً",
        paragraphsEn: [
          "Editorial layout stability depends on reserving geometry early: comfortable reading measure (62ch–68ch), explicit width and height attributes on every image, and preconnected font origins.",
          "Avoid injecting client-only banners or cookie prompts above already-painted headlines. Stream complete server markup first so readers never lose their paragraph position."
        ],
        paragraphsAr: [
          "يعتمد ثبات المقال الرقمي على حجز الأبعاد مبكراً: طول سطر مريح (62–68 محرفاً)، وتحديد width وheight الصريحين لكل صورة، والربط المسبق لمصادر الخطوط.",
          "تجنّب إدراج شرائط متأخرة أعلى العناوين المنشورة بالفعل؛ ابعث البنية الكاملة من الخادم أولاً كي لا يفقد القارئ موضع القراءة."
        ],
        codeLang: "css",
        codeSnippet: `.body-para {
  max-width: 65ch;
  line-height: 1.72;
}
.reading-rail {
  position: sticky;
  top: 1.5rem;
}`
      },
      {
        headingEn: "Eliminating Theme Toggle Reflow and Contrast Tears",
        headingAr: "منع ارتجاج الألوان وتباين الثيم عند التبديل",
        paragraphsEn: [
          "Applying dark/light tokens via an inline pre-paint script before stylesheet evaluation guarantees visitors never see a white flash on dark preference.",
          "Apply theme transitions symmetrically—or skip staggered transition delays between body background and surface cards—so surfaces never split mid-frame."
        ],
        paragraphsAr: [
          "تطبيق متغيرات المظهر الداكن أو الفاتح عبر سكربت فوري قبل الرسم الأول يضمن عدم ظهور وميض فاتح مزعج.",
          "احرص على تناسق انتقالات الألوان أو إزالتها عن body حتى لا يتغير لون البطاقات قبل الخلفية."
        ]
      }
    ]
  },
  {
    id: "arabic-rtl-typography",
    topic: "rtl",
    readMinutes: 7,
    date: "2026-11-20",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Arabic RTL Engineering Beyond Mirrored Stylesheets",
    titleAr: "هندسة المواقع العربية RTL بما يتجاوز قلب الاتجاه الشكلي",
    deckEn: "Authentic Arabic editorial design balances line height, logical CSS edges, zero letter-spacing corruption, paired scripts, and bidirectional route localization.",
    deckAr: "التصميم العربي الأصيل يوازن ارتفاع السطور والحواف المنطقية في CSS ومنع تقطّع الحروف مع تكافؤ الخطوط ومسارات لغوية نظيفة.",
    sections: [
      {
        headingEn: "Why Letter-Spacing and Tight Leading Break Arabic Script",
        headingAr: "لماذا يفسد تباعد الحروف والأسطر الضيقة النصوص العربية",
        paragraphsEn: [
          "Arabic is a connected cursive script: applying positive letter-spacing breaks ligatures and detaches glyphs visually. Always reset letter-spacing to 0 inside :root[lang=\"ar\"].",
          "Latin line-height ratios (1.15–1.45) also crowd Arabic ascenders and vocalization marks. Pairing a dedicated Arabic family such as IBM Plex Sans Arabic at line-height 1.75–1.9 dramatically improves legibility."
        ],
        paragraphsAr: [
          "الخط العربي متصل الحروف بطبيعته؛ لذلك فإن تطبيق letter-spacing موجب يفصل الحروف عن بعضها. يجب تصفير letter-spacing داخل :root[lang=\"ar\"].",
          "كما أن نسب ارتفاع السطور اللاتينية الضيقة تزاحم التشكيل والهمزات، لذا يمنح استخدام خط IBM Plex Sans Arabic مع ارتفاع سطر 1.8 قراءة واضحة ومريحة."
        ],
        codeLang: "css",
        codeSnippet: `:root[lang="ar"] * { letter-spacing: 0 !important; }
:root[lang="ar"] body { line-height: 1.85; }
.nav-pill { padding-inline-start: 1rem; border-inline-start: 3px solid var(--accent); }`
      },
      {
        headingEn: "Server-First Locale Detection and Logical CSS Properties",
        headingAr: "ضبط اللغة من الخادم واستخدام الخصائص المنطقية",
        paragraphsEn: [
          "Replacing physical left/right offsets with margin-inline-start, padding-inline-end, and text-align: start ensures cards, blockquotes, and forms mirror accurately without maintaining duplicate CSS overrides.",
          "Routing Arabic pages cleanly at /ar/... with matching <html lang=\"ar\" dir=\"rtl\"> returned in SSR prevents direction flash and lets search engines index each language independently."
        ],
        paragraphsAr: [
          "استبدال left وright بالخصائص المنطقية مثل padding-inline-start وtext-align: start يضمن انعكاس الواجهة بدقة دون كتابة قواعد CSS مكررة.",
          "كما يضمن إرجاع <html lang=\"ar\" dir=\"rtl\"> مباشرة من الخادم في مسارات /ar ثبات الاتجاه منذ اللحظة الأولى وأرشفة كل لغة بدقة."
        ]
      }
    ]
  },
  {
    id: "search-and-ai-clarity",
    topic: "seo",
    readMinutes: 6,
    date: "2026-11-16",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Writing Machine-Readable Publications Without Keyword Stuffing",
    titleAr: "كتابة منشورات تفهمها محركات البحث والذكاء الاصطناعي بوضوح",
    deckEn: "Clean semantic headings, canonical URLs, hreflang alternates, llms.txt summaries, and honest Schema.org Article metadata serve readers and crawlers alike.",
    deckAr: "العناوين الدلالية الواضحة، والروابط القياسية canonical، وإشارات hreflang، وبيانات Schema.org الدقيقة تخدم القارئ ومحركات البحث معاً.",
    sections: [
      {
        headingEn: "Connecting Visible Copy with Structured Entities",
        headingAr: "ربط المحتوى المرئي بالكيانات المنظمة",
        paragraphsEn: [
          "Traditional crawlers and AI retrieval pipelines (ChatGPT Search, Perplexity, Google AI Overviews) favor concise, verifiable facts placed immediately in initial HTML rather than client-injected summaries.",
          "Pair one descriptive H1 with linked Schema.org @id graphs (Organization, WebSite, BlogPosting, BreadcrumbList) whose URLs and descriptions strictly match visible copy."
        ],
        paragraphsAr: [
          "تعتمد محركات البحث التقليدية ومنصات البحث بالذكاء الاصطناعي على الحقائق الواضحة والموجودة مباشرة في HTML الأولي بدلاً من الملخصات المحملة لاحقاً.",
          "اربط عنوان H1 واحد دقيق بكيانات Schema.org متصلة بالمعرفات @id بحيث تطابق النصوص المرئية تماماً."
        ],
        codeLang: "json",
        codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Writing Machine-Readable Publications",
  "inLanguage": "en",
  "mainEntityOfPage": "https://qalam-press.vercel.app/essays"
}`
      }
    ]
  },
  {
    id: "core-web-vitals-inp",
    topic: "performance",
    readMinutes: 5,
    date: "2026-11-12",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Keeping Interaction to Next Paint (INP) Under 200ms",
    titleAr: "إبقاء زمن الاستجابة للتفاعل INP أقل من 200 مللي ثانية",
    deckEn: "Long main-thread JavaScript tasks stall button feedback and dropdowns. Keeping handlers tiny and asynchronous updates predictable preserves snappy UI.",
    deckAr: "تؤخر مهام الجافاسكريبت الطويلة استجابة الأزرار والقوائم. تقسيم المعالجات وتقليل أعمال إعادة الرسم يحافظ على سرعة التفاعل.",
    sections: [
      {
        headingEn: "Breaking Up Long Startup Tasks",
        headingAr: "تفكيك المهام الثقيلة عند الإقلاع والتفاعل",
        paragraphsEn: [
          "Most sluggish INP reports trace back to synchronous work triggered during hydration or heavy component re-renders on user click.",
          "By running isolated event handlers only on interaction and touching only the minimal DOM attributes that actually changed, response latency stays consistently low even on mobile hardware."
        ],
        paragraphsAr: [
          "تنتج معظم مشاكل بطء INP عن تنفيذ عمليات متزامنة ثقيلة أثناء التمييه أو إعادة تصيير أجزاء كبيرة عند كل نقرة.",
          "تشغيل المعالجات المعزولة عند التفاعل فقط وتحديث العناصر المتغيرة حصراً يضمن استجابة فورية حتى على الهواتف الاقتصادية."
        ]
      }
    ]
  },
  {
    id: "crawl-budget-and-sitemaps",
    topic: "seo",
    readMinutes: 5,
    date: "2026-11-08",
    authorEn: "Mahmoud Abdelrahman",
    authorAr: "محمود عبد الرحمن",
    titleEn: "Clean Sitemaps, Robots Policies, and Bilingual Canonical Parity",
    titleAr: "خرائط الموقع النظيفة وسياسات الزحف وتكافؤ الروابط القياسية",
    deckEn: "Search engines waste crawl budget on query-string locale variants and redirect chains. Clean route prefixes and valid status codes eliminate indexing drift.",
    deckAr: "تهدر روابط التوجيه المتسلسلة ومعاملات اللغة ميزانية الزحف. المسارات النظيفة وأكواد الحالة الدقيقة تضمن أرشفة سليمة.",
    sections: [
      {
        headingEn: "One Canonical Per Locale Edition",
        headingAr: "رابط قياسي canonical واحد لكل نسخة لغوية",
        paragraphsEn: [
          "Every localized route must self-canonicalize to its exact clean URL (/work vs /ar/work) while cross-linking both editions via hreflang=\"en\", hreflang=\"ar\", and x-default.",
          "Verify custom 404 responses return true HTTP 404 status with noindex, nofollow so missing URLs never pollute search indexes."
        ],
        paragraphsAr: [
          "يجب أن يشير كل مسار لغوي بوسم canonical إلى رابطه النظيف نفسه (/work مقابل /ar/work) مع ربط النسختين عبر hreflang.",
          "وتأكد دائماً من إرجاع كود الحالة HTTP 404 الفعلي مع توجيه noindex للصفحات غير الموجودة."
        ]
      }
    ]
  }
]

export function matchesEssayQuery(essay: Essay, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    essay.topic,
    essay.titleEn,
    essay.titleAr,
    essay.deckEn,
    essay.deckAr,
    ...essay.sections.flatMap((s) => [s.headingEn, s.headingAr, ...s.paragraphsEn, ...s.paragraphsAr])
  ]
    .join(" ")
    .toLowerCase()
  return haystack.includes(q)
}

export function formatSavedBadgeText(count: number, isAr: boolean): string {
  if (!isAr) {
    return `${count} saved`
  }
  if (count === 0) return "لا توجد مقالات محفوظة"
  if (count === 1) return "مقال واحد محفوظ"
  if (count === 2) return "مقالان محفوظان"
  if (count >= 3 && count <= 10) return `${count} مقالات محفوظة`
  return `${count} مقالاً محفوظاً`
}

export function readSearchFormValue(formId: string, fieldName: string): string {
  const doc = globalThis.document
  if (!doc) return ""
  const formEl = doc.getElementById(formId)
  if (!formEl || !(formEl instanceof globalThis.HTMLFormElement)) return ""
  const data = new globalThis.FormData(formEl)
  return String(data.get(fieldName) || "").trim()
}

export function clearSearchFormValue(formId: string, inputId: string): void {
  const doc = globalThis.document
  if (!doc) return
  const inputEl = doc.getElementById(inputId)
  if (inputEl && inputEl instanceof globalThis.HTMLInputElement) {
    inputEl.value = ""
    return
  }
  const formEl = doc.getElementById(formId)
  if (formEl && formEl instanceof globalThis.HTMLFormElement) {
    const named = formEl.elements.namedItem(inputId)
    if (named && named instanceof globalThis.HTMLInputElement) {
      named.value = ""
    }
  }
}

export function loadSavedEssayIds(storageKey: string): string[] {
  try {
    const raw = globalThis.localStorage?.getItem(storageKey)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
      return parsed
    }
    return []
  } catch {
    return []
  }
}

export function saveSavedEssayIds(storageKey: string, ids: string[]): void {
  try {
    globalThis.localStorage?.setItem(storageKey, JSON.stringify(ids))
  } catch {}
}

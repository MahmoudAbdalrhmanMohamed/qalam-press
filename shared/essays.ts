export interface Essay {
  id: string
  topic: "architecture" | "performance" | "rtl" | "seo"
  readMinutes: number
  date: string
  titleEn: string
  titleAr: string
  deckEn: string
  deckAr: string
  bodyEn: string[]
  bodyAr: string[]
}

export const SITE_URL = "https://qalam-press.vercel.app"
export const REPO_URL = "https://github.com/MahmoudAbdalrhmanMohamed/qalam-press"
export const STUDIO_URL = "https://ruxio-site.vercel.app"

export const ESSAYS: Essay[] = [
  {
    id: "html-first-resumability",
    topic: "architecture",
    readMinutes: 5,
    date: "2026-11-28",
    titleEn: "Why HTML Should Arrive Finished Before JavaScript Runs",
    titleAr: "لماذا يجب أن يصل HTML مكتملاً قبل تشغيل أي جافاسكريبت",
    deckEn: "Hydration replays work the server already performed. Resumability keeps the server's solution intact and wakes code only when a visitor acts.",
    deckAr: "تعيد عملية التمييه (Hydration) حساب ما أنجزه الخادم بالفعل، بينما يحفظ الاستئناف حالة الخادم ويُوقظ الشيفرة لحظة تفاعل المستخدم فقط.",
    bodyEn: [
      "On slower mobile hardware, parsing and executing a large application bundle blocks user taps long after text first paints on screen.",
      "An HTML-first resumable architecture separates readable content delivery from interactive wiring: navigation links, structured headings, and media paint immediately with zero initialization spin.",
      "When a visitor bookmarks an essay or filters a topic, only the tiny event handler bound to that interaction executes."
    ],
    bodyAr: [
      "على الهواتف المتوسطة، يؤدي تحميل وتشغيل حزم جافاسكريبت الكبيرة إلى تأخير استجابة النقرات رغم ظهور النص على الشاشة.",
      "تفصل المعمارية المعتمدة على HTML أولاً بين توصيل المحتوى المقروء وتشغيل التفاعلات؛ فتظهر الروابط والعناوين والصور فوراً دون انتظار.",
      "وعندما يحفظ القارئ مقالاً أو يصفّي المواضيع، يُنفَّذ فقط المعالج الصغير المرتبط بتلك النقرة."
    ]
  },
  {
    id: "zero-shift-editorial",
    topic: "performance",
    readMinutes: 4,
    date: "2026-11-24",
    titleEn: "Designing Zero-Shift Editorial Layouts at Any Screen Width",
    titleAr: "تصميم صفحات نشر رقمية بلا قفزات بصرية عبر كل الشاشات",
    deckEn: "Readers lose trust when headlines and paragraphs jump mid-scroll. Predictable layout geometry keeps reading calm.",
    deckAr: "يفقد القارئ تركيزه عندما تتحرك العناوين والفقرات أثناء التمرير. الهندسة الثابتة للمساحات تحافظ على هدوء القراءة.",
    bodyEn: [
      "Editorial layout stability depends on reserving height early: consistent measure (62ch–68ch), preconnected web fonts, and explicit aspect ratios.",
      "Avoid injecting late banners above existing headings. Stream complete server markup first so readers never lose their paragraph position."
    ],
    bodyAr: [
      "يعتمد ثبات المقال الرقمي على حجز الأبعاد مبكراً: عرض سطر مريح للقراءة، وربط مسبق للخطوط، وأبعاد واضحة للبطاقات.",
      "تجنّب إدراج شرائط إعلانية متأخرة أعلى العناوين؛ ابعث البنية الكاملة من الخادم أولاً كي لا يفقد القارئ موضع القراءة."
    ]
  },
  {
    id: "arabic-rtl-typography",
    topic: "rtl",
    readMinutes: 6,
    date: "2026-11-20",
    titleEn: "Arabic RTL Engineering Beyond Mirrored Stylesheets",
    titleAr: "هندسة المواقع العربية RTL بما يتجاوز قلب الاتجاه الشكلي",
    deckEn: "Authentic Arabic editorial design balances line height, logical CSS edges, paired scripts, and clean route localization.",
    deckAr: "التصميم العربي الأصيل يوازن ارتفاع السطور والحواف المنطقية في CSS وتكافؤ الخطوط مع مسارات لغوية نظيفة.",
    bodyEn: [
      "Latin line-height ratios often crowd Arabic ascenders and diacritics. Choosing purpose-built Arabic typography with slightly looser vertical rhythm improves legibility dramatically.",
      "Replace physical left/right rules with logical properties such as margin-inline-start and text-align: start so both languages stay cleanly aligned."
    ],
    bodyAr: [
      "تكون مسافات السطور اللاتينية ضيقة غالباً على الحروف والتشكيل العربي. اختيار خط عربي مخصص وإيقاع رأسي مريح يضاعف وضوح القراءة.",
      "استبدل الخصائص الفيزيائية left وright بخصائص CSS المنطقية مثل padding-inline-start لضمان محاذاة دقيقة في الاتجاهين."
    ]
  },
  {
    id: "search-and-ai-clarity",
    topic: "seo",
    readMinutes: 5,
    date: "2026-11-16",
    titleEn: "Writing Machine-Readable Publications Without Keyword Stuffing",
    titleAr: "كتابة منشورات تفهمها محركات البحث والذكاء الاصطناعي بوضوح",
    deckEn: "Clean headings, canonical URLs, hreflang alternates, and accurate Schema.org Article metadata help search and AI retrieval alike.",
    deckAr: "العناوين الواضحة، والروابط القياسية canonical، وإشارات hreflang، وبيانات Schema.org الدقيقة تخدم القارئ ومحركات البحث معاً.",
    bodyEn: [
      "Search crawlers and AI systems reward factual clarity: one H1 describing the essay topic, concise summaries, and consistent JSON-LD author entities.",
      "Clean localized URLs like /essays and /ar/essays paired with hreflang tags ensure Arabic readers find the Arabic edition directly."
    ],
    bodyAr: [
      "تقدّر محركات البحث وأنظمة الذكاء الاصطناعي الوضوح الحقيقي: عنوان H1 واحد دقيق، وملخصات مباشرة، وبيانات JSON-LD صادقة.",
      "تضمن المسارات المنظمة مثل /essays و/ar/essays مع وسوم hreflang وصول القارئ العربي مباشرة إلى النسخة العربية."
    ]
  }
]

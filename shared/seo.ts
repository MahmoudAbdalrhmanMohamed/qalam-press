import { ESSAYS, REPO_URL, SITE_URL, STUDIO_URL } from "./essays"

export type QalamRouteKey = "home" | "essays" | "about"

export interface QalamFaqItem {
  id: string
  qEn: string
  aEn: string
  qAr: string
  aAr: string
}

export interface QalamSeoOptions {
  routeKey: QalamRouteKey
  isAr: boolean
  title: string
  description: string
  keywords: string
  path: string
  ogImageAlt: string
}

const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"

export const QALAM_FAQS: QalamFaqItem[] = [
  {
    id: "zero-cls-publishing",
    qEn: "How does Qalam Press keep long-form bilingual articles at zero layout shift (CLS)?",
    aEn: "Qalam Press renders full editorial HTML on the server using Resux, constrains prose measure cleanly with logical CSS properties, and loads reading list state from localStorage via a guarded resume island without shifting headings or paragraphs.",
    qAr: "كيف تحافظ مجلة قلم على مقالات ثنائية اللغة بدون إزاحة تخطيط CLS؟",
    aAr: "تولّد مجلة قلم نص المقال الكامل من الخادم عبر Resux وتثبّت بنية الأعمدة والخصائص المنطقية مع استعادة قائمة القراءة عند الاستئناف دون أي قفزات بصرية في العناوين أو الفقرات."
  },
  {
    id: "topics-and-essays",
    qEn: "What engineering topics do Qalam Press essays cover?",
    aEn: "The six long-form essays examine HTML-first resumability versus hydration, logical CSS for Arabic RTL interfaces, font loading and visual stability, machine-readable SEO and Schema.org structured data, edge Cache-Control safety, and accessible interactive islands.",
    qAr: "ما المحاور التقنية التي تغطيها مقالات مجلة قلم للنشر التقني؟",
    aAr: "تتناول المقالات الست معمارية الاستئناف HTML-first مقارنة بالتمييه، وتنسيق العربية RTL بالخصائص المنطقية، وتحميل الخطوط دون اهتزاز، والسيو التقني وSchema.org، وإدارة التخزين المؤقت."
  },
  {
    id: "geo-seo-publishing",
    qEn: "How are Qalam Press articles structured for Google Search and AI retrieval engines?",
    aEn: "Each route ships complete SSR metadata, unique localized titles and descriptions, bidirectional hreflang tags, 1200x630 OpenGraph cards, Blog and BlogPosting Schema.org JSON-LD, FAQPage direct answers, and curated /llms.txt and /llms-full.txt manifests.",
    qAr: "كيف تُهيكل مقالات قلم لمحركات البحث التقليدية ومساعدات الذكاء الاصطناعي GEO وAEO؟",
    aAr: "يوفّر كل مسار بيانات وصفية كاملة من الخادم، وعناوين فريدة، وروابط hreflang متقابلة، وصور OpenGraph بقياس 1200x630، وبيانات BlogPosting وFAQPage، وملفات /llms.txt و/llms-full.txt."
  }
]

export function resolveQalamOgImage(routeKey: QalamRouteKey, isAr: boolean): string {
  if (isAr && routeKey === "home") return `${SITE_URL}/images/og-ar.jpg`
  if (routeKey === "essays") return `${SITE_URL}/images/og-essays.jpg`
  if (routeKey === "about") return `${SITE_URL}/images/og-about.jpg`
  return `${SITE_URL}/images/og-home.jpg`
}

function getFaqSchema(isAr: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: isAr ? "ar" : "en",
    mainEntity: QALAM_FAQS.map((item) => ({
      "@type": "Question",
      name: isAr ? item.qAr : item.qEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: isAr ? item.aAr : item.aEn
      }
    }))
  }
}

function getQalamSchemas(routeKey: QalamRouteKey, isAr: boolean): Array<Record<string, unknown>> {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Qalam Press",
    url: SITE_URL,
    parentOrganization: {
      "@type": "Organization",
      name: "Ruxio",
      url: STUDIO_URL
    },
    sameAs: [REPO_URL, STUDIO_URL]
  }

  const blogPosts = ESSAYS.map((e) => ({
    "@type": "BlogPosting",
    headline: isAr ? e.titleAr : e.titleEn,
    datePublished: e.date,
    inLanguage: isAr ? "ar" : "en",
    url: `${SITE_URL}${isAr ? "/ar/essays" : "/essays"}#${e.id}`,
    author: { "@type": "Person", name: isAr ? e.authorAr : e.authorEn },
    description: isAr ? e.deckAr : e.deckEn
  }))

  if (routeKey === "essays") {
    return [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: isAr ? "المقالات الكاملة | قلم للنشر التقني" : "Full Essays | Qalam Press",
        url: `${SITE_URL}${isAr ? "/ar/essays" : "/essays"}`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: blogPosts
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: isAr ? "المقالات الكاملة" : "Full Essays",
            item: `${SITE_URL}${isAr ? "/ar/essays" : "/essays"}`
          }
        ]
      }
    ]
  }

  if (routeKey === "about") {
    return [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: isAr ? "عن مجلة قلم" : "About Qalam Press",
        url: `${SITE_URL}${isAr ? "/ar/about" : "/about"}`,
        mainEntity: { "@id": `${SITE_URL}/#organization` }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: isAr ? "عن المجلة" : "About",
            item: `${SITE_URL}${isAr ? "/ar/about" : "/about"}`
          }
        ]
      }
    ]
  }

  return [
    organization,
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Qalam Press",
      url: SITE_URL,
      inLanguage: ["en", "ar"],
      publisher: { "@id": `${SITE_URL}/#organization` }
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Qalam Press",
      url: SITE_URL,
      inLanguage: isAr ? "ar" : "en",
      sameAs: [REPO_URL],
      blogPost: blogPosts
    },
    getFaqSchema(isAr)
  ]
}

export function resolveQalamFontPreloads(isAr: boolean) {
  const fonts = isAr
    ? [
        "/fonts/ibm-plex-sans-arabic-ar-400.woff2",
        "/fonts/ibm-plex-sans-arabic-ar-600.woff2",
        "/fonts/ibm-plex-sans-arabic-ar-700.woff2",
        "/fonts/inter-latin.woff2"
      ]
    : ["/fonts/newsreader-latin.woff2", "/fonts/inter-latin.woff2"]

  return fonts.map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossorigin: "anonymous"
  }))
}

export function buildQalamSeo(options: QalamSeoOptions) {
  const cleanPath = options.path === "/" ? "" : options.path
  const ogUrl = `${SITE_URL}${cleanPath}`
  const ogImage = resolveQalamOgImage(options.routeKey, options.isAr)

  return {
    seoMeta: {
      title: options.title,
      description: options.description,
      keywords: options.keywords,
      robots: DEFAULT_ROBOTS,
      ogTitle: options.title,
      ogDescription: options.description,
      ogUrl,
      ogType: (options.routeKey === "essays" ? "article" : "website") as "website" | "article",
      ogSiteName: "Qalam Press",
      ogLocale: options.isAr ? "ar_AR" : "en_US",
      ogImage,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageAlt: options.ogImageAlt,
      twitterCard: "summary_large_image" as const,
      twitterTitle: options.title,
      twitterDescription: options.description,
      twitterImage: ogImage,
      twitterImageAlt: options.ogImageAlt,
      author: "Mahmoud Abdelrahman — Ruxio Studio"
    },
    head: {
      link: resolveQalamFontPreloads(options.isAr),
      meta: [
        { name: "googlebot", content: DEFAULT_ROBOTS },
        { name: "bingbot", content: DEFAULT_ROBOTS }
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(getQalamSchemas(options.routeKey, options.isAr))
        }
      ]
    }
  }
}

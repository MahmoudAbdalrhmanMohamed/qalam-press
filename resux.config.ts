export default defineResuxConfig({
  deploy: {
    target: "auto"
  },
  modules: [
    "resux:security",
    "resux:performance",
    "resuxjs/i18n"
  ],
  app: {
    head: {
      meta: [
        { name: "theme-color", content: "#b43a18" }
      ],
      link: [
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "stylesheet", href: "/styles.css" }
      ],
      script: [
        {
          innerHTML:
            "(function(){try{var t=localStorage.getItem('qalam-theme');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();"
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      appName: "Qalam Press"
    }
  },
  i18n: {
    defaultLocale: "en",
    fallbackLocale: "en",
    strategy: "prefix_except_default",
    locales: [
      { code: "en", name: "English", dir: "ltr" },
      { code: "ar", name: "العربية", dir: "rtl" }
    ],
    messages: {
      en: () => import("./locales/en.json"),
      ar: () => import("./locales/ar.json")
    },
    seo: {
      hreflang: true
    }
  }
})

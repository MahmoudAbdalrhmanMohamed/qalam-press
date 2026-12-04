<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import { copyTextImmediate } from "~/shared/clipboard"
import { ESSAYS, SITE_URL } from "~/shared/essays"
import { buildQalamSeo } from "~/shared/seo"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")
const copiedSlug = ref("")

function copyArticleUrl(id: string) {
  const full = `${SITE_URL}${i18n.localePath("/essays")}#${id}`
  const ok = copyTextImmediate(full)
  if (ok) copiedSlug.value = id
}

const seo = buildQalamSeo({
  routeKey: "essays",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "المقالات الكاملة | قلم للنشر التقني" : "Full Essays | Qalam Press",
  description: isAr.value
    ? "نصوص هندسة الويب الطويلة بالعربية والإنجليزية حول الأداء وتصميم RTL."
    : "Full-length engineering essays on HTML-first architecture, zero-CLS layouts, Arabic RTL design, and machine-readable SEO.",
  keywords: "web engineering essays, HTML-first architecture, Arabic RTL layout, zero CLS, BlogPosting schema, Qalam Press",
  path: i18n.localePath("/essays"),
  ogImageAlt: isAr.value ? "المقالات الكاملة | قلم للنشر التقني" : "Qalam Press Full Engineering Essays"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1 class="serif-display">{{ i18n.t("essaysPage.title") }}</h1>
    <p class="lede">{{ i18n.t("essaysPage.lede") }}</p>

    <nav class="toc-box" aria-labelledby="toc-heading">
      <h2 id="toc-heading">{{ i18n.t("essaysPage.toc") }}</h2>
      <ol class="toc-list">
        <li v-for="essay in ESSAYS" :key="essay.id">
          <a :href="`#${essay.id}`">{{ isAr ? essay.titleAr : essay.titleEn }}</a>
        </li>
      </ol>
    </nav>

    <div class="longform-stack">
      <article v-for="essay in ESSAYS" :id="essay.id" :key="essay.id" class="longform-article">
        <div class="essay-meta-bar">
          <div class="essay-meta">
            <span class="topic-pill">{{ i18n.t(`topics.${essay.topic}`) }}</span>
            <span class="muted">{{ essay.date }} · {{ essay.readMinutes }} {{ i18n.t("actions.minRead") }} · {{ isAr ? essay.authorAr : essay.authorEn }}</span>
          </div>
          <button class="ctrl-btn" type="button" @click="copyArticleUrl(essay.id)">
            {{ copiedSlug === essay.id ? i18n.t("actions.copiedLink") : i18n.t("actions.copyLink") }}
          </button>
        </div>

        <h2 class="serif-title">{{ isAr ? essay.titleAr : essay.titleEn }}</h2>
        <p class="deck">{{ isAr ? essay.deckAr : essay.deckEn }}</p>

        <section v-for="(sec, sIdx) in essay.sections" :key="sIdx" class="essay-section">
          <h3>{{ isAr ? sec.headingAr : sec.headingEn }}</h3>
          <p v-for="(para, pIdx) in (isAr ? sec.paragraphsAr : sec.paragraphsEn)" :key="pIdx" class="body-para">
            {{ para }}
          </p>
          <pre v-if="sec.codeSnippet" class="code-box" dir="ltr"><code>{{ sec.codeSnippet }}</code></pre>
        </section>
      </article>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"
import { ESSAYS, SITE_URL } from "~/shared/essays"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

useSeoMeta({
  title: isAr.value ? "المقالات الكاملة | قلم للنشر التقني" : "Full Essays | Qalam Press",
  description: isAr.value
    ? "نصوص هندسة الويب الطويلة بالعربية والإنجليزية حول الأداء وتصميم RTL."
    : "Full-length engineering essays on HTML-first architecture, zero-CLS layouts, Arabic RTL design, and machine-readable SEO.",
  ogUrl: `${SITE_URL}${i18n.localePath("/essays")}`
})
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1 class="serif-display">{{ i18n.t("essaysPage.title") }}</h1>
    <p class="lede">{{ i18n.t("essaysPage.lede") }}</p>

    <div class="longform-stack">
      <article v-for="essay in ESSAYS" :id="essay.id" :key="essay.id" class="longform-article">
        <div class="essay-meta">
          <span class="topic-pill">{{ i18n.t(`topics.${essay.topic}`) }}</span>
          <span class="muted">{{ essay.date }} · {{ essay.readMinutes }} {{ i18n.t("actions.minRead") }}</span>
        </div>
        <h2 class="serif-title">{{ isAr ? essay.titleAr : essay.titleEn }}</h2>
        <p class="deck">{{ isAr ? essay.deckAr : essay.deckEn }}</p>
        <p v-for="(para, idx) in (isAr ? essay.bodyAr : essay.bodyEn)" :key="idx" class="body-para">
          {{ para }}
        </p>
      </article>
    </div>
  </main>
</template>

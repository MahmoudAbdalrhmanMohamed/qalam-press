<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"
import { REPO_URL, STUDIO_URL } from "~/shared/essays"
import { buildQalamSeo } from "~/shared/seo"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

const seo = buildQalamSeo({
  routeKey: "about",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "عن مجلة قلم | قلم للنشر التقني" : "About | Qalam Press",
  description: isAr.value
    ? "عن مجلة قلم للنشر التقني المفتوحة المصدر والمبنية بـ Resux."
    : "Editorial charter and open-source Resux architecture details for Qalam Press.",
  keywords: "About Qalam Press, editorial charter, Resux publishing, bilingual Arabic English engineering journal",
  path: i18n.localePath("/about"),
  ogImageAlt: isAr.value ? "عن مجلة قلم للنشر التقني" : "About Qalam Press — Editorial Charter"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ i18n.t("brand") }}</p>
    <h1 class="serif-display">{{ i18n.t("about.title") }}</h1>
    <p class="lede">{{ i18n.t("about.lede") }}</p>

    <div class="essay-card">
      <p class="body-para">{{ i18n.t("about.p1") }}</p>
      <p class="body-para">{{ i18n.t("about.p2") }}</p>
      <div class="actions">
        <a class="btn primary" :href="REPO_URL" target="_blank" rel="noopener">{{ i18n.t("about.repo") }}</a>
        <a class="btn ghost" :href="STUDIO_URL" target="_blank" rel="noopener">{{ i18n.t("about.studio") }}</a>
      </div>
    </div>
  </main>
</template>

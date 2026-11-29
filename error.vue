<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"

const props = defineProps<{
  error?: {
    statusCode?: number
    statusMessage?: string
  }
}>()

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

useSeoMeta({
  title: "404 | Qalam Press",
  robots: "noindex, nofollow"
})
</script>

<template>
  <main class="container page narrow">
    <p class="eyebrow">{{ props.error?.statusCode || 404 }}</p>
    <h1>{{ isAr ? "المقال أو الصفحة غير موجودة" : "Edition or page not found" }}</h1>
    <p class="lede">
      {{ isAr ? "تعذر العثور على الصفحة المطلوبة." : "The requested page is missing." }}
    </p>
    <div class="actions">
      <a class="btn primary" :href="i18n.localePath('/')">{{ i18n.t("nav.home") }}</a>
      <a class="btn ghost" :href="i18n.localePath('/essays')">{{ i18n.t("nav.essays") }}</a>
    </div>
  </main>
</template>

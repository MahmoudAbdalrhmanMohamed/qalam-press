<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import { ESSAYS, REPO_URL, SITE_URL } from "~/shared/essays"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")
const activeTopic = ref<"all" | "architecture" | "performance" | "rtl" | "seo">("all")
const savedIds = ref<string[]>([])

const filteredEssays = computed(() => {
  if (activeTopic.value === "all") return ESSAYS
  return ESSAYS.filter((e) => e.topic === activeTopic.value)
})

const savedEssays = computed(() => ESSAYS.filter((e) => savedIds.value.includes(e.id)))
const savedCountText = computed(() => i18n.t("readingList.count", { count: savedIds.value.length }))

function setTopic(topic: "all" | "architecture" | "performance" | "rtl" | "seo") {
  activeTopic.value = topic
}

function toggleSave(id: string) {
  if (savedIds.value.includes(id)) {
    savedIds.value = savedIds.value.filter((item) => item !== id)
    return
  }
  savedIds.value = [...savedIds.value, id]
}

function clearSaved() {
  savedIds.value = []
}

useSeoMeta({
  title: isAr.value ? "قلم للنشر التقني | مجلة هندسة الويب السريعة" : "Qalam Press | Fast Digital Web Engineering Journal",
  description: isAr.value
    ? "مجلة هندسة ويب ثنائية اللغة مبنية بإطار Resux: عرض فوري، ومحتوى تقني متوازن، وقائمة قراءة تفاعلية."
    : "Bilingual Arabic/English web engineering publication built on Resux with zero layout shift and resumable reading lists.",
  ogUrl: `${SITE_URL}${i18n.localePath("/")}`
})

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Qalam Press",
        url: SITE_URL,
        sameAs: [REPO_URL],
        blogPost: ESSAYS.map((e) => ({
          "@type": "BlogPosting",
          headline: e.titleEn,
          datePublished: e.date,
          description: e.deckEn
        }))
      })
    }
  ]
})
</script>

<template>
  <main class="container page">
    <section class="hero-journal">
      <p class="eyebrow">{{ i18n.t("hero.badge") }}</p>
      <h1 class="serif-display">{{ i18n.t("hero.title") }}</h1>
      <p class="lede">{{ i18n.t("hero.lede") }}</p>
      <div class="actions">
        <a class="btn primary" :href="i18n.localePath('/essays')">{{ i18n.t("hero.readEssays") }}</a>
      </div>
    </section>

    <div class="editorial-layout">
      <section aria-labelledby="essays-list-heading">
        <h2 id="essays-list-heading" class="sr-only">{{ i18n.t("nav.essays") }}</h2>

        <div class="filter-row" role="group" :aria-label="i18n.t('topics.all')">
          <button class="chip-btn" :class="{ active: activeTopic === 'all' }" type="button" @click="setTopic('all')">{{ i18n.t("topics.all") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'architecture' }" type="button" @click="setTopic('architecture')">{{ i18n.t("topics.architecture") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'performance' }" type="button" @click="setTopic('performance')">{{ i18n.t("topics.performance") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'rtl' }" type="button" @click="setTopic('rtl')">{{ i18n.t("topics.rtl") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'seo' }" type="button" @click="setTopic('seo')">{{ i18n.t("topics.seo") }}</button>
        </div>

        <div class="essay-list">
          <article v-for="essay in filteredEssays" :key="essay.id" class="essay-card">
            <div class="essay-meta">
              <span class="topic-pill">{{ i18n.t(`topics.${essay.topic}`) }}</span>
              <span class="muted">{{ essay.date }} · {{ essay.readMinutes }} {{ i18n.t("actions.minRead") }}</span>
            </div>
            <h3 class="serif-title">{{ isAr ? essay.titleAr : essay.titleEn }}</h3>
            <p class="deck">{{ isAr ? essay.deckAr : essay.deckEn }}</p>
            <div class="essay-actions">
              <a class="read-link" :href="`${i18n.localePath('/essays')}#${essay.id}`">{{ i18n.t("actions.readMore") }}</a>
              <button
                class="save-btn"
                :class="{ saved: savedIds.includes(essay.id) }"
                type="button"
                @click="toggleSave(essay.id)"
              >
                {{ savedIds.includes(essay.id) ? i18n.t("actions.saved") : i18n.t("actions.save") }}
              </button>
            </div>
          </article>
        </div>
      </section>

      <aside class="reading-rail" aria-labelledby="reading-rail-title">
        <div class="rail-head">
          <h2 id="reading-rail-title">{{ i18n.t("readingList.title") }}</h2>
          <span class="count-badge">{{ savedCountText }}</span>
        </div>

        <p v-if="savedEssays.length === 0" class="muted">{{ i18n.t("readingList.empty") }}</p>

        <ul v-else class="saved-list">
          <li v-for="item in savedEssays" :key="item.id">
            <a :href="`${i18n.localePath('/essays')}#${item.id}`">{{ isAr ? item.titleAr : item.titleEn }}</a>
            <button class="remove-btn" type="button" @click="toggleSave(item.id)" :aria-label="i18n.t('actions.save')">×</button>
          </li>
        </ul>

        <button v-if="savedEssays.length > 0" class="btn ghost full-w" type="button" @click="clearSaved">
          {{ i18n.t("actions.clearSaved") }}
        </button>
      </aside>
    </div>
  </main>
</template>

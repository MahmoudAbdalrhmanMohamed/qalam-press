<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "resuxjs/i18n"
import {
  ESSAYS,
  clearSearchFormValue,
  formatSavedBadgeText,
  loadSavedEssayIds,
  matchesEssayQuery,
  readSearchFormValue,
  saveSavedEssayIds
} from "~/shared/essays"
import { QALAM_FAQS, buildQalamSeo } from "~/shared/seo"

const STORAGE_KEY = "qalam-saved-v1"
const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")
const activeTopic = ref<"all" | "architecture" | "performance" | "rtl" | "seo">("all")
const searchQuery = ref("")
const savedIds = ref<string[]>([])

function hydrateFromStorage() {
  savedIds.value = loadSavedEssayIds(STORAGE_KEY)
}

const filteredEssays = computed(() => {
  return ESSAYS.filter((e) => {
    const topicOk = activeTopic.value === "all" || e.topic === activeTopic.value
    return topicOk && matchesEssayQuery(e, searchQuery.value)
  })
})

const savedEssays = computed(() => ESSAYS.filter((e) => savedIds.value.includes(e.id)))
const savedCountText = computed(() => formatSavedBadgeText(savedIds.value.length, isAr.value))

function setTopic(topic: "all" | "architecture" | "performance" | "rtl" | "seo") {
  activeTopic.value = topic
}

function submitSearch() {
  searchQuery.value = readSearchFormValue("qalam-search-form", "query")
}

function resetFilters() {
  activeTopic.value = "all"
  searchQuery.value = ""
  clearSearchFormValue("qalam-search-form", "qalam-search-input")
}

function toggleSave(id: string) {
  if (savedIds.value.includes(id)) {
    savedIds.value = savedIds.value.filter((item) => item !== id)
  } else {
    savedIds.value = [...savedIds.value, id]
  }
  saveSavedEssayIds(STORAGE_KEY, savedIds.value)
}

function clearSaved() {
  savedIds.value = []
  saveSavedEssayIds(STORAGE_KEY, [])
}

const seo = buildQalamSeo({
  routeKey: "home",
  isAr: i18n.locale.value === "ar",
  title: isAr.value ? "قلم للنشر التقني | مجلة هندسة الويب السريعة" : "Qalam Press | Fast Digital Web Engineering Journal",
  description: isAr.value
    ? "مجلة هندسة ويب ثنائية اللغة مبنية بإطار Resux: مقالات تقنية مطوّلة، وبحث فوري، وقائمة قراءة محفوظة."
    : "Bilingual Arabic/English long-form web engineering publication built on Resux with zero layout shift, keyword search, and saved reading lists.",
  keywords: "Qalam Press, web engineering journal, Resux publishing, Arabic RTL typography, Technical SEO, zero CLS",
  path: i18n.localePath("/"),
  ogImageAlt: isAr.value ? "قلم للنشر التقني — مجلة هندسة الويب" : "Qalam Press — Bilingual Web Engineering Journal"
})

useSeoMeta(seo.seoMeta)
useHead(seo.head)
</script>

<template>
  <main class="container page">
    <button type="button" hidden aria-hidden="true" tabindex="-1" data-rx-hydrate="qalam-saved-v1" @click="hydrateFromStorage"></button>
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

        <form id="qalam-search-form" class="search-row" @submit.prevent="submitSearch">
          <label class="sr-only" for="qalam-search-input">{{ i18n.t("search.submit") }}</label>
          <input
            id="qalam-search-input"
            name="query"
            type="search"
            class="search-input"
            :placeholder="i18n.t('search.placeholder')"
          />
          <button class="ctrl-btn" type="submit">{{ i18n.t("search.submit") }}</button>
          <button v-if="searchQuery || activeTopic !== 'all'" class="ctrl-btn" type="button" @click="resetFilters">
            {{ i18n.t("search.clear") }}
          </button>
        </form>

        <div class="filter-row" role="group" :aria-label="i18n.t('topics.all')">
          <button class="chip-btn" :class="{ active: activeTopic === 'all' }" type="button" @click="setTopic('all')">{{ i18n.t("topics.all") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'architecture' }" type="button" @click="setTopic('architecture')">{{ i18n.t("topics.architecture") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'performance' }" type="button" @click="setTopic('performance')">{{ i18n.t("topics.performance") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'rtl' }" type="button" @click="setTopic('rtl')">{{ i18n.t("topics.rtl") }}</button>
          <button class="chip-btn" :class="{ active: activeTopic === 'seo' }" type="button" @click="setTopic('seo')">{{ i18n.t("topics.seo") }}</button>
        </div>

        <p v-if="filteredEssays.length === 0" class="empty-note">
          {{ i18n.t("search.noResults") }}
        </p>

        <div v-else class="essay-list">
          <article v-for="essay in filteredEssays" :key="essay.id" class="essay-card">
            <div class="essay-meta">
              <span class="topic-pill">{{ i18n.t(`topics.${essay.topic}`) }}</span>
              <span class="muted">{{ essay.date }} · {{ essay.readMinutes }} {{ i18n.t("actions.minRead") }} · {{ isAr ? essay.authorAr : essay.authorEn }}</span>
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

    <section class="faq-section" aria-labelledby="qalam-faq-heading">
      <h2 id="qalam-faq-heading" class="serif-title">{{ isAr ? "إجابات سريعة عن النشر الهندسي" : "Editorial Architecture Q&A" }}</h2>
      <p class="muted">{{ isAr ? "مبادئ بناء مجلة قلم بدون إزاحة تخطيط ومعايير السيو الآلي وGEO." : "Direct answers on Qalam Press zero-CLS publishing, bilingual editions, and Schema.org indexing." }}</p>
      <div class="faq-grid">
        <article v-for="faq in QALAM_FAQS" :key="faq.id" class="faq-card">
          <h3>{{ isAr ? faq.qAr : faq.qEn }}</h3>
          <p>{{ isAr ? faq.aAr : faq.aEn }}</p>
        </article>
      </div>
    </section>
  </main>
</template>

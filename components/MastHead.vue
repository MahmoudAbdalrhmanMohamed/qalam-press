<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "resuxjs/i18n"

const i18n = useI18n()
const isAr = computed(() => i18n.locale.value === "ar")

function toggleTheme() {
  const root = globalThis.document?.documentElement
  if (!root) return
  const next = root.dataset.theme === "dark" ? "light" : "dark"
  root.dataset.theme = next
  try {
    globalThis.localStorage.setItem("qalam-theme", next)
  } catch {}
}
</script>

<template>
  <header class="masthead">
    <div class="container nav-row">
      <a class="brand" :href="i18n.localePath('/')">
        <span class="brand-mark" aria-hidden="true">Q</span>
        <span>
          <strong>{{ i18n.t("brand") }}</strong>
          <small>{{ i18n.t("tagline") }}</small>
        </span>
      </a>

      <nav class="main-nav" aria-label="Editorial Navigation">
        <a :href="i18n.localePath('/')">{{ i18n.t("nav.home") }}</a>
        <a :href="i18n.localePath('/essays')">{{ i18n.t("nav.essays") }}</a>
        <a :href="i18n.localePath('/about')">{{ i18n.t("nav.about") }}</a>
      </nav>

      <div class="nav-controls">
        <a class="ctrl-btn" :href="i18n.switchLocalePath(isAr ? 'en' : 'ar')">
          {{ isAr ? "English" : "العربية" }}
        </a>
        <button class="ctrl-btn" type="button" @click="toggleTheme">
          {{ isAr ? "المظهر" : "Theme" }}
        </button>
      </div>
    </div>
  </header>
</template>

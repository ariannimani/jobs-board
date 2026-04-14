<script setup lang="ts">
const { locale, locales, setLocale, t } = useI18n()

const availableLocales = computed(() =>
  locales.value.filter((l) => typeof l !== 'string' && l.code !== locale.value),
)
</script>

<template>
  <nav :aria-label="t('lang.switch')">
    <ul class="flex items-center gap-1" role="list">
      <li
        v-for="loc in availableLocales"
        :key="typeof loc === 'string' ? loc : loc.code"
      >
        <button
          type="button"
          class="rounded-md px-2 py-1 text-sm font-medium transition-colors hover:bg-[var(--color-surface-alt)]"
          :lang="typeof loc === 'string' ? loc : loc.code"
          @click="setLocale(typeof loc === 'string' ? loc : loc.code)"
        >
          {{ typeof loc === 'string' ? loc : loc.code.toUpperCase() }}
        </button>
      </li>
    </ul>
  </nav>
</template>

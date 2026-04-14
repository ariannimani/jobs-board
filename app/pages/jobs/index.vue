<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('jobs.title'),
  description: () => t('meta.description'),
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold">
      {{ t('jobs.title') }}
    </h1>
    <p class="mt-2 text-[var(--color-text-muted)]">
      {{ t('meta.description') }}
    </p>
  </div>
</template>

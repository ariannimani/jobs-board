<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

useSeoMeta({
  title: () => slug.value,
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <p class="text-[var(--color-text-muted)]">
      {{ t('jobs.backToJobs') }}
    </p>
    <h1 class="mt-4 text-3xl font-bold">
      {{ slug }}
    </h1>
  </div>
</template>

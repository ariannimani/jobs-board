<script setup lang="ts">
const { t } = useI18n()

defineProps<{
  applyUrl: string
  companyName: string
}>()
</script>

<template>
  <section class="rounded-lg border-2 border-[var(--color-primary)] bg-[var(--color-primary-light)]/30 p-6 text-center">
    <p class="text-lg font-semibold">
      {{ t('jobs.applyNow') }}
    </p>
    <p class="mt-1 text-sm text-[var(--color-text-muted)]">
      {{ companyName }}
    </p>
    <a
      :href="applyUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-4 inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
    >
      {{ t('jobs.applyNow') }}
      <Icon name="heroicons:arrow-top-right-on-square-20-solid" class="size-5" aria-hidden="true" />
    </a>
    <p class="mt-2 text-xs text-[var(--color-text-muted)]">
      Opens in a new tab
    </p>
  </section>
</template>

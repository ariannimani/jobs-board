<script setup lang="ts">
import type { NuxtError } from '#app'

const { t } = useI18n()
const localePath = useLocalePath()

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error.statusCode === 404)
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center px-4 text-center">
    <h1 class="text-6xl font-bold text-[var(--color-primary)]">
      {{ error.statusCode }}
    </h1>
    <h2 class="mt-4 text-2xl font-semibold">
      {{ is404 ? t('error.notFound') : t('error.generic') }}
    </h2>
    <p class="mt-2 text-[var(--color-text-muted)]">
      {{ is404 ? t('error.notFoundMessage') : t('error.genericMessage') }}
    </p>
    <NuxtLink
      :to="localePath('/')"
      class="mt-6 inline-flex items-center rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
    >
      {{ t('error.backHome') }}
    </NuxtLink>
  </div>
</template>

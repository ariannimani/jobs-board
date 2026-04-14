<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
})
</script>

<template>
  <div>
    <section class="bg-[var(--color-surface-alt)] py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {{ t('home.hero') }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
          {{ t('home.subtitle') }}
        </p>
        <div class="mt-8">
          <NuxtLink
            :to="localePath('/jobs')"
            class="inline-flex items-center rounded-md bg-[var(--color-primary)] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            {{ t('home.viewAll') }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

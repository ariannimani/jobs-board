<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div class="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
    <h1 class="text-3xl font-bold text-[var(--color-success)]">
      {{ t('checkout.success') }}
    </h1>
    <p class="mt-4 text-[var(--color-text-muted)]">
      {{ t('checkout.successMessage') }}
    </p>
    <NuxtLink
      :to="localePath('/')"
      class="mt-8 inline-flex items-center rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
    >
      {{ t('checkout.backHome') }}
    </NuxtLink>
  </div>
</template>

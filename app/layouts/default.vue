<script setup lang="ts">
const { t } = useI18n()
useVitals()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main-content"
      class="skip-to-content"
    >
      {{ t('common.skipToContent') }}
    </a>

    <LayoutAppHeader />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <LayoutAppFooter />
  </div>
</template>

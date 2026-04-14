<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]">
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center gap-2 text-center text-sm text-[var(--color-text-muted)]">
        <p>{{ t('footer.tagline') }}</p>
        <p>{{ t('footer.builtWith') }}</p>
      </div>
    </div>
  </footer>
</template>

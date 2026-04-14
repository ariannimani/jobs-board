<script setup lang="ts">
const colorMode = useColorMode()
const { t } = useI18n()

function toggle() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    :aria-label="t('theme.toggle')"
    class="inline-flex items-center justify-center rounded-md p-2 transition-colors hover:bg-[var(--color-surface-alt)]"
    @click="toggle"
  >
    <Icon
      v-if="colorMode.value === 'dark'"
      name="heroicons:sun-20-solid"
      class="size-5"
      aria-hidden="true"
    />
    <Icon
      v-else
      name="heroicons:moon-20-solid"
      class="size-5"
      aria-hidden="true"
    />
  </button>
</template>

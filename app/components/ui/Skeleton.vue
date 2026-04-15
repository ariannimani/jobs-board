<script setup lang="ts">
withDefaults(defineProps<{
  class?: string
}>(), {
  class: '',
})
</script>

<template>
  <div
    :class="['animate-pulse rounded-md bg-[var(--color-surface-alt)]', $props.class]"
    aria-hidden="true"
  />
</template>

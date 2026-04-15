<script setup lang="ts">
type Variant = 'default' | 'primary' | 'success' | 'warning'

withDefaults(defineProps<{
  variant?: Variant
}>(), {
  variant: 'default',
})

const variantClasses: Record<Variant, string> = {
  default: 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]',
  primary: 'bg-[var(--color-primary-light)] text-[var(--color-primary)]',
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
}
</script>

<template>
  <span
    :class="[
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
      variantClasses[variant],
    ]"
  >
    <slot />
  </span>
</template>

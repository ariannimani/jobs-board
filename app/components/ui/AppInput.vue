<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  id: string
  label?: string
  placeholder?: string
  type?: string
}>()
</script>

<template>
  <div>
    <label
      v-if="label"
      :for="id"
      class="mb-1 block text-sm font-medium text-[var(--color-text)]"
    >
      {{ label }}
    </label>
    <input
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
    />
  </div>
</template>

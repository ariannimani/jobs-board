<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  id: string
  label?: string
  options: { value: string; label: string }[]
  placeholder?: string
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
    <select
      :id="id"
      v-model="model"
      class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
    >
      <option v-if="placeholder" value="">
        {{ placeholder }}
      </option>
      <option
        v-for="opt in options"
        :key="opt.value"
        :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>
  </div>
</template>

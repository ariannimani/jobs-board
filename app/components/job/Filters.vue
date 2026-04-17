<script setup lang="ts">
import type { JobFilterState } from '../../composables/useJobFilters'

const { t } = useI18n()

const filters = defineModel<JobFilterState>('filters', { required: true })

defineEmits<{
  reset: []
}>()

defineProps<{
  hasActiveFilters: boolean
}>()

const remoteOptions = [
  { value: 'onsite', label: '' },
  { value: 'hybrid', label: '' },
  { value: 'remote', label: '' },
]

const seniorityOptions = [
  { value: 'junior', label: '' },
  { value: 'mid', label: '' },
  { value: 'senior', label: '' },
  { value: 'lead', label: '' },
  { value: 'principal', label: '' },
]

const translatedRemoteOptions = computed(() =>
  remoteOptions.map((o) => ({ value: o.value, label: t(`remoteTypes.${o.value}`) })),
)

const translatedSeniorityOptions = computed(() =>
  seniorityOptions.map((o) => ({ value: o.value, label: t(`seniorityLevels.${o.value}`) })),
)

const availableTags = [
  'Vue', 'Nuxt', 'TypeScript', 'React', 'Node.js', 'Python', 'Go', 'Rust',
  'GraphQL', 'REST', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB',
  'Redis', 'Tailwind', 'CSS', 'Figma', 'Next.js',
]

function toggleTag(tag: string) {
  const idx = filters.value.tags.indexOf(tag)
  if (idx === -1) {
    filters.value.tags = [...filters.value.tags, tag]
  }
  else {
    filters.value.tags = filters.value.tags.filter((t) => t !== tag)
  }
}
</script>

<template>
  <form
    class="space-y-6"
    role="search"
    :aria-label="t('common.filters')"
    @submit.prevent
  >
    <UiAppInput
      id="search-query"
      v-model="filters.q"
      :label="t('common.search')"
      :placeholder="t('jobs.searchPlaceholder')"
    />

    <UiAppInput
      id="filter-location"
      v-model="filters.location"
      :label="t('jobs.filterByLocation')"
      :placeholder="t('jobs.filterByLocation')"
    />

    <UiAppSelect
      id="filter-remote"
      v-model="filters.remote"
      :label="t('jobs.remote')"
      :options="translatedRemoteOptions"
      :placeholder="t('common.filters')"
    />

    <UiAppSelect
      id="filter-seniority"
      v-model="filters.seniority"
      :label="t('jobs.seniority')"
      :options="translatedSeniorityOptions"
      :placeholder="t('common.filters')"
    />

    <div>
      <label
        class="mb-1 block text-sm font-medium text-[var(--color-text)]"
        for="filter-salary-min"
      >
        {{ t('jobs.salaryMin') }}
      </label>
      <input
        id="filter-salary-min"
        v-model.number="filters.salaryMin"
        type="number"
        min="0"
        step="10000"
        :placeholder="t('jobs.salaryMin')"
        class="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]"
      />
    </div>

    <fieldset>
      <legend class="mb-2 text-sm font-medium text-[var(--color-text)]">
        {{ t('jobs.tags') }}
      </legend>
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="tag in availableTags"
          :key="tag"
          type="button"
          :class="[
            'rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
            filters.tags.includes(tag)
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-surface-alt)] text-[var(--color-text-muted)] hover:bg-[var(--color-border)]',
          ]"
          :aria-pressed="filters.tags.includes(tag)"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </div>
    </fieldset>

    <UiAppButton
      v-if="hasActiveFilters"
      variant="ghost"
      size="sm"
      class="w-full"
      @click="$emit('reset')"
    >
      {{ t('jobs.clearFilters') }}
    </UiAppButton>
  </form>
</template>

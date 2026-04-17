<script setup lang="ts">
const { t } = useI18n()
const { filters, toApiQuery, syncToUrl, resetFilters, setPage, hasActiveFilters } = useJobFilters()

useSeoMeta({
  title: () => t('jobs.title'),
  description: () => t('meta.description'),
})

const apiQuery = computed(() => toApiQuery())
const { data, status } = useJobs(apiQuery)

const isLoading = computed(() => status.value === 'pending')

let debounceTimer: ReturnType<typeof setTimeout> | undefined

watch(
  () => [filters.q, filters.location, filters.remote, filters.seniority, [...filters.tags], filters.salaryMin],
  () => {
    filters.page = 1
    if (import.meta.client) {
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => syncToUrl(), 300)
    }
  },
)

useHead({
  link: computed(() => {
    const links: { rel: string; href: string }[] = []
    if (data.value && data.value.page > 1) {
      links.push({ rel: 'prev', href: `?page=${data.value.page - 1}` })
    }
    if (data.value && data.value.page < data.value.totalPages) {
      links.push({ rel: 'next', href: `?page=${data.value.page + 1}` })
    }
    return links
  }),
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold">
      {{ t('jobs.title') }}
    </h1>
    <p
      v-if="data"
      class="mt-1 text-sm text-[var(--color-text-muted)]"
    >
      {{ t('jobs.resultsCount', { count: data.total }, data.total) }}
    </p>

    <div class="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside>
        <JobFilters
          v-model:filters="filters"
          :has-active-filters="hasActiveFilters"
          @reset="resetFilters"
        />
      </aside>

      <div>
        <JobList
          v-if="data?.jobs.length || isLoading"
          :jobs="data?.jobs ?? []"
          :loading="isLoading"
        />

        <div
          v-else
          class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center"
        >
          <Icon
            name="heroicons:magnifying-glass-20-solid"
            class="mx-auto size-12 text-[var(--color-text-muted)]"
            aria-hidden="true"
          />
          <h2 class="mt-4 text-lg font-semibold">
            {{ t('jobs.noJobs') }}
          </h2>
          <p class="mt-2 text-sm text-[var(--color-text-muted)]">
            {{ t('jobs.tryDifferent') }}
          </p>
          <UiAppButton
            variant="secondary"
            class="mt-4"
            @click="resetFilters"
          >
            {{ t('jobs.clearFilters') }}
          </UiAppButton>
        </div>

        <nav
          v-if="data && data.totalPages > 1"
          :aria-label="t('common.page', { n: data.page, total: data.totalPages })"
          class="mt-8 flex items-center justify-center gap-2"
        >
          <UiAppButton
            variant="secondary"
            size="sm"
            :disabled="data.page <= 1"
            @click="setPage(data!.page - 1)"
          >
            {{ t('common.previous') }}
          </UiAppButton>

          <span class="px-3 text-sm text-[var(--color-text-muted)]">
            {{ t('common.page', { n: data.page, total: data.totalPages }) }}
          </span>

          <UiAppButton
            variant="secondary"
            size="sm"
            :disabled="data.page >= data.totalPages"
            @click="setPage(data!.page + 1)"
          >
            {{ t('common.next') }}
          </UiAppButton>
        </nav>
      </div>
    </div>
  </div>
</template>

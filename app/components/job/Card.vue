<script setup lang="ts">
import type { Job } from '../../../types/job'
import { formatSalary, formatRelativeDate } from '../../utils/format'

const props = defineProps<{
  job: Job
}>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const salaryText = computed(() => {
  if (!props.job.salaryMin && !props.job.salaryMax) return null
  const cur = props.job.salaryCurrency ?? 'USD'
  const loc = locale.value === 'de' ? 'de-DE' : locale.value === 'es' ? 'es-ES' : 'en-US'
  if (props.job.salaryMin && props.job.salaryMax) {
    return `${formatSalary(props.job.salaryMin, cur, loc)} – ${formatSalary(props.job.salaryMax, cur, loc)}`
  }
  if (props.job.salaryMin) return `${t('jobs.salaryFrom', { min: formatSalary(props.job.salaryMin, cur, loc) })}`
  if (props.job.salaryMax) return `${t('jobs.salaryUpTo', { max: formatSalary(props.job.salaryMax, cur, loc) })}`
  return null
})

const postedText = computed(() => {
  const loc = locale.value === 'de' ? 'de-DE' : locale.value === 'es' ? 'es-ES' : 'en-US'
  return formatRelativeDate(props.job.postedAt, loc)
})
</script>

<template>
  <article
    :class="[
      'group relative rounded-lg border p-4 transition-shadow hover:shadow-md sm:p-6',
      job.featured
        ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]/30'
        : 'border-[var(--color-border)] bg-[var(--color-surface)]',
    ]"
  >
    <div class="flex items-start gap-4">
      <div
        class="hidden size-12 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-alt)] sm:flex"
        aria-hidden="true"
      >
        <Icon name="heroicons:building-office-2-20-solid" class="size-6 text-[var(--color-text-muted)]" />
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <NuxtLink
            :to="localePath(`/jobs/${job.slug}`)"
            class="text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] sm:text-lg"
          >
            {{ job.title }}
            <span class="absolute inset-0" aria-hidden="true" />
          </NuxtLink>
          <UiBadge v-if="job.featured" variant="warning">
            {{ t('jobs.featured') }}
          </UiBadge>
        </div>

        <p class="mt-1 text-sm text-[var(--color-text-muted)]">
          {{ job.companyName }}
          <span aria-hidden="true">&middot;</span>
          {{ job.location }}
        </p>

        <div class="mt-3 flex flex-wrap items-center gap-2">
          <UiBadge :variant="job.remote === 'remote' ? 'success' : 'default'">
            {{ t(`remoteTypes.${job.remote}`) }}
          </UiBadge>
          <UiBadge>
            {{ t(`seniorityLevels.${job.seniority}`) }}
          </UiBadge>
          <UiBadge>
            {{ t(`employmentTypes.${job.employmentType}`) }}
          </UiBadge>
          <span
            v-if="salaryText"
            class="text-sm font-medium text-[var(--color-text)]"
          >
            {{ salaryText }}
          </span>
        </div>

        <div class="mt-3 flex flex-wrap gap-1.5">
          <span
            v-for="tag in job.tags.slice(0, 5)"
            :key="tag"
            class="inline-flex rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
          >
            {{ tag }}
          </span>
          <span
            v-if="job.tags.length > 5"
            class="inline-flex rounded-md bg-[var(--color-surface-alt)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]"
          >
            +{{ job.tags.length - 5 }}
          </span>
        </div>

        <p class="mt-3 text-xs text-[var(--color-text-muted)]">
          {{ postedText }}
        </p>
      </div>
    </div>
  </article>
</template>

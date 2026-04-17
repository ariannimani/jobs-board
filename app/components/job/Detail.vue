<script setup lang="ts">
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import type { Job } from '../../../types/job'
import { formatSalary, formatDate } from '../../utils/format'

const props = defineProps<{
  job: Job
}>()

const { t, locale } = useI18n()

const intlLocale = computed(() => {
  if (locale.value === 'de') return 'de-DE'
  if (locale.value === 'es') return 'es-ES'
  return 'en-US'
})

const renderedDescription = computed(() => {
  const raw = marked.parse(props.job.descriptionMarkdown, { async: false }) as string
  if (import.meta.server) return raw
  return DOMPurify.sanitize(raw)
})

const salaryText = computed(() => {
  if (!props.job.salaryMin && !props.job.salaryMax) return null
  const cur = props.job.salaryCurrency ?? 'USD'
  if (props.job.salaryMin && props.job.salaryMax) {
    return `${formatSalary(props.job.salaryMin, cur, intlLocale.value)} – ${formatSalary(props.job.salaryMax, cur, intlLocale.value)}`
  }
  if (props.job.salaryMin) return formatSalary(props.job.salaryMin, cur, intlLocale.value)
  return formatSalary(props.job.salaryMax!, cur, intlLocale.value)
})

const postedDate = computed(() => formatDate(props.job.postedAt, intlLocale.value))
</script>

<template>
  <div>
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 class="text-3xl font-bold">{{ job.title }}</h1>
        <p class="mt-2 text-lg text-[var(--color-text-muted)]">
          {{ job.companyName }}
          <span aria-hidden="true">&middot;</span>
          {{ job.location }}
        </p>
      </div>
      <UiBadge v-if="job.featured" variant="warning" class="shrink-0">
        {{ t('jobs.featured') }}
      </UiBadge>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-2">
      <UiBadge :variant="job.remote === 'remote' ? 'success' : 'default'">
        {{ t(`remoteTypes.${job.remote}`) }}
      </UiBadge>
      <UiBadge>{{ t(`seniorityLevels.${job.seniority}`) }}</UiBadge>
      <UiBadge>{{ t(`employmentTypes.${job.employmentType}`) }}</UiBadge>
      <span v-if="salaryText" class="text-sm font-semibold">
        {{ salaryText }}
      </span>
    </div>

    <div class="mt-4 flex flex-wrap gap-1.5">
      <span
        v-for="tag in job.tags"
        :key="tag"
        class="rounded-md bg-[var(--color-surface-alt)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-muted)]"
      >
        {{ tag }}
      </span>
    </div>

    <p class="mt-4 text-sm text-[var(--color-text-muted)]">
      {{ postedDate }}
    </p>

    <div
      class="prose prose-sm mt-8 max-w-none dark:prose-invert"
      v-html="renderedDescription"
    />

    <div class="mt-8">
      <JobApplyCTA :apply-url="job.applyUrl" :company-name="job.companyName" />
    </div>
  </div>
</template>

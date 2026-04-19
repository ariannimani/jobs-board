<script setup lang="ts">
import type { Job } from '../../../types/job'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const { data, error } = await useFetch(`/api/jobs/${slug.value}`)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: t('error.notFound') })
}

const job = computed(() => data.value!.job as Job)
const similarJobs = computed(() => (data.value!.similarJobs ?? []) as Job[])

useSeoMeta({
  title: () => `${job.value.title} at ${job.value.companyName}`,
  description: () =>
    `${job.value.title} — ${t(`remoteTypes.${job.value.remote}`)} ${t(`employmentTypes.${job.value.employmentType}`)} at ${job.value.companyName} in ${job.value.location}`,
  ogTitle: () => `${job.value.title} at ${job.value.companyName}`,
  ogDescription: () =>
    `${t(`seniorityLevels.${job.value.seniority}`)} ${t(`employmentTypes.${job.value.employmentType}`)} role at ${job.value.companyName}`,
  ogType: 'article',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [
    { rel: 'canonical', href: `https://jobboard.example.com/${locale.value}/jobs/${slug.value}` },
  ],
})

useSchemaOrg([
  defineJobPosting({
    title: job.value.title,
    description: job.value.descriptionMarkdown,
    datePosted: job.value.postedAt,
    employmentType: job.value.employmentType.toUpperCase().replace('-', '_') as
      | 'FULL_TIME'
      | 'PART_TIME'
      | 'CONTRACTOR'
      | 'INTERN',
    hiringOrganization: {
      name: job.value.companyName,
      logo: job.value.companyLogo,
    },
    jobLocation: job.value.remote === 'remote'
      ? undefined
      : {
          address: {
            addressLocality: job.value.location.split(',')[0]?.trim(),
            addressCountry: job.value.location.split(',')[1]?.trim(),
          },
        },
    applicantLocationRequirements: job.value.remote === 'remote'
      ? { '@type': 'Country', name: 'Worldwide' }
      : undefined,
    jobLocationType: job.value.remote === 'remote' ? 'TELECOMMUTE' : undefined,
    baseSalary: job.value.salaryMin
      ? {
          currency: job.value.salaryCurrency ?? 'USD',
          value: {
            minValue: job.value.salaryMin,
            maxValue: job.value.salaryMax ?? undefined,
            unitText: 'YEAR',
          },
        }
      : undefined,
  }),
])

</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <nav aria-label="Breadcrumb" class="mb-6">
      <ol class="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
        <li>
          <NuxtLink :to="localePath('/')" class="hover:text-[var(--color-text)]">
            {{ t('nav.home') }}
          </NuxtLink>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <NuxtLink :to="localePath('/jobs')" class="hover:text-[var(--color-text)]">
            {{ t('nav.jobs') }}
          </NuxtLink>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" class="truncate font-medium text-[var(--color-text)]">
          {{ job.title }}
        </li>
      </ol>
    </nav>

    <div class="grid gap-8 lg:grid-cols-[1fr_320px]">
      <JobDetail :job="job" />

      <aside v-if="similarJobs.length">
        <h2 class="text-lg font-semibold">
          {{ t('jobs.similarJobs') }}
        </h2>
        <div class="mt-4 space-y-4">
          <JobCard
            v-for="similar in similarJobs"
            :key="similar.id"
            :job="similar"
          />
        </div>
      </aside>
    </div>
  </div>
</template>

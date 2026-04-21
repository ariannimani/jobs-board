<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
})

const { data } = useFetch('/api/jobs', {
  query: { perPage: 5 },
})

const featuredJobs = computed(
  () => data.value?.jobs.filter((j) => j.featured) ?? [],
)
</script>

<template>
  <div>
    <section class="bg-[var(--color-surface-alt)] py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {{ t('home.hero') }}
        </h1>
        <p class="mx-auto mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
          {{ t('home.subtitle') }}
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <NuxtLink
            :to="localePath('/jobs')"
            class="inline-flex items-center rounded-md bg-[var(--color-primary)] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            {{ t('home.viewAll') }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/post-job')"
            class="inline-flex items-center rounded-md border-2 border-[var(--color-primary-on-surface)] px-6 py-3 text-base font-medium text-[var(--color-primary-on-surface)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
          >
            {{ t('nav.postJob') }} — $49
          </NuxtLink>
        </div>
      </div>
    </section>

    <section
      v-if="featuredJobs.length"
      class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <h2 class="text-2xl font-bold">
        {{ t('home.featuredJobs') }}
      </h2>
      <div class="mt-6 space-y-4">
        <JobCard
          v-for="job in featuredJobs"
          :key="job.id"
          :job="job"
        />
      </div>
      <div class="mt-8 text-center">
        <NuxtLink
          :to="localePath('/jobs')"
          class="text-sm font-medium text-[var(--color-primary-on-surface)] hover:text-[var(--color-primary-hover)]"
        >
          {{ t('home.viewAll') }} &rarr;
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

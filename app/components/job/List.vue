<script setup lang="ts">
import type { Job } from '../../../types/job'

defineProps<{
  jobs: Job[]
  loading?: boolean
}>()
</script>

<template>
  <div class="space-y-4">
    <template v-if="loading">
      <JobCardSkeleton v-for="i in 6" :key="i" />
    </template>
    <template v-else>
      <JobCard
        v-for="job in jobs"
        :key="job.id"
        :job="job"
      />
    </template>
  </div>
</template>

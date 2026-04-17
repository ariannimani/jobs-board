import type { JobsResponse } from '../../types/job'

export function useJobs(queryParams: ComputedRef<Record<string, string | string[] | number>>) {
  return useFetch<JobsResponse>('/api/jobs', {
    query: queryParams,
  })
}

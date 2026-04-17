import type { RemoteType, Seniority } from '../../types/job'

export interface JobFilterState {
  q: string
  location: string
  remote: RemoteType | ''
  seniority: Seniority | ''
  tags: string[]
  salaryMin: number | undefined
  page: number
}

export function useJobFilters() {
  const route = useRoute()
  const router = useRouter()

  const filters = reactive<JobFilterState>({
    q: (route.query.q as string) || '',
    location: (route.query.location as string) || '',
    remote: (route.query.remote as RemoteType | '') || '',
    seniority: (route.query.seniority as Seniority | '') || '',
    tags: route.query.tags
      ? Array.isArray(route.query.tags)
        ? (route.query.tags as string[])
        : [route.query.tags as string]
      : [],
    salaryMin: route.query.salaryMin ? Number(route.query.salaryMin) : undefined,
    page: route.query.page ? Number(route.query.page) : 1,
  })

  function toQuery(): Record<string, string | string[] | undefined> {
    return {
      q: filters.q || undefined,
      location: filters.location || undefined,
      remote: filters.remote || undefined,
      seniority: filters.seniority || undefined,
      tags: filters.tags.length > 0 ? filters.tags : undefined,
      salaryMin: filters.salaryMin ? String(filters.salaryMin) : undefined,
      page: filters.page > 1 ? String(filters.page) : undefined,
    }
  }

  function toApiQuery(): Record<string, string | string[] | number> {
    const query: Record<string, string | string[] | number> = {
      page: filters.page,
      perPage: 12,
    }
    if (filters.q) query.q = filters.q
    if (filters.location) query.location = filters.location
    if (filters.remote) query.remote = filters.remote
    if (filters.seniority) query.seniority = filters.seniority
    if (filters.tags.length > 0) query.tags = filters.tags
    if (filters.salaryMin) query.salaryMin = filters.salaryMin
    return query
  }

  function syncToUrl() {
    router.replace({ query: toQuery() })
  }

  function resetFilters() {
    filters.q = ''
    filters.location = ''
    filters.remote = ''
    filters.seniority = ''
    filters.tags = []
    filters.salaryMin = undefined
    filters.page = 1
    syncToUrl()
  }

  function setPage(page: number) {
    filters.page = page
    syncToUrl()
  }

  const hasActiveFilters = computed(() => {
    return !!(
      filters.q
      || filters.location
      || filters.remote
      || filters.seniority
      || filters.tags.length > 0
      || filters.salaryMin
    )
  })

  return {
    filters,
    toQuery,
    toApiQuery,
    syncToUrl,
    resetFilters,
    setPage,
    hasActiveFilters,
  }
}

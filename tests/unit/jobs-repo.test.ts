import { describe, it, expect } from 'vitest'
import { filterJobs, findJobBySlug, findSimilarJobs } from '../../server/utils/jobs-repo'

describe('filterJobs', () => {
  it('returns paginated results with defaults', () => {
    const result = filterJobs({ page: 1, perPage: 12 })
    expect(result.jobs.length).toBeLessThanOrEqual(12)
    expect(result.total).toBe(60)
    expect(result.page).toBe(1)
    expect(result.totalPages).toBe(5)
  })

  it('filters by text search', () => {
    const result = filterJobs({ q: 'frontend', page: 1, perPage: 100 })
    expect(result.jobs.length).toBeGreaterThan(0)
    result.jobs.forEach((job) => {
      const matchesTitle = job.title.toLowerCase().includes('frontend')
      const matchesCompany = job.companyName.toLowerCase().includes('frontend')
      const matchesTags = job.tags.some((t) => t.toLowerCase().includes('frontend'))
      expect(matchesTitle || matchesCompany || matchesTags).toBe(true)
    })
  })

  it('filters by remote type', () => {
    const result = filterJobs({ remote: 'remote', page: 1, perPage: 100 })
    expect(result.jobs.length).toBeGreaterThan(0)
    result.jobs.forEach((job) => {
      expect(job.remote).toBe('remote')
    })
  })

  it('filters by seniority', () => {
    const result = filterJobs({ seniority: 'senior', page: 1, perPage: 100 })
    expect(result.jobs.length).toBeGreaterThan(0)
    result.jobs.forEach((job) => {
      expect(job.seniority).toBe('senior')
    })
  })

  it('filters by tags', () => {
    const result = filterJobs({ tags: ['Vue'], page: 1, perPage: 100 })
    expect(result.jobs.length).toBeGreaterThan(0)
    result.jobs.forEach((job) => {
      expect(job.tags.some((t) => t.toLowerCase() === 'vue')).toBe(true)
    })
  })

  it('filters by minimum salary', () => {
    const result = filterJobs({ salaryMin: 100000, page: 1, perPage: 100 })
    result.jobs.forEach((job) => {
      expect(job.salaryMax).not.toBeNull()
      expect(job.salaryMax!).toBeGreaterThanOrEqual(100000)
    })
  })

  it('sorts featured jobs first', () => {
    const result = filterJobs({ page: 1, perPage: 100 })
    const featuredIndices = result.jobs
      .map((j, i) => (j.featured ? i : -1))
      .filter((i) => i !== -1)
    const nonFeaturedIndices = result.jobs
      .map((j, i) => (!j.featured ? i : -1))
      .filter((i) => i !== -1)

    if (featuredIndices.length > 0 && nonFeaturedIndices.length > 0) {
      expect(Math.max(...featuredIndices)).toBeLessThan(Math.min(...nonFeaturedIndices))
    }
  })

  it('paginates correctly', () => {
    const page1 = filterJobs({ page: 1, perPage: 10 })
    const page2 = filterJobs({ page: 2, perPage: 10 })
    expect(page1.jobs.length).toBe(10)
    expect(page2.jobs.length).toBe(10)
    expect(page1.jobs[0].id).not.toBe(page2.jobs[0].id)
  })

  it('returns empty results for no matches', () => {
    const result = filterJobs({ q: 'xyznonexistent', page: 1, perPage: 12 })
    expect(result.jobs.length).toBe(0)
    expect(result.total).toBe(0)
  })
})

describe('findJobBySlug', () => {
  it('finds a job by slug', () => {
    const job = findJobBySlug('senior-frontend-engineer-techvista')
    expect(job).toBeDefined()
    expect(job?.title).toBe('Senior Frontend Engineer')
  })

  it('returns undefined for non-existent slug', () => {
    const job = findJobBySlug('this-slug-does-not-exist')
    expect(job).toBeUndefined()
  })
})

describe('findSimilarJobs', () => {
  it('returns similar jobs based on tag overlap', () => {
    const job = findJobBySlug('senior-frontend-engineer-techvista')
    expect(job).toBeDefined()

    const similar = findSimilarJobs(job!)
    expect(similar.length).toBeLessThanOrEqual(4)
    expect(similar.every((j) => j.id !== job!.id)).toBe(true)
  })
})

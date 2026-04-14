import type { Job, JobsQuery, JobsResponse } from './schemas'
import jobsData from '../data/jobs.json'

const allJobs: Job[] = jobsData as Job[]

export function filterJobs(query: JobsQuery): JobsResponse {
  let jobs = allJobs

  // Text search (title, company, tags)
  if (query.q) {
    const q = query.q.toLowerCase()
    jobs = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q)
        || j.companyName.toLowerCase().includes(q)
        || j.tags.some((t) => t.toLowerCase().includes(q)),
    )
  }

  // Location filter
  if (query.location) {
    const loc = query.location.toLowerCase()
    jobs = jobs.filter((j) => j.location.toLowerCase().includes(loc))
  }

  // Remote type filter
  if (query.remote) {
    jobs = jobs.filter((j) => j.remote === query.remote)
  }

  // Tags filter
  if (query.tags) {
    const tags = Array.isArray(query.tags) ? query.tags : [query.tags]
    const lowerTags = tags.map((t) => t.toLowerCase())
    jobs = jobs.filter((j) =>
      lowerTags.every((tag) => j.tags.some((jt) => jt.toLowerCase() === tag)),
    )
  }

  // Seniority filter
  if (query.seniority) {
    jobs = jobs.filter((j) => j.seniority === query.seniority)
  }

  // Minimum salary filter
  if (query.salaryMin !== undefined) {
    jobs = jobs.filter(
      (j) => j.salaryMax !== null && j.salaryMax >= query.salaryMin!,
    )
  }

  // Sort: featured first, then by postedAt descending
  jobs = [...jobs].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  })

  const total = jobs.length
  const page = query.page
  const perPage = query.perPage
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const start = (page - 1) * perPage
  const paged = jobs.slice(start, start + perPage)

  return { jobs: paged, total, page, perPage, totalPages }
}

export function findJobBySlug(slug: string): Job | undefined {
  return allJobs.find((j) => j.slug === slug)
}

export function findSimilarJobs(job: Job, limit = 4): Job[] {
  return allJobs
    .filter((j) => j.id !== job.id)
    .map((j) => ({
      job: j,
      score: j.tags.filter((t) => job.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.job)
}

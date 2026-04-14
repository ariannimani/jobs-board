import { findJobBySlug, findSimilarJobs } from '../../utils/jobs-repo'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Slug is required' })
  }

  const job = findJobBySlug(slug)

  if (!job) {
    throw createError({ statusCode: 404, statusMessage: `Job "${slug}" not found` })
  }

  const similarJobs = findSimilarJobs(job)

  return { job, similarJobs }
})

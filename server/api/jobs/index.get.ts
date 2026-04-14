import { JobsQuerySchema } from '../../utils/schemas'
import { filterJobs } from '../../utils/jobs-repo'

export default defineEventHandler((event) => {
  const rawQuery = getQuery(event)
  const parsed = JobsQuerySchema.safeParse(rawQuery)

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid query parameters',
      data: parsed.error.flatten(),
    })
  }

  return filterJobs(parsed.data)
})

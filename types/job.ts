import { z } from 'zod'

export const CompanySizeSchema = z.enum(['1-10', '11-50', '51-200', '201-1000', '1000+'])
export const RemoteTypeSchema = z.enum(['onsite', 'hybrid', 'remote'])
export const EmploymentTypeSchema = z.enum(['full-time', 'part-time', 'contract', 'internship'])
export const SenioritySchema = z.enum(['junior', 'mid', 'senior', 'lead', 'principal'])
export const SalaryCurrencySchema = z.enum(['USD', 'EUR', 'GBP'])

export const JobSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Must be kebab-case'),
  title: z.string().min(1),
  companyName: z.string().min(1),
  companyLogo: z.string().min(1),
  companySize: CompanySizeSchema,
  location: z.string().min(1),
  remote: RemoteTypeSchema,
  employmentType: EmploymentTypeSchema,
  seniority: SenioritySchema,
  salaryMin: z.number().nonnegative().nullable(),
  salaryMax: z.number().nonnegative().nullable(),
  salaryCurrency: SalaryCurrencySchema.nullable(),
  tags: z.array(z.string().min(1)),
  descriptionMarkdown: z.string().min(1),
  applyUrl: z.string().url(),
  postedAt: z.string().datetime(),
  featured: z.boolean(),
})

export type Job = z.infer<typeof JobSchema>
export type CompanySize = z.infer<typeof CompanySizeSchema>
export type RemoteType = z.infer<typeof RemoteTypeSchema>
export type EmploymentType = z.infer<typeof EmploymentTypeSchema>
export type Seniority = z.infer<typeof SenioritySchema>
export type SalaryCurrency = z.infer<typeof SalaryCurrencySchema>

// ---------- API Query Params ----------

export const JobsQuerySchema = z.object({
  q: z.string().optional(),
  location: z.string().optional(),
  remote: RemoteTypeSchema.optional(),
  tags: z.union([z.string(), z.array(z.string())]).optional(),
  seniority: SenioritySchema.optional(),
  salaryMin: z.coerce.number().nonnegative().optional(),
  page: z.coerce.number().int().positive().default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(12),
})

export type JobsQuery = z.infer<typeof JobsQuerySchema>

// ---------- API Response ----------

export interface JobsResponse {
  jobs: Job[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

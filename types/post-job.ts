import { z } from 'zod'
import { RemoteTypeSchema, EmploymentTypeSchema, SenioritySchema, SalaryCurrencySchema } from './job'

export const PostJobSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  title: z.string().min(1, 'Job title is required'),
  descriptionMarkdown: z.string().min(50, 'Description must be at least 50 characters'),
  location: z.string().min(1, 'Location is required'),
  remote: RemoteTypeSchema,
  employmentType: EmploymentTypeSchema,
  seniority: SenioritySchema,
  tags: z.string().min(1, 'At least one tag is required'),
  salaryMin: z.coerce.number().nonnegative().optional(),
  salaryMax: z.coerce.number().nonnegative().optional(),
  salaryCurrency: SalaryCurrencySchema.optional(),
  applyUrl: z.string().url('Must be a valid URL'),
})

export type PostJobForm = z.infer<typeof PostJobSchema>

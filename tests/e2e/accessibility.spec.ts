import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pagesToAudit = [
  { name: 'Homepage', path: '/en' },
  { name: 'Jobs listing', path: '/en/jobs' },
  { name: 'Job detail', path: '/en/jobs/senior-frontend-engineer-techvista' },
  { name: 'Post a job', path: '/en/post-job' },
]

for (const { name, path } of pagesToAudit) {
  test(`${name} (${path}) passes axe-core audit`, async ({ page }) => {
    await page.goto(path)
    // Wait for page to fully render
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    expect(results.violations).toEqual([])
  })
}

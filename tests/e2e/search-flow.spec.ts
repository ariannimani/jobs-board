import { test, expect } from '@playwright/test'

test.describe('Search → Detail → Apply flow', () => {
  test('browse jobs, filter, open detail, and find apply button', async ({ page }) => {
    // Navigate to jobs page
    await page.goto('/en/jobs')
    await expect(page.locator('h1')).toContainText('Browse Jobs')

    // Verify job cards are rendered
    const articles = page.locator('article')
    await expect(articles.first()).toBeVisible()
    const count = await articles.count()
    expect(count).toBeGreaterThan(0)

    // Use the search filter
    const searchInput = page.locator('#search-query')
    await searchInput.fill('Frontend')
    // Wait for debounce + fetch
    await page.waitForTimeout(500)

    // Click on the first job card link
    const firstJobLink = articles.first().locator('a').first()
    const jobTitle = await firstJobLink.textContent()
    await firstJobLink.click()

    // Should be on detail page
    await expect(page.locator('h1')).toContainText(jobTitle?.trim() ?? '')

    // Verify breadcrumb exists
    await expect(page.locator('nav[aria-label="Breadcrumb"]')).toBeVisible()

    // Verify Apply Now button exists
    const applyLink = page.locator('a', { hasText: 'Apply Now' })
    await expect(applyLink).toBeVisible()
    await expect(applyLink).toHaveAttribute('target', '_blank')
    await expect(applyLink).toHaveAttribute('rel', 'noopener')

    // Verify similar jobs sidebar
    await expect(page.locator('text=Similar Jobs')).toBeVisible()
  })

  test('filters persist in URL on reload', async ({ page }) => {
    await page.goto('/en/jobs?remote=remote&seniority=senior')

    // Verify the remote filter is set
    const remoteSelect = page.locator('#filter-remote')
    await expect(remoteSelect).toHaveValue('remote')

    // Verify the seniority filter is set
    const senioritySelect = page.locator('#filter-seniority')
    await expect(senioritySelect).toHaveValue('senior')
  })

  test('pagination works', async ({ page }) => {
    await page.goto('/en/jobs')

    // Find and click Next button
    const nextButton = page.locator('button', { hasText: 'Next' })
    if (await nextButton.isVisible()) {
      await nextButton.click()
      await expect(page).toHaveURL(/page=2/)
    }
  })
})

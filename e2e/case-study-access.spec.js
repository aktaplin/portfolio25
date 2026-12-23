import { test, expect } from '@playwright/test'

const CASE_STUDY = 'innovation-transformation-WEX/'

const passwordModal = (page) => page.getByRole('dialog', { name: 'Protected case study' })
const caseStudy = (page) => page.locator('.timeline')

test.describe('case study password gate', () => {
  test('refreshing while signed in does not ask for the password again', async ({ page }) => {
    await page.goto(CASE_STUDY)
    await expect(passwordModal(page)).toBeVisible()

    // Store what a successful sign-in stores, then refresh.
    await page.evaluate(() => window.sessionStorage.setItem('portfolioAuth', 'authenticated'))
    await page.reload()

    await expect(caseStudy(page)).toBeVisible()
    await expect(passwordModal(page)).toHaveCount(0)
  })

  test('a signed-out visitor is asked for the password and sees no content', async ({ page }) => {
    await page.goto(CASE_STUDY)

    await expect(passwordModal(page)).toBeVisible()
    await expect(caseStudy(page)).toHaveCount(0)

    await page.reload()
    await expect(passwordModal(page)).toBeVisible()
    await expect(caseStudy(page)).toHaveCount(0)
  })
})

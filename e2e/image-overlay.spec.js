import { test, expect } from '@playwright/test'

const overlay = (page) => page.locator('.image-overlay')

async function openImage(page) {
  await page.getByRole('button', { name: 'Story Brief' }).click()
  await expect(overlay(page)).toBeVisible()
}

// Uses a real wheel event: window.scrollTo still works on a scroll-locked page.
async function expectPageScrolls(page) {
  const before = await page.evaluate(() => window.scrollY)
  await page.mouse.wheel(0, 300)
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { message: 'page should scroll' })
    .toBeGreaterThan(before)
}

test.describe('ImageOverlay', () => {
  // Playwright scrolls the image into view before clicking it. With the site's
  // smooth scrolling that glide can still be running when we measure.
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('portfolioAuth', 'authenticated')
    })
    // Arrive from the homepage, as a visitor does.
    await page.goto('./')
    await page.getByRole('button', { name: /WEX|Mobility|innovation/i }).first().click()
    await page.waitForURL(/innovation-transformation-WEX/)
  })

  const waysToClose = {
    'Escape': (page) => page.keyboard.press('Escape'),
    'the close button': (page) => page.locator('.image-overlay-close').click(),
    'a backdrop click': (page) => overlay(page).click({ position: { x: 5, y: 5 } })
  }

  for (const [name, close] of Object.entries(waysToClose)) {
    test(`the page scrolls again after closing with ${name}`, async ({ page }) => {
      // Twice, so state left over from the first open would show up.
      for (let i = 0; i < 2; i++) {
        await openImage(page)
        await expect(page.locator('body')).toHaveCSS('overflow-y', 'hidden')

        await close(page)
        await expect(overlay(page)).toHaveCount(0)
        await expectPageScrolls(page)
      }
    })
  }
})

import { readdirSync } from 'node:fs'
import { test, expect } from '@playwright/test'

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => `${f.parentPath}/${f.name}`.replace(/^dist\//, ''))
const caseStudyFiles = files.filter((f) => f.startsWith('case-studies/'))
const publicFiles = files.filter((f) => !f.startsWith('case-studies/'))

test.describe('signed out', () => {
  // Plain fetch, because Playwright's own requests carry the preview password.
  const status = async (baseURL, path) => (await fetch(new URL(encodeURI(path), baseURL))).status

  test('the homepage is open', async ({ baseURL }) => {
    for (const file of publicFiles) expect(await status(baseURL, file), file).toBe(200)
  })

  test('every case study file is refused, images and scripts included', async ({ baseURL }) => {
    expect(caseStudyFiles.some((f) => f.endsWith('.js'))).toBe(true)
    expect(caseStudyFiles.some((f) => f.endsWith('.png'))).toBe(true)
    for (const file of [...caseStudyFiles, 'case-studies/innovation-transformation-WEX/']) {
      expect(await status(baseURL, file), file).toBe(401)
    }
  })

  test('nothing but the homepage is in the public files', async () => {
    const images = publicFiles.filter((f) => /\.(png|jpe?g)$/.test(f)).map((f) => f.replace(/^assets\/|-[\w-]{8}(?=\.)/g, ''))
    expect(images.sort()).toEqual([
      'Pru_RGB.png', 'WEXBanner.png', 'adam-r2.jpg', 'favicon.jpg', 'mercedes.png', 'microsoft.png', 'statefarm.png'
    ])
  })
})

test('a case study opens and refreshes with the password', async ({ page }) => {
  await page.goto('/case-studies/innovation-transformation-WEX/')
  await expect(page.locator('.timeline')).toBeVisible()
  await page.reload()
  await expect(page.locator('.timeline')).toBeVisible()
})

test('a hidden case study goes to the homepage', async ({ page }) => {
  await page.goto('/case-studies/leadership-case-study/')
  await page.waitForURL((url) => url.pathname === '/')
})

test('section links on a case study lead to that homepage section', async ({ page }) => {
  await page.goto('/case-studies/innovation-transformation-WEX/')
  await page.getByRole('link', { name: 'About' }).click()
  await page.waitForURL(/\/#about$/)
  await expect(page.locator('#about')).toBeInViewport()
})

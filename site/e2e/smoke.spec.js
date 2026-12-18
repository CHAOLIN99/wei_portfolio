import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const colorScheme of ['light', 'dark']) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme })

    for (const path of ['/', '/stories.html']) {
      test(`${path} renders without errors or serious a11y issues`, async ({ page }) => {
        const errors = []
        page.on('pageerror', (e) => errors.push(e.message))
        page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

        await page.goto(path)
        await expect(page.locator('h1').first()).toBeVisible()
        expect(errors).toEqual([])

        // Let fade-in animations finish so contrast is measured on the final colours.
        await page.evaluate(() => Promise.all(document.getAnimations()
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished)))

        const { violations } = await new AxeBuilder({ page }).analyze()
        const serious = violations
          .filter((v) => ['serious', 'critical'].includes(v.impact))
          .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
        expect(serious).toEqual([])
      })
    }
  })
}

test('the theme toggle switches light and dark and remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-theme', 'light')

  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('.tide img')).toHaveAttribute('src', /ocean-dark\.svg$/)

  // The choice beats the system setting on reload and on the other page.
  await page.goto('/stories.html')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'light')
})

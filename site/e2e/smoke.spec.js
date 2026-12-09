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

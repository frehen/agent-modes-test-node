import { expect, test } from '@playwright/test'

test('the built app loads and counts clicks', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Count is 0' }).click()

  await expect(page.getByRole('button', { name: 'Count is 1' })).toBeVisible()
})

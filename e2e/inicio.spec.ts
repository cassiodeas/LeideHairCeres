import { expect, test } from '@playwright/test'

test('a página inicial mostra o nome do salão', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Leide Hair' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Leide Hair' })).toBeVisible()
})

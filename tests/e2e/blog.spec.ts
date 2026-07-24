import { expect, test } from '@playwright/test'

test('opens the newest article from the home page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'kai的知识库' })).toBeVisible()
  const article = page.getByRole('link', { name: '眨个眼就看懂 awesome-gpt-image-2：把 AI 出图提示词变成工程资产' }).first()
  await article.click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('awesome-gpt-image-2')
})

test('presents the warm hero and updates navigation while scrolling', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('.hero-art')).toHaveAttribute('src', '/images/brand/kai-study-hero.webp')
  await expect(page.locator('.hero-scroll')).toHaveAttribute('href', '#latest-posts')
  await expect(page.locator('.site-header')).not.toHaveClass(/site-header--solid/)

  await page.locator('#latest-posts').scrollIntoViewIfNeeded()
  await expect(page.locator('.site-header')).toHaveClass(/site-header--solid/)
  await expect(page.locator('.article-card').first()).toHaveClass(/is-revealed/)
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('shows reveal content without entrance motion', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.article-card').first()).toHaveClass(/is-revealed/)
    await expect(page.locator('.hero-art')).toHaveCSS('animation-name', 'none')
  })
})

test('searches articles without leaving the browser', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '搜索文章' }).click()
  await page.getByRole('searchbox').fill('MCP')
  await expect(page.getByText('Atlassian MCP', { exact: false })).toBeVisible()
})

test('renders archive and taxonomy navigation', async ({ page }) => {
  await page.goto('/archives')
  await expect(page.getByRole('heading', { level: 1, name: '文章归档' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: '2026' })).toBeVisible()
  await page.goto('/categories')
  await expect(page.getByRole('link', { name: /开源项目/ })).toBeVisible()
})

test('does not overflow at a narrow browser width', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chromium', 'mobile project only')
  await page.goto('/')
  const sizes = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.client)
  await page.getByRole('button', { name: '打开导航菜单' }).click()
  await expect(page.getByRole('navigation', { name: '主导航' })).toBeVisible()
})

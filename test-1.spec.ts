import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qe.vakilsearch.com/');
;await page.goto('https://qe.vakilsearch.com/');
await page.getByRole('button', { name: 'Login' }).click();
await page.getByRole('textbox', { name: 'Mobile number' }).click();
await page.getByRole('textbox', { name: 'Mobile number' }).fill('9524246020');
await page.getByRole('button', { name: 'Continue' }).click();
await page.locator('input').first().fill('0');
await page.locator('input:nth-child(2)').fill('0');
await page.locator('input:nth-child(3)').fill('0');
await page.locator('input:nth-child(4)').fill('0');
await page.locator('input:nth-child(5)').fill('0');
await page.locator('input:nth-child(6)').fill('0');
await page.getByRole('complementary').getByRole('button', { name: 'Login' }).click();
await page.getByRole('heading', { name: 'sexxxxxxx9@gxxxl.com' }).click();
await page.getByRole('button', { name: 'Continue' }).click();
await page.goto('https://qe-grc.vakilsearch.com/grc/dashboard?page_source=&click_source=header-cta');
await page.getByRole('button', { name: 'Close' }).click();
await page.getByRole('button', { name: 'avatar' }).click();
await page.getByText('Profile').click();
await page.getByText('Address').click();
await page.locator('.css-updc4m').click();
await page.locator('#react-select-2-input').fill('607303');
await page.getByRole('option', { name: '- Vadalur, Cuddalore, Tamilnadu' }).click();

})
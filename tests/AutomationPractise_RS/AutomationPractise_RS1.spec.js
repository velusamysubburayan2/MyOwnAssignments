/*
1.Go to Automation practise page.
2.Verify URL contains "AutomationPractice".Verify 'Practice Page' is visible.
3.scroll down to the page.Open in a new tab all the links below to the 'Discount Coupons'.
4.Verify Which page is having Twitter link and close that page.
*/
import { test, expect } from '@playwright/test';
test('Multiple Page Opening and Verify text', async ({ page }) => {
    //1
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //2
    await expect.soft(page).toHaveURL(/AutomationPractice/);
    await expect.soft(page.locator('h1')).toHaveText('Practice Page');
    //3
    await page.mouse.wheel(0, 1500);
    const discountCouponsScope = page.locator('.gf-t tbody tr td').filter({ hasText: "Discount Coupons" });
    const allLinks = discountCouponsScope.getByRole('link');
    const linkCount = await allLinks.count();
    const pages = [];
    for (let i = 0; i < linkCount; i++) {
        if (allLinks.nth(i) !== 'Discount Coupons') {
            await page.keyboard.down('Control');
            const [newPage] = await Promise.all([
                page.context().waitForEvent('page'),
                allLinks.nth(i).click()
            ])
            await page.keyboard.up('Control');
            //await newPage.waitForLoadState('networkidle');
            pages.push(newPage);
        }
    }

    for (const p of pages) {
        if (await p.locator("//a[contains(@title,'Twitter')]").count() > 0) {
            console.log(p.url());
            console.log(await p.title());
        }
    }
    await page.pause();
})
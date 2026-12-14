/*
1.Goto cricBuzz application
2.Verify the url.Verify atleast one match is present in homePage.
3.capture and store first displayed match title.
4.click MATCHES
5.Find the match which is having the same title we captured.
6.Click Scorecard
7.Display all the Batters who hits greater than or equal to 3 fours.
*/
import { test, expect } from '@playwright/test';

test('CricBuzz', async ({ browser }) => {
    //1
    const context = await browser.newContext({
        ignoreHTTPSErrors: true,
    });
    const page = await context.newPage();
    await page.goto('https://www.cricbuzz.com/');
    //2
    await expect(page).toHaveURL(/cricbuzz/);
    await expect(page.locator(".carousal-list div[class*='carousal-item']")).not.toHaveCount(0);
    //3
    const firstMatch = await page.locator(".carousal-list div[class*='carousal-item']:nth-child(1) span[class*='wb:text-xxs']")
        .textContent();
    const title = firstMatch.split("•")[1].trim();
    console.log(firstMatch);
    console.log(title);
    //4
    await page.locator("//a[@title='All Matches']").click();
    await page.waitForURL(/\/live-scores$/);
    //5,6
    const liveAllMatches = page.locator("//div[contains(@class,'mt-3')]/div/div/div").
        filter({ hasText: title.toUpperCase() });
    if (await liveAllMatches.count() > 0) {
        await liveAllMatches.getByText('Scorecard').click();
    }
    else {
        await page.locator("//a[@title='Recent']").click();
        await page.waitForURL(/\/recent-matches$/);
        const recentAllMatches = page.locator("//div[contains(@class,'mt-3')]/div/div/div").
            filter({ hasText: title.toUpperCase() });
        await recentAllMatches.getByText('Scorecard').click();
    }
    await page.waitForURL(/scorecard/);
    //7
    const allBattersDetail=page.locator("//*[contains(@id,'innings-1')]/div/div/div[contains(@class,'scorecard-bat-grid')]");
    for(let i=0;i<await allBattersDetail.count();i++){
        if(await allBattersDetail.locator("//div[4]").nth(i).textContent()<3){
            console.log(await allBattersDetail.locator("//div[1] //span[@class='hover:underline']").nth(i).textContent());
        }
    }
})
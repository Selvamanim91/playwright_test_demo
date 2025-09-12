import { chromium,test } from "@playwright/test";

test("login test demo",async()=>{
    const browser=await chromium.launch({
        //headless:false
    });

    const context =await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://www.saucedemo.com/")
    await page.fill("//input[@id='user-name']","standard_user")
    await page.fill("//input[@id='password']","secret_sauce")
    await page.click("//input[@id='login-button']")
    await page.waitForTimeout(5000);
    const page1=await context.newPage();
    await page1.goto("https://www.saucedemo.com/inventory.html")
    browser.close()//close the broser after the test completion
})                      
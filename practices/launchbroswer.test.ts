import { chromium,test } from "@playwright/test";

test("hi hello",async()=>{
    const browser=await chromium.launch({ headless:false})
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.youtube.com/results?search_query=playwright+with+typescript")
})
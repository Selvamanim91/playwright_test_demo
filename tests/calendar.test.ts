import {test} from "@playwright/test"
test.skip("calendar demo test",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/bootstrap-date-picker-demo")
    let date="1991-05-28"
    await page.fill("id=birthday",date)
})

test("calendar using moment test",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/bootstrap-date-picker-demo")
    await page.click("//input[@placeholder='Start date']")
        const mmYY = page.locator("(//table[@class='table-condensed']//th[@class='datepicker-switch'])[1]");
        const prev = page.locator("(//table[@class='table-condensed']//th[@class='prev'])[1]");
        const next = page.locator("(//table[@class='table-condensed']//th[@class='next'])[1]");
        await prev.click()
        await page.click("//td[@class='day'][text()='4']")
        await page.waitForTimeout(3000)
   

   
})
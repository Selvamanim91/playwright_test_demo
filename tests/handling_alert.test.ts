import{expect, test} from "@playwright/test";

test("handling the alert",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/javascript-alert-box-demo");

    page.on("dialog",async(alert)=>{
        //const text=alert.message();
        const text=alert.defaultValue();
        console.log(text)
        //await alert.accept()
        //await alert.dismiss()
        await alert.accept("selvamani")
    })

    //await page.locator("button:has-text('Click Me')").nth(0).click()
    await page.locator("button:has-text('Click Me')").nth(2).click()
    //let except_content=page.locator("id=confirm-demo")
    let except_content=page.locator("id=prompt-demo")
    expect(except_content).toContainText("'selvamani'")

} )
import { expect,test } from "@playwright/test";
import { console } from "inspector";
let facebookPage: Page;
test("interact with mulitple windows",async({page})=>{
        await page.goto("https://www.lambdatest.com/selenium-playground/window-popup-modal-demo");
        console.log(page.url())
        
    //     //Single window
    //     const [newWindow] = await Promise.all([
    //     page.waitForEvent("popup"),
    //     page.click("'Follow On Twitter'")
    // ]);
    // console.log(newWindow.url())
    // //newWindow.fill("","")


    const [multiPage] = await Promise.all([
        page.waitForEvent("popup"),
        page.click("#followboth")
    ])
    await multiPage.waitForLoadState();

    const pages = multiPage.context().pages();
    console.log('No.of tabs: ' + pages.length);

    pages.forEach(tab => {
        console.log(tab.url());
    })
    
    for (let index = 0; index < pages.length; index++) {
        const url = pages[index].url()
        if (url == "https://www.facebook.com/lambdatest/") {
            facebookPage = pages[index];
        }
    }
    const text = await facebookPage.textContent("//h1")
    console.log(text);

})
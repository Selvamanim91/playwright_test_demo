import{test} from "@playwright/test"
test.skip("handling dropdown",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/select-dropdown-demo")
    await page.selectOption("#select-demo",{
        label:"Monday",
        //value:"Wednesday",
        //index:5
    })
    await page.waitForTimeout(5000);

    await page.selectOption("#multi-select",[{
        label:"Texas"
    },{
        index:2
    },{
        value:"Washington"
    }
     
    ])
    await page.waitForTimeout(5000);
}   

)

test.only("Bootstrap dropdown", async ({ page }) => {
    await page.goto("https://www.lambdatest.com/selenium-playground/jquery-dropdown-search-demo");
    await selectCountry("India");
    await page.waitForTimeout(3000);


    async function selectCountry(country) {
        await page.click("#country+span");
        await page.locator("ul#select2-country-results").locator("li", {
            hasText: country
        }).click();
    }
    })
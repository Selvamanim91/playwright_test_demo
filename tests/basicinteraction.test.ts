import {expect, test} from "@playwright/test";
test("interaction with basic input",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/simple-form-demo");
     const messageInput=page.locator("//input[@id='user-message']");
     await messageInput.scrollIntoViewIfNeeded();
     console.log(await messageInput.getAttribute("placeholder"));
     expect(messageInput).toHaveAttribute("placeholder","Please enter your Message")
     console.log('Before entering the data:' +await messageInput.inputValue());
     await messageInput.type("selva mani");
     console.log('after entering the data:' +await messageInput.inputValue());

})

test("sum",async ({page})=> {
    await page.goto("https://www.lambdatest.com/selenium-playground/simple-form-demo");
    const sum1input=page.locator("#sum1")
    const sum2input=page.locator("#sum2")
    const getValuebtn=page.locator("//button[text()='Get Sum']")
    let num1=100;
    let num2=300;
    await sum1input.type("" +num1)
    await sum2input.type("" +num2)
    await getValuebtn.click()
    const result=page.locator("#addmessage")
    console.log(result.textContent())
    let expectedResult=num1+num2
    expect(result).toHaveText(""+expectedResult)

})

test("checkbox",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/checkbox-demo");
    const singlecheckbox=await page.locator("text=Click on check box")
    expect(singlecheckbox).not.toBeChecked();
    await singlecheckbox.check()
    expect(singlecheckbox).toBeChecked();

}
)
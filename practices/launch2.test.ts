import{expect, test} from "@playwright/test"
test.skip("hi new ",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/simple-form-demo")

    const msginput=page.getByPlaceholder("Please enter your Message")

    console.log(await msginput.getAttribute("class"))
    expect(msginput).toHaveAttribute("placeholder", "Please enter your Message");
    console.log('before entering the values'+msginput.inputValue)
    await msginput.fill("selva")
    console.log('after entering the values'+msginput.inputValue)

})

test.skip("sum",async ({page})=> {
    await page.goto("https://www.lambdatest.com/selenium-playground/simple-form-demo");
    const sum1textinput=page.locator("id=sum1")
    const sum2textinput=page.locator("#sum2")
  
     //const getValuebtn=page.locator("//button[text()='Get Sum']")
    let sum1value=100
    let sum2value=200
    let exceptedcount=sum1value+sum2value
    await sum1textinput.fill(""+sum1value)
    await sum2textinput.fill(""+sum2value)
    //await page.locator("//button[text()='Get Sum']").click()
    await page.getByRole('button', { name: 'Get Sum' }).click()

    const result=page.locator("#addmessage")
    console.log("Raw result text:", await result.textContent());
    await expect(result).toHaveText(exceptedcount.toString());

})
test.skip("checknox",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/checkbox-demo")
    const checkbox=page.getByText("Click on check box")
    expect(checkbox).not.toBeChecked()
    await checkbox.check()
    expect(checkbox).toBeChecked()

})
test("drop down selectin1",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/select-dropdown-demo")
    //await page.selectOption('id=select-demo',{label:'Tuesday'})
    await page.selectOption('id=select-demo','Thursday')
    const dropdown = page.locator("#select-demo");
    await dropdown.selectOption("Friday")

    const selecteddrop=await page.getByText('Day selected :- Friday')
    console.log(await selecteddrop.textContent())
    expect(selecteddrop).toContainText('Day selected :- Friday')
    await page.waitForTimeout(2000);
    await page.selectOption('#multi-select',['California','Florida','Ohio'])

})
test("upload files",async({page})=>{

    //method1
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    //await page.setInputFiles("input[type='file']",["C:/Users/Selva/Desktop/1754825851428.jpg","C:/Users/Selva/Desktop/ss.jpg"])
    await page.setInputFiles("input[type='file']","C:/Users/Selva/Desktop/1754825851428.jpg")
    //const upload_sample= page.locator("input[type='file']")
    //await upload_sample.setInputFiles("C:/Users/Selva/Desktop/1754825851428.jpg")
})


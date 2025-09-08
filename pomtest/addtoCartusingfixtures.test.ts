import { expect, test } from "../base/pomfixtures";
import*as data from"../test-data/addtocart_test_data.json"

// test.use({
//   browserName:"firefox"
// })
test.describe("page object demo",async()=>{

  test("Register test_01", async ({ page, baseURL,registerPage }) => {
  // const register = new RegisterPage(page);
  await page.goto(`${baseURL}route=account/register`);
  await registerPage.enterFirstName(data.firstname);
  await registerPage.enterlastName(data.lastname);
  await registerPage.enteremail(data.email);
  await registerPage.enterTelephone(data.phone_number);
  await registerPage.enterPassword(data.password);
  await registerPage.enterConfirmPassword(data.password);
  expect(await registerPage.isSubscribeChecked()).toBeTruthy();
  await registerPage.checkTermCondition();
  await registerPage.clickContinueToRegister();
});

test("Login test_02",async({page,baseURL,loginPage})=>{
    // const login=new LoginPage(page)
    await page.goto(`${baseURL}route=account/login`)
    await loginPage.enterEmailId(data.email)
    await loginPage.enterPassword(data.password)
    await loginPage.clickLoginbtn()
    expect(await page.title()).toBe("My Account")
})

test("add to cart test_03",async({page,baseURL,loginPage,homePage})=>{
    // const login=new LoginPage(page)
    // const homepage=new HomePage(page)
    await page.goto(`${baseURL}route=account/login`)
    await loginPage.login(data.email,data.password)
    await homePage.clickHomeMenu()
    await homePage.addFirstProductCart()
    const iscartvisible=await homePage.isToastVisible()
    expect(iscartvisible).toBeVisible()

})



})




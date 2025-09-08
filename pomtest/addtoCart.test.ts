import { expect, test } from "@playwright/test";
import RegisterPage from "../pages/registerPage";
import HomePage from "../pages/homePage";
import LoginPage from "../pages/loginPage";

const email = "selvamani1992@gmail.com";
const password = "Selva@1234";
test.describe("page object demo",async()=>{

  test("Register test_01", async ({ page, baseURL }) => {
  const register = new RegisterPage(page);
  await page.goto(`${baseURL}route=account/register`);
  await register.enterFirstName("selva");
  await register.enterlastName("mani");
  await register.enteremail(email);
  await register.enterTelephone("9874561230");
  await register.enterPassword(password);
  await register.enterConfirmPassword(password);
  expect(await register.isSubscribeChecked()).toBeTruthy();
  await register.checkTermCondition();
  await register.clickContinueToRegister();
});

test("Login test_02",async({page,baseURL})=>{
    const login=new LoginPage(page)
    await page.goto(`${baseURL}route=account/login`)
    await login.enterEmailId(email)
    await login.enterPassword(password)
    await login.clickLoginbtn()
    expect(await page.title()).toBe("My Account")
})

test("add to cart test_03",async({page,baseURL})=>{
    const login=new LoginPage(page)
    const homepage=new HomePage(page)
    await page.goto(`${baseURL}route=account/login`)
    await login.login(email,password)
    await homepage.clickHomeMenu()
    await homepage.addFirstProductCart()
    const iscartvisible=await homepage.isToastVisible()
    expect(iscartvisible).toBeVisible()

})



})




import {test as basetest} from "@playwright/test"
import RegisterPage from "../pages/registerPage";
import HomePage from "../pages/homePage";
import LoginPage from "../pages/loginPage";


type pages={
    registerPage:RegisterPage
    loginPage:LoginPage
    homePage:HomePage
}

const testPages=basetest.extend<pages>({
    registerPage:async({page},use)=>{
        await use(new RegisterPage(page))
    },
    loginPage:async({page},use)=>{
        await use(new LoginPage(page))
    },
    homePage:async({page},use)=>{
        await use(new HomePage(page))
    }

})

export const test=testPages
export const expect=testPages.expect
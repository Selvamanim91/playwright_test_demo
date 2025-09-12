import { expect,test } from "@playwright/test";
import VSwebistePage from"../pages/vswebistePage"


test.describe("page object practices",async()=>{
    test("vs webiste test1",async({page})=>{
        const VSweb=new VSwebistePage(page)
        await VSweb.goto()
        await VSweb.loginWithMobile(9524246020)
        await VSweb.enterLoginOTP()
        await VSweb.selectEmail("sexxxxxxx9@gxxxl.com")
    })











})
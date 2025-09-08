import {Page} from "@playwright/test"
export default class LoginPage{

    constructor(public page:Page){

    }
    async login(email:string,password:string){
      await this.enterEmailId(email)
      await this.enterPassword(password)
      await this.clickLoginbtn()
    }


    async enterEmailId(emailaddress:string){
       await this.page.locator("#input-email").type(emailaddress)

    }
     async enterPassword(password:string){
       await this.page.locator("#input-password").type(password)

    }
    async clickLoginbtn(){
       await Promise.all([this.page.waitForNavigation(),this.page.click("//input[@value='Login']")
       ])



    }
}

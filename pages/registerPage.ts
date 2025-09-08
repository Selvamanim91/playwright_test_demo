import {Page} from "@playwright/test"
export default class RegisterPage{

    constructor(public page:Page){

    }

    async enterFirstName(firstname:string){
       await this.page.locator("#input-firstname").type(firstname)

    }
    async enterlastName(lastname:string){
       await this.page.locator("#input-lastname").type(lastname)

    }
    async enteremail(email:string){
       await this.page.locator("#input-email").type(email)

    }
    async enterTelephone(Telephone:string){
       await this.page.locator("#input-telephone").type(Telephone)

    }
    async enterPassword(Password:string){
       await this.page.locator("#input-password").type(Password)

    }
    async enterConfirmPassword(confrimPassword:string){
       await this.page.locator("#input-confirm").type(confrimPassword)

    }
    async isSubscribeChecked(){
        return await this.page.locator("#input-newsletter-no").isChecked
    }
    async checkTermCondition(){
      await this.page.click("label[for='input-agree']");
    }
        
     async clickContinueToRegister() { 
        await Promise.all([
            this.page.waitForNavigation({waitUntil:"networkidle"}),
            this.page.click("input[value='Continue']")
        ])
    }

}
import { Page,expect } from "@playwright/test";
export default class VSwebistePage {
  constructor(private page: Page) {}
  
  async goto() {
    await this.page.goto("https://qe.vakilsearch.com/");
  }


  async loginWithMobile(Mobilenumber: number) {
    await this.page.getByRole("button", { name: "login" }).click();
    await this.page
      .getByRole("textbox", { name: "Mobile number" })
      .fill(Mobilenumber.toString());
    await this.page.getByRole("button", { name: "Continue" }).click();
  }
  async enterLoginOTP(){
    for (let i = 1; i <= 6; i++) {
      await this.page.fill(`//input[@datainput='${i}']`, "0");
    }
    const continueBtn = this.page.getByRole("button", { name: "Login" }).nth(1);
    await continueBtn.waitFor({ state: "visible" });
    await expect(continueBtn).toBeEnabled();
    await continueBtn.click();
  }
  async selectEmail(email: string) {
    await this.page.getByText(email).click();
    await this.page.getByRole("button", { name: "Continue" }).click();
    await this.page.waitForURL("**/qe-grc.vakilsearch.com/**");
    await expect(this.page).toHaveTitle("GRC | Vakilsearch");
  }
}

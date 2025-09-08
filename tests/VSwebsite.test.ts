import { chromium, test, expect, Page } from "@playwright/test";
test("qe webiste testing fro practice", async () => {
  const browser = await chromium.launch({
    headless: false,
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  //webiste page
  await page.goto("https://qe.vakilsearch.com/");
  await page.getByRole("button", { name: "login" }).click();
  await page.getByRole("textbox", { name: "Mobile number" }).fill("9524246020");
  await page.getByRole("button", { name: "Continue" }).click();
  // await page.fill("//input[@datainput='1']","0")
  // await page.fill("//input[@datainput='2']","0")
  // await page.fill("//input[@datainput='3']","0")
  // await page.fill("//input[@datainput='4']","0")
  // await page.fill("//input[@datainput='5']","0")
  // await page.fill("//input[@datainput='6']","0")
  for (let i = 1; i <= 6; i++) {
    await page.fill(`//input[@datainput='${i}']`, "0");
  }

  const continueBtn = page.getByRole("button", { name: "Login" }).nth(1);
  await expect(continueBtn).toBeEnabled();
  await continueBtn.click();

  await page.getByText("sexxxxxxx9@gxxxl.com").click();
  await page.getByRole("button", { name: "Continue" }).click();

  // ✅ wait until redirected to GRC dashboard
  await page.waitForURL("**/qe-grc.vakilsearch.com/**");

  // ✅ now assert title
  await expect(page).toHaveTitle("GRC | Vakilsearch");

  await page.click("//button[@class='styles_closeBtn__S3KJv']");
  await page.getByRole("img", { name: "avatar" }).click();
  await page.getByText("Profile").click();
  //GRC profile page action
  await page.fill("id=personal-details-name", "selvamani");
  await page.fill("#DOB-datepicker", "02 September, 2025");
  await page.locator("//input[@id='option-Select your Gender-male']").click();
  await page.getByRole("button", { name: "Save and Next" }).click();

  //profile address
  async function enterProfile_address(
    address1: string,
    address2: string,
    pincode: number
  ) {
    await page
      .getByRole("textbox", { name: "Address line 1" })
      .fill(address1.toString());
    await page
      .getByRole("textbox", { name: "Address line 2" })
      .fill(address2.toString());

   
    await page.fill("#react-select-2-input", pincode.toString());
    await page.waitForTimeout(3000);

    //await page.keyboard.press("Enter");
    //page.pause()
    await page
      .getByRole("option", { name: "- Vadalur, Cuddalore, Tamilnadu" })
      .click();

    await page.getByRole("button", { name: "Save and Next" }).click();
  }

  // ✅ Usage
  await enterProfile_address("no 20", "north street", 607303);
  //profile KYC

  //await page.getByRole("textbox", { name: "Aadhaar number" }).fill("941428548098");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle" }),
    await page
      .getByRole("textbox", { name: "Aadhaar number" })
      .fill("941428548098"),
  ]);
  await page.getByRole("textbox", { name: "PAN number" }).fill("ejhps4387c");
  await page.getByRole("button", { name: "Save" }).click();
});

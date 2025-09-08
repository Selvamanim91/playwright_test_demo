import { chromium, test, expect } from "@playwright/test";

test.setTimeout(60000);

test("qe website testing for practice", async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://qe.vakilsearch.com/");
  await page.getByRole("button", { name: "login" }).click();
  await page.getByRole("textbox", { name: "Mobile number" }).fill("9524246020");
  await page.getByRole("button", { name: "Continue" }).click();

  for (let i = 1; i <= 6; i++) {
    await page.fill(`//input[@datainput='${i}']`, "0");
  }

  const continueBtn = page.getByRole("button", { name: "Login" }).nth(1);
  await continueBtn.waitFor({ state: "visible" });
  await expect(continueBtn).toBeEnabled();
  await continueBtn.click();

  await page.getByText("sexxxxxxx9@gxxxl.com").click();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.waitForURL("**/qe-grc.vakilsearch.com/**");
  await expect(page).toHaveTitle("GRC | Vakilsearch");

  // Profile
  await page.click("//button[@class='styles_closeBtn__S3KJv']");
  await page.getByRole("img", { name: "avatar" }).click();
  await page.getByText("Profile").click();

  await page.fill("id=personal-details-name", "selvamani");
  await page.fill("#DOB-datepicker", "02 September, 2025");
  await page.locator("//input[@id='option-Select your Gender-male']").click();
  await page.getByRole("button", { name: "Save and Next" }).click();

  // Address
  await page.getByRole("textbox", { name: "Address line 1" }).fill("no 20");
  await page.getByRole("textbox", { name: "Address line 2" }).fill("north street");
  await page.fill("#react-select-2-input", "607303");
  await page.waitForTimeout(2000);
  await page.getByRole("option", { name: "- Vadalur, Cuddalore, Tamilnadu" }).click();
  await page.getByRole("button", { name: "Save and Next" }).click();

  // KYC
  await page.getByRole("textbox", { name: "Aadhaar number" }).fill("941428548098");
  await page.getByRole("textbox", { name: "PAN number" }).fill("ejhps4387c");
  await page.getByRole("button", { name: "Save" }).click();

  await browser.close();
});

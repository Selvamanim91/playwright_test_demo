import {Page} from "@playwright/test"
import { promises } from "dns"
export default class HomePage{

    constructor(public page:Page){

    }

    async clickHomeMenu(){
       //await this.page.click("'Home'")  //link text 
       await Promise.all([this.page.waitForNavigation({waitUntil:"networkidle"}),
        this.page.click("//*[@id='widget-navbar-217834']/ul/li[1]/a/div/span")

       ])
    }
     
    async addFirstProductCart() {
  // Locate the first product image link
  const product = this.page.locator("#mz-product-listing-image-37218399-0-0")

  // Scroll the element into view
  await product.scrollIntoViewIfNeeded();

  // Hover over the product
  await product.hover();
  await this.page.locator('#mz-product-tab-37218399-0').getByLabel('1 /').getByRole('button', { name: '' }).click();

  // Click the first "Add to Cart" button
  //await this.page.locator("(//button[@title='Add to Cart'])").first().click();
}

     async isToastVisible() { 
        // await this.page.waitFor
        const toast = this.page.locator("//a[.='View Cart ']");
        await toast.waitFor({state:"visible"})
        return toast;
    }
}
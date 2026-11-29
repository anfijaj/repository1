const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;

        this.searchBox = page.locator('#filter_keyword');
        this.searchButton = page.locator('button[title="Search"]'
        );
    }

    async open() {
        await this.page.goto('https://automationteststore.com/');

        await expect(this.page).toBeTruthy();
        await expect(this.page.locator('body')).toBeVisible();
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');
    }

   async selectProduct(productName) {

     await this.page.waitForSelector(this.productList);
        const productList = await this.page.$$(this.productList);
        for(const product of productList){
            if(productName == await product.textContent()){
                await product.click();
                break;
            }
        }

    await page.locator('a.cart').click();
//     const product = this.page.getByText(productName,{ exact: true }).first();
//     await product.waitFor({ state: 'visible' });
//    await product.click();
}
}

module.exports = { HomePage };
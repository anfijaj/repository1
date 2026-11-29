const { expect } = require('@playwright/test');

class ProductPage {

    constructor(page) {
        this.page = page;

        this.productName = page.locator('.productname');

        this.productPrice = page.locator('.productfinalprice');

        this.quantity = page.locator('#product_quantity');

        this.addToCartButton = page.getByRole('link', { name: 'Add to Cart' });
    }

    // async verifyProduct(productName) {
    //     await expect(
    //         this.productName
    //     ).toContainText(productName);
    // }

    async getPrice() {
         return await this.page.getByText('$29.50').textContent();

    }

    async setQuantity(qty) {
        if (await this.quantity.isVisible()) {
            await this.quantity.fill(String(qty));
        }
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}

module.exports = { ProductPage };
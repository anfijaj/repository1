const { expect } = require('@playwright/test');

class ProductPage {

    constructor(page) {
        this.page = page;
        this.productName = page.locator('.productname');
        this.productPrice = page.locator('.price .productprice');
        this.quantity = page.locator('#product_quantity');
        this.addToCartButton = page.getByRole('button',{ name: /add to cart/i }
        );
    }

    async verifyProduct(productName) {
        await expect(this.productName).toContainText(productName);
    }

    async getPrice() {return await this.productPrice.first().innerText();
    }

    async setQuantity(qty) {
           if (await this.quantity.isVisible())
         {
            await this.quantity.fill(String(qty));
        }
    }

    async addToCart()
     {
        await this.addToCartButton.click();
    }
}

module.exports = { ProductPage };
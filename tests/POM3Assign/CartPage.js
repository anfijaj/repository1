const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;

        this.cartTable = page.locator(
            '#cart'
        );

        this.quantityBox = page.locator(
            'input[name="quantity"]'
        );

        this.updateButton = page.getByRole(
            'button',
            { name: /update/i }
        );

        this.checkoutButton = page.getByRole(
            'link',
            { name: /checkout/i }
        );
    }

    async openCart() {
        await this.page.goto(
            'https://automationteststore.com/index.php?rt=checkout/cart'
        );
    }

    async verifyProduct(productName) {
        await expect(
            this.page.locator('#cart')
        ).toContainText(productName);
    }

    async updateQuantity(qty) {
        const quantityField = this.quantityBox.first();

        await quantityField.fill(String(qty));

        if (await this.updateButton.isVisible()) {
            await this.updateButton.click();
        } else {
            await quantityField.press('Enter');
        }
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };
const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;

        this.searchBox = page.locator('#filter_keyword');
        this.searchButton = page.locator(
            'button[title="Search"]'
        );
    }

    async open() {
    await this.page.goto('https://automationteststore.com/');

    await expect(this.page).toHaveURL(
        'https://automationteststore.com/'
    );

        //await expect(this.page).toBeTruthy();

        await expect(
            this.page.locator('body')
        ).toBeVisible();
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');
    }

    async selectProduct(productName) {
    await this.page.getByText(productName).first().click();
}
}

module.exports = { HomePage };
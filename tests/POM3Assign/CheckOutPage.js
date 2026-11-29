const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {
        this.page = page;
    }

    // Select Guest Checkout
    async selectGuestCheckout() {

        const guestOption = this.page.locator(
            'input[value="guest"]'
        );

        if (await guestOption.isVisible()) {
            await guestOption.check();
        }

        const continueButton = this.page.getByRole(
            'button',
            { name: /continue/i }
        );

        if (await continueButton.isVisible()) {
            await continueButton.click();
        }
    }

    // Fill customer details
    async fillCustomerDetails() {

        await this.page.locator(
            '#guestFrm_firstname'
        ).fill('Test');

        await this.page.locator(
            '#guestFrm_lastname'
        ).fill('Customer');

        await this.page.locator(
            '#guestFrm_email'
        ).fill('testcustomer@example.com');

        await this.page.locator(
            '#guestFrm_telephone'
        ).fill('1234567890');

        await this.page.locator(
            '#guestFrm_address_1'
        ).fill('123 Test Street');

        await this.page.locator(
            '#guestFrm_city'
        ).fill('New York');

        await this.page.locator(
            '#guestFrm_postcode'
        ).fill('10001');

        // Select country
        await this.page.locator(
            '#guestFrm_country_id'
        ).selectOption({ label: 'United States' });

        // Select region/state if required
        const region = this.page.locator(
            '#guestFrm_zone_id'
        );

        if (await region.isVisible()) {
            const options = await region.locator(
                'option'
            ).allTextContents();

            const availableRegion = options.find(
                value => value.trim() !== ''
            );

            if (availableRegion) {
                await region.selectOption({
                    label: availableRegion
                });
            }
        }
    }

    // Continue to next checkout step
    async continueCheckout() {

        const continueButton = this.page.getByRole(
            'button',
            { name: /continue/i }
        );

        if (await continueButton.isVisible()) {
            await continueButton.click();
        }
    }

    // Accept terms and conditions if displayed
    async acceptTerms() {

        const terms = this.page.locator(
            'input[name="agree"]'
        );

        if (await terms.isVisible()) {
            if (!(await terms.isChecked())) {
                await terms.check();
            }
        }
    }

    // Confirm order
    async confirmOrder() {

        const confirmButton = this.page.getByRole(
            'button',
            { name: /confirm order/i }
        );

        await confirmButton.click();
    }

    // Validate order success
    async verifyOrderSuccess() {

        await expect(
            this.page.locator('body')
        ).toContainText(/order.*success|thank you|your order/i);
    }
}

module.exports = { CheckoutPage };
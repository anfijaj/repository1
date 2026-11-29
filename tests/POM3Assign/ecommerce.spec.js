const { test, expect } = require('@playwright/test');

const { HomePage } = require('../POM3Assign/HomePage');
const { ProductPage } = require('../POM3Assign/ProductPage');
const { CartPage } = require('../POM3Assign/CartPage');
const { CheckoutPage } = require('../POM3Assign/CheckOutPage');



test('End to End E-Commerce Guest Checkout', async ({ page }) => {

    // Initialize Page Objects
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Task 1: Open Home Page
    await homePage.open();

    await expect(page).toHaveURL(
        /automationteststore/
    );

    // Task 2: Search Product
    await homePage.searchProduct('Skinsheen Bronzer');

    // Select Product
    await homePage.selectProduct('Skinsheen Bronzer');

    // Verify Product Details
    await productPage.verifyProduct('Skinsheen Bronzer');

    const price = await productPage.getPrice();

    console.log('Product Price:', price);

    // Select Quantity
    await productPage.setQuantity(1);

    // Add Product to Cart
    await productPage.addToCart();

    // Task 3: Open Shopping Cart
    await cartPage.openCart();

    // Verify Product in Cart
    await cartPage.verifyProduct('Skinsheen Bronzer');

    // Update Quantity
    await cartPage.updateQuantity(2);

    // Checkout
    await cartPage.checkout();

    // Task 4: Guest Checkout
    await checkoutPage.selectGuestCheckout();

    // Enter Customer and Billing Details
    await checkoutPage.fillCustomerDetails();

    // Continue Checkout
    await checkoutPage.continueCheckout();

    // Accept Terms if available
    await checkoutPage.acceptTerms();

    // Review and Confirm Order
    await checkoutPage.confirmOrder();

    // Task 5: Verify Order Confirmation
    await checkoutPage.verifyOrderSuccess();

    console.log('Order placed successfully!');
});
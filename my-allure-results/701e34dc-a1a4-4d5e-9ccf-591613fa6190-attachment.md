# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POM3Assign\ecommerce.spec.js >> End to End E-Commerce Guest Checkout
- Location: tests\POM3Assign\ecommerce.spec.js:10:1

# Error details

```
TypeError: ProductPage is not a constructor
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | const { HomePage } = require('../POM3Assign/HomePage');
  4  | const { ProductPage } = require('../POM3Assign/ProductPage');
  5  | const { CartPage } = require('../POM3Assign/CartPage');
  6  | const { CheckoutPage } = require('../POM3Assign/CheckOutPage');
  7  | 
  8  | 
  9  | 
  10 | test('End to End E-Commerce Guest Checkout', async ({ page }) => {
  11 | 
  12 |     // Initialize Page Objects
  13 |     const homePage = new HomePage(page);
> 14 |     const productPage = new ProductPage(page);
     |                         ^ TypeError: ProductPage is not a constructor
  15 |     const cartPage = new CartPage(page);
  16 |     const checkoutPage = new CheckoutPage(page);
  17 | 
  18 |     // Task 1: Open Home Page
  19 |     await homePage.open();
  20 | 
  21 |     await expect(page).toHaveURL(
  22 |         /automationteststore/
  23 |     );
  24 | 
  25 |     // Task 2: Search Product
  26 |     await homePage.searchProduct('Skinsheen Bronzer');
  27 | 
  28 |     // Select Product
  29 |     await homePage.selectProduct('Skinsheen Bronzer');
  30 | 
  31 |     // Verify Product Details
  32 |     await productPage.verifyProduct('Skinsheen Bronzer');
  33 | 
  34 |     const price = await productPage.getPrice();
  35 | 
  36 |     console.log('Product Price:', price);
  37 | 
  38 |     // Select Quantity
  39 |     await productPage.setQuantity(1);
  40 | 
  41 |     // Add Product to Cart
  42 |     await productPage.addToCart();
  43 | 
  44 |     // Task 3: Open Shopping Cart
  45 |     await cartPage.openCart();
  46 | 
  47 |     // Verify Product in Cart
  48 |     await cartPage.verifyProduct('Skinsheen Bronzer');
  49 | 
  50 |     // Update Quantity
  51 |     await cartPage.updateQuantity(2);
  52 | 
  53 |     // Checkout
  54 |     await cartPage.checkout();
  55 | 
  56 |     // Task 4: Guest Checkout
  57 |     await checkoutPage.selectGuestCheckout();
  58 | 
  59 |     // Enter Customer and Billing Details
  60 |     await checkoutPage.fillCustomerDetails();
  61 | 
  62 |     // Continue Checkout
  63 |     await checkoutPage.continueCheckout();
  64 | 
  65 |     // Accept Terms if available
  66 |     await checkoutPage.acceptTerms();
  67 | 
  68 |     // Review and Confirm Order
  69 |     await checkoutPage.confirmOrder();
  70 | 
  71 |     // Task 5: Verify Order Confirmation
  72 |     await checkoutPage.verifyOrderSuccess();
  73 | 
  74 |     console.log('Order placed successfully!');
  75 | });
```
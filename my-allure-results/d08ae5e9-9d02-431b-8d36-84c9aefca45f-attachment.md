# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POM3Assign\ecommerce.spec.js >> End to End E-Commerce Guest Checkout
- Location: tests\POM3Assign\ecommerce.spec.js:10:1

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Skinsheen Bronzer', { exact: true }).first() to be visible

```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class HomePage {
  4  | 
  5  |     constructor(page) {
  6  |         this.page = page;
  7  | 
  8  |         this.searchBox = page.locator('#filter_keyword');
  9  |         this.searchButton = page.locator('button[title="Search"]'
  10 |         );
  11 |     }
  12 | 
  13 |     async open() {
  14 |         await this.page.goto('https://automationteststore.com/');
  15 | 
  16 |         await expect(this.page).toBeTruthy();
  17 |         await expect(this.page.locator('body')).toBeVisible();
  18 |     }
  19 | 
  20 |     async searchProduct(productName) {
  21 |         await this.searchBox.fill(productName);
  22 |         await this.searchBox.press('Enter');
  23 |     }
  24 | 
  25 |    async selectProduct(productName) {
  26 | 
  27 |     const product = this.page.getByText(productName,{ exact: true }).first();
  28 | 
> 29 |     await product.waitFor({ state: 'visible' });
     |                   ^ Error: locator.waitFor: Target page, context or browser has been closed
  30 | 
  31 |     await product.click();
  32 | }
  33 | }
  34 | 
  35 | module.exports = { HomePage };
```
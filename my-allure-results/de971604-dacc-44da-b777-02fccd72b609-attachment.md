# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POM3Assign\ecommerce.spec.js >> End to End E-Commerce Guest Checkout
- Location: tests\POM3Assign\ecommerce.spec.js:10:1

# Error details

```
Error: page.waitForSelector: selector: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - banner [ref=f1e3]:
    - navigation [ref=f1e4]:
      - generic [ref=f1e5]:
        - link [ref=f1e7] [cursor=pointer]:
          - /url: https://automationteststore.com/
          - img "Automation Test Store" [ref=f1e8]
        - generic [ref=f1e10]:
          - list [ref=f1e13]:
            - listitem [ref=f1e14]:
              - link "Login or register" [ref=f1e15] [cursor=pointer]:
                - /url: https://automationteststore.com/index.php?rt=account/login
          - generic [ref=f1e17]:
            - generic [ref=f1e18]: Main Menu
            - list [ref=f1e19]:
              - listitem [ref=f1e20]:
                - link " Specials" [ref=f1e21] [cursor=pointer]:
                  - /url: https://automationteststore.com/index.php?rt=product/special
                  - generic [ref=f1e22]: 
                  - text: Specials
              - listitem [ref=f1e23]:
                - link " Account" [ref=f1e24] [cursor=pointer]:
                  - /url: https://automationteststore.com/index.php?rt=account/account
                  - generic [ref=f1e25]: 
                  - text: Account
                - text:  
              - listitem [ref=f1e26]:
                - link " Cart" [ref=f1e27] [cursor=pointer]:
                  - /url: https://automationteststore.com/index.php?rt=checkout/cart
                  - generic [ref=f1e28]: 
                  - text: Cart
              - listitem [ref=f1e29]:
                - link " Checkout" [ref=f1e30] [cursor=pointer]:
                  - /url: https://automationteststore.com/index.php?rt=checkout/shipping
                  - generic [ref=f1e31]: 
                  - text: Checkout
          - generic [ref=f1e34]:
            - textbox "Search Keywords" [ref=f1e35]
            - generic "Go" [ref=f1e36] [cursor=pointer]: 
    - generic [ref=f1e39]:
      - list [ref=f1e41]:
        - listitem [ref=f1e42]:
          - generic [ref=f1e43]: $ US Dollar
      - list [ref=f1e47]:
        - listitem [ref=f1e48]:
          - link " 0 Items - $0.00" [ref=f1e49] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=checkout/cart
            - generic [ref=f1e50]: 
            - text: 0 Items - $0.00
          - text:   
      - generic [ref=f1e53]:
        - link "Facebook" [ref=f1e54] [cursor=pointer]:
          - /url: http://www.facebook.com
        - link "Twitter" [ref=f1e55] [cursor=pointer]:
          - /url: https://twitter.com/
        - link "Linkedin" [ref=f1e56] [cursor=pointer]:
          - /url: https://uk.linkedin.com/
  - generic [ref=f1e57]:
    - navigation [ref=f1e60]:
      - list [ref=f1e61]:
        - listitem [ref=f1e62]:
          - link "Home" [ref=f1e63] [cursor=pointer]:
            - /url: https://automationteststore.com/
          - text:      
        - listitem [ref=f1e64]:
          - link "Apparel & accessories" [ref=f1e65] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=68
        - listitem [ref=f1e66]:
          - link "Makeup" [ref=f1e67] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=36
        - listitem [ref=f1e68]:
          - link "Skincare" [ref=f1e69] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=43
        - listitem [ref=f1e70]:
          - link "Fragrance" [ref=f1e71] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=49
        - listitem [ref=f1e72]:
          - link "Men" [ref=f1e73] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=58
        - listitem [ref=f1e74]:
          - link "Hair Care" [ref=f1e75] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=52
        - listitem [ref=f1e76]:
          - link "Books" [ref=f1e77] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/category&path=65
    - list [ref=f1e80]:
      - listitem [ref=f1e81]:
        - link " Home" [ref=f1e82] [cursor=pointer]:
          - /url: https://automationteststore.com/
          - generic "Home" [ref=f1e83]: 
          - text: Home
      - listitem [ref=f1e84]:
        - text: 
        - link "Skinsheen Bronzer Stick" [ref=f1e85] [cursor=pointer]:
          - /url: https://automationteststore.com/index.php?rt=product/product&product_id=50
  - generic [ref=f1e87]:
    - generic [ref=f1e89]:
      - heading "Latest Products" [level=2] [ref=f1e90]
      - list [ref=f1e91]:
        - listitem [ref=f1e92]:
          - link "Absolute Anti-Age Spot Replenishing Unifying TreatmentSPF 15":
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=68
            - img "Absolute Anti-Age Spot Replenishing Unifying TreatmentSPF 15" [ref=f1e93] [cursor=pointer]
          - link "Absolute Anti-Age Spot Replenishing Unifying TreatmentSPF 15" [ref=f1e94] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=68
          - generic [ref=f1e95]: $42.00
        - listitem [ref=f1e96]:
          - link "Absolue Eye Precious Cells":
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=65
            - img "Absolue Eye Precious Cells" [ref=f1e97] [cursor=pointer]
          - link "Absolue Eye Precious Cells" [ref=f1e98] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=65
          - generic [ref=f1e99]: $89.00 $105.00
        - listitem [ref=f1e100]:
          - link "Total Moisture Facial Cream":
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=66
            - img "Total Moisture Facial Cream" [ref=f1e101] [cursor=pointer]
          - link "Total Moisture Facial Cream" [ref=f1e102] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=66
          - generic [ref=f1e103]: $38.00
        - listitem [ref=f1e104]:
          - link "Flash Bronzer Body Gel":
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=67
            - img "Flash Bronzer Body Gel" [ref=f1e105] [cursor=pointer]
          - link "Flash Bronzer Body Gel" [ref=f1e106] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=product/product&product_id=67
          - generic [ref=f1e107]: $29.00 $34.50
    - generic [ref=f1e109]:
      - generic [ref=f1e111]:
        - generic [ref=f1e112]:
          - list [ref=f1e113]
          - link "" [ref=f1e115] [cursor=pointer]:
            - /url: //automationteststore.com/image/thumbnails/18/6f/demo_product01_jpg-100089-500x500.jpg
        - generic [ref=f1e119]:
          - heading "Skinsheen Bronzer Stick" [level=1] [ref=f1e120]
          - generic [ref=f1e121]: $29.50
          - group [ref=f1e126]:
            - generic [ref=f1e128]:
              - generic [ref=f1e129]: "Qty:"
              - textbox [ref=f1e130]: "1"
            - generic [ref=f1e131]:
              - list [ref=f1e132]:
                - listitem [ref=f1e133]:
                  - link " Add to Cart" [ref=f1e134] [cursor=pointer]:
                    - /url: "#"
                    - generic [ref=f1e135]: 
                    - text: Add to Cart
              - link " Print" [ref=f1e136] [cursor=pointer]:
                - /url: javascript:window.print();
                - generic [ref=f1e137]: 
                - text: Print
      - generic [ref=f1e140]:
        - list [ref=f1e141]:
          - listitem [ref=f1e142]:
            - link "Description" [ref=f1e143]:
              - /url: "#description"
          - listitem [ref=f1e144]:
            - link "Reviews (0)" [ref=f1e145] [cursor=pointer]:
              - /url: "#review"
          - listitem [ref=f1e146]:
            - link "Tags:" [ref=f1e147] [cursor=pointer]:
              - /url: "#producttag"
        - generic [ref=f1e148]:
          - generic [ref=f1e149]:
            - paragraph [ref=f1e150]: Bronzes, shapes and sculpts the face. Sheer-to-medium buildable coverage that looks naturally radiant and sunny. Stashable - and with its M·A·C Surf, Baby look – way cool. Limited edition.
            - list [ref=f1e151]:
              - listitem [ref=f1e152]:
                - generic [ref=f1e153]: "Model:"
                - text: "558003"
              - listitem [ref=f1e154]:
                - generic [ref=f1e155]: "Manufacturer:"
                - link [ref=f1e156] [cursor=pointer]:
                  - /url: https://automationteststore.com/index.php?rt=product/manufacturer&manufacturer_id=11
                  - img "M·A·C" [ref=f1e157]
          - text:   
  - contentinfo [ref=f1e161]:
    - generic [ref=f1e163]:
      - generic [ref=f1e166]:
        - heading "About Us" [level=2] [ref=f1e167]
        - paragraph [ref=f1e168]: This store has been created to enable students to practice their automation testing skills. This is not a real store, no orders are actually placed or payments taken. This store is to be used for educational purposes only.
      - generic [ref=f1e171]:
        - heading "Contact Us" [level=2] [ref=f1e172]
        - list [ref=f1e173]:
          - listitem [ref=f1e174]:
            - generic [ref=f1e175]: 
            - text: +123 456 7890
          - listitem [ref=f1e176]:
            - generic [ref=f1e177]: 
            - text: admin@automationteststore.com
      - generic [ref=f1e180]:
        - heading "Testimonials" [level=2] [ref=f1e181]
        - generic [ref=f1e182]:
          - list
      - generic [ref=f1e185]:
        - heading "Newsletter Signup" [level=2] [ref=f1e186]
        - generic [ref=f1e187]:  Sign up to Our Newsletter & get attractive Offers by subscribing to our newsletters.
        - generic [ref=f1e190]:
          - textbox "Subscribe to Newsletter" [ref=f1e191]
          - button "Subscribe" [ref=f1e193] [cursor=pointer]
    - generic [ref=f1e195]:
      - list [ref=f1e198]:
        - listitem [ref=f1e199]:
          - link "About Us" [ref=f1e201] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/content&content_id=1
        - listitem [ref=f1e202]:
          - link "Privacy Policy" [ref=f1e204] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/content&content_id=2
        - listitem [ref=f1e205]:
          - link "Return Policy" [ref=f1e207] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/content&content_id=3
        - listitem [ref=f1e208]:
          - link "Shipping" [ref=f1e210] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/content&content_id=4
        - listitem [ref=f1e211]:
          - link "Contact Us" [ref=f1e212] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/contact
        - listitem [ref=f1e213]:
          - link "Site Map" [ref=f1e214] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=content/sitemap
        - listitem [ref=f1e215]:
          - link "Login" [ref=f1e216] [cursor=pointer]:
            - /url: https://automationteststore.com/index.php?rt=account/login
      - generic [ref=f1e218]:
        - link "Facebook" [ref=f1e219] [cursor=pointer]:
          - /url: http://www.facebook.com
        - link "Twitter" [ref=f1e220] [cursor=pointer]:
          - /url: https://twitter.com/
        - link "Linkedin" [ref=f1e221] [cursor=pointer]:
          - /url: https://uk.linkedin.com/
    - generic [ref=f1e223]:
      - img "payments" [ref=f1e226]
      - generic [ref=f1e227]:
        - text: Powered By
        - link "AbanteCart" [ref=f1e228] [cursor=pointer]:
          - /url: http://www.abantecart.com
        - text: Automation Test Store © 2026
      - link [ref=f1e231] [cursor=pointer]:
        - /url: http://www.abantecart.com/contribute-to-abantecart
        - img "Support AbanteCart eCommerce" [ref=f1e232]
    - link "Back to top" [ref=f1e233] [cursor=pointer]:
      - /url: "#"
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
> 27 |      await this.page.waitForSelector(this.productList);
     |                      ^ Error: page.waitForSelector: selector: expected string, got undefined
  28 |         const productList = await this.page.$$(this.productList);
  29 |         for(const product of productList){
  30 |             if(productName == await product.textContent()){
  31 |                 await product.click();
  32 |                 break;
  33 |             }
  34 |         }
  35 | 
  36 |     await page.locator('a.cart').click();
  37 | //     const product = this.page.getByText(productName,{ exact: true }).first();
  38 | //     await product.waitFor({ state: 'visible' });
  39 | //    await product.click();
  40 | }
  41 | }
  42 | 
  43 | module.exports = { HomePage };
```
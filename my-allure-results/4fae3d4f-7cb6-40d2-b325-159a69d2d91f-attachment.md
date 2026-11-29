# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: faker2.spec.js >> in a website
- Location: tests\faker2.spec.js:3:1

# Error details

```
TypeError: page.geolocation is not a function
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { faker } from "@faker-js/faker";
  3  | test('in a website',async(page)=>{
  4  |     const name =faker.person.fullName()
  5  |     const email =faker.internet.email()
  6  |    // const address = faker.address.address()
  7  |     const paddress=faker.location.city()
  8  |     const caddress= faker.location.streetAddress()
  9  |     console.log("name :" ,name)
  10 |      console.log("Email :" ,email)
  11 |       console.log("permanant address :" ,paddress)
  12 |        console.log("current address:" ,caddress)
> 13 |        await page.geolocation('https://demoqa.com/text-box')
     |                   ^ TypeError: page.geolocation is not a function
  14 |        await page.fill('#userName',name)
  15 |        await page.fill('userEmail',email)
  16 |        await page.fill('#currentAddress',caddress)
  17 |        await page.fill('#permanentAddress',paddress)
  18 |         // Submit (scroll first, because ads can overlap the button)
  19 |   await page.locator('#submit').scrollIntoViewIfNeeded();
  20 |   await page.locator('#submit').click();
  21 |   const output = page.locator('#output')
  22 |   await expect(output.locator('#name')).toContainText(name)
  23 |   await expect(output.locator('#email')).toContainText(email)
  24 |   await expect(output.locator('#caddress')).toContainText(caddress)
  25 |   await expect(output.locator('#paddress')).toContainText(paddress)
  26 | 
  27 | 
  28 | 
  29 | })
```
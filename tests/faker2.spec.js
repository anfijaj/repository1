import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
test('in a website',async({page})=>{
    const name =faker.person.fullName()
    const email =faker.internet.email()
   // const address = faker.address.address()
    const paddress=faker.location.city()
    const caddress= faker.location.streetAddress()
    console.log("name :" ,name)
     console.log("Email :" ,email)
      console.log("permanant address :" ,paddress)
       console.log("current address:" ,caddress)
          await page.goto('https://demoqa.com/text-box');
       await page.fill('#userName',name)
       await page.fill('#userEmail',email)
       await page.fill('#currentAddress',caddress)
       await page.fill('#permanentAddress',paddress)
        // Submit (scroll first, because ads can overlap the button)
  await page.locator('#submit').scrollIntoViewIfNeeded();
  await page.locator('#submit').click();
  const output = page.locator('#output')
  await expect(output.locator('#name')).toContainText(name)
  await expect(output.locator('#email')).toContainText(email)
  await expect(output.locator('#currentAddress')).toContainText(caddress)
  await expect(output.locator('#permanentAddress')).toContainText(paddress)

})
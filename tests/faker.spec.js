import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
test('generate a random user data',async()=>{

    const name =faker.person.fullName()
    const email = faker.internet.email()
    const city =faker.location.city()
    console.log("name :",name)
     console.log("Email :",email)
      console.log("City :",city)
      expect(name).toBeTruthy()
      expect(email).toContain("@")

})
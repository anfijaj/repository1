# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postApiDynamic.spec.js >> Dynamic
- Location: tests\postApiDynamic.spec.js:4:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test')
  2  | const {faker, fi}=require("@faker-js/faker")
  3  | import {DateTime} from "luxon"
  4  | test('Dynamic',async({request})=>{
  5  | 
  6  |     const firstname=faker.person.firstName()
  7  |     const lastname=faker.person.lastName()
  8  |     const totalprice=faker.number.int.apply({min:100,max:1000})
  9  |     const checkindate=DateTime.now().toFormat('yyyy-mm-dd')
  10 |     const checkoutdate=DateTime.now().plus({days:5}).toFormat('yyyy-mm-dd')
  11 |     const bookingApiRequestBody={
  12 |         "firstName": firstname,
  13 |         "lastName" :lastname,
  14 |         "totalprice" : totalprice,
  15 |         "depositpaid": true,
  16 |         "bookingdates": {
  17 |         "checkindate" :checkindate,
  18 |         "checkoutdate" : checkoutdate,
  19 |     },
  20 |         additionalneeds: "breakfast"
  21 | 
  22 |     }
  23 |     const postApiResponse = await request.post('/booking',
  24 |     {
  25 |         data : bookingApiRequestBody
  26 |     })
> 27 | expect (postApiResponse.ok()).toBeTruthy()
     |                               ^ Error: expect(received).toBeTruthy()
  28 | expect(postApiResponse.status()).toBe(200)
  29 | const apiResponseBody=await postApiResponse.json()
  30 | console.log("Post Api Response code :",apiResponseBody)
  31 | 
  32 | 
  33 |     
  34 | expect(apiResponseBody.booking).toHaveProperty('lastName',lastname)
  35 | expect(apiResponseBody.booking).toHaveProperty('totalprice',totalprice)
  36 | expect(apiResponseBody.booking).toHaveProperty('depositpaid',true)
  37 | expect(apiResponseBody.booking.bookingdates).toHaveProperty('checkindate',checkindate)
  38 | expect(apiResponseBody.booking.bookingdates).toHaveProperty('checkoutdate',checkoutdate)
  39 | 
  40 | })
  41 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: post_api_rqst01.spec.js >> Create Post API
- Location: tests\post_api_rqst01.spec.js:3:1

# Error details

```
TypeError: expect(...).OK is not a function
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test')
  2  | 
  3  | test('Create Post API', async({request}) => {
  4  | 
  5  |     const postApiResponse = await request.post("/booking",{
  6  | 
  7  |         data:{
  8  |         "firstname": "jifna",
  9  |         "lastname": "aj",
  10 |         "totalprice": 1523,
  11 |         "depositpaid": true,
  12 |         "bookingdates": {
  13 |             "checkin": "2018-01-01",
  14 |             "checkout": "2019-01-01"
  15 |         },
  16 |         "additionalneeds": "super bowls"
  17 |         }
  18 |     })
  19 | 
  20 |     const postResponseCode = await postApiResponse.json();
> 21 |     await expect(postApiResponse).OK().toBeTruthy()
     |                                   ^ TypeError: expect(...).OK is not a function
  22 |     await expect(postApiResponse).status().toBe(200)
  23 |     console.log(postResponseCode);
  24 | })
```
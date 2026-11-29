const {test, expect} = require('@playwright/test')
const bookingApiRequestBody = require('../TestData/postRqstStatic.json');

test('Static JSON', async({request}) => {

    const postApiResponse = await request.post("/booking",{

        data: bookingApiRequestBody,
    })

    const postResponseCode = await postApiResponse.json();

    expect(postApiResponse.ok()).toBeTruthy();
    expect(postApiResponse.status()).toBe(200)
    console.log(postResponseCode);

    expect(postResponseCode.booking).toHaveProperty("firstname","rehan");
    expect(postResponseCode.booking).toHaveProperty("lastname","thaju");

    

})
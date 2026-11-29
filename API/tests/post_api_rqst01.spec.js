const {test, expect} = require('@playwright/test')

test('Create Post API', async({request}) => {

    const postApiResponse = await request.post("/booking",{

        data:{
        "firstname": "jifna",
        "lastname": "aj",
        "totalprice": 1523,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "super bowls"
        }
    })

    const postResponseCode = await postApiResponse.json();
    expect(postApiResponse.ok()).toBeTruthy()
    expect(postApiResponse.status()).toBe(200)
    console.log(postResponseCode);

    expect(postResponseCode.booking).toHaveProperty("firstname","jifna")
    expect(postResponseCode.booking).toHaveProperty("lastname","aj")
    
})
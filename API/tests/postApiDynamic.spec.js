const {test, expect} = require('@playwright/test');
import { faker } from "@faker-js/faker";
import {DateTime} from "luxon";

test('Dynamic JSON', async({request}) => {
    const FirstName = faker.person.firstName();
    const LastName = faker.person.lastName();
    const TotalPrice = faker.number.int({min:100, max:10000});
    const checkInDate = DateTime.now().toFormat("yyyy-MM-dd");
    const checkOutDate = DateTime.now().plus({days: 1}).toFormat("yyyy-MM-dd");

    const bookingApiRequestBody = {
        "firstname": FirstName,
        "lastname": LastName,
        "totalprice": TotalPrice,
        "depositpaid": true,
        "bookingdates": {
            "checkin": checkInDate,
            "checkout": checkOutDate
        },
        "additionalneeds": "breakfast"
    };

    const postApiResponse = await request.post("/booking", {
        data: bookingApiRequestBody,
    });

    expect(postApiResponse.ok()).toBeTruthy();
    expect(postApiResponse.status()).toBe(200);

    const postResponseCode = await postApiResponse.json();
    console.log(postResponseCode);

    expect(postResponseCode.booking).toHaveProperty("firstname", FirstName);
    expect(postResponseCode.booking).toHaveProperty("lastname", LastName);
    expect(postResponseCode.booking).toHaveProperty("totalprice", TotalPrice);
    expect(postResponseCode.booking).toHaveProperty("depositpaid", true);
    expect(postResponseCode.booking.bookingdates).toHaveProperty("checkin", checkInDate);
    expect(postResponseCode.booking.bookingdates).toHaveProperty("checkout", checkOutDate);

})
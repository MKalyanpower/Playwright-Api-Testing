const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('Create post api request using dynamic request body', async ({ request }) => {

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalprice = faker.number.int(1000);

    const checkindate = DateTime.now().toFormat('yyyy-MM-dd');
    const checkoutdate = DateTime.now().plus({ days: 5 }).toFormat('yyyy-MM-dd');

    const postApiResponse = await request.post(`/booking`, {
        data: {
            firstname: firstName,
            lastname: lastName,
            totalprice: totalprice,
            depositpaid: true,
            bookingdates: {
                checkin: checkindate,
                checkout: checkoutdate
            },
            additionalneeds: "super bowls"
        }
    });

    expect(postApiResponse.status()).toBe(200);
    expect(postApiResponse.ok()).toBeTruthy();

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);

    expect(postApiResponseBody.booking).toHaveProperty("firstname", firstName);
    expect(postApiResponseBody.booking).toHaveProperty("lastname", lastName);

    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", checkindate);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", checkoutdate);
});
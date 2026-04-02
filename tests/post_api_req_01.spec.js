const { test, expect } = require('@playwright/test');

test('Create post api request', async ({ request }) => {
    // Create POST API request
    const postApiResponse = await request.post(`/booking`, {
        data: {
            "firstname": "testers talk playwright",
            "lastname": "testers talk api testing",
            "totalprice": 1000,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "super bowls"
        }
    });

    // Await the JSON response

    // Validate status code
    expect(postApiResponse.status()).toBe(200); // or whatever success code your API returns
    expect(postApiResponse.ok()).toBeTruthy();

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);


    //validate json api response
    expect(postApiResponseBody.booking).toHaveProperty("firstname","testers talk playwright");
    expect(postApiResponseBody.booking).toHaveProperty("lastname", "testers talk api testing");


    //validate nested json object
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", "2018-01-01");
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01");
});



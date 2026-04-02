const { test, expect } = require('@playwright/test');
const bookingApiRequestBody=require('../test-data/post_req_body.json');
test(`Create post api request using static json file ${bookingApiRequestBody}`, async ({ request }) => {
    // Create POST API request
    const postApiResponse = await request.post(`/booking`, {
        data: bookingApiRequestBody
    });

    // Await the JSON response

    // Validate status code
     expect(postApiResponse.ok()).toBeTruthy();
    expect(postApiResponse.status()).toBe(200); // or whatever success code your API returns
   

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);


    //validate json api response
    expect(postApiResponseBody.booking).toHaveProperty("firstname","testers talk playwright");
    expect(postApiResponseBody.booking).toHaveProperty("lastname", "testers talk api testing");


    //validate nested json object
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", "2018-01-01");
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01");
});



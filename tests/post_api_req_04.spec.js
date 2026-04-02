const { test, expect } = require('@playwright/test');
import{stringFormat} from '../utils/common';//accepting original string & list of arguments
//original string/original api req body 
const bookingApiRequestBody=require('../test-data/post_dynamic_req_body.json');

test('Create post api request using dyanamic json file', async ({ request }) => {
    const dynamicRequestBody=stringFormat(JSON.stringify(bookingApiRequestBody),"Testers talk cypress","Testers talk javascript","Apple")
   console.log(dynamicRequestBody);
    // Create POST API request
    const postApiResponse = await request.post(`/booking`, {
        data:JSON.parse(dynamicRequestBody)

    })

    // Await the JSON response

    // Validate status code
     expect(postApiResponse.ok()).toBeTruthy();
    expect(postApiResponse.status()).toBe(200); // or whatever success code your API returns
   

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);


    //validate json api response
    expect(postApiResponseBody.booking).toHaveProperty("firstname","Testers talk cypress");
    expect(postApiResponseBody.booking).toHaveProperty("lastname", "Testers talk javascript");


    //validate nested json object
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", "2018-01-01");
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", "2019-01-01");
});



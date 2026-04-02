//======================utils/jsonFormatter.js===========================
const fs = require('fs');
const { stringFormat } = require('./common');

const getFormattedJson = (filePath, ...args) => {
    // Step 1: Read JSON file
    const jsonData = require(filePath);

    // Step 2: Convert to string
    let jsonString = JSON.stringify(jsonData);

    // Step 3: Replace placeholders
    jsonString = stringFormat(jsonString, ...args);

    // Step 4: Convert back to JSON object
    return JSON.parse(jsonString);
};

module.exports = { getFormattedJson };

//===================================Use in Your Test (Clean & Professional)=======================
const { test, expect } = require('@playwright/test');
const { getFormattedJson } = require('../utils/jsonFormatter');

test('Create post api request using dynamic json file', async ({ request }) => {

    const requestBody = getFormattedJson(
        '../test-data/post_dynamic_req_body.json',
        "Testers talk cypress",
        "Testers talk javascript",
        "Apple"
    );

    console.log(requestBody);

    const postApiResponse = await request.post('/booking', {
        data: requestBody
    });

    expect(postApiResponse.ok()).toBeTruthy();
    expect(postApiResponse.status()).toBe(200);

    const responseBody = await postApiResponse.json();

    expect(responseBody.booking.firstname).toBe("Testers talk cypress");
    expect(responseBody.booking.lastname).toBe("Testers talk javascript");
});


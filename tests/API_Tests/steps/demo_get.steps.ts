import { expect, APIResponse, request } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();
import { apiContextStore } from '../utils/apicontextStore';

let response: APIResponse;
let actStatuscode: number = 200;
//setDefaultTimeout(60 * 1000);

Given('I send a GET request to {string}', async ({}, uri) => {
  // Step: Given I send a GET request to "https://jsonplaceholder.typicode.com/posts/1"
  // From: tests\API_Tests\feature\demo_get.feature:4:5
  const apiContext = await request.newContext();
  response = await apiContext.get(uri);
  apiContextStore.setResponse(response);
});

Then('the response status should be {string}', async ({}, Statuscode) => {
  // Step: Then the response status should be 200
  // From: tests\API_Tests\feature\demo_get.feature:5:5

  const expStatusCode = Number(Statuscode);
  //const actualStatusCode = response.status();
  await expect(await apiContextStore.getResponse().status()).toBe(
    expStatusCode
  );
});

Then('the response body should contain {string}', async ({}, userId) => {
  // Step: And the response body should contain "userId"
  // From: tests\API_Tests\feature\demo_get.feature:6:5
  const responseBody = await response.text();
  console.log('Response Body: ' + responseBody);
  expect(responseBody).toContain(userId);
});

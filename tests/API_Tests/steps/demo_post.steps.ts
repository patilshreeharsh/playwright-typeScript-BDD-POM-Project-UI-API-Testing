import { createBdd } from 'playwright-bdd';
import { expect, APIResponse, request } from '@playwright/test';
import { apiContextStore } from '../utils/apicontextStore';
const { Given, When, Then } = createBdd();

let response: APIResponse;
let uri: string = 'https://fakestoreapi.in/api';
let apiContext;
Given('post uri {string} should be available', async ({}, ext) => {
  // Step: Given post uri "/products" should be available
  // From: tests\API_Tests\feature\demo_post.feature:5:5
  uri += ext;
  apiContext = await request.newContext();
});

When(
  'I send a POST request with the following valid data',
  async ({}, body: string) => {
    // Step: When I send a POST request with the following valid data
    // From: tests\API_Tests\feature\demo_post.feature:6:5

    response = await apiContext.post(uri, {
      data: JSON.parse(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    apiContextStore.setResponse(response);
  }
);

Then(
  'Inside the response body {string} should be {string}',
  async ({}, status: string, succ: string) => {
    // Step: And Inside the response body "Status" should be "SUCCESS"
    // From: tests\API_Tests\feature\demo_post.feature:11:5
    const responseBody = await response.json();
    await expect(responseBody.status).toBe(succ);
  }
);

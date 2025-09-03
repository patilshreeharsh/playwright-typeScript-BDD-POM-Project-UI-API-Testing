import { expect, Page } from '@playwright/test';

import { createBdd } from 'playwright-bdd';

import { test } from '../fixture/fixture';

const { Given, When, Then } = createBdd(test);

Given('I nevigate to {string}', async ({ loginPage }, url) => {
  // await page.goto(url);
  // await page.pause();   // => starts debugger
  await loginPage.navigateToUrl(url);
  console.log('I nevigate to url');
});

Given('I click on {string} link', async ({ loginPage }, account) => {
  // await page.getByRole('button', { name: 'My account' }).click();
  await loginPage.clickOnMyAccount();
  console.log('I click on My account link');
});

Given('I enter email as {string}', async ({ loginPage }, email) => {
  // await page.getByPlaceholder('E-Mail Address').fill(email);
  await loginPage.enterEmail(email);
  console.log('I enter email as' + email);
});

Given('I enter password as {string}', async ({ loginPage }, pass) => {
  //await page.getByPlaceholder('Password').fill(pass);
  await loginPage.enterPassword(pass);
  console.log('I enter password as');
});

When('I click on {string} button', async ({ loginPage }) => {
  // page.locator("input[value='Login']").click();
  await loginPage.submitForm();
  console.log('I click on Login button');
});

Then('I shoud verify url contains {string}', async ({ page }, text) => {
  await expect(page).toHaveURL(new RegExp(text));
  console.log('I shoud verify url contains' + text);
});

Then('I should see a warning message saying {string}', async () => {
  console.log('I should see a warning message saying');
});

Then('I should verify url contains {string}', async () => {
  console.log('I should verify url contains');
});

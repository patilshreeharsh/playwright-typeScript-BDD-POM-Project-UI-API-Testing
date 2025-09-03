// Generated from: tests\API_Tests\feature\demo_post.feature
import { test } from 'playwright-bdd';

test.describe('Verify valid post request', () => {
  test('Post request to add product', async ({ Given, When, Then, And }) => {
    await Given('post uri "/products" should be available');
    await When('I send a POST request with the following valid data', {
      docString: {
        content:
          '{"title":"Apple Vision Pro","brand":"Apple","model":"Apple vision pro First Gen","color":"Black","category":"appliances"}',
      },
    });
    await Then('the response status should be "200"');
    await And('Inside the response body "Status" should be "SUCCESS"');
  });
});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [
    ({}, use) => use('tests\\API_Tests\\feature\\demo_post.feature'),
    { scope: 'test', box: true },
  ],
  $bddFileData: [({}, use) => use(bddFileData), { scope: 'test', box: true }],
});

const bddFileData = [
  // bdd-data-start
  {
    pwTestLine: 6,
    pickleLine: 4,
    tags: [],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 5,
        keywordType: 'Context',
        textWithKeyword: 'Given post uri "/products" should be available',
        stepMatchArguments: [
          {
            group: {
              start: 9,
              value: '"/products"',
              children: [
                { start: 10, value: '/products', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 8,
        gherkinStepLine: 6,
        keywordType: 'Action',
        textWithKeyword:
          'When I send a POST request with the following valid data',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 9,
        gherkinStepLine: 10,
        keywordType: 'Outcome',
        textWithKeyword: 'Then the response status should be "200"',
        stepMatchArguments: [
          {
            group: {
              start: 30,
              value: '"200"',
              children: [
                { start: 31, value: '200', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 10,
        gherkinStepLine: 11,
        keywordType: 'Outcome',
        textWithKeyword:
          'And Inside the response body "Status" should be "SUCCESS"',
        stepMatchArguments: [
          {
            group: {
              start: 25,
              value: '"Status"',
              children: [
                { start: 26, value: 'Status', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 44,
              value: '"SUCCESS"',
              children: [
                { start: 45, value: 'SUCCESS', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
]; // bdd-data-end

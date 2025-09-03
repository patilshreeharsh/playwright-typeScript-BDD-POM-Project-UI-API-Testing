// Generated from: tests\API_Tests\feature\demo_get.feature
import { test } from 'playwright-bdd';

test.describe('Example API testing', () => {
  test('GET request to JSONPlaceholder', async ({ Given, Then, And }) => {
    await Given(
      'I send a GET request to "https://jsonplaceholder.typicode.com/posts/1"'
    );
    await Then('the response status should be "200"');
    await And('the response body should contain "userId"');
  });
});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [
    ({}, use) => use('tests\\API_Tests\\feature\\demo_get.feature'),
    { scope: 'test', box: true },
  ],
  $bddFileData: [({}, use) => use(bddFileData), { scope: 'test', box: true }],
});

const bddFileData = [
  // bdd-data-start
  {
    pwTestLine: 6,
    pickleLine: 3,
    tags: [],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 4,
        keywordType: 'Context',
        textWithKeyword:
          'Given I send a GET request to "https://jsonplaceholder.typicode.com/posts/1"',
        stepMatchArguments: [
          {
            group: {
              start: 24,
              value: '"https://jsonplaceholder.typicode.com/posts/1"',
              children: [
                {
                  start: 25,
                  value: 'https://jsonplaceholder.typicode.com/posts/1',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 8,
        gherkinStepLine: 5,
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
        pwStepLine: 9,
        gherkinStepLine: 6,
        keywordType: 'Outcome',
        textWithKeyword: 'And the response body should contain "userId"',
        stepMatchArguments: [
          {
            group: {
              start: 33,
              value: '"userId"',
              children: [
                { start: 34, value: 'userId', children: [{ children: [] }] },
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

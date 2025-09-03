// Generated from: tests\UI_Tests\feature\login.feature
import { test } from '../../../../tests/UI_Tests/fixture/fixture.ts';

test.describe('Verify Login Functionality', () => {
  test(
    'User is able to Login with valid credentials',
    { tag: ['@login'] },
    async ({ Given, When, Then, And, loginPage, page }) => {
      await Given(
        'I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        null,
        { loginPage }
      );
      await And('I click on "My Account" link', null, { loginPage });
      await And('I click on "Login" link', null, { loginPage });
      await And('I enter email as "patilshreeharsh@gmail.com"', null, {
        loginPage,
      });
      await And('I enter password as "pass@123"', null, { loginPage });
      await When('I click on "Login" button', null, { loginPage });
      await Then('I shoud verify url contains "route=account/account"', null, {
        page,
      });
    }
  );

  test.describe('user is not able to login with invalid credentials eg. "<email>" and "<password>"', () => {
    test(
      'user is not able to login with invalid credentials eg. "daarewrwer@mail.com" and "pass@123"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, loginPage }) => {
        await Given(
          'I nevigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { loginPage }
        );
        await And('I click on "My Account" link', null, { loginPage });
        await And('I click on "Login" link', null, { loginPage });
        await And('I enter email as "daarewrwer@mail.com"', null, {
          loginPage,
        });
        await And('I enter password as "pass@123"', null, { loginPage });
        await When('I click on "Login" button', null, { loginPage });
        await Then(
          'I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."'
        );
        await And('I should verify url contains "route=account/login"');
      }
    );

    test(
      'user is not able to login with invalid credentials eg. "fwefertret@mail.com" and "sdf@12345"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, loginPage }) => {
        await Given(
          'I nevigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { loginPage }
        );
        await And('I click on "My Account" link', null, { loginPage });
        await And('I click on "Login" link', null, { loginPage });
        await And('I enter email as "fwefertret@mail.com"', null, {
          loginPage,
        });
        await And('I enter password as "sdf@12345"', null, { loginPage });
        await When('I click on "Login" button', null, { loginPage });
        await Then(
          'I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."'
        );
        await And('I should verify url contains "route=account/login"');
      }
    );

    test(
      'user is not able to login with invalid credentials eg. "fdsfgseye@mail.com" and "12345"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, loginPage }) => {
        await Given(
          'I nevigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { loginPage }
        );
        await And('I click on "My Account" link', null, { loginPage });
        await And('I click on "Login" link', null, { loginPage });
        await And('I enter email as "fdsfgseye@mail.com"', null, { loginPage });
        await And('I enter password as "12345"', null, { loginPage });
        await When('I click on "Login" button', null, { loginPage });
        await Then(
          'I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."'
        );
        await And('I should verify url contains "route=account/login"');
      }
    );

    test(
      'user is not able to login with invalid credentials eg. "qweqrqewrqewr@mail.com" and "pass@123"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, loginPage }) => {
        await Given(
          'I nevigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { loginPage }
        );
        await And('I click on "My Account" link', null, { loginPage });
        await And('I click on "Login" link', null, { loginPage });
        await And('I enter email as "qweqrqewrqewr@mail.com"', null, {
          loginPage,
        });
        await And('I enter password as "pass@123"', null, { loginPage });
        await When('I click on "Login" button', null, { loginPage });
        await Then(
          'I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."'
        );
        await And('I should verify url contains "route=account/login"');
      }
    );
  });
});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [
    ({}, use) => use('tests\\UI_Tests\\feature\\login.feature'),
    { scope: 'test', box: true },
  ],
  $bddFileData: [({}, use) => use(bddFileData), { scope: 'test', box: true }],
});

const bddFileData = [
  // bdd-data-start
  {
    pwTestLine: 6,
    pickleLine: 5,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 6,
        keywordType: 'Context',
        textWithKeyword:
          'Given I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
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
        gherkinStepLine: 7,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "My Account" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"My Account"',
              children: [
                {
                  start: 12,
                  value: 'My Account',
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
        pwStepLine: 9,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "Login" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 10,
        gherkinStepLine: 9,
        keywordType: 'Context',
        textWithKeyword: 'And I enter email as "patilshreeharsh@gmail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"patilshreeharsh@gmail.com"',
              children: [
                {
                  start: 18,
                  value: 'patilshreeharsh@gmail.com',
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
        pwStepLine: 11,
        gherkinStepLine: 10,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password as "pass@123"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"pass@123"',
              children: [
                { start: 21, value: 'pass@123', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 12,
        gherkinStepLine: 11,
        keywordType: 'Action',
        textWithKeyword: 'When I click on "Login" button',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 13,
        gherkinStepLine: 12,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I shoud verify url contains "route=account/account"',
        stepMatchArguments: [
          {
            group: {
              start: 28,
              value: '"route=account/account"',
              children: [
                {
                  start: 29,
                  value: 'route=account/account',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 18,
    pickleLine: 26,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 19,
        gherkinStepLine: 16,
        keywordType: 'Context',
        textWithKeyword:
          'Given I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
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
        pwStepLine: 20,
        gherkinStepLine: 17,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "My Account" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"My Account"',
              children: [
                {
                  start: 12,
                  value: 'My Account',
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
        pwStepLine: 21,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "Login" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 22,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I enter email as "daarewrwer@mail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"daarewrwer@mail.com"',
              children: [
                {
                  start: 18,
                  value: 'daarewrwer@mail.com',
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
        pwStepLine: 23,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password as "pass@123"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"pass@123"',
              children: [
                { start: 21, value: 'pass@123', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 24,
        gherkinStepLine: 21,
        keywordType: 'Action',
        textWithKeyword: 'When I click on "Login" button',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 25,
        gherkinStepLine: 22,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 38,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 39,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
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
        pwStepLine: 26,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'And I should verify url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"route=account/login"',
              children: [
                {
                  start: 30,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 29,
    pickleLine: 27,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 30,
        gherkinStepLine: 16,
        keywordType: 'Context',
        textWithKeyword:
          'Given I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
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
        pwStepLine: 31,
        gherkinStepLine: 17,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "My Account" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"My Account"',
              children: [
                {
                  start: 12,
                  value: 'My Account',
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
        pwStepLine: 32,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "Login" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 33,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I enter email as "fwefertret@mail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"fwefertret@mail.com"',
              children: [
                {
                  start: 18,
                  value: 'fwefertret@mail.com',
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
        pwStepLine: 34,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password as "sdf@12345"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"sdf@12345"',
              children: [
                { start: 21, value: 'sdf@12345', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 35,
        gherkinStepLine: 21,
        keywordType: 'Action',
        textWithKeyword: 'When I click on "Login" button',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 36,
        gherkinStepLine: 22,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 38,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 39,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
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
        pwStepLine: 37,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'And I should verify url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"route=account/login"',
              children: [
                {
                  start: 30,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 40,
    pickleLine: 28,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 41,
        gherkinStepLine: 16,
        keywordType: 'Context',
        textWithKeyword:
          'Given I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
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
        pwStepLine: 42,
        gherkinStepLine: 17,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "My Account" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"My Account"',
              children: [
                {
                  start: 12,
                  value: 'My Account',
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
        pwStepLine: 43,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "Login" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 44,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I enter email as "fdsfgseye@mail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"fdsfgseye@mail.com"',
              children: [
                {
                  start: 18,
                  value: 'fdsfgseye@mail.com',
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
        pwStepLine: 45,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password as "12345"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"12345"',
              children: [
                { start: 21, value: '12345', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 46,
        gherkinStepLine: 21,
        keywordType: 'Action',
        textWithKeyword: 'When I click on "Login" button',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 47,
        gherkinStepLine: 22,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 38,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 39,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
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
        pwStepLine: 48,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'And I should verify url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"route=account/login"',
              children: [
                {
                  start: 30,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 51,
    pickleLine: 29,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 52,
        gherkinStepLine: 16,
        keywordType: 'Context',
        textWithKeyword:
          'Given I nevigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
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
        pwStepLine: 53,
        gherkinStepLine: 17,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "My Account" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"My Account"',
              children: [
                {
                  start: 12,
                  value: 'My Account',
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
        pwStepLine: 54,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword: 'And I click on "Login" link',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 55,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I enter email as "qweqrqewrqewr@mail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"qweqrqewrqewr@mail.com"',
              children: [
                {
                  start: 18,
                  value: 'qweqrqewrqewr@mail.com',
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
        pwStepLine: 56,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password as "pass@123"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"pass@123"',
              children: [
                { start: 21, value: 'pass@123', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 57,
        gherkinStepLine: 21,
        keywordType: 'Action',
        textWithKeyword: 'When I click on "Login" button',
        stepMatchArguments: [
          {
            group: {
              start: 11,
              value: '"Login"',
              children: [
                { start: 12, value: 'Login', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 58,
        gherkinStepLine: 22,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 38,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 39,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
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
        pwStepLine: 59,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'And I should verify url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"route=account/login"',
              children: [
                {
                  start: 30,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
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

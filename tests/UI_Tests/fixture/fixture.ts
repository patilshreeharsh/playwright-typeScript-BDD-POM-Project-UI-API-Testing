import { test as base } from 'playwright-bdd';
import { LoginPage } from '../page/LoginPage';
import * as Pages from '../page/index';
import { Page } from '@playwright/test';

type mixture = {
  loginPage: Pages.LoginPage;
};

// export const test=base.extend<mixture>({
//     loginPage:async({page},use)=>{
//         // Initialize LoginPage
//         //way1
//             //const loginPage=new LoginPage(page);
//             //await use(loginPage);
//         //way2
//         await use (new Pages.LoginPage(page));
//     }
//     });

// Generic fixture creator
const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>
  ) =>
    use(new PageClass(page));

export const test = base.extend<mixture>({
  loginPage: createTestFunction(Pages.LoginPage),
  // You can add more page objects here as needed
  // anotherPage: createTestFunction(Pages.AnotherPage),
  //so using createTestFunction we can create multiple page object in fixture file
});

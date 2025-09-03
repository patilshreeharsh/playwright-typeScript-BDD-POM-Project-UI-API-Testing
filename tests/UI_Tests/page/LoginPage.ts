import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly MyAccountBtn: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.MyAccountBtn = page.getByRole('button', { name: 'My account' });
    this.emailField = page.getByPlaceholder('E-Mail Address');
    this.passwordField = page.getByPlaceholder('Password');
    this.loginBtn = page.locator("input[value='Login']");
  }

  async navigateToUrl(url: string) {
    await this.page.goto(url);
  }
  async clickOnMyAccount() {
    await this.MyAccountBtn.click();
  }

  async enterEmail(email: string) {
    await this.emailField.fill(email);
  }
  async enterPassword(pass: string) {
    await this.passwordField.fill(pass);
  }

  async submitForm() {
    await this.loginBtn.click();
  }
}

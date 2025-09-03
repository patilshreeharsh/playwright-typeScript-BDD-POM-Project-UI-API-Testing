import { Page } from '@playwright/test';
//import { defineBddConfig } from "playwright-bdd";
//import { LoginPage } from "./LoginPage";

export class BasePage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
}

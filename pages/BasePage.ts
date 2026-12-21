import { Page } from '@playwright/test';

export abstract class BasePage {
  abstract readonly path: string;                  // each page says its own URL path

  constructor(protected readonly page: Page) {}    // parameter property (Day 4)

  async open() {
    await this.page.goto(this.path);
  }
}
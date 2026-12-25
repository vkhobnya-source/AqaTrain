import { expect, type Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected async openPath(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async expectUrlContains(fragment: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(fragment);
  }
}

export { expect };

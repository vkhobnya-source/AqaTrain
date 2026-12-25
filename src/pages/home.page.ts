import { BasePage, expect } from './base.page';
import { HeaderComponent } from './components/header.component';

export class HomePage extends BasePage {
  readonly header = new HeaderComponent(this.page);

  readonly logo = this.page.locator('#header .logo img');
  readonly slider = this.page.locator('#slider-carousel');

  async open(): Promise<void> {
    await this.openPath('/');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle('Automation Exercise');
    await expect(this.logo).toBeVisible();
    await expect(this.slider).toBeVisible();
    await expect(this.header.signupLoginLink).toBeVisible();
  }
}

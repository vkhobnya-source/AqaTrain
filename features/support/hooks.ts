import { After, Before, Status } from '@cucumber/cucumber';
import type { CustomWorld } from './world';

/**
 * В Playwright Test запуск/остановка браузера, скриншоты и метаданные Allure
 * настраиваются фикстурами и декораторами. В Cucumber всё это делается вручную
 * в Before/After-хуках.
 */
Before(async function (this: CustomWorld) {
  await this.init();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    try {
      await this.attach(await this.page.screenshot(), 'image/png');
    } catch {
      // Страница могла быть уже закрыта — не маскируем исходную ошибку теста.
    }
  }

  await this.close();
});

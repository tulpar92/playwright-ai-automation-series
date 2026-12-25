import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright ayarları: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Test dosyalarını paralel koştur */
  fullyParallel: true,
  /* CI'da unutulmuş test.only varsa koşumu başarısız say */
  forbidOnly: !!process.env.CI,
  /* Yalnızca CI'da yeniden dene */
  retries: process.env.CI ? 2 : 0,
  /* CI'da testleri tek işçiyle sırayla koştur */
  workers: process.env.CI ? 1 : undefined,
  /* HTML raporu üret; yerelde otomatik açma */
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    /* Testlerde page.goto('/') bu adrese gider */
    baseURL: 'https://automationexercise.com',
    /* İlk yeniden denemede trace topla */
    trace: 'on-first-retry',
    /* Başarısız testin ekran görüntüsünü sakla */
    screenshot: 'only-on-failure',
  },

  /* Başlangıçta yalnızca Chromium; diğer tarayıcıları ilerleyen makalelerde ekleyeceğiz */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

import { defineConfig } from '@playwright/test';

export default defineConfig({
reporter: [['html', { open: 'never' }]], // <-- ini kuncinya
  use: {
    headless: false, // false jika ingin melihat browser
    viewport: { width: 1280, height: 720 },
    screenshot: 'on',
    video: 'retain-on-failure',
  },
});
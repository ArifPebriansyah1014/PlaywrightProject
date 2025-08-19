import { test, expect, Page } from '@playwright/test';
import * as XLSX from 'xlsx';
import * as path from 'path';

type LoginData = {
  username: string;
  password: string;
  success: boolean;
};

const filePath = path.resolve(__dirname, '../data/login.xlsx');
const workbook = XLSX.readFile(filePath);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const loginData: LoginData[] = XLSX.utils.sheet_to_json(sheet).map((row: any) => ({
  ...row,
  success: row.success === true || row.success === 'TRUE' || row.success === 1,
}));

// Jalankan test per baris
for (const { username, password, success } of loginData) {
  test(`Login test for ${username}`, async ({ page }: { page: Page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('[data-test="username"]', username);
    await page.fill('[data-test="password"]', password);
    await page.click('[data-test="login-button"]');

    if (success) {
      await expect(page).toHaveURL(/inventory/);
    } else {
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }
  });
}

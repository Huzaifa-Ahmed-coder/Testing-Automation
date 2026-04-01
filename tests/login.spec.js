import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import { LoginPage } from '../Pages/LoginPage';

test.describe('Login functionality', () => {

    // Positive,Valid login with correct credentials
    loginData.ValidUsers.forEach((user, index) => {
        test(`TC01 Valid Login ${index + 1}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.goTo();
            await expect(page).toHaveTitle(/Adactin\.com/i);
            await expect(loginPage.loginBtn).toBeEnabled();
            await loginPage.login(user.username, user.password);
            await expect(page).toHaveURL(/.*SearchHotel\.php/);
            await expect(page.locator('#Submit')).toBeVisible();
        });
    });

    // Negative,Invalid login with wrong credentials
    loginData.InvalidUsers.forEach((user, index) => {
        test(`TCN01 Invalid Login ${index + 1}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.goTo();
            await expect(page).toHaveTitle(/Adactin\.com/i);
            await loginPage.login(user.username, user.password);
            const errorLocator = page.locator('.auth_error b');
            await expect(errorLocator).toContainText(/Invalid Login details or Your Password might have expired/i);
            await expect(page).not.toHaveURL(/.*SearchHotel\.php/);
        });
    });

});
import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import { LoginPage } from '../Pages/LoginPage';

test.describe('Logout functionality', () => {

    // Positive,Logout after successful login
    test('TCP05 Successful Logout', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const user = loginData.ValidUsers[0];
        await loginPage.goTo();
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await expect(loginPage.loginBtn).toBeEnabled();
        await loginPage.login(user.username, user.password);
        await expect(page).toHaveURL(/.*SearchHotel\.php/);
        await expect(page.locator('a[href="Logout.php"]')).toBeVisible();
        await page.click('a[href="Logout.php"]');
        await expect(page).toHaveURL(/.*Logout\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
        const reloginLink = page.locator('a[href="index.php"]');
        await expect(reloginLink).toContainText('Click here to login again');
        await page.click('a[href="index.php"]');
        await expect(page.locator('#login')).toBeVisible();
    });

    // Negative,Access protected page without login session
    test('TCN05 Logout without login', async ({ page }) => {
        await page.goto('http://adactinhotelapp.com/Logout.php');
        await page.goto('http://adactinhotelapp.com/SearchHotel.php');
        await expect(page).toHaveURL(/.*index\.php/);
        await expect(page.locator('#login')).toBeVisible();
        await expect(page).toHaveTitle(/Adactin\.com/i);
    });

});

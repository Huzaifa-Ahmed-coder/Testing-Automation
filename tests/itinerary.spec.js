import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import { LoginPage } from '../Pages/LoginPage';

test.describe('Itinerary functionality', () => {

    // Positive,Open booked itinerary page after login
    test('TCP06 Access Itinerary Page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const user = loginData.ValidUsers[0];
        await loginPage.goTo();
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await loginPage.login(user.username, user.password);
        await page.click('text=Booked Itinerary');
        await expect(page).toHaveURL(/.*BookedItinerary\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await expect(page.locator('.login_title')).toHaveText(/Booked Itinerary/);
    });

});

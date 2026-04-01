import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import searchData from '../testdata/searchData.json';
import { LoginPage } from '../Pages/LoginPage';
import { SearchPage } from '../Pages/SearchPage';
import { SearchHotelPage } from '../Pages/SearchHotelPage';

test.describe('Select Hotel functionality', () => {

    test.beforeEach(async ({ page }) => {
        const user = loginData.ValidUsers[0];
        const loginPage = new LoginPage(page);
        const searchPage = new SearchPage(page);

        await loginPage.goTo();
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await loginPage.login(user.username, user.password);
        
        const data = searchData.ValidSearch[0];
        await searchPage.searchHotel(data);
        await expect(page).toHaveURL(/.*SelectHotel\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
    });

    // Positive,Select hotel and continue to booking page
    test('TCP03 Successful Hotel Selection', async ({ page }) => {
        const searchHotelPage = new SearchHotelPage(page);
        await expect(searchHotelPage.radioBtn).toBeVisible();
        await expect(searchHotelPage.continueBtn).toBeEnabled();
        await searchHotelPage.selectAndContinue();
        await expect(page).toHaveURL(/.*BookHotel\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await expect(page.locator('#book_now')).toBeVisible();
    });

});

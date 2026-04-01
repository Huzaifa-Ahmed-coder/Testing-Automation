import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import searchData from '../testdata/searchData.json';
import { LoginPage } from '../Pages/LoginPage';
import { SearchPage } from '../Pages/SearchPage';

test.describe('Search Hotel functionality', () => {

    test.beforeEach(async ({ page }) => {
        const user = loginData.ValidUsers[0];
        const loginPage = new LoginPage(page);
        await loginPage.goTo();
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await loginPage.login(user.username, user.password);
        await expect(page).toHaveURL(/.*SearchHotel\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
    });

    // Positive,Search hotels with valid input data
    searchData.ValidSearch.forEach((data, index) => {
        test(`TCP02 Valid Hotel Search ${index + 1}`, async ({ page }) => {
            const searchPage = new SearchPage(page);
            await searchPage.searchHotel(data);
            await expect(page).toHaveURL(/.*SelectHotel\.php/);
            await expect(page.locator('#radiobutton_0')).toBeVisible();
            await expect(page.locator('#continue')).toBeEnabled();
        });
    });

    // Negative,Search without mandatory location field
    test('TCN02 Search without mandatory fields', async ({ page }) => {
        const searchPage = new SearchPage(page);
        await searchPage.location.selectOption({ index: 0 }); 
        await searchPage.searchBtn.click();
        await expect(page.locator('#location_span')).toHaveText('Please Select a Location');
        await expect(page).toHaveURL(/.*SearchHotel\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
    });

});

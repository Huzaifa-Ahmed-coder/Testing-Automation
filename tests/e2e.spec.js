import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import searchData from '../testdata/searchData.json';
import bookingData from '../testdata/bookingData.json';
import { LoginPage } from '../Pages/LoginPage';
import { SearchPage } from '../Pages/SearchPage';
import { SearchHotelPage } from '../Pages/SearchHotelPage';
import { BookingPage } from '../Pages/BookingPage';
import { ConfirmationPage } from '../Pages/ConfirmationPage';
import { ItineraryPage } from '../Pages/ItineraryPage';

test.describe('End-to-End Test Suite', () => {

    // Positive,Complete booking flow from login to logout
    test('TCE2E Complete booking flow from Login to Itinerary and Logout', async ({ page }) => {
        test.setTimeout(90000);
        const user = loginData.ValidUsers[0];
        const search = searchData.ValidSearch[0];
        const booking = bookingData.ValidBooking[0];
        const loginPage = new LoginPage(page);
        const searchPage = new SearchPage(page);
        const searchHotelPage = new SearchHotelPage(page);
        const bookingPage = new BookingPage(page);
        const confirmationPage = new ConfirmationPage(page);
        const itineraryPage = new ItineraryPage(page);
        await test.step('Login with valid credentials', async () => {
            await loginPage.goTo();
            await expect(page).toHaveTitle(/Adactin\.com/i);
            await expect(loginPage.loginBtn).toBeEnabled();
            await loginPage.login(user.username, user.password);
            await expect(page).toHaveURL(/.*SearchHotel\.php/);
            await expect(page).toHaveTitle(/Adactin\.com/i);
        });
        await test.step('Perform hotel search with valid data', async () => {
            await expect(searchPage.searchBtn).toBeEnabled();
            await searchPage.searchHotel(search);
            await expect(page).toHaveURL(/.*SelectHotel\.php/);
            await expect(page).toHaveTitle(/Adactin\.com/i);
        });
        await test.step('Select first hotel from results & Continue', async () => {
            await expect(searchHotelPage.radioBtn).toBeVisible();
            await expect(searchHotelPage.continueBtn).toBeEnabled();
            await searchHotelPage.selectAndContinue();
            await expect(page).toHaveURL(/.*BookHotel\.php/);
            await expect(page).toHaveTitle(/Adactin\.com/i);
        });
        let orderId = '';
        await test.step('Fill booking form & Click Book Now', async () => {
            await expect(bookingPage.bookNowBtn).toBeEnabled();
            await bookingPage.bookHotel(booking);
            orderId = await confirmationPage.getOrderNumber();
            expect(orderId).toBeTruthy();
            expect(orderId.trim().length).toBeGreaterThan(0);
            console.log(`Generated Order ID: ${orderId}`);
        });
        await test.step('Navigate to Itinerary & Verify Order ID', async () => {
            await confirmationPage.clickItinerary();
            await expect(page).toHaveURL(/.*BookedItinerary\.php/);
            await expect(page).toHaveTitle(/Adactin\.com/i);
            await itineraryPage.searchBooking(orderId);
            await expect(itineraryPage.resultsContainer).toContainText(orderId, { timeout: 15000 });
        });
        await test.step('Logout and verify redirection', async () => {
            await itineraryPage.logout();
            await expect(page).toHaveURL(/.*Logout\.php/);
            await expect(page).toHaveTitle(/Adactin\.com/i);
            const reloginLink = page.locator('a[href="index.php"]');
            await expect(reloginLink).toContainText('Click here to login again');
        });

    });

});

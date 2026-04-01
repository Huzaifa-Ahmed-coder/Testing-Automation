import { test, expect } from '@playwright/test';
import loginData from '../testdata/loginData.json';
import searchData from '../testdata/searchData.json';
import bookingData from '../testdata/bookingData.json';
import { LoginPage } from '../Pages/LoginPage';
import { SearchPage } from '../Pages/SearchPage';
import { SearchHotelPage } from '../Pages/SearchHotelPage';
import { BookingPage } from '../Pages/BookingPage';
import { ConfirmationPage } from '../Pages/ConfirmationPage';

test.describe('Booking Hotel functionality', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const searchPage = new SearchPage(page);
        const searchHotelPage = new SearchHotelPage(page);

        const user = loginData.ValidUsers[0];
        await loginPage.goTo();
        await expect(page).toHaveTitle(/Adactin\.com/i);
        await loginPage.login(user.username, user.password);

        await expect(page).toHaveURL(/.*SearchHotel\.php/);

        const search = searchData.ValidSearch[0];
        await searchPage.searchHotel(search);
        await expect(page).toHaveURL(/.*SelectHotel\.php/);
        
        await expect(searchHotelPage.radioBtn).toBeVisible({ timeout: 15000 });
        await expect(searchHotelPage.continueBtn).toBeEnabled();
        await searchHotelPage.selectAndContinue();
        await expect(page).toHaveURL(/.*BookHotel\.php/);
        await expect(page).toHaveTitle(/Adactin\.com/i);
    });

    // Positive,Book hotel with valid payment details
    bookingData.ValidBooking.forEach((data, index) => {
        test(`TCP04 Successful Booking ${index + 1}`, async ({ page }) => {
            const bookingPage = new BookingPage(page);
            const confirmationPage = new ConfirmationPage(page);

            await bookingPage.bookHotel(data);
            const orderIdValue = await confirmationPage.getOrderNumber();
            expect(orderIdValue).toBeTruthy();
            expect(orderIdValue.trim().length).toBeGreaterThan(0);
        });
    });

    // Negative,Submit booking form without required fields
    test('TCN03 Booking with missing required fields', async ({ page }) => {
        await page.click('#book_now');
        await expect(page.locator('#first_name_span')).toHaveText('Please Enter your First Name');
        await expect(page.locator('#last_name_span')).toHaveText('Please Enter you Last Name');
        await expect(page.locator('#address_span')).toHaveText('Please Enter your Address');
    });

    // Negative,Book hotel with invalid credit card number
    bookingData.InvalidCreditCard.forEach((data, index) => {
        test(`TCN04 Invalid credit card details ${index + 1}`, async ({ page }) => {
            const bookingPage = new BookingPage(page);

            await bookingPage.bookHotel(data);
            await expect(page.locator('#cc_num_span')).toHaveText('Please Enter your 16 Digit Credit Card Number');
            await expect(page.locator('#order_no')).toHaveCount(0);
        });
    });

});

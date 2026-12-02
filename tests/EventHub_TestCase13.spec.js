/*
1.Login to the application
2.Verify Usermail.Verify atleast one event is present in the page. Verify Browse Events is Visible.
3.Go to My Bookings.
4.Select last booking present in the page. Capture and store BookingRef,ticket and price.
5.Click View Details.
6.Capture and Store Customer Name,Email and Phone.
7.Go back to the Mybookings page.
8.Verify page URL.
9.Goto Admin->ManageBookings Page.
10.Select last booking present in the page. Capture and verify BookingRef,ticket and price 
with MyBookings Captured booking details.
11.Click view.
12.Capture and verify Customer Name,Email and Phone with MyBookings->Resource Captured Customer details.
*/
import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage.js';
import { HomePage } from '../PageObjects/HomePage.js';
import { MyBookingsPage } from '../PageObjects/MyBookingsPage.js';
import testData from '../Utils/testData.json' with {type: 'json'};
import { MyBookingsDetailsPage } from '../PageObjects/MyBookingsDetailsPage.js';
import { ManageBookingsPage } from '../PageObjects/ManageBookingsPage.js';

const jsonData = JSON.parse(JSON.stringify(testData));
test('Validate last Booking customer details-MyBookings,ManageBookings', async ({ page }) => {
    //Step:1
    const loginPage = new LoginPage(page);
    const loginResponse = page.waitForResponse(response => {
        return response.request().method() === "POST" && response.request().url() === "https://api.eventhub.rahulshettyacademy.com/api/auth/login";
    })
    await loginPage.loginTo(jsonData.userName, jsonData.passWord);
    const responseResult = await loginResponse;
    const jsonLogin = await responseResult.json();
    //Step:2
    const homePage = new HomePage(page);
    await homePage.userLoginMailValidation(jsonLogin.user.email);
    await homePage.browseEventsVisible();
    await homePage.browserEventsVisibility();
    //Step:3
    await homePage.gotoBookingsPage();
    //Step:4
    const myBookingsPage = new MyBookingsPage(page);
    const eventBookingDetail = await myBookingsPage.getLastBookingDetail();
    //Step:5
    await myBookingsPage.gotoViewDetails(eventBookingDetail);
    //Step:6
    const myBookingsDetailsPage = new MyBookingsDetailsPage(page);
    const eventCustomerDetail = await myBookingsDetailsPage.getCustomerDetail(eventBookingDetail[0]);
    //Step:7
    await homePage.gotoBookingsPage();
    //Step:8
    await myBookingsPage.verifyPageURL();
    //Step:9
    await homePage.gotoAdminManageBookings();
    //Step:10
    const manageBookingsPage = new ManageBookingsPage(page);
    await manageBookingsPage.verifyBookingDetail(eventBookingDetail);
    //Step:11
    await manageBookingsPage.clickView(eventBookingDetail[0]);
    //Step:12
    await manageBookingsPage.verifyViewCustomerDetail(eventCustomerDetail);
})
/*
1.login to the application.
2.Verify atleast one event present in the page, verify username
3.Go to MyBookings Page.
4.Select first Booking event , capture and store BookRef,ticket and price.
5.Go to Admin->manage Bookings page.
6.Search booking event which we captured in My bookings page and Verify the Value
7.Cancle that event Booking. verify the cancelled booking is not present
8.Go to My bookings page.
9.Verify the cancelled Booking should not be present here.
*/
import { test, expect, request } from '@playwright/test';
import { APIUtils } from '../Utils/APIUtils';
import { HomePage } from '../PageObjects/HomePage';
import { MyBookingsPage } from '../PageObjects/MyBookingsPage';
import { ManageBookingsPage } from '../PageObjects/ManageBookingsPage';
test('Verify cancel functionality integration in myBookings and manageBookings', async ({ page }) => {
    //Step:1
    const apiContext = await request.newContext();
    const aPIUtils = new APIUtils(apiContext);
    const token = await aPIUtils.loginToApp();
    await page.addInitScript((token) => { window.localStorage.setItem('eventhub_token', token) }, token);
    await page.goto('https://eventhub.rahulshettyacademy.com/');
    //Step:2
    const homePage = new HomePage(page);
    await homePage.browseEventsVisible();
    await homePage.userLoginMailValidation("Boopalan@gmail.com");
    //Step:3
    await homePage.gotoBookingsPage();
    //Step:4
    const myBookingsPage = new MyBookingsPage(page);
    const bookingsLoc = page.getByTestId('booking-card');
    await myBookingsPage.firstBookingVisibility();
    expect(await bookingsLoc.count()).not.toBeLessThan(1);
    const firstBookingDetail = await myBookingsPage.getFirstBookingDetail();
    console.log(firstBookingDetail);
    //Step:5
    await homePage.gotoAdminManageBookings();
    //Step:6,7
    //await page.pause();
    const manageBookingsPage=new ManageBookingsPage(page);
    await manageBookingsPage.verifyBookingDetail(firstBookingDetail);
    await manageBookingsPage.cancelBooking(firstBookingDetail[0]);
    await manageBookingsPage.bookingNotPresentValidation(firstBookingDetail[0])
    //Step:8
    await homePage.gotoBookingsPage();
    await myBookingsPage.firstBookingVisibility();
    //Step:9
    await myBookingsPage.bookingNotPresentValidation(firstBookingDetail[0]);
})
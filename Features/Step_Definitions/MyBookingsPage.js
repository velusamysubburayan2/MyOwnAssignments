import { When,Then } from "@cucumber/cucumber";
Then('Select booked event and Verify booking Details with captured details in the previous page', async function () {
  await this.myBookingsPage.verifyBookingDetails(this.bookDetails);
});

When('Go to Admin->Manage Bookings.', async function () {
  await this.homePage.gotoAdminManageBookings();
});

Then('Select first Booking event. capture and store BookRef,ticket and price', async function () {
  this.bookDetails=await this.myBookingsPage.getFirstBookingDetail();
});

Then('MyBooking-verify the cancelled booking is not present', async function () {
  await this.myBookingsPage.bookingNotPresentValidation(this.bookDetails[0]);
});

Then('Capture and store BookingRef,ticket and price for last booking present in the myBookings Page',async function () {
  this.lastBookingDetail=await this.myBookingsPage.getLastBookingDetail();
});

When('Click View Details',async function () {
  await this.myBookingsPage.gotoViewDetails(this.lastBookingDetail);
});

Then('Verify Mybookings page URL',async function () {
  await this.myBookingsPage.verifyPageURL();
});
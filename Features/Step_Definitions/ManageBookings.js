import { Then,When } from "@cucumber/cucumber";

Then('Select booked event and Verify booking Details', async function () {
   await this.manageBookingsPage.verifyBookingDetail(this.bookDetails);
})

When('Cancel that event Booking',async function () {
  await this.manageBookingsPage.cancelBooking(this.bookDetails[0]);
});

Then('ManageBooking-verify the cancelled booking is not present', async function () {
  await this.manageBookingsPage.bookingNotPresentValidation(this.bookDetails[0]);
});

Then('Capture and verify BookingRef,ticket and price for last booking present in the manageBookings Page',async function () {
 await this.manageBookingsPage.verifyBookingDetail(this.lastBookingDetail);
});

When('Click view',async function () {
 await this.manageBookingsPage.clickView(this.lastBookingDetail[0]);
});

Then('Capture and verify Customer Name,Email and Phone with MyBookings->Resource Captured Customer details',async function () {
  await this.manageBookingsPage.verifyViewCustomerDetail(this.cutomerDetail);
});
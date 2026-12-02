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
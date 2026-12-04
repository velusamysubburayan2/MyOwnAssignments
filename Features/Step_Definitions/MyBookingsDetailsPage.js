import { When,Then,Given } from "@cucumber/cucumber";
Then('Capture and Store Customer Name,Email and Phone',async function () {
  this.cutomerDetail=await this.myBookingsDetailsPage.getCustomerDetail(this.lastBookingDetail[0]);
});

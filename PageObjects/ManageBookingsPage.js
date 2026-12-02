import { expect } from "@playwright/test";
export class ManageBookingsPage {
    constructor(page) {
        this.page = page;
        this.bookingRefLoc = this.page.getByRole('row');
        this.yesCancelItLoc = this.page.getByRole('button', { name: 'Yes, cancel it' });
    }
    async verifyBookingDetail(BookingDetail) {
        const bookingRef = this.bookingRefLoc.filter({ hasText: BookingDetail[0] });
        const price = bookingRef.locator('td:nth-child(5)');
        await expect(price).toHaveText(BookingDetail[1]);//price

        const tickets = bookingRef.locator('td:nth-child(4)');
        const ticketCount = BookingDetail[2].match(/\d+/)[0];
        await expect(tickets).toHaveText(ticketCount);//tickets
    }
    async cancelBooking(bookingRef) {
        const bookingRefCancel = this.bookingRefLoc.filter({ hasText: bookingRef });
        await bookingRefCancel.getByRole('button', { name: 'Cancel' }).click();
        await this.yesCancelItLoc.click();
        await this.page.waitForURL('**/admin/bookings');
        await this.page.waitForLoadState('networkidle');
    }
    async bookingNotPresentValidation(bookingRef) {
        await this.page.reload();
        await expect(this.page.getByRole('row').filter({ hasText: bookingRef })).toHaveCount(0);
    }
    async clickView(bookingRef) {
        const bookingRefView = this.bookingRefLoc.filter({ hasText: bookingRef });
        await bookingRefView.getByRole('button', { name: 'View' }).click();
        await expect(this.page.locator('.space-y-3')).toBeVisible();
    }
    async verifyViewCustomerDetail(eventCustomerDetail) {
        const manageBookingCustomerLoc = this.page.locator('.space-y-3 .mt-3').filter({ hasText: 'Customer' });

        const nameLoc = manageBookingCustomerLoc.locator('.gap-4').filter({ hasText: 'Name' });
        await expect(nameLoc.locator('span').last()).toHaveText(eventCustomerDetail[0]);//name

        const mailLoc = manageBookingCustomerLoc.locator('.gap-4').filter({ hasText: 'Email' });
        await expect(mailLoc.locator('span').last()).toHaveText(eventCustomerDetail[1]);//mail

        const phoneLoc = manageBookingCustomerLoc.locator('.gap-4').filter({ hasText: 'Phone' });
        await expect(phoneLoc.locator('span').last()).toHaveText(eventCustomerDetail[2]);//phone
    }
}
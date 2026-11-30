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
}
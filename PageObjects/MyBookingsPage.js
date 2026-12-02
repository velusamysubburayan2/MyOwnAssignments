import { expect } from "@playwright/test";

export class MyBookingsPage {
    constructor(page) {
        this.page = page;
        this.bookingCard = this.page.getByTestId('booking-card');
        this.noBookingsLoc = this.page.getByText('No bookings yet');
    }
    async verifyBookingDetails(bookingDetails) {
        const locMyBooing = this.bookingCard.filter({ hasText: bookingDetails[0] });
        const price = await locMyBooing.locator('.shrink-0 p').first().textContent();
        const tickets = await locMyBooing.locator('.gap-y-1 span').nth(1).textContent();
        if (tickets?.includes(`${bookingDetails[1]} tickets`)) {
            expect(tickets).toContain(`${bookingDetails[1]} tickets`);
        }
        else {
            expect(tickets).toContain(`${bookingDetails[1]} ticket`);
        }

        expect(price.replace(/[$,]/g, '')).toContain(bookingDetails[2].replace(/[$,]/g, ''));
    }
    async getFirstBookingDetail() {
        const bookRef = await this.bookingCard.first().locator('.booking-ref').textContent();
        const price = await this.bookingCard.first().locator('.shrink-0 p').first().textContent();
        const tickets = await this.bookingCard.first().locator('.gap-y-1 span').nth(1).textContent();
        return [bookRef, price, tickets];
    }
    async getLastBookingDetail() {
        const bookRef = await this.bookingCard.last().locator('.booking-ref').textContent();
        const price = await this.bookingCard.last().locator('.shrink-0 p').first().textContent();
        const tickets = await this.bookingCard.last().locator('.gap-y-1 span').nth(1).textContent();
        return [bookRef, price, tickets];
    }
    async gotoViewDetails(bookingDetails) {
        const locMyBooing = this.bookingCard.filter({ hasText: bookingDetails[0] });
        await locMyBooing.getByRole('button', { name: 'View Details' }).click();
        await this.page.waitForURL(/\/bookings\/\d+$/);
    }
    async firstBookingVisibility() {
        await expect(this.bookingCard.first()).toBeVisible();
    }
    async noBookingsTextVisibility() {
        await expect(this.noBookingsLoc).toBeVisible();
    }
    async bookingNotPresentValidation(bookingRef) {
        await this.page.waitForURL('**/bookings');
        await expect(this.bookingCard.first()).toBeVisible();
        await expect(this.bookingCard.filter({ hasText: bookingRef })).toHaveCount(0);
    }
    async verifyPageURL() {
        await expect(this.page).toHaveURL(/bookings$/);
    }
}
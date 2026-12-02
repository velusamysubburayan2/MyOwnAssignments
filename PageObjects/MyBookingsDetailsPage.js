import { expect } from "@playwright/test";

export class MyBookingsDetailsPage {
    constructor(page) {
        this.page = page;
        this.eventsLoc = this.page.locator('.space-y-3');
        this.priceLoc = this.page.locator('.pt-2 span');
        this.bookRefLoc=this.page.locator('.py-1');
    }
    async verifyBookingDetails(eventTitle, bookingDetails) {
        const eventTitleview = await this.eventsLoc.nth(0).locator('.text-right').nth(0).textContent();
        const ticket = await this.eventsLoc.nth(2).locator('.text-right').nth(0).textContent();
        const price = await this.priceLoc.nth(1).textContent();
        expect(eventTitleview).toContain(eventTitle);
        expect(ticket).toContain(bookingDetails[1]);
        expect(price.replace(/[,$]/g, "")).toContain(bookingDetails[2].replace(/[,$]/g, ""));
    }

    async getCustomerDetail(bookRef) {
        await expect(this.bookRefLoc).toHaveText(bookRef);
        const customerDetailLoc = this.page.locator('.space-y-4 .p-6').filter({ hasText: 'Customer Details' });
        const nameLoc = customerDetailLoc.locator('.gap-4').filter({ hasText: "Name" });
        const name = await nameLoc.locator('span').last().textContent();

        const mailLoc = customerDetailLoc.locator('.gap-4').filter({ hasText: "Email" });
        const mail = await mailLoc.locator('span').last().textContent();

        const phoneLoc = customerDetailLoc.locator('.gap-4').filter({ hasText: "Phone" });
        const phone = await phoneLoc.locator('span').last().textContent();
        return [name,mail,phone]
    }
}
import { expect } from "@playwright/test";
export class HomePage {
    constructor(page) {
        this.page = page;
        this.assertBrowserEvent = this.page.locator('h2');
        this.eventsPage = this.page.getByText('Browse Events →');
        this.eventCards = this.page.getByTestId('event-card');
        this.myBookingsLoc = this.page.getByTestId('nav-bookings');
        this.mailIDLoc = this.page.getByTestId('user-email-display');
        this.adminLoc = this.page.getByRole('button', { name: 'Admin', exact: true });
        this.manageBookingsLoc = this.page.getByRole('link', { name: 'Manage Bookings' });
        this.logoutLoc = this.page.getByRole('button', { name: 'Logout' });
    }
    async gotoEventsPage() {
        await this.eventsPage.click();
    }
    async browserEventsVisibility(){
        await expect(this.eventsPage).toBeVisible();
    }
    async gotoBookingsPage() {
        await this.myBookingsLoc.click();
        await this.page.waitForURL('**/bookings');
    }
    async browseEventsVisible() {
        await this.eventCards.first().waitFor();
        await expect(this.assertBrowserEvent.first()).toBeVisible();
    }
    async browseEventsNotVisible() {
        await expect(this.assertBrowserEvent.first()).not.toBeVisible();
    }
    async userLoginMailValidation(mailID) {
        await expect(this.mailIDLoc).toHaveText(mailID);
    }
    async logout() {
        await this.logoutLoc.click();
    }
    async gotoAdminManageBookings() {
        await this.adminLoc.click();
        await this.manageBookingsLoc.click();
        await this.page.waitForURL('**/admin/bookings');
    }
}

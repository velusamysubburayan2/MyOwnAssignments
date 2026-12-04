import { Before, After } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { LoginPage } from "../../PageObjects/LoginPage.js";
import { HomePage } from "../../PageObjects/HomePage.js";
import { EventsPage } from '../../PageObjects/EventsPage.js';
import { EventResourcePage } from '../../PageObjects/EventResourcePage.js';
import { MyBookingsPage } from '../../PageObjects/MyBookingsPage.js';
import { MyBookingsDetailsPage } from '../../PageObjects/MyBookingsDetailsPage.js';
import { ManageBookingsPage } from '../../PageObjects/ManageBookingsPage.js';

Before(async function () {
    //Create New Page
    const browser = await chromium.launch({
        headless: false,
        slowMo: 1000
    });
    const context = await browser.newContext();
    this.page = await context.newPage();
    //Login Page
    this.loginPage = new LoginPage(this.page);
    //Home Page
    this.homePage = new HomePage(this.page);
    //Events Page
    this.eventsPage = new EventsPage(this.page);
    //EventResource Page
    this.eventResourcePage = new EventResourcePage(this.page);
    //MyBookings Page
    this.myBookingsPage = new MyBookingsPage(this.page);
    //MyBookingsDetails Page
    this.myBookingsDetailsPage =new MyBookingsDetailsPage(this.page);
    //ManageBookings Page
    this.manageBookingsPage = new ManageBookingsPage(this.page);
})
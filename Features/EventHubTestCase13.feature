Feature: ManageBookings Page functionality

Scenario: Capture and compare last event booking in MyBookings and ManageBookings
Given Login into the application with cred 'mvsrayan1@gmail.com' and 'Boopalan@231996'
Then verify atleast one event is present in the homepage
And verify and compare the login user mail id 'mvsrayan1@gmail.com' is present in the rightside top corner

When HomePage-Go to my Bookings
Then Capture and store BookingRef,ticket and price for last booking present in the myBookings Page
When Click View Details

Then Capture and Store Customer Name,Email and Phone
When Go back to the Mybookings page

Then Verify Mybookings page URL

When Go to Admin->Manage Bookings.
Then Capture and verify BookingRef,ticket and price for last booking present in the manageBookings Page
When Click view
Then Capture and verify Customer Name,Email and Phone with MyBookings->Resource Captured Customer details
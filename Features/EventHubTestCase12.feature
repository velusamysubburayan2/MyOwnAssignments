Feature: ManageBookings Page functionality

@SmokeTesting
Scenario: Verify cancel event invisibility in MyBookings and ManageBookings
Given Login into the application with cred 'mvsrayan1@gmail.com' and 'Boopalan@231996'
Then verify atleast one event is present in the homepage
And verify and compare the login user mail id 'mvsrayan1@gmail.com' is present in the rightside top corner

When HomePage-Go to my Bookings
Then Select first Booking event. capture and store BookRef,ticket and price

When Go to Admin->Manage Bookings.
Then Select booked event and Verify booking Details
When Cancel that event Booking
Then ManageBooking-verify the cancelled booking is not present

When HomePage-Go to my Bookings
Then MyBooking-verify the cancelled booking is not present


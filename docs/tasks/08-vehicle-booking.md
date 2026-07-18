# Task 08 — Vehicle Booking

## Objective

Implement basic vehicle trip requests and assignment.

## Booking Data

Capture only:

- reference number
- requester
- requesting office
- activity title
- purpose
- destination
- pickup location
- departure datetime
- expected return datetime
- passenger count
- contact person
- requested vehicle type, optional
- assigned vehicle, optional
- assigned driver, optional
- notes, optional
- status
- cancellation reason, optional

## Workflow

1. Draft
2. Submitted
3. Approved or Rejected
4. Vehicle and driver assigned
5. Dispatched
6. Returned
7. Completed

## Rules

Prevent:

- overlapping vehicle assignments
- overlapping driver assignments
- assignment of inactive vehicles
- assignment of vehicles under maintenance
- assignment of inactive or expired drivers
- passenger count above vehicle capacity

## Pages

Create:

- My vehicle requests
- Create and edit request
- Booking details
- Pending approvals
- Assignment page
- Vehicle schedule
- Driver schedule

## Notifications

Create database notifications for submission, approval, rejection, assignment, and cancellation.

## Tests

Test request workflow, assignment, conflicts, capacity, expired driver restriction, validation, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

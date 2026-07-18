# Task 09 — Dispatch and Simple Trip Tracking

## Objective

Implement manual dispatch and status updates without GPS or odometer records.

## Dispatch Data

Capture only:

- vehicle booking
- vehicle
- driver
- dispatcher
- actual departure datetime
- actual return datetime, optional
- departure remarks, optional
- return remarks, optional
- current trip status

## Trip Status

- Ready for Dispatch
- Dispatched
- At Destination
- Returning
- Returned
- Completed
- Cancelled

## Status History

Record:

- previous status
- new status
- changed by
- changed at
- remarks, optional
- location description, optional

## Rules

- Only approved and assigned bookings may be dispatched.
- Vehicle and driver must be active.
- Vehicle must not be under maintenance.
- Returning the vehicle releases the vehicle and driver.
- Use database transactions.

## Pages

Create:

- Dispatch queue
- Dispatch form
- Active trips
- Status update form
- Return form
- Completed trips

## Tests

Test dispatch eligibility, dispatch, status changes, return, vehicle release, driver release, history, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

# Task 04 — Venue Booking

## Objective

Implement a basic venue booking workflow.

## Booking Data

Capture only:

- reference number
- requester
- requesting office
- venue
- activity title
- purpose
- start datetime
- end datetime
- expected participants
- contact person
- contact number, optional
- notes, optional
- status
- approval remarks, optional
- cancellation reason, optional

## Workflow

1. Requester creates draft.
2. Requester submits.
3. Approver approves or rejects.
4. Venue Manager marks In Use.
5. Venue Manager marks Completed.
6. Requester may cancel before use.

## Conflict Rule

Prevent overlapping approved or in-use bookings.

Also prevent bookings during venue blocks.

## Pages

Create:

- My bookings
- Create and edit booking
- Booking details
- Pending approvals
- Venue schedule
- Cancel action
- Mark In Use
- Mark Completed

Use a simple table or date list, not a calendar package.

## Notifications

Create database notifications for submission, approval, rejection, and cancellation.

## Tests

Test creation, submission, approval, rejection, cancellation, completion, overlap prevention, blocked dates, validation, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

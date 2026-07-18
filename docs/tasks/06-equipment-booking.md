# Task 06 — Equipment Booking

## Objective

Implement basic equipment requests, issuance, and return.

## Booking Header

Capture only:

- reference number
- requester
- requesting office
- activity title
- purpose
- venue or destination
- start datetime
- end datetime
- contact person
- notes, optional
- status

## Booking Items

Capture only:

- equipment
- requested quantity
- approved quantity
- issued quantity
- returned quantity
- return condition
- remarks, optional

## Workflow

1. Draft
2. Submitted
3. Approved or Rejected
4. Issued
5. Returned
6. Completed

## Rules

- Do not approve quantities beyond available stock.
- Prevent overbooking during overlapping approved reservations.
- Use transactions for approval, issuance, and return.
- Record damaged or missing quantity only as remarks and returned quantity differences.

## Pages

Create:

- My equipment requests
- Request form
- Booking details
- Pending approvals
- Issue equipment
- Return equipment
- Reservation list

## Notifications

Create database notifications for submission, approval, rejection, issuance, and return.

## Tests

Test multi-item requests, quantity availability, approval, issuance, return, overlap calculation, validation, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

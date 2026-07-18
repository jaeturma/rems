# Task 02 — Shared Booking Foundation

## Objective

Create the small set of reusable booking features.

## Enums

Create:

### Booking Status

- Draft
- Submitted
- Approved
- Rejected
- Cancelled
- In Use
- Completed

### Approval Decision

- Approved
- Rejected

## Shared Approval Record

Create `booking_approvals` with:

- approver
- related booking
- decision
- remarks, optional
- decided at

Use a simple polymorphic relationship if appropriate.

## Reference Numbers

Create a small service that generates:

- `VEN-YYYY-00001`
- `EQP-YYYY-00001`
- `VEH-YYYY-00001`

## Shared Components

Create only:

- Status badge
- Approval history
- Reference number display
- Confirmation dialog

## Tests

Test reference generation, approval recording, duplicate protection, and basic authorization.

## Documentation

Update the development log, schema, and module tracker.

Stop after this task.

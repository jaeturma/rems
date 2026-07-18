# Task 10 — Basic Fleet Maintenance

## Objective

Implement a simple vehicle maintenance log.

## Maintenance Data

Capture only:

- vehicle
- maintenance type
- description
- reported date
- scheduled date, optional
- start date, optional
- completion date, optional
- service provider, optional
- estimated cost, optional
- actual cost, optional
- status
- remarks, optional
- created by

## Maintenance Types

- Preventive Maintenance
- Repair
- Inspection
- Change Oil
- Other

## Status

- Reported
- Scheduled
- In Progress
- Completed
- Cancelled

## Rules

- When maintenance starts, set vehicle to Under Maintenance.
- Under-maintenance vehicles cannot be assigned.
- When maintenance completes, set the vehicle to Available unless manually marked Unavailable.
- Preserve maintenance history.

## Pages

Create:

- Maintenance list
- Report maintenance
- Edit maintenance
- Start maintenance
- Complete maintenance
- Vehicle maintenance history

## Tests

Test creation, status changes, vehicle status updates, booking restriction, validation, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

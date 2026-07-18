# Task 13 — Administration and Audit Logs

## Objective

Create simple system settings and audit records.

## Settings

Capture only:

- Division name
- Division address
- Contact information
- Reminder days
- Reference number prefixes

## Audit Events

Record important actions:

- user creation and role change
- office changes
- venue changes
- equipment changes
- vehicle changes
- booking submission
- approval and rejection
- assignment
- equipment issuance and return
- dispatch and return
- maintenance status changes
- cancellation

## Audit Data

Store:

- user
- event
- subject type
- subject ID
- description
- changed values, when useful
- timestamp

Do not store passwords or tokens.

## Pages

Create:

- System settings
- Audit-log list
- Audit-log details
- Basic filters

Only Administrators can access these pages.

## Tests

Test audit creation, settings update, validation, access control, and sensitive-data exclusion.

## Documentation

Update relevant documentation.

Stop after this task.

# Task 01 — Offices, Users, and Roles

## Objective

Implement simple office and user management.

## Data

### Offices

Capture only:

- name
- acronym
- parent office, optional
- active status

### Users

Add only:

- office
- primary role
- position title, optional
- contact number, optional
- active status

## Roles

Use a PHP enum:

- Requester
- Approver
- Venue Manager
- Equipment Custodian
- Dispatcher
- Fleet Manager
- Administrator

Do not install a permission package.

## Pages

Create:

- Office list
- Create office
- Edit office
- User list
- Create user
- Edit user
- Assign office and role
- Activate or deactivate user

## Rules

- Administrators manage offices and users.
- Users may view their own profile.
- Inactive users cannot use protected modules.

## Tests

Test administrator access, denial for regular users, validation, office assignment, role assignment, and inactive-user restriction.

## Documentation

Update the development log, schema, and module tracker.

Stop after this task.

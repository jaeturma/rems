# Task 07 — Vehicle and Driver Registry

## Objective

Create simple vehicle and driver records.

## Vehicle Data

Capture only:

- plate number
- vehicle name
- vehicle type
- make and model, optional
- passenger capacity
- assigned office
- current status
- registration expiry, optional
- insurance expiry, optional
- active status
- notes, optional

## Vehicle Status

- Available
- Reserved
- Dispatched
- Under Maintenance
- Unavailable

## Driver Data

Capture only:

- user account, optional
- full name
- employee number, optional
- contact number
- license number
- license expiry
- assigned office
- active status
- notes, optional

## Pages

Create:

- Vehicle list and details
- Create and edit vehicle
- Driver list and details
- Create and edit driver
- Expiring documents list

## Rules

- Fleet Manager and Administrator manage records.
- Dispatcher can view records.
- Plate number and license number must be unique.
- Expired drivers cannot be assigned later.

## Tests

Test CRUD, unique fields, status changes, expiry filtering, and authorization.

## Documentation

Update relevant documentation.

Stop after this task.

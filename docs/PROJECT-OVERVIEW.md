# Project Overview

## Project Name

DepEd Division Booking and Fleet Management System

## Purpose

Provide a simple web-based system for requesting, approving, assigning, and monitoring shared Division Office resources.

## Core Modules

1. Foundation and Authentication
2. Offices, Users, and Roles
3. Shared Booking Foundation
4. Venue Management
5. Venue Booking
6. Equipment Inventory
7. Equipment Booking
8. Vehicle and Driver Registry
9. Vehicle Booking
10. Dispatch and Simple Trip Tracking
11. Basic Fleet Maintenance
12. Dashboard and Reports
13. Notifications and Reminders
14. Administration and Audit Logs

## Out of Scope

- Fuel monitoring
- Odometer monitoring
- Real-time GPS tracking
- Mobile application
- Separate API
- Microservices
- Advanced analytics
- AI recommendations
- Full government property accounting
- Full travel order management

## Technology

- Laravel 13
- React
- Inertia.js
- TypeScript
- Tailwind CSS
- MySQL
- Pest

## Initial Roles

- Requester
- Approver
- Venue Manager
- Equipment Custodian
- Dispatcher
- Fleet Manager
- Administrator

## Main Workflows

### Venue

Draft → Submitted → Approved or Rejected → In Use → Completed

### Equipment

Draft → Submitted → Approved or Rejected → Issued → Returned → Completed

### Vehicle

Draft → Submitted → Approved or Rejected → Assigned → Dispatched → Returned → Completed

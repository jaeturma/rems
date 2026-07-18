# Database Schema

This file documents the current database tables and planned business tables.

## Foundation Tables

The Laravel foundation migrations have been applied to MySQL.

| Table | Purpose | Important columns and relationships |
|---|---|---|
| `users` | Application user accounts | Nullable `office_id` foreign key; unique `email`; nullable enum-backed `role`; optional `position_title` and `contact_number`; indexed `is_active`; authentication fields |
| `password_reset_tokens` | Password reset tokens | Primary key on `email` |
| `sessions` | Database-backed web sessions | Nullable, indexed `user_id`; indexed `last_activity` |
| `cache` | Database cache entries | Primary key on `key`; indexed `expiration` |
| `cache_locks` | Atomic cache locks | Primary key on `key`; indexed `expiration` |
| `jobs` | Queued jobs | Indexed `queue`; reservation and availability timestamps |
| `job_batches` | Queue batch metadata | Primary key on `id` |
| `failed_jobs` | Failed queued jobs | Unique `uuid`; composite index on connection, queue, and failure time |

## Offices, Users, and Roles

| Table | Purpose | Important columns and relationships |
|---|---|---|
| `offices` | Division office hierarchy | Unique `acronym`; nullable self-referencing `parent_id` with null-on-delete; indexed `is_active` |

Each user belongs to one office through `users.office_id`. The column is nullable only so pre-existing foundation accounts can migrate safely; administrator-created users require an active office. A user's primary role is stored in `users.role` using the `UserRole` PHP enum values: requester, approver, venue manager, equipment custodian, dispatcher, fleet manager, or administrator. Public registration is disabled, and administrators create and maintain accounts.

## Planned Business Tables

- booking_approvals
- venues
- venue_blocks
- venue_bookings
- equipment_categories
- equipment_items
- equipment_bookings
- equipment_booking_items
- vehicles
- drivers
- vehicle_bookings
- vehicle_dispatches
- trip_status_logs
- vehicle_maintenance_records
- activity_logs
- settings

# AGENTS.md

## Project

DepEd Division Booking and Fleet Management System

The system manages:

1. Venue booking
2. Equipment booking
3. Vehicle booking
4. Vehicle dispatch and simple trip tracking
5. Basic fleet maintenance
6. Dashboard, reports, notifications, and audit logs

## Stack

- Laravel 13
- React
- Inertia.js
- TypeScript
- Tailwind CSS
- MySQL
- Pest

## Development Rules

1. Keep the system simple and practical.
2. Use normal Laravel conventions.
3. Use controllers, Form Requests, policies, Eloquent models, notifications, and small service classes only when needed.
4. Do not create microservices, repositories, complex interfaces, or unnecessary abstractions.
5. Do not create a separate API.
6. Do not add GPS, fuel monitoring, odometer monitoring, mobile apps, or AI features.
7. Do not install packages unless clearly required.
8. Implement only the current task.
9. Inspect only files related to the current task.
10. Preserve working features.
11. Use server-side validation and authorization.
12. Add focused tests for important workflows.
13. Update documentation after every task.
14. Stop after completing the requested task.

## Documentation

Maintain:

- `docs/PROJECT-OVERVIEW.md`
- `docs/DEVELOPMENT-LOG.md`
- `docs/DATABASE-SCHEMA.md`
- `docs/MODULES.md`
- `docs/DECISIONS.md`

After every task, append to `docs/DEVELOPMENT-LOG.md`:

- Date
- Task
- Work completed
- Files changed
- Database changes
- Tests run
- Result
- Remaining issues
- Recommended next task

Do not rewrite old log entries.

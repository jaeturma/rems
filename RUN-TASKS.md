# RUN-TASKS.md

## How to Run the Project Tasks with Codex

Run only one task at a time.

## Initial Prompt

Open the project folder in VS Code and paste:

```text
Read AGENTS.md and docs/tasks/00-initialize-project.md.

Implement only this task. Inspect only files directly related to the task.
Preserve existing working code. Run the required tests and build.
Update the project documentation. Stop after completing the task.
```

## Next Tasks

After Task 00 is complete, use the same pattern:

```text
Read AGENTS.md and docs/tasks/01-offices-users-roles.md.

Implement only this task. Inspect only files directly related to the task.
Preserve existing working code. Run focused tests and the required build.
Update the project documentation. Stop after completing the task.
```

Replace the task filename each time.

## Task Order

1. `00-initialize-project.md`
2. `01-offices-users-roles.md`
3. `02-shared-booking-foundation.md`
4. `03-venue-management.md`
5. `04-venue-booking.md`
6. `05-equipment-inventory.md`
7. `06-equipment-booking.md`
8. `07-vehicle-driver-registry.md`
9. `08-vehicle-booking.md`
10. `09-dispatch-trip-tracking.md`
11. `10-basic-fleet-maintenance.md`
12. `11-dashboard-reports.md`
13. `12-notifications-reminders.md`
14. `13-admin-audit.md`
15. `14-final-review-deployment.md`

## Review Prompt After Each Task

Use this when Codex says the task is complete:

```text
Review only the changes made for the current task.

Check for:
- broken migrations
- missing validation
- missing authorization
- incorrect relationships
- unnecessary complexity
- failing focused tests

Fix confirmed issues only. Update the development log and stop.
```

## Important Rule

Do not ask Codex to implement several modules in one prompt. Complete, test, and review one task before proceeding to the next.

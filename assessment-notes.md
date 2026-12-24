# Assessment Notes

Repository URL:
Live site URL:
Run 1 (v1 baseline):
Run 2 (blocked release):
Run 3 (v2 deploy):
Run 4 (v2 row fix):

## Browser test results

| Check | Expected | Result (Pass/Fail) |
|---|---|---|
| v1: select Degraded | Only Payments API | |
| v2: select Degraded | "No services match this status." | |
| v2: select Operational | Employee Portal and Payments API | |
| v2: select Outage, then All statuses | Notification Service, then all three | |
| No service, spaces-only summary | Both errors shown | |
| Payments API, "Payment dashboard failed to load." | Demo report accepted for Payments API | |

## Failed check and fix
The "Check form ID" step failed in Run 2 because the form ID had been changed to incident-preview for the test. Deployment was skipped and v1 stayed live. I restored the ID to incident-form and pushed again.

## Rollback
To roll back a deployed release, I would revert the faulty commit or commits on main with git revert and push. GitHub Actions would redeploy the previous content, and I would verify it at the live URL.

## AI-generated behaviour I checked
I checked that the AI-generated form validation trims spaces, by submitting a spaces-only summary. It was rejected with an error.

## Correction during v2
The first v2 page was missing Employee Portal and showed Payments API twice. I found this on the live page and corrected the table rows.
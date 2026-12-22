# ARQELIN — Testing and Verification

Last updated: December 22, 2026

## Testing Rules

A feature is not verified simply because
its interface renders successfully.

Test functionality, persistence, validation,
error handling and related workflows.

Record failed tests and unresolved issues.
Repeat affected tests after code changes.

## 1. Previously Verified Functionality

These results reflect historical manual tests.
They are not a fresh regression test.

### Source Code Protection

- PASS: December 2 project backup.
- PASS: December 2 Git backup.
- PENDING: Fresh development checkpoint.
- PENDING: Remote synchronization verification.

### Compilation

- PASS: December 2 production build.
- PASS: December 22 TypeScript check
  after clickable employee mention changes.
- PENDING: TypeScript check after
  notification and session changes.
- PENDING: Latest production build.
- PENDING: ESLint corrections.

### Tickets

- PASS: Ticket creation.
- PASS: Sequential ticket references.
- PASS: Dynamic ticket statistics.
- PASS: Support group selection.
- PASS: Group-specific employee selection.
- PASS: Ticket reassignment.
- PASS: Assignment persistence after refresh.
- PASS: Assignment history.
- PASS: Workload changes for previous
  and new ticket owners.
- PASS: Agent reply persistence.
- PASS: Internal note persistence.
- PASS: Conversation and internal note
  separation in the interface.
- PASS: Activity history separation.

### Team

- PASS: Team directory renders.
- PASS: New compact Team table layout.
- PASS: Individual employee profile opens.
- PASS: Employee workload display.
- PASS: Clickable employee profile links.
- PENDING: Full Team regression testing.

### Employee Mentions

- PASS: Mention suggestions appear.
- PASS: Employee selection in internal notes.
- PASS: Mentioned note saves.
- PASS: Mention persists after refresh.
- PASS: Mention opens employee profile.
- PENDING: Multiple mention edge cases.
- PENDING: Case-level mentions.

## 2. Current Notification Testing

### Confirmed

- Notification bell opens.
- Notification panel renders.
- Demo employee selector displays employees.
- Internal notes still save after
  notification generation changes.

### Failed or Unresolved

James Philip was selected in the panel,
but no notifications appeared.

Cause has not been established.

Investigate notification generation,
stored records, activity identifiers,
recipient identifiers and retrieval.

Do not assume notification delivery works.

### Pending Tests

- [ ] Automatic workspace employee identity.
- [ ] Remove employee selector from bell.
- [ ] Mention notification creation.
- [ ] Multiple recipients.
- [ ] Recipient-specific filtering.
- [ ] Duplicate prevention.
- [ ] Unread notification counter.
- [ ] Individual mark-as-read.
- [ ] Mark all as read.
- [ ] Read status persistence.
- [ ] Correct notification destination.
- [ ] Direct internal note navigation.
- [ ] Assignment notifications.
- [ ] Reassignment notifications.
- [ ] Customer reply notifications.
- [ ] Status update notifications.
- [ ] Task notifications.
- [ ] Follow-up reminders.
- [ ] Overdue alerts.
- [ ] Escalations.
- [ ] Approval requests.
- [ ] Daily briefings.
- [ ] Announcements.
- [ ] Automation alerts.
- [ ] System updates.
- [ ] Notification filters.
- [ ] Notification preferences.
- [ ] Notification history.
- [ ] Empty and error states.

## 3. Team Regression Checklist

- [ ] Create employee.
- [ ] Edit employee.
- [ ] Reject duplicate employee details.
- [ ] Deactivate eligible employee.
- [ ] Block unsafe employee deactivation.
- [ ] Reactivate employee.
- [ ] Create support group.
- [ ] Edit support group.
- [ ] Verify group membership consistency.
- [ ] Search and filter employees.
- [ ] Verify workload statistics.
- [ ] Verify employee profile information.
- [ ] Verify ticket and case links.
- [ ] Verify assignment eligibility.
- [ ] Verify unassigned work monitoring.
- [ ] Verify unstaffed group warnings.
- [ ] Verify My Work when implemented.

## 4. Core Workspace Regression

- [ ] Dashboard statistics.
- [ ] Ticket creation and editing.
- [ ] Ticket status changes.
- [ ] Ticket-to-case conversion.
- [ ] Prevent duplicate case conversion.
- [ ] Case creation and management.
- [ ] Promise creation and completion.
- [ ] Promise deadlines and overdue status.
- [ ] Automation creation and editing.
- [ ] Automation execution when implemented.
- [ ] Navigation and destination links.
- [ ] Persistence after page refresh.
- [ ] Responsive layouts.
- [ ] Accessibility.
- [ ] Invalid input handling.

## 5. Known Technical Issues

- Earlier ESLint errors remain unresolved.
- Latest compilation checks are pending.
- Mention notifications are not verified.
- Notification links currently open tickets
  rather than the exact internal note.
- Expanded notification source types need
  appropriate destination routing.
- Notification titles must reflect event type.
- Demo employee identity is not secure.
- Name-based assignment relationships
  require migration to stable identifiers.
- Human reassignment attribution currently
  uses temporary System identity.
- Local sequential ticket references
  are unsafe for concurrent users.
- Note and notification writes are separate
  operations and may become inconsistent.
- Browser storage is not a central database.
- Actual external message delivery is pending.

## 6. Backend and Security Testing

Required before real business onboarding:

- [ ] Company registration.
- [ ] Employee invitations.
- [ ] Login and logout.
- [ ] Password recovery.
- [ ] Session expiration and revocation.
- [ ] Role-based authorization.
- [ ] Cross-company data isolation.
- [ ] Unauthorized API access rejection.
- [ ] Internal note confidentiality.
- [ ] Private employee contact protection.
- [ ] Customer-facing access restrictions.
- [ ] Authenticated activity attribution.
- [ ] Database persistence.
- [ ] Concurrent record creation.
- [ ] Database transaction integrity.
- [ ] Cross-device synchronization.
- [ ] Notification delivery and retries.
- [ ] Scheduled reminders.
- [ ] Real customer message delivery.
- [ ] Attachment security.
- [ ] Backup creation.
- [ ] Database restoration.
- [ ] Failure recovery.
- [ ] Performance and load testing.
- [ ] Production security review.

## 7. Development Verification Commands

TypeScript:
npx tsc --noEmit

Lint:
npx eslint .

Production build:
npm run build

Git working state:
git status --short

Inspect command output before declaring
a test successful.

## 8. Release Criteria

No production release with unresolved
critical security or data integrity issues.

Prototype functionality must not be
presented as secure production functionality.

Use test data until authentication,
authorization and database protection
have been verified.

## 9. Current Resume Point

Complete workspace employee identity
integration with the header and bell.

Investigate missing mention notifications.

Continue central notification development
before moving to My Work.

Update PROJECT_STATE.md and this document
after each major development milestone.

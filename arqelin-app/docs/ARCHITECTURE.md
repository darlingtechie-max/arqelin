# ARQELIN — Technical Architecture

Last updated: December 22, 2026

## 1. Current Technology Stack

- Next.js 16.3.3
- React 19
- TypeScript
- Tailwind CSS
- GitHub Codespaces
- Browser localStorage
- Git version control

Database and authentication providers
have not yet been selected.

## 2. Project Structure

Repository: /workspaces/arqelin
Application: /workspaces/arqelin/arqelin-app

app/
  Dashboard (root page)
  Tickets/
  Cases/
  PromiseTracker/
  Automations/
  Team/
  layout.tsx
  globals.css

components/
  PriorityBadge.tsx
  PrioritySelect.tsx
  NotificationBell.tsx

lib/
  activity.ts
  agents.ts
  automations.ts
  cases.ts
  caseConversion.ts
  caseStatus.ts
  localStorage.ts
  mentions.ts
  notifications.ts
  priority.ts
  promises.ts
  session.ts
  team.ts
  tickets.ts
  ticketStorage.ts
  workload.ts

docs/
  PROJECT_STATE.md
  ROADMAP.md
  ARCHITECTURE.md
  TESTING.md

Structure reflects known development history.
Inspect repository for subsequent changes.

## 3. Product Design

Maintain established brand identity:
- Navy blue
- Cream
- Orange accents

Use consistent navigation, readable tables,
responsive layouts and accessible controls.

Review existing layouts after completing Team
and before building Customers.

## 4. Current Storage Architecture

Business records currently use seed data
and browser localStorage.

Limitations:
- Records are browser-specific.
- No cross-device synchronization.
- No central database.
- No secure access enforcement.
- Browser data can be lost.
- Sequential references are not safe
  for concurrent multi-user creation.

Do not use real sensitive business data
in the current prototype.

## 5. Target System Architecture

Frontend
  -> Authentication and authorized APIs
  -> Business logic and validation
  -> Central relational database
  -> Backups and recovery

Additional services:
- Background jobs
- Scheduled reminders
- Notification delivery
- File storage
- External integrations
- Error monitoring

Supabase and PostgreSQL are candidates.
No provider has been approved or installed.

## 6. Proposed Database Entities

- Companies and workspaces
- User accounts
- Employee profiles
- Roles and permissions
- Support groups
- Group memberships
- Customers
- Tickets
- Cases
- Customer promises
- Tasks
- Conversations and messages
- Internal notes
- Employee mentions
- Assignments
- Activity and audit records
- Notifications
- Notification preferences
- Automation rules
- Automation execution records
- Attachments
- Announcements
- Integration configurations

This is a conceptual entity list,
not a finalized database schema.

## 7. Data Integrity Requirements

- Use stable unique identifiers.
- Replace name-based relationships with IDs.
- Enforce database relationships.
- Generate unique ticket references safely.
- Validate data on the server.
- Preserve assignment and activity history.
- Prevent duplicate events.
- Use transactions for related operations.
- Prevent accidental record deletion.
- Define archival and retention policies.
- Support safe database migrations.

## 8. Team and Assignment Rules

Employee availability and account activity
are separate concepts.

Only eligible active employees should
receive new assignments.

Support group and owner must be compatible.

Reassignment must update workload counts
for both previous and new owners.

Employees with outstanding work cannot
be deactivated without proper reassignment.

Unassigned work must remain visible.

Unstaffed groups require warnings
and appropriate escalation paths.

## 9. Employee Identity

Current prototype:
lib/session.ts provides a temporary
browser-based employee identity.

This is not authentication.

Future:
- Secure employee accounts
- Company registration and invitations
- Session management
- Password recovery
- Server-verified identity
- Role-based permissions

Replace temporary System attribution
for human-initiated reassignments with
the authenticated employee identity.

Preserve genuine automated system events.

## 10. Employee Privacy

Separate work contact information from
private emergency contact information.

Private employee contact details must
only be accessible to authorized personnel.

Customers must not access internal workload,
private contact details or internal notes.

Employee profiles, My Work and account
settings serve different purposes.

## 11. Customer Architecture

Customers must have stable identifiers.

Customer profiles should consolidate:
- Contact information
- Ticket history
- Case history
- Complaints
- Customer commitments
- Relevant communication history

Internal customer records and external
customer portals require different permissions.

## 12. Communication Architecture

Distinguish:
- Customer messages
- Agent replies
- Internal notes
- Activity history
- System events

Internal notes must never be delivered
to customers.

Current replies are stored locally.
Actual external delivery is pending.

Mentions should reference employee IDs.
Case collaboration must follow the same
privacy rules as ticket collaboration.

## 13. Notification Architecture

One shared notification system.

Supported categories:
- Mentions
- Assignments and reassignments
- Customer replies
- Status updates
- Tasks
- Reminders
- Overdue commitments
- Escalations
- Approvals
- Daily briefings
- Announcements
- Automation alerts
- System updates

Recipients must be determined automatically
from authenticated identity and permissions.

Do not require employee selection
inside the notification bell.

Support unread counts, filters, read status,
bulk read controls and accurate links.

Avoid duplicate notifications.

Scheduled delivery and reliable retries
require backend services.

Current note saving and notification saving
are separate browser operations.
A failed notification write can leave
a saved note without its notification.

This requires reliable backend event handling.

## 14. Security Requirements

- Isolate company workspace data.
- Enforce authorization on the server.
- Apply least-privilege access.
- Protect internal communications.
- Protect employee and customer data.
- Validate all incoming requests.
- Keep secrets outside source code.
- Use secure environment variables.
- Apply rate limits.
- Maintain security audit records.
- Use HTTPS in production.

Frontend filtering alone is not security.

## 15. Backup and Disaster Recovery

Source code protection:
- Git commits
- Remote repository synchronization
- Verified development checkpoints

Database protection:
- Automated backups
- Defined backup retention
- Recovery procedures
- Tested restoration
- Monitoring and failure alerts

Source code backups do not protect
browser-stored business records.

Earlier December 2 backups were verified.
Newer changes require a fresh checkpoint.

## 16. Deployment Requirements

- Successful production build
- TypeScript and lint verification
- Secure environment configuration
- Database migrations
- Authentication verification
- Hosting and domain configuration
- Error monitoring
- Backup restoration testing
- End-to-end functional testing

Production deployment must not expose
unfinished security mechanisms.

## 17. Architecture Decisions Pending

- Database and authentication provider
- Final database schema
- Company isolation strategy
- Hosting provider
- Background job infrastructure
- Notification delivery channels
- AI provider and usage controls
- External integration providers
- Backup retention and recovery targets
- Infrastructure and operating costs

Evaluate costs before purchasing services.
Avoid unnecessary paid dependencies.

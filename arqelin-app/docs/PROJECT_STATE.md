# ARQELIN — Project State

Last updated: December 22, 2026
Founder: Sunday Merit Chiamaka
Project started: August 25, 2026

## Product Vision
Arqelin is a customer support, resolution,
team collaboration and follow-through platform
for businesses.

## Development Environment
- GitHub Codespaces
- Next.js, React, TypeScript and Tailwind CSS
- Branch: main
- App directory: arqelin-app
- Development port: 3000

## Current Development Status
Frontend prototype under development.
Browser localStorage is currently used.
No production database or authentication yet.

## Existing Features
- Dashboard
- Ticket management
- Case management
- Promise Tracker
- Automations prototype
- Team management
- Support groups
- Individual employee profiles
- Employee workload tracking
- Ticket assignment and reassignment
- Internal notes and conversation history
- Employee mentions and profile links
- Notification storage and bell prototype

## Current Milestone
Step 35.2: Central notification system.

## Latest Changes
- Notification categories expanded.
- Duplicate detection includes event type.
- Recipient filtering implemented.
- Individual read status implemented.
- Shared demo employee session created.

## Exact Resume Point
Step 35.2.14:
Confirm clearCurrentEmployee exists in
lib/session.ts.

Then connect workspace employee identity
to the header and notification bell.

Remove the employee selector from the bell.

## Known Issues
- Mention notification retrieval not verified.
- Notification bell showed no notifications
  for James Philip during testing.
- Latest TypeScript and build checks pending.
- Earlier ESLint errors require resolution.
- Notification destination currently opens
  the ticket rather than the exact note.

## Next Development Sequence
1. Complete central notification foundation.
2. Build My Work.
3. Implement unassigned work monitoring.
4. Implement unstaffed group warnings.
5. Complete Team verification.
6. Review existing frontend layouts.
7. Build Customers and remaining frontend.
8. Design database and backend.
9. Implement real authentication.
10. Integrate, test, secure and deploy.

## Development Rules
- Finish and verify each milestone.
- Avoid unnecessary scope expansion.
- Never confuse prototype with production.
- Preserve existing functionality.
- Record outstanding requirements.
- Protect source code and business data.
- Maintain documentation at milestones.

## Target
Aim for a functional MVP before January 2,
2027, without compromising security or
data integrity.

Full production readiness is not guaranteed
by this deadline.

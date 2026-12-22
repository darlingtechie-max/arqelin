# ARQELIN — Development Roadmap

Last updated: December 22, 2026

Status definitions:
BUILT: Implemented in the prototype.
VERIFIED: Specific functionality tested.
PENDING: Not yet implemented.
Production readiness requires further testing.

## Phase 1 — Core Workspace

- [x] Dashboard prototype
- [x] Ticket management
- [x] Ticket creation and reference numbers
- [x] Ticket categories and priorities
- [x] Dynamic ticket statistics
- [x] Case management
- [x] Ticket-to-case conversion
- [x] Promise Tracker
- [x] Automations prototype
- [ ] Complete regression testing

## Phase 2 — Team and Collaboration

- [x] Team directory
- [x] Employee creation and editing
- [x] Employee deactivation safeguards
- [x] Support group management
- [x] Employee workload statistics
- [x] Ticket assignment and reassignment
- [x] Assignment history
- [x] Individual employee profiles
- [x] Employee search and filters
- [x] Professional Team table layout
- [x] Conversation and internal note separation
- [x] Internal note persistence
- [x] Employee mention suggestions
- [x] Clickable employee mentions
- [ ] Case collaboration and mentions
- [ ] Employee messaging
- [ ] My Work workspace
- [ ] Personal task management
- [ ] Unassigned ticket monitoring
- [ ] Unstaffed support group warnings
- [ ] Inactivity and escalation rules
- [ ] Complete Team verification

## Phase 3 — Central Notifications

CURRENT MILESTONE

- [x] Notification data model
- [x] Browser notification storage
- [x] Recipient filtering
- [x] Duplicate prevention foundation
- [x] Individual read status
- [x] Notification bell prototype
- [x] Expanded notification categories
- [x] Shared demo employee session
- [ ] Connect employee identity to header
- [ ] Remove employee selector from bell
- [ ] Fix and verify mention notifications
- [ ] Assignment notifications
- [ ] Reassignment notifications
- [ ] Customer reply notifications
- [ ] Status update notifications
- [ ] Task notifications
- [ ] Follow-up reminders
- [ ] Overdue alerts
- [ ] Escalation notifications
- [ ] Approval requests
- [ ] Daily work briefings
- [ ] Company announcements
- [ ] Automation and integration alerts
- [ ] System updates
- [ ] Notification categories and filters
- [ ] Unread notification counter verification
- [ ] Mark all as read
- [ ] Accurate destination links
- [ ] Notification preferences
- [ ] Notification history
- [ ] Complete notification verification

Backend-dependent requirements:
- Secure recipient identification
- Role-based notification access
- Scheduled notification delivery
- Cross-device synchronization
- Reliable delivery and retry handling

## Phase 4 — Frontend Completion

- [ ] Review existing layouts after Team
- [ ] Preserve established brand colours
- [ ] Improve responsive layouts
- [ ] Customers directory
- [ ] Individual customer profiles
- [ ] Customer complaint history
- [ ] Customer ticket and case history
- [ ] Customer commitments and interactions
- [ ] Arqelin AI functionality
- [ ] Analytics
- [ ] Settings
- [ ] Account profile
- [ ] Navigation consistency
- [ ] Loading and empty states
- [ ] Error handling
- [ ] Accessibility
- [ ] Complete frontend verification

## Phase 5 — Database and Backend

- [ ] Evaluate database providers
- [ ] Design relational database schema
- [ ] Company workspace isolation
- [ ] Employee and customer identifiers
- [ ] Replace name-based relationships with IDs
- [ ] Database migrations
- [ ] Backend APIs
- [ ] Input validation
- [ ] Database constraints
- [ ] Reliable unique ticket references
- [ ] Replace localStorage business records
- [ ] Secure file and attachment storage
- [ ] Audit logs
- [ ] Background jobs and scheduled events
- [ ] Data import and export
- [ ] Backup and recovery procedures
- [ ] Test database restoration

## Phase 6 — Authentication and Security

- [ ] Company registration
- [ ] Employee invitations
- [ ] Secure login and logout
- [ ] Password recovery
- [ ] Session management
- [ ] Role-based access control
- [ ] Company data isolation
- [ ] Employee account deactivation
- [ ] Authenticated activity attribution
- [ ] Replace temporary System attribution
      for human-initiated assignments
- [ ] Preserve genuine system events
- [ ] Internal note access restrictions
- [ ] Private employee contact protection
- [ ] Customer-facing contact permissions
- [ ] API authorization
- [ ] Rate limiting
- [ ] Security and privacy review

## Phase 7 — Integration and Deployment

- [ ] Connect frontend to backend
- [ ] Verify persistent database records
- [ ] Real notification delivery
- [ ] Real customer communication delivery
- [ ] Environment variable management
- [ ] Production hosting
- [ ] Domain configuration
- [ ] HTTPS
- [ ] Error monitoring
- [ ] Automated backups
- [ ] Performance testing
- [ ] End-to-end testing
- [ ] Production security verification
- [ ] Pilot business onboarding

## Phase 8 — Future Expansion

- Customer self-service portal
- Knowledge base
- Omnichannel support integrations
- Social media comment automation
- Email and messaging integrations
- Advanced AI-assisted support
- Advanced workflow automation
- SLA management
- Advanced reporting
- Subscription and billing management

These requirements must be evaluated,
prioritized and designed before implementation.

## Release Rules

Do not onboard real businesses until core
security, authentication, database integrity,
permissions and recovery have been verified.

Do not mark a feature as production-ready
merely because its interface exists.

The January 2 target is an MVP goal,
not permission to bypass safety requirements.

# ARCHITECTURE_ALIGNMENT_DECISION.md

## Decision: Runtime Evolution

The implementation environment has evolved from the initial PHP Native + SQLite blueprint to:

**Frontend:**
React + Vite

**Backend:**
Node.js + Express

**Database:**
SQLite (better-sqlite3)

## Reason for Evolution
- AI Studio runtime compatibility (native Node.js support is better optimized).
- Faster development cycle in this environment.
- Superior frontend/backend integration using TypeScript.
- Lower implementation friction for the current project scope.

## Unchanged Scope
- SQLite First (persistent storage)
- Moodle Separation (Academic Engine)
- Membership Architecture
- CMS Architecture
- User Lifecycle
- Database Domain Model

## Status
APPROVED FOR CONTINUATION

All future work MUST align with the React + Node.js/Express + SQLite stack.

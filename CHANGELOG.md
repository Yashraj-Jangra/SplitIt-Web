# Changelog

All notable changes to the SplitIt Web application and API backend are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] - `dev`

### 🐛 Fixes & Cross-Platform Parity
- **Settlement History Filtering & Event Display (`1388b4a`)**: Added `getHistoryForSettlement(settlementId, groupId)` in `src/lib/services/history.service.ts`, enabled `settlementId` filtering on `GET /api/history`, and included `'settlement_created'` in `src/components/settlements/settlement-list-item.tsx`.
- **Per-Person Expense Update Audit Diffs (`272ecf2`)**: Added `diffSplitParticipants` and `diffPayers` in `packages/core/src/history.ts`, hydrated participant names in `src/lib/services/expense.service.ts`, and filtered legacy generic placeholders in `expense-list-item.tsx` and `group-history.tsx` (`19/19` tests in `history-audit.test.ts`).
- **Global Quick-Action Trigger & Split Form Polish (`9591f85`, `1ff6fb4`, `579b508`)**: Fixed ghost trigger buttons in `global-quick-actions.tsx` / dialogs, added initial equal percentage distribution & live share pricing in `expense-form.tsx`, and restored mobile "New Group" Sheet trigger in `create-group-dialog.tsx`.

---

## [0.6.0] - 2026-10-31

### 🚀 Self-Hosted FCM v1 Direct Push & CI/CD Pipeline (`PR #25`)
- **Direct FCM Push Engine (`792e182`, `e32acd1`)**: Replaced third-party push hops with direct Google OAuth2 Service Account JWT dispatch via `googleapis` (`fcm-push.ts`), high-priority delivery, TTL metadata, and dead-token auto-pruning across `dispatch.service.ts` and `/api/push/subscribe`.
- **Deployment & Secret Wiring (`638ad0c`)**: Configured Firebase service-account variables (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) in `.github/workflows/deploy.yml` and `docker-compose.yml`.

---

## [0.5.2] - 2026-10-30

### 🛡️ AI Chat Session Cap & Push Optimization (`PR #23`, `PR #24`)
- **30-Message Session Guardrail (`c8b722c`)**: Enforced the 30-user-message AI chat limit in `src/components/ai/chat-panel.tsx` and validated `body.history` on `POST /api/ai/chat` (`src/app/api/ai/chat/route.ts`).
- **Push Priority & Token Pruning (`e32acd1`)**: Added high-priority delivery metadata and stale-token cleanup in push dispatchers.

---

## [0.5.1] - 2026-10-28

### 🔒 Security Hardening, Audit Integrity & Notification Channels (`PR #22`)
- **Android Categorized Notification Channels (`be988ea`)**: Mapped all 16+ notification event types in `getNotificationChannelId` (`expenses`, `settlements`, `reminders`, `budgets`, `groups`, `announcements`).
- **Authorization & Double-Entry Guardrails (`ae2f678`, `ca796c1`)**: Restricted destructive/archive routes to group creators/admins, blocked mutations on archived groups, verified zero unsettled balances prior to account deletion, enforced profile field whitelisting, and added restorable `settlement_deleted` audit logs (`0b40c3a`, `48e6091`, `c7d3d26`).

---

## [0.5.0] - 2026-10-14

### 🌐 Mobile Ecosystem & `@splitit/core` Integration (`PR #21`)
- **Shared Business Logic Engine (`packages/core`)**: Unified split rounding, penny-reconciled equal splits, payer-priority allocation, category keyword classification, history log parsing, and balance history calculation across web and mobile.
- **Caching & Lightweight Endpoints (`20a01d7`)**: Added `/api/groups/[id]/members` and TTL caches (`balanceCache`, `userGroupsCache`) with targeted mutation invalidation.
- **Mobile Social Auth & Trusted Origins (`bfc48ab`, `9f10bf2`)**: Added mobile social OAuth forwarding and production origin support.

---

## [0.4.1] - 2026-09-26 / [0.4.0] - 2026-09-25

- Released AI budget planning, shortfall auto-balancing, group budget analytics, and expanded Vitest test coverage (`PR #19`, `PR #20`).

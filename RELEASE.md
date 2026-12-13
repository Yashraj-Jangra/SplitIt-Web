# SplitIt Web Releases

Official release documentation for the SplitIt Next.js web application and shared API backend (`Yashraj-Jangra/SplitIt-Web`).

---

## [v0.6.0] - 2026-10-31 (Latest Production Release on `master`)

> **Merge Commit**: `db7c04e` (PR #25)  
> **Version Constant (`src/lib/version.ts`)**: `APP_VERSION = '0.6.0'` · `BUILD_NUMBER = '2026.10.31'` · `stable`  
> **Runtime**: Next.js 15.3.8 · React 18.3.1 · Better Auth · Oracle Autonomous DB

### 🚀 Highlights
- **Self-Hosted FCM v1 Direct Push Engine**: Native mobile notifications dispatch directly via Firebase Cloud Messaging HTTP v1 using OAuth2 Service Account JWTs, preserving Android OS channel routing, `#00C4CC` accent tint, high priority, and dead-token pruning.
- **ARM64 Docker CI/CD Deployment**: Automated multi-stage `linux/arm64` Docker build & GHCR publish pipeline in `.github/workflows/deploy.yml` triggered on pushes to `master`.

### 🔧 Verification Baseline (`master` + `dev`)
- Typecheck: `npx tsc --noEmit` (`0` errors)
- Unit Tests: `npm test` (`vitest run` — `11` test files, `145/145` tests passing)

---

## [v0.5.2] - 2026-10-30

> **Merge Commits**: `f05fca2` (PR #23), `5866ffb` (PR #24)

- Enforced 30-user-message AI chat session cap in UI and `POST /api/ai/chat` API guardrail.
- Added high-priority TTL push payloads and automatic invalid push-token cleanup.

---

## [v0.5.1] - 2026-10-28

> **Merge Commit**: `0eb1499` (PR #22)

- Added Android notification channel tagging across expense, settlement, budget, reminder, group, and announcement events.
- Hardened core debt simplification (`EPSILON = 0.005`), split validation, archived-group immutability, group delete/archive authorization, and account deletion unsettled-balance checks.
- Implemented full settlement deletion & restoration audit logs with settlement date parity.

---

## [v0.5.0] - 2026-10-14

> **Merge Commit**: `8d770a5` (PR #21)

- Integrated shared `@splitit/core` split/history/category/balance-history logic across Web & Mobile.
- Added `/api/groups/[id]/members` lightweight endpoint and bounded `balanceCache` / `userGroupsCache`.

---

## [v0.4.1] - 2026-09-26 & [v0.4.0] - 2026-09-25

- Added AI financial budget planning proposals, shortfall auto-balancing, and activity audit tracking (`PR #19`, `PR #20`).

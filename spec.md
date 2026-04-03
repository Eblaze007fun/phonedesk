# PhoneDesk

## Current State
The backend (`src/backend/main.mo`) is fully implemented with:
- `pushSms`, `pushCall`, `getSms`, `getCalls`, `markSmsRead`, `clearData`, `getStats`, `listIdentifiers`
- Stable storage using array-of-tuples pattern

The frontend has all page files (LockPage, EntryPage, MainApp, InboxPage, OutboxPage, CallLogsPage, DashboardHome, SettingsPage, ApiDocsPage) and a `usePolling` hook that polls every 3 seconds.

The `backend.d.ts` types are defined. However the `declarations/backend.did.d.ts` shows `_SERVICE {}` (empty), meaning the Motoko actor has not been bound to the generated declarations yet — the frontend uses `(actor as any).getSms(...)` casts to work around this.

## Requested Changes (Diff)

### Add
- Nothing new functionally. The user confirmed build of the full existing design.

### Modify
- Ensure the frontend correctly wires to the backend actor using the proper ICP SDK pattern
- Fix `usePolling.ts` to use typed actor calls (remove `as any` casts)
- Ensure all pages are complete, display real data, and use the `usePolling` hook
- Confirm `InboxPage`, `OutboxPage`, `CallLogsPage`, `DashboardHome` pass correct props
- Confirm `ApiDocsPage` includes the correct endpoint documentation and ADB/Tasker/MacroDroid guide
- Confirm `SettingsPage` includes phone bridge setup instructions
- Ensure polling interval is 3 seconds for real-time feel

### Remove
- Remove all sample/mock data fallbacks once real data is available (keep as initial state placeholder only)

## Implementation Plan
1. Verify and fix `useActor.ts` hook to correctly instantiate the backend actor
2. Fix `usePolling.ts` to use typed calls against `backendInterface`
3. Complete all page components with proper prop wiring and UI
4. Ensure `ApiDocsPage` has canister endpoint URLs and full Tasker/MacroDroid/ADB integration guide
5. Ensure `SettingsPage` has phone bridge setup
6. Validate and build

# finance Feature

## Feature Description
Budgeting and expense tracking.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
Auto-categorization, burn-rate forecasting, alerting.

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

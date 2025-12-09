# health Feature

## Feature Description
Medical records, appointments, and symptom tracking.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
Proactive reminders, trends, and follow-up suggestions.

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

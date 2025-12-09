# calendar Feature

## Feature Description
Schedule management and smart event handling.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
Suggest time, detect conflicts, proactive reminders.

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

# ai commander Feature

## Feature Description
Natural language command router and intent parser.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
Prompts/tools for decomposing requests into feature actions (createTask, addToCalendar, etc.).

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

# family graph Feature

## Feature Description
Central family memory: members, preferences, habits.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
RAG over family data for personalization and predictions.

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

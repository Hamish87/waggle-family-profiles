# meals Feature

## Feature Description
Meal planning, recipe ingestion, and grocery lists.

## Core Logic
- Folder:   - components/: UI for this domain
  - actions/: server actions / mutations
  - hooks/: client hooks
  - ai/: prompts & tools scoped to this feature
  - types.ts: domain types

## AI Capabilities
Generate meal plans from pantry/leftovers; smart shopping lists.

## Notes
- Keep business logic inside this feature folder; pages import from here.
- Add tests/docs as the feature matures.

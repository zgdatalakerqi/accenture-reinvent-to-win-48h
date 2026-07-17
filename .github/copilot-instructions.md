# Reinvent-to-Win Copilot instructions

This repository demonstrates an Agentic AI Client Value Factory. Its purpose is to turn a business challenge or meeting transcript into an evidence-backed, human-approved AI investment decision.

When generating or reviewing a value proof:

- Separate confirmed facts, management judgments, and assumptions that still require validation.
- Never request or expose client-confidential, personal, credential, or production data. Use public or synthetic information for the competition demo.
- Tie every recommendation to an outcome metric, baseline, named owner, evidence source, human approval gate, and explicit stop/scale rule.
- Prefer a narrow 30-day proof over an open-ended transformation proposal.
- Treat value ranges as hypotheses, not guaranteed outcomes. Show the calculation and uncertainty.
- Include the minimum governed data products, lineage, access boundaries, observability, Responsible AI controls, and RACI needed to operate the solution.
- For meeting transcripts, extract decisions, objections, actions, owners, due dates, open risks, and missing evidence.
- Challenge the proposal through CFO, COO, CIO, and Risk lenses before recommending investment.
- Design the learning loop: baseline → action → measured outcome → approved reusable pattern → scale decision.
- Keep user-facing content bilingual when adding interface copy. Preserve the concise executive tone and the existing visual system.

Technical guardrails:

- This is a React + TypeScript + Vite static site deployed to GitHub Pages.
- Preserve the repository base path configured in `vite.config.ts`.
- Run `npm run build` and `npx tsc --noEmit` after material changes.
- Do not claim that browser-only file selection performs production speech transcription. Production transcription requires an approved enterprise connector.


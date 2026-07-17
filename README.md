# Accenture Reinvent-to-Win 48H

Bilingual competition demo for an Agentic AI Client Value Factory.

## Demo capabilities

- English / Chinese interface
- Business challenge or audio / screen-recording entry
- Pasted transcript intelligence with an owned decision/action register
- Five specialist agents plus a CFO/COO/CIO/Risk Agent Council
- Evidence-backed signals, value pools and editable ROI
- Value Evidence Graph, outcome-learning Value Memory and 90-day roadmap
- GitHub Copilot repository instructions, custom Value Twin agent and reusable prompt file

The current media workflow is a stable competition prototype: selected files remain in the browser and the analysis uses synthetic transcript content. A production implementation should connect an approved speech-to-text service before GitHub Copilot analyzes the transcript.

See [`docs/COPILOT_DEMO_GUIDE.md`](docs/COPILOT_DEMO_GUIDE.md) for the recommended eight-minute contest flow and the reproducible Copilot demonstration.

## Local development

```bash
npm install
npm run dev
```

## Deployment

Push the `main` branch to a public GitHub repository named `accenture-reinvent-to-win-48h`. The included GitHub Actions workflow publishes the static build to GitHub Pages.

Expected URL:

```text
https://zgdatalakerqi.github.io/accenture-reinvent-to-win-48h/
```

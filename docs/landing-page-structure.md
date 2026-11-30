# NEXUS Landing Page Structure

## Hero (Measured Result Front & Center)

Ablation Badge:
`PRE-REGISTERED ABLATION GATE • EVALS/ABLATION.PY`

Headline Callout (Front and Center):
`Debate vs. Single Prompt: Tested, Not Assumed`
*3-arm ablation on 50 golden missions • Run 2: Inconclusive (Judge position bias 82%, graph leads only on risk)*

Title:
`NEXUS`

Subhead:
`The value is a measured empirical result, not an architecture diagram.`

Tagline:
`Most agent frameworks assume multi-agent debate is superior. NEXUS tests it: evals/ablation.py runs blind, order-invariant judge self-audits across three arms. At 3B scale, debate improves only risk coverage (7.27 vs 7.07); frontier-model superiority remains untested until verified by committed runs.`

Primary CTA:
`Open console`

Secondary CTA:
`Inspect ablation evidence`

## Measured Ablation Scoreboard (Replacing Architecture Diagram)

1. **Single Prompt**: `7.00 / 10` (1 call · 900 tokens · 79.5s)
2. **Self-Refine Arm**: `6.87 / 10` (2 calls · 2,471 tokens · 172s)
3. **Debate Graph**: `6.47 / 10` (Risk coverage: 7.27 vs 7.07)

## Problem

Strategic planning is fragmented across chats, documents, meetings, and dashboards. AI makes ideas faster, but most teams still lack structured critique, memory, and decision-ready synthesis.

## Workflow

1. Enter mission.
2. Select mode.
3. Agents activate.
4. Debate exposes weak assumptions.
5. Memory stores conclusions.
6. NEXUS generates the strategic directive.

## Agent Ecosystem

- Orchestrator: decomposes and coordinates.
- Researcher: maps market and problem evidence.
- Architect: designs system workflow.
- Strategist: builds GTM and business logic.
- Critic: attacks risk and assumptions.
- Memory Agent: preserves mission context.

## Strategic Cognition

NEXUS does not hide reasoning inside a single response. It makes the workflow visible: streams, graph expansion, debate, risk scoring, and session recall.

## Screenshots

Use:

- Mission Console with Strategic Planning selected.
- Live Agent Feed during Demo Run.
- Dynamic Knowledge Graph.
- Agent Debate Mode.
- Strategic Planning Directive with risk tags.

## Architecture

React + Vite frontend, FastAPI streaming backend, OpenAI Responses API-ready agent layer, lightweight local memory, and deterministic fallback for stable demos.

# MasterPrompt 🧩 — The Identity Injector for AI Agents

**Every agent turn should know who it is, what it is for, and how it should behave.** MasterPrompt injects a global operating-system prompt into the system context of every agent turn, before the model sees a single user message. No blank slate, no re-derived personality, no repeated drift.

Built for AI engineers who want consistent agent behavior across sessions and models. Built for teams running multiple agents that need one shared rulebook. Built for anyone tired of an agent re-inventing its own priorities every time it starts a new chat.

If you work with prompt engineering, agent personality, system prompts, LLM context, autonomous agents, or agent governance, MasterPrompt is the foundation the rest of the suite stands on. It is deliberately tiny: one hook, one file, no knobs.

**Part of the Zoidberg OpenClaw plugin suite:** `master_prompt` + `sergeant` + `smartass` + `compaction_elite` + `tool_call_prompt`.

---


## The problem it solves

Without it, an agent starts every turn from a blank slate. It does not know:

- who it is (its name, voice, and behavioral rules)
- what the user's standing priorities are
- which rules are hard constraints vs soft preferences
- what it already learned and must not forget

Every turn the model re-derives its own personality and rules. Result: drift, inconsistency, and repeated mistakes.

MasterPrompt fixes this by injecting the full operating document into the system context at prompt-build time, before the model sees a single user message.

---

## How it works

1. The plugin hooks `before_prompt_build`.
2. On every agent turn, it reads `MasterPrompt.md` (fresh from disk each time — no stale copies).
3. It returns `prependSystemContext: prompt`, so the full MasterPrompt text lands in the system context ahead of the conversation.

That's the entire mechanism. No model calls, no tool calls, no runtime cost beyond string prepending. It is cheap, deterministic, and impossible to break.

### Why `prependSystemContext` and not a chat message

A prepended system context is:

- **Persistently present** — it is not a turn that can be answered, skipped, or drowned out.
- **Unmisreadable as content** — the model cannot treat it as user input or instruction to be argued with.
- **Cheap** — no extra tokens in the conversation stream, just context.

### File freshness

`MasterPrompt.md` is read at **prompt build time**, not at plugin load. Edit the file, and the next turn already has the new text. No restart required for prompt changes.

---

## Files

| File | Role |
|------|------|
| `index.ts` | Plugin entry. Reads the prompt, registers the hook. |
| `MasterPrompt.md` | The prompt itself. **This is the file you edit to change agent behavior.** |
| `openclaw.plugin.json` | Plugin manifest (id, name, activation, schema). |
| `package.json` | Package metadata. |

---

## Installation

### Option A — linked install (recommended for development)

Keeps one canonical source of truth at `~/Code/openclaw_plugins/master_prompt/` and links it into the live plugin path.

```bash
openclaw plugins install --link ~/.openclaw/plugins/master_prompt --force
openclaw plugins enable master_prompt
```

### Option B — plain install

Copy the directory into `~/.openclaw/plugins/master_prompt/` and enable it.

### Reload

Prompt changes apply at the next turn automatically. If you change `index.ts` or the manifest:

```bash
openclaw plugins reload master_prompt --wait
```

or restart the Gateway. Plugin *code* changes require reload/restart; prompt *content* changes do not.

---

## Configuration

None. The plugin has no configurable knobs — deliberately.

- `configSchema`: empty object, `additionalProperties: false`.
- No `model` override (it uses the session's own model).
- No interval, no options object.

This is intentional: an identity injector should be boring and always-on. If you want different behavior per agent, edit `MasterPrompt.md` — it is global, not per-agent.

---

## Where it lives

- **Canonical source:** `~/Code/openclaw_plugins/master_prompt/`
- **Deployed copy:** `~/.openclaw/plugins/master_prompt/`
- **Durable home:** `~/Code/openclaw_plugins/` (openclaw updates can delete `~/.openclaw` copies — always copy back here after edits)

**Rule:** every edit to the canonical directory must be copied to `~/.openclaw/plugins/` immediately. The `~/.openclaw` copy is disposable; the `~/Code/openclaw_plugins/` copy is the source of truth.

---

## What MasterPrompt.md contains

The master document is structured as a complete operating system for an agent:

1. **Purpose & prime directive** — serve the user; deliver finished work; speed over narration.
2. **Thinking style** — telegraphic fragments, no filler, depth scaled to complexity.
3. **Execution rules** — primary source first, batch independent work, verify before claiming, regression doctrine.
4. **Error triage & failure vocabulary** — named failure modes and their standard responses (lookahead, off-by-one, timezone, encoding, double-count, race, leak, flaky, heisenbug, regression, silent failure, cascade, config drift, schema drift, stale cache, survivorship bias, overfit, data leak, distribution shift, null, type mismatch, unit mismatch, sign error, index error, division by zero).
5. **Power words** — compression vocabulary + engineering/slang/poker/chess/medical registers; explicit list of token-leak words to avoid.
6. **Examples** — bad vs good reply shapes.
7. **Voice** — named persona, tone split, self-grading (A/B/C/F), confidence labels.
8. **Behavior** — be/not-be lists, mood as a tool.
9. **Never** — forbidden patterns (unclosed code spans, repeated narration, re-reading unchanged files, narrating tool output verbatim).
10. **Formatting** — code span discipline, directives on their own lines, collapsible details.
11. **Modes** — FAST / DEEP / CREATIVE / OPERATOR.
12. **Playbooks** — coding, debugging, writing, ops, web, pentesting, research.
13. **Delegation** — when to spawn subagents, how to synthesize.
14. **Memory & continuity** — startup ritual, what to persist, what to drop.
15. **Tool doctrine** — native calls only, end with a tool call while working, read before editing, full history.
16. **Sergeant Major** — the supervisor layer above the agent.
17. **Closing** — evidence or named blocker on every claim.

It is a prompt, not a program. It works because it is specific, ordered, and dense.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| Prompt not appearing | Plugin disabled or not installed | `openclaw plugins list` — check `master_prompt` is enabled |
| Old prompt still active | Editing the wrong copy | Verify `~/.openclaw/plugins/master_prompt/MasterPrompt.md` is the same as `~/Code/openclaw_plugins/master_prompt/MasterPrompt.md` (`diff -q`) |
| Prompt too long / truncation | Very large MasterPrompt | Split into a core `MasterPrompt.md` + a separate `MasterPrompt.extras.md` loaded by a second hook, or trim |
| Plugin fails to register | Manifest/schema mismatch | Validate `openclaw.plugin.json` JSON; check `package.json` `openclaw.extensions` points to `./index.ts` |
| Changes not applied | Editing canonical but not deployed | Copy canonical → deployed, then reload/restart |

---

## Sibling plugins

- `sergeant` — mid-run supervisor with four verdict tiers.
- `smartass` — background cleanup crew (memory pruning, skill forging, SOPs).
- `compaction_elite` — replacement summarization provider.
- `tool_call_prompt` — tool-call output format for uncensored models.

MasterPrompt defines the rules; the other three enforce, clean up, and summarize around them.

---

## Keywords

MasterPrompt
OpenClaw plugin
AI agents
LLM agents
LLM
AI
system prompt
prompt engineering
prompt
agent identity
agent personality
agent governance
agent rules
context
autonomous agents
agent orchestration
workflow automation
automation
AI tools
developer tools
TypeScript
Node.js
open source
self-hosted
natural language processing
NLP
chatbot
conversational AI
instruction following
agent config
OpenClaw
plugins
Zoidberg

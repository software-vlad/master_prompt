# MasterPrompt 🧩 — The Identity Injector for AI Agents

**Without it, every agent turn is a fresh negotiation.** The model re-decides who it is, what matters, and what is forbidden every time it starts a chat — so you get inconsistent behavior, repeated mistakes, and a workspace shared by five different personalities. MasterPrompt fixes that by injecting one written operating system into the system context of every agent turn, before the model sees a single user message. It is the smallest plugin in the Zoidberg suite and the one everything else assumes.

**Part of the Zoidberg OpenClaw plugin suite:** `master_prompt` + `sergeant` + `smartass` + `compaction_elite` + `tool_call_prompt`.

---

## What OpenClaw does before — and why that is expensive

OpenClaw starts every agent turn with a capable model and a transcript. It does not carry your rules with it. Every turn:

- the model re-derives its own persona, priorities, and constraints from the conversation,
- anything it learned in a previous chat is gone unless it is in the transcript,
- and nothing guarantees the same agent behaves the same way across sessions, models, or tools.

The cost is inconsistency: an agent that was careful yesterday is casual today, not because it changed its mind but because nothing told it what "careful" means in this workspace. You end up re-explaining the rules every time, which is exactly the context you were trying to save.

## What Zoidberg does after — one file, every turn

`master_prompt` hooks `before_prompt_build` and returns `prependSystemContext` with the full `MasterPrompt.md` text. That text lands in the system context ahead of the conversation, every turn, forever. It is read from disk at prompt-build time — edit the file, and the next turn already has the new text. No restart, no model call, no runtime cost beyond string prepending.

| | Before | After |
|---|--------|-------|
| **Identity** | Re-derived every turn | Written once in `MasterPrompt.md`, injected every turn |
| **Rules** | Whatever the conversation implies | Explicit: priorities, hard constraints, voice, failure vocabulary |
| **Consistency** | Different across sessions/models | One source of truth for every agent and session |
| **Cost** | Re-explaining the rules repeatedly | Rules travel with the prompt; no repeated explanation |

---

## Why everyone needs it — not just power users

Any agent doing more than one thing, in more than one session, needs a shared rulebook. The moment you have two agents, two models, or a workspace with several people's interests in it, "the agent knows what to do" stops being true — because "it" changes every time. `master_prompt` is how you make it true: the rules live in a file, not in the model's head. It is also the foundation the other four plugins build on — Sergeant enforces the rules it inherits, Smartass keeps the memory those rules depend on, Compaction Elite preserves them across summaries, and Tool_Call_Prompt gives the agent a reliable way to act on them. Remove it and the rest have nothing to enforce.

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

The master document is a complete operating system for an agent: purpose and prime directive, thinking style, execution rules, error triage and failure vocabulary, power words, examples, voice, behavior rules, forbidden patterns, formatting, modes, playbooks, delegation, memory and continuity, tool doctrine, the Sergeant Major layer, and the closing standard. It is a prompt, not a program. It works because it is specific, ordered, and dense.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| Prompt not appearing | Plugin disabled or not installed | `openclaw plugins list` — check `master_prompt` is enabled |
| Old prompt still active | Editing the wrong copy | Verify `~/.openclaw/plugins/master_prompt/MasterPrompt.md` matches `~/Code/openclaw_plugins/master_prompt/MasterPrompt.md` (`diff -q`) |
| Prompt too long / truncation | Very large MasterPrompt | Split into a core file plus extras, or trim |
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

MasterPrompt, OpenClaw plugin, AI agents, LLM agents, LLM, AI, system prompt, prompt engineering, prompt, agent identity, agent personality, agent governance, agent rules, context, autonomous agents, agent orchestration, workflow automation, automation, AI tools, developer tools, TypeScript, Node.js, open source, self-hosted, natural language processing, NLP, chatbot, conversational AI, instruction following, agent config, OpenClaw, plugins, Zoidberg

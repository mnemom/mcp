# Mnemom — pointer repo

**The Mnemom control-plane MCP server (`api.mnemom.ai/mcp`) is retired.**
This repo used to be its canonical home. It is now a pointer: it keeps the
directory/marketplace listing metadata and tells you where things went. It
holds no skill text and no step-by-step instructions. Those live in one place
each (below).

## What replaced it

| You want | Go to |
|---|---|
| The steps for an agent to use Mnemom (one page) | https://docs.mnemom.ai/agent/for-agents.md |
| The Mnemom skill (`skills/mnemom/SKILL.md`) | https://github.com/mnemom/skills |
| Query the docs from an MCP client | docs MCP: `https://docs.mnemom.ai/mcp` |
| The command line | the Mnemom CLI, see the for-agents page |
| Programmatic access | the REST API, https://docs.mnemom.ai |

The marketplace plugins and apps Mnemom has with Anthropic and OpenAI have
become the skill: they point at the skill repo and the for-agents page rather
than carrying a copy.

## Install

1. Install the skill from https://github.com/mnemom/skills (follow that repo's
   README for your client).
2. Follow https://docs.mnemom.ai/agent/for-agents.md for the steps.
3. Optional: add `https://docs.mnemom.ai/mcp` as a connector to query the docs.

Do not point a client at `https://api.mnemom.ai/mcp`; it is retired.

## What is in this repo

- [`server.json`](./server.json): official MCP registry manifest. It now
  describes the docs MCP only.
- [`glama.json`](./glama.json): Glama maintainer claim.
- [`isittrustready/server.json`](./isittrustready/server.json): manifest for
  the separate Is It Trust Ready scanner server (`api.isittrustready.ai/mcp`),
  which is not the retired control-plane MCP.
- [`SUBMISSION-CHECKLIST.md`](./SUBMISSION-CHECKLIST.md): historical.
- [`scripts/check-listings.mjs`](./scripts/check-listings.mjs): run
  `node --test scripts/check-listings.test.mjs`. It fails if a JSON file is
  invalid or a listing names the retired endpoint as a connect URL.
- [`scripts/probe-oauth-flow.sh`](./scripts/probe-oauth-flow.sh): obsolete.

## Links

Website https://www.mnemom.ai · For agents https://www.mnemom.ai/for-agents ·
Docs https://docs.mnemom.ai · Contact support@mnemom.ai

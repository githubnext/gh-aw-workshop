<!-- page-journey: all -->
<!-- page-adventure: advanced -->
<!--
<research-metadata>
  <focus>Network allowlists — controlling which domains an agentic workflow can reach with the `network:` frontmatter key</focus>
  <sources>
    <source>https://github.github.com/gh-aw/reference/network/</source>
    <source>https://github.github.com/gh-aw/reference/sandbox/</source>
  </sources>
  <rationale>Steps 17, 24, and 25 mention `network.allowed` and the firewall in passing, but no step teaches learners to set an allowlist deliberately. Enterprise learners behind proxies and security teams reviewing workflows need a hands-on step that starts from default access, adds one domain, and reads the blocked-request evidence in an audit.</rationale>
</research-metadata>
-->

# Control Network Access with the Firewall

> _Decide exactly which websites your agent can talk to, so a surprise request never leaves your workflow._

<!-- cracktro:scene {
  "v": 1,
  "id": "firewall-allowlist-gate",
  "use": "kinetic.scene",
  "kicker": "Network firewall",
  "title": {"$heading": {"level": 1}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "Every request leaves through the firewall, and only the domains you list get through.",
    "cue": {"$quote": {"alert": "TIP"}}
  },
  "sources": {
    "fm": {"$fence": {"lang": "yaml", "slice": {"from": "^on:"}, "blanks": false}}
  },
  "args": {
    "layout": {"cols": ["code", "flow"], "sizes": [2, 3]},
    "panels": {
      "code": {"kind": "code", "title": "daily-status.md", "src": {"$src": "fm"}},
      "flow": {
        "kind": "diagram",
        "title": "Each request",
        "nodes": [
          {"id": "agent", "label": "Agent", "sub": "in the run", "at": [0, 1]},
          {"id": "firewall", "label": "Firewall", "sub": "network:", "at": [1, 1]},
          {"id": "defaults", "label": "Engine + GitHub", "sub": "defaults", "at": [2, 0]},
          {"id": "contoso", "label": "contoso.com", "sub": "exact match", "at": [2, 1]},
          {"id": "blocked", "label": "example.org", "sub": "⛔ blocked", "at": [2, 2]}
        ],
        "edges": [["agent", "firewall"], ["firewall", "defaults"], ["firewall", "contoso"], ["firewall", "blocked"]],
        "show": []
      }
    },
    "beats": [
      {
        "flow": {"show": ["agent", "firewall", "defaults"], "lit": ["firewall"]},
        "transfer": [{"from": "flow:firewall", "to": "flow:defaults", "text": "engine"}],
        "say": {"$para": {"nth": 2}}
      },
      {
        "code": {"focus": {"$lines": {"in": "fm", "match": "^network:", "through": "^    - defaults"}}},
        "flow": {"lit": ["defaults"]},
        "transfer": [{"from": "flow:firewall", "to": "flow:defaults", "text": "api.github.com"}],
        "say": "Ecosystem names such as defaults expand to a curated domain list, so the engine and GitHub stay reachable."
      },
      {
        "code": {"focus": {"$lines": {"in": "fm", "match": "^    - contoso\\.com"}}},
        "flow": {"show": ["agent", "firewall", "defaults", "contoso"], "lit": ["defaults", "contoso"]},
        "transfer": [{"from": "flow:firewall", "to": "flow:contoso", "text": "contoso.com"}],
        "say": "Plain domains are matched exactly, so contoso.com gets through and nothing else on its name does."
      },
      {
        "code": {"focus": {"$lines": {"in": "fm", "match": "^Summarize"}}},
        "flow": {"show": ["agent", "firewall", "defaults", "contoso", "blocked"], "lit": ["blocked"]},
        "transfer": [{"from": "flow:firewall", "to": "flow:blocked", "text": "example.org"}],
        "say": "The brief asks for example.org, which isn't on the list, so the firewall blocks it and the run summary shows the blocked request."
      },
      {
        "code": {"focus": {"$lines": {"in": "fm", "match": "^network:", "through": "^    - contoso\\.com"}}},
        "flow": {"lit": ["defaults"]},
        "say": {"$quote": {"alert": "NOTE"}}
      }
    ]
  }
} -->

## :dart: What You'll Do

You'll add a `network:` section to one of your workflows so the agent can reach only the domains you name. Then you'll run it and confirm that a request to an unlisted domain is blocked. When you finish, you'll be able to hand your security team a precise [allowlist](https://github.github.com/gh-aw/reference/network/).

## :clipboard: Before You Start

- A compiled workflow from [Step 7](07-your-first-workflow.md) in your practice repository
- Familiarity with reading a run summary from [Step 8b](08b-interpret-your-run.md)

## Steps

### Understand the default

Agentic workflows run behind a [firewall](https://github.github.com/gh-aw/reference/network/). By default the agent can reach a small set of trusted infrastructure domains, such as the ones needed for its [AI engine](https://github.github.com/gh-aw/reference/engines/#built-in-ai-engines) and GitHub. Everything else is blocked. The `network:` key in your [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/#frontmatter-elements) widens or narrows that list.

You can optionally explore [Nothing to steal](https://github.github.com/gh-aw/cracktro/#zero-secret-agents) in the interactive presentation (cracktro).

### Ask your agent to add an allowlist

In your GitHub Copilot app session for the practice repository, ask:

```prompt
Use the `agentic-workflows` skill to update my daily-status workflow so it can only reach github.com and api.github.com, and nothing else.
```

### Review the frontmatter

The agent should produce a section like this one. Ecosystem names such as `defaults` expand to a curated domain list, and plain domains are matched exactly.

```yaml
---
on:
  workflow_dispatch:
permissions:
  contents: read
engine: copilot
network:
  allowed:
    - defaults
    - contoso.com
---

# Network demo

Summarize the repository, then try to fetch https://example.org and report what happened.
```

> [!NOTE]
> Setting `network: {}` blocks all outbound access beyond what the engine itself needs. Use it for workflows that only read repository data.

### Recompile and run

Compile in the terminal, then commit both files:

```bash
gh aw compile
```

[Dispatch](https://github.github.com/gh-aw/reference/triggers/#dispatch-triggers-workflowdispatch) the workflow from the **Actions** tab on GitHub.com, as you did in [Step 8](08-run-your-workflow.md).

### Find the blocked request

Open the finished run and read the firewall section of the summary. The request to `example.org` should appear as blocked. If you want the full report, follow the [audit](https://github.github.com/gh-aw/reference/audit/) walkthrough in [Step 25](25-audit-and-observability.md).

> [!TIP]
> When a legitimate request is blocked, copy that domain from the report into `network.allowed`, recompile, and run again. Add one domain at a time so the list stays reviewable.

## :white_check_mark: Checkpoint

- [ ] Your workflow has a `network:` section listing only the domains it needs
- [ ] `gh aw compile` succeeded and you committed the `.md` and `.lock.yml` files
- [ ] A run showed the request to an unlisted domain as blocked
- [ ] You can explain why `defaults` plus a short list is easier to review than a long one

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->

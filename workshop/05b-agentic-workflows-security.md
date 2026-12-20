<!-- page-journey: all -->
<!-- page-adventure: core -->
# How Agentic Workflows Stay Safe

<!-- cracktro:scene {
  "v": 1,
  "id": "aw-two-boundaries",
  "use": "kinetic.scene",
  "kicker": "Two trust boundaries",
  "title": {"$heading": {"level": 2, "nth": 2}},
  "notes": {
    "summary": {"$para": {"nth": 1}},
    "say": "The sandbox stops data getting out; the safe-output system stops writes getting in.",
    "cue": "Build the two boundaries, then send each scenario's attack at them."
  },
  "args": {
    "layout": {"cols": ["flow", "log"], "sizes": [3, 2]},
    "panels": {
      "flow": {
        "kind": "diagram",
        "title": "One run",
        "nodes": [
          {"id": "input", "label": "Issue or page", "sub": "untrusted", "at": [0, 0.5]},
          {"id": "agent", "label": "AI agent", "sub": "sandboxed", "at": [1, 0.5]},
          {"id": "firewall", "label": "Firewall", "sub": "allowlist", "at": [2, 0]},
          {"id": "safe", "label": "Safe outputs", "sub": "scoped writes", "at": [2, 1]}
        ],
        "edges": [["input", "agent"], ["agent", "firewall"], ["agent", "safe"]],
        "show": []
      },
      "log": {
        "kind": "trace",
        "title": "Try it",
        "items": [
          {"t": "", "kind": "warn", "text": {"$para": {"nth": 7}}},
          {"t": "", "kind": "ok", "text": "Safe outputs reject the push."},
          {"t": "", "kind": "warn", "text": {"$para": {"nth": 9}}},
          {"t": "", "kind": "ok", "text": "The firewall blocks the request."}
        ],
        "show": "none"
      }
    },
    "beats": [
      {
        "flow": {"show": ["input", "agent"], "lit": ["agent"]},
        "say": "The agent reads issues and fetched pages, inside a sandbox with read-only access to your repo."
      },
      {
        "flow": {"show": ["input", "agent", "firewall"], "lit": ["firewall"]},
        "say": "Network traffic leaves through a firewall that only lets the domains you allow through."
      },
      {
        "flow": {"show": ["input", "agent", "firewall", "safe"], "lit": ["safe"]},
        "say": "The agent can't write. It asks, and a separate job with write permissions checks each request."
      },
      {
        "flow": {"lit": ["safe"]},
        "log": {"show": "1-2", "focus": "1-2"},
        "transfer": [{"from": "flow:agent", "to": "flow:safe", "text": "push"}],
        "links": [{"from": "log:2", "to": "flow:safe"}],
        "say": "An injected comment asks for a push to a protected branch. The guardrails reject the request."
      },
      {
        "flow": {"lit": ["firewall"]},
        "log": {"show": "1-4", "focus": "3-4"},
        "transfer": [{"from": "flow:agent", "to": "flow:firewall", "text": "secrets"}],
        "links": [{"from": "log:4", "to": "flow:firewall"}],
        "say": "A fetched page tries to send your secrets out. The firewall blocks the unlisted domain."
      },
      {
        "flow": {"lit": ["agent", "firewall", "safe"]},
        "log": {"focus": null},
        "links": [],
        "say": "Two boundaries, so you can run the agent on a schedule with confidence."
      }
    ]
  }
} -->

## :clipboard: Before You Start

- You've read [What Are Agentic Workflows?](05-agentic-workflows-intro.md)

Letting an AI agent act on your repository on a [schedule](https://github.github.com/gh-aw/reference/triggers/#scheduled-triggers-schedule) only works if it can't do damage. Agentic workflows enforce two trust boundaries so you can run agents in automation with confidence.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/05-agent-run-log-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/05-agent-run-log-light.svg">
  <img alt="Animated GitHub Actions run showing four security jobs: activation validates the agent is authorized to run, agent runs with sandbox, firewall, and integrity filter enabled, detection scans for malicious code, and safe-outputs applies changes within guardrails" src="images/05-agent-run-log-light.svg">
</picture>

## Safe by design: sandbox + guardrailed outputs

- **A [sandbox](https://github.github.com/gh-aw/reference/sandbox/) around the agent.** The agent runs isolated inside the [Agent Workflow Firewall](https://github.github.com/gh-aw/reference/sandbox/), with **read-only** access to your repo and [network egress](https://github.github.com/gh-aw/reference/network/) limited to the domains you allow. Even if a [prompt injection](https://github.github.com/gh-aw/reference/threat-detection/) or a compromised tool tries to reach out or exfiltrate data, the firewall blocks anything outside the [allowlist](https://github.github.com/gh-aw/reference/network/).
- **A guardrailed [safe-output](https://github.github.com/gh-aw/reference/safe-outputs/) system for writes.** The agent never holds write [permissions](https://github.github.com/gh-aw/reference/permissions/). Instead, it emits a *structured request* — "create this issue," "post this comment" — and a separate, permission-scoped job validates and executes it, applying per-operation limits (max counts, label and title constraints, allowed repos). That separation gives you least privilege, defense against prompt injection, and a full [audit trail](https://github.github.com/gh-aw/reference/audit/) of every action.

The security jobs in the run log above map to these boundaries: **activation** checks the agent is authorized to run, the **agent** runs sandboxed behind the firewall, **[detection](https://github.github.com/gh-aw/reference/threat-detection/)** scans for malicious behavior, and **safe-outputs** applies changes within the guardrails.

You can optionally explore [Safety and control](https://github.github.com/gh-aw/cracktro/#safety-and-control) in the interactive presentation (cracktro) to trace filtered inputs, sandboxed execution, and scanned [safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/).

<details>
<summary>Why can't the agent just write to the repo directly?</summary>

Direct write access would make every prompt injection a potential supply-chain attack. By keeping the agent read-only and routing all changes through the safe-output system, a malicious instruction the agent picks up from issue text or a fetched page can, at worst, produce a *request* that the guardrails then reject or cap — it can never silently push code, leak secrets, or open unlimited pull requests.

</details>

The diagram below shows how the two layers work together in a single workflow run.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/05b-security-layers-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/05b-security-layers-light.svg">
  <img alt="Two-layer security model: a schedule trigger starts an agentic workflow; the agent runs inside a sandbox with a firewall limiting network egress; it emits a structured output request; a separate permission-scoped safe-outputs job validates and applies changes to the repository" src="images/05b-security-layers-light.svg">
</picture>

## Try it: sandbox or safe-output?

For each scenario below, decide whether the **sandbox** or the **safe-output system** is the primary defence. Make your decision before revealing the answer.

**Scenario A:** A prompt injected into an issue comment instructs the agent to push to a protected branch.

- [ ] I've made my decision for Scenario A

<details>
<summary>Reveal Scenario A answer</summary>

**Safe-output system.** The agent holds no write permissions. Even if the injected instruction causes the agent to produce a write request, the separate permission-scoped job validates it against the guardrails and rejects any operation outside the allowed set.

</details>

**Scenario B:** A page the agent fetches during a run tries to send your repository secrets to an external server.

- [ ] I've made my decision for Scenario B

<details>
<summary>Reveal Scenario B answer</summary>

**Sandbox / Agent Workflow Firewall.** Outbound network traffic is limited to the domain allowlist. Any request to an unlisted domain is blocked at the firewall before it leaves the runner — the exfiltration attempt never reaches the external server.

</details>

## :white_check_mark: Checkpoint

- [ ] I can describe what the sandbox does and why it matters for automation safety
- [ ] I can explain how the safe-output system prevents the agent from writing to the repo directly
- [ ] I can identify whether the sandbox or the safe-output system is the primary defence for a given scenario
- [ ] I can explain how the two-layer model makes agentic workflows safe to run on a schedule

<!-- journey: all -->
**Next:** [Practice: Recognize Agentic Workflows](05c-agentic-workflows-practice.md)
<!-- /journey -->

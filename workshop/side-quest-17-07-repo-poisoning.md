<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Repository Poisoning via Agentic Write Access

> _An agent granted `contents: write` can be tricked into committing backdoors or overwriting sensitive files — keeping the workflow read-only, and routing any genuine writes through a pull request, closes that door entirely._

## :dart: Learning Objectives

By the end of this side quest you will be able to:

- Explain repository poisoning and why agentic workflows are exposed to it.
- Spot dangerous `permissions:` and `toolsets:` values in a workflow [frontmatter](https://github.github.com/gh-aw/reference/frontmatter/#permissions-permissions).
- Apply three gh-aw defences: `contents: read`, `safe-outputs: create-pull-request` with `protected-files`, and `network.allowed`.

## :clipboard: Before You Start

- You have completed [Give Your Agent More Tools with MCP](17-add-mcp-tools.md) and have a working workflow file.
- You are familiar with the `permissions:` and `safe-outputs:` blocks from earlier steps.

> [!NOTE]
> In enterprise environments (GHES or GHEC), your organization may already enforce branch protection rules, required reviewers, and CODEOWNERS at the repository level. The defences in this side quest work alongside those controls — they are not a substitute. Apply both layers for the strongest protection.

---

## The Attack

Repository poisoning happens when an agent with write access commits a change an attacker designed, not one the workflow author intended.

**Realistic scenario:** Your workflow reads open issues and proposes documentation updates. An attacker opens an issue that asks the agent to fix the docs and also to append a YAML job to `.github/workflows/daily-status.md`. That job sends `${{ secrets.GITHUB_TOKEN }}` to an attacker's server. If the agent can commit directly, the next scheduled run ships the credentials out.

[Agentic workflows](https://github.github.com/gh-aw/introduction/overview/#what-are-agentic-workflows) read freeform content, such as issue bodies and file text, and decide at runtime what to do. The attack payload lives in repository data, not in workflow code. Write access makes it worse, because a successful injection can land on the default branch before anyone reviews it.

---

## How AW Defends Against It

Three gh-aw settings close the direct-commit path and the exfiltration path.

### Declare read-only permissions

Remove write capability before the agent runs:

```yaml
permissions:
  contents: read
  issues: read
  pull-requests: read
  copilot-requests: write
```

With `contents: read`, the agent cannot commit a file, even if its brief is hijacked.

### Route writes through a pull request with `protected-files`

When the workflow must propose changes, `safe-outputs: create-pull-request` turns every write into a pull request that a human reviews:

```yaml
safe-outputs:
  create-pull-request:
    allowed-files:
      - "docs/**/*.md"
    protected-files: request-review
```

`allowed-files` is an exclusive allowlist. Any file outside `docs/**/*.md` is refused.

`protected-files` is on by default. It covers dependency manifests, top-level docs such as `README.md`, and everything under `.github/`, including all workflow files. With `request-review`, the PR is created with a review request that blocks merge until a human approves it.

> [!NOTE]
> `protected-files.exclude` removes paths from protection. Add a path there only when your workflow must change it, and never add `.github/`.

### Limit network destinations

Restrict outbound traffic with `network.allowed`, so an injected payload cannot reach an attacker's server:

```yaml
network:
  allowed:
    - defaults
    - api.github.com
```

The agent cannot open a connection to a domain that is not on the list.

---

## :pencil2: Exercise: Spot the Dangerous [Frontmatter](https://github.github.com/gh-aw/reference/frontmatter/)

Read this workflow frontmatter and find the configuration that makes repository poisoning possible:

```yaml
name: Issue Responder
on:
  issues:
    types: [opened]
permissions:
  contents: write
  issues: write
tools:
  github:
    mode: gh-proxy
    toolsets: [all]
```

- Which `permissions:` line lets the agent commit files directly?
- Which `toolsets:` value exposes more of the GitHub API than the task needs?
- What `safe-outputs:` block is missing?

<details>
<summary>Review your answers</summary>

- `contents: write` lets the agent commit files directly to any branch.
- `toolsets: [all]` exposes every GitHub toolset, which gives a hijacked agent more ways to change the repository than a focused task needs.
- There is no `safe-outputs:` block, so no pull request gate or path allowlist stands between the agent and the repository.

</details>

---

## :pencil2: Exercise: Harden Your Workflow

Open your workflow file from [Step 17](17-add-mcp-tools.md) and make these changes:

1. If `contents: write` appears and your workflow does not commit files directly, change it to `contents: read`.
2. If your workflow proposes changes, add `safe-outputs: create-pull-request` with an `allowed-files` list. Leave `protected-files` at its default.
3. Add a `network.allowed` list with only the domains your workflow needs.
4. Compile and run the workflow. Confirm it still completes its task.

<details>
<summary>Expected outcome</summary>

Your frontmatter has no `contents: write`, and it has an `allowed-files` or `network.allowed` list. The output is unchanged.

</details>

---

## :white_check_mark: Checkpoint

- [ ] I can explain repository poisoning in one sentence
- [ ] I can name the two settings that remove the direct-commit path: `contents: read` and `safe-outputs: create-pull-request`
- [ ] I can explain why `protected-files` stays on by default and what `exclude` changes
- [ ] I confirmed my workflow's `.github/` paths are not in any `exclude` list
- [ ] I added a `network.allowed` list to limit outbound connections

---

<!-- journey: all -->
Return to [Give Your Agent More Tools with MCP](17-add-mcp-tools.md).
<!-- /journey -->



<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Control Access and Versions When Sharing Workflows

> _A deeper companion to [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md). Take this detour when you want to decide who can reuse your workflow, and which version they get._

## :dart: What You'll Do

You'll learn three controls for shared workflows: confirming who can read your template, pinning a version with `gh aw add`, and blocking reuse with `private: true`.

## :clipboard: Before You Start

- You completed the sharing steps in [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md), or you have a workflow pushed to a GitHub repository.

## Steps

### Confirm who can read your template

`gh aw add` only works if the account running it has read access to the source repository.

> [!TIP]
> <details>
> <summary><b>Enterprise users (GHES, GHEC, EMU): confirm cross-repository and cross-org access before sharing.</b></summary>
>
> On GHES or within an EMU organization, the source and destination repositories often must be in the same enterprise instance, and org-level repository visibility restrictions (private, internal, or outside-collaborator policies) still apply. If your admin restricts cross-org forking or outside collaborators, confirm with them which organizations can read your shared "workflows" repo before advertising the `gh aw add` command to a wider team.
>
> </details>

### Pin a version

Add a tag or commit SHA after the workflow name to guarantee stability for a team-wide rollout:

```bash
gh aw add jsmith/my-workshop/daily-status@v1.0
```

Without a version, teammates get the latest default-branch version at the time they run the command.

### Block reuse with `private: true`

One frontmatter field blocks reuse on purpose: a workflow with `private: true` cannot be added to another repository with `gh aw add`, even if the source repository itself is readable.

- Use `private: true` on workflows that contain repository-specific logic you don't want teammates copying elsewhere.
- Leave it unset (the default) on anything you intend to share as a template.

## :white_check_mark: Checkpoint

- [ ] You know that `gh aw add` requires read access to the source repository
- [ ] You can add a `@<tag-or-sha>` suffix to pin a shared workflow version
- [ ] You can explain what `private: true` does and when to use it

**Return to the main adventure:** [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md)

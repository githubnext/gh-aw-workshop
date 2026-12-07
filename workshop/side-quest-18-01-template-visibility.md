<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: How `gh aw add` Shares Workflows

> _Optional: learn who can install your workflow with `gh aw add`, and when to block reuse with `private: true`, so you share only what you intend to._

## :dart: What You'll Do

You'll learn how `gh aw add` fetches a workflow from a repository, check who can read a repository and therefore install from it, and decide whether a workflow should set `private: true` before you share it.

## :clipboard: Before You Start

- You have a working agentic workflow from [Write Your First Agentic Workflow](07-your-first-workflow.md) or [Refine, Test, and Improve Your Workflow](09-agentic-editing.md).
- You know where your workflow file lives: `.github/workflows/<name>.md`.

## Steps

### How `gh aw add` finds a template

When you run `gh aw add`, the extension fetches a workflow Markdown file directly from a GitHub repository and copies it into the `.github/workflows/` folder of the repository where you run the command. You name the source by its path:

```bash
gh aw add <owner>/<repo>/<workflow-name>
```

Any `.md` file in a `.github/workflows/` folder can act as a template. That means your own workflow is already a template. You only need to tell teammates where it lives.

### Check who can read the repository

`gh aw add` works only when the person running it can read the source repository. Repository visibility decides who that is:

| Source repository visibility | Who can run `gh aw add` from it |
|---|---|
| Public | Anyone |
| Private or internal | People with read access, such as members of the organization |

Public, private, and internal repositories all work the same way. The only question is whether the person running the command can read the repository.

If you work on GHES or an EMU organization, the source and destination repositories often need to be in the same enterprise instance. Organization restrictions on private, internal, or outside-collaborator access still apply. Confirm with your admin which organizations can read your shared workflows repository before you advertise the command to a wider team.

### Block reuse with `private: true`

Set `private: true` in the frontmatter of a workflow you don't want copied into other repositories:

```yaml .github/workflows/daily-report-status.md
private: true
```

If someone tries to add that workflow from another repository, the command fails with an error like this:

```text
workflow 'owner/repo/internal-tooling' is private and cannot be added to other repositories
```

`private: true` blocks only `gh aw add`. It does not hide the file. Anyone who can read the repository can still see the workflow, so use repository visibility to control who can see it.

Leave `private` unset on anything you intend to share as a template.

### Decide before you share

Predict the setting for each workflow, then reveal the answers:

- A generic pull request labeler with no names or internal systems in it
- A status report that posts to an internal system only your team can reach

<details>
<summary>Reveal the answers</summary>

- **Leave `private` unset.** Nothing in it is specific to your repository, so teammates can reuse it.
- **Set `private: true`.** It depends on internal systems, so block installs in other repositories.

</details>

## :white_check_mark: Checkpoint

- [ ] You can explain that `gh aw add` works for anyone who can read the source repository
- [ ] You know who can read public, private, and internal repositories
- [ ] You can describe what `private: true` blocks and what it does not hide
- [ ] You know to leave `private` unset on workflows you want to share

<!-- journey: all -->
**Return to the main adventure:** [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md)
<!-- /journey -->

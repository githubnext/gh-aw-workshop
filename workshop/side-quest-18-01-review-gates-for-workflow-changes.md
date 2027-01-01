<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Review Gates for Agent Workflow Changes

> _A workflow change changes what an AI agent is allowed to do. Make sure the right people approve it before it runs._

## :dart: What You'll Do

You'll assign a reviewer to your workflow folder and block merges until that reviewer approves. You'll also learn to check that the compiled `.lock.yml` file matches its source.

## :clipboard: Before You Start

- You have shared a workflow as described in [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md).
- You can change settings on a GitHub repository, or a teammate can do it for you.

## Why the Lock File Matters

You edit the `.md` file. `gh aw compile` turns it into a `.lock.yml` file, and GitHub Actions runs that `.lock.yml`. A reviewer who reads only the `.md` file can miss a change that reaches the running workflow. Review both files together.

## Steps

### Assign a reviewer to the workflow folder

1. In your repository, create a file named `.github/CODEOWNERS`.
2. Add a rule that assigns the workflow folder to a reviewer:

```text .github/CODEOWNERS
# Changes under .github/workflows need approval from the platform team
/.github/workflows/ @your-org/platform-team
```

Replace `@your-org/platform-team` with a team or a GitHub username, such as `@octocat`. This one rule covers both the `.md` and `.lock.yml` files, because both live in that folder.

3. Commit and push the file:

```bash
git add .
git commit -m "Add CODEOWNERS for workflows"
git push
```

### Require approval before merging

4. On GitHub.com, open your repository and go to **Settings** → **Rules** → **Rulesets**.
5. Click **New branch ruleset**. Set **Enforcement status** to **Active** and target your default branch.
6. Turn on **Require a pull request before merging**, then turn on **Require review from Code Owners**.
7. Click **Create** to save the ruleset.

> [!NOTE]
> On GitHub Enterprise Cloud or Server, an organization owner often sets these rules for you. Your admin may also label the options differently. If you can't change them, ask your admin and confirm the rule applies to the default branch.

### Check that the lock file matches its source

8. After you change a workflow, compile it and check for changes:

```bash
gh aw compile
git status --short
```

```text
 M .github/workflows/daily-status.lock.yml
```

If `git status --short` shows a `.lock.yml` file after a compile, the committed lock file was out of date. Commit the regenerated file with your source change so reviewers see both together.

Reviewers should check `permissions:` and `safe-outputs:` changes first, because those control what the agent can touch.

## :white_check_mark: Checkpoint

- [ ] `.github/CODEOWNERS` assigns `/.github/workflows/` to a reviewer team or user
- [ ] A ruleset on your default branch turns on both required pull requests and Code Owners review
- [ ] Running `gh aw compile` on your workflow produces no changes to the committed `.lock.yml`
- [ ] You can explain why a reviewer must read the `.lock.yml` file as well as the `.md` file
- [ ] You can name the two `permissions:` and `safe-outputs:` areas reviewers check first

---

<!-- journey: all -->
Return to [Share and Reuse Your Agentic Workflows](18-share-and-reuse.md).
<!-- /journey -->

<!-- page-journey: all -->
<!-- page-adventure: advanced -->
# Set Shared Budget Defaults for Your Organization

> _Set a spending guardrail once, and let every repository inherit it instead of editing each workflow._

## :dart: What You'll Do

You'll export the defaults your repository uses, preview a change with a dry run, and learn which value wins when several places set the same setting. When you finish, you'll understand how a platform team keeps AI credit limits consistent across many repositories.

## :clipboard: Before You Start

- You completed [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md), so you know what `max-ai-credits` does.
- The `gh aw` extension is installed in your Codespace terminal ([Step 6](06-install-gh-aw.md)).

## Steps

### Learn the four scopes

A setting such as `max-ai-credits` can come from four places. The first one that is set wins:

1. The workflow frontmatter, in the `.md` file
2. A repository variable
3. An organization variable
4. An enterprise variable

If none of them is set, gh-aw uses its built-in fallback. Set a shared baseline at the enterprise or organization level, and use a repository value only for a real exception.

### Export the repository defaults

In the Codespace terminal, replace `OWNER/REPO` with your practice repository and run:

```bash
gh aw env get repo-defaults.yml --scope repo --repo OWNER/REPO
```

Open `repo-defaults.yml`. Each key starts with `default_`, and each one maps to a `GH_AW_DEFAULT_*` variable in GitHub Actions.

### Copy the file and change one value

> [!IMPORTANT]
> Start from the exported file, not from a blank one. During an update, any key you leave out is deleted from that scope.

Make a copy, then edit the copy:

```bash
cp repo-defaults.yml my-defaults.yml
```

Change one existing value. For example, set the daily credit cap to a number above your normal daily spend from [Step 26](26-manage-costs-and-budgets.md):

```yaml title="my-defaults.yml"
default_max_daily_ai_credits: "15M"
```

### Preview with a dry run

```bash
gh aw env update my-defaults.yml --scope repo --dry-run
```

Read the output. A dry run shows the planned change and writes nothing.

### Apply the change (optional)

Apply only if you have admin rights on the repository and the preview looks right:

```bash
gh aw env update my-defaults.yml --scope repo
```

Confirm the prompt, then run the export command again and check that your new value appears.

### Know the other scopes

Organization defaults use `--scope org --org MY_ORG`. Enterprise defaults use `--scope ent --enterprise MY_ENT`. Changes at these scopes usually need owner or enterprise admin rights, so read these steps as reference unless you have that access.

> [!NOTE]
> `max-ai-credits` and `max-daily-ai-credits` are read when a workflow runs, so you don't need to recompile after changing them. A few keys, such as `default_max_turns` and `default_utc`, are read at compile time. After you change one of those, run `gh aw compile`.

## :white_check_mark: Checkpoint

- [ ] You exported your repository defaults to `repo-defaults.yml`
- [ ] You can list the four scopes in the order they take effect
- [ ] You ran a dry run and read the planned change
- [ ] You can explain why an update that omits a key deletes that key
- [ ] You know which defaults need `gh aw compile` and which take effect at run time

<!-- journey: all -->
Want to choose another branch from the workshop hub? Return to [What's Next? Keep Exploring](14-next-steps.md).
<!-- /journey -->

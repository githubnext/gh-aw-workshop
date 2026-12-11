<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Set Organization-Wide Cost Defaults with `gh aw env`

> _A companion to [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md). Set a budget once for your organization, and let every repository inherit it._

## :dart: What You'll Do

You'll preview and apply a small defaults file with `gh aw env`. The file sets AI Credit guardrails as GitHub Actions variables at repository, organization, or enterprise scope. When you finish, you'll know which scope wins when two scopes set the same value.

## :clipboard: Before You Start

- You have completed [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md).
- You have admin access to the repository you practice in. Organization and enterprise scopes need admin rights in that organization or enterprise.

## Steps

### Export the current defaults

Save the values that are set at repository scope to a file in your Codespace terminal:

```bash
gh aw env get defaults.yml --scope repo
```

Open `defaults.yml`. Each line starts with `default_` and sets one compiler default. A missing key means the compiler's built-in value applies.

### Write a defaults file

Replace the contents of `defaults.yml` with a short set of guardrails:

```yaml defaults.yml
default_max_ai_credits: "1000"
default_max_daily_ai_credits: "2500"
default_timeout_minutes: "15"
```

> [!NOTE]
> Set a key to `null`, or leave it out, to delete that variable during an update. `gh aw env update` replaces every managed field at the scope you target, so include any other defaults you want to keep.

### Preview the change

Run a dry run first. It prints what would change without writing anything:

```bash
gh aw env update defaults.yml --scope repo --dry-run
```

### Apply the defaults

Apply the file to your practice repository:

```bash
gh aw env update defaults.yml --scope repo --yes
```

For an organization, add `--scope org --org YOUR_ORG`. The `--visibility` flag controls which repositories can access a new organization variable. It defaults to `all`.

### Confirm the values were stored

Export the defaults again and compare the result with your file:

```bash
gh aw env get stored.yml --scope repo
```

The values in `stored.yml` should match `defaults.yml`. Workflows without their own budget now use these values on their next run. A `max-ai-credits:` line in a workflow's frontmatter still overrides them.

## Scope precedence

When the same value is set in more than one place, the most specific scope wins:

| Priority | Where it is set | Example |
|----------|-----------------|---------|
| 1 (highest) | Workflow frontmatter | `max-ai-credits: 500` |
| 2 | Repository variable | `default_max_ai_credits` on one repo |
| 3 | Organization variable | Shared across the org |
| 4 | Enterprise variable | Baseline for every organization |
| 5 (lowest) | Built-in compiler fallback | Used when nothing above is set |

> [!TIP]
> Set a baseline at the enterprise or organization scope. Use repository variables only for true exceptions, so most repositories stay aligned.

## :white_check_mark: Checkpoint

- [ ] You exported your current repository defaults with `gh aw env get`
- [ ] You ran `gh aw env update` with `--dry-run` before applying any change
- [ ] `gh aw env get` shows the defaults you applied
- [ ] You can name the five scopes in order, from frontmatter to the built-in fallback

<!-- journey: all -->
Return to [Manage Costs and AI Credit Budgets](26-manage-costs-and-budgets.md).
<!-- /journey -->

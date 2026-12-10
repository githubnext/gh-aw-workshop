<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest 09-01e: Pattern — "Done" but Nothing Written

## :dart: What You'll Do

You will diagnose successful runs that produce no write output and tighten instructions so expected writes happen reliably.

## :clipboard: Before You Start

- Complete [Side Quest: Diagnosing Common Agent Output Patterns](side-quest-09-01-debug-output.md)

A run can finish with `:white_check_mark: [done]` and still create no comment or issue. That outcome is often correct: your condition may not have been met. The challenge is determining whether the skip was intentional or caused by ambiguous logic.

You can optionally explore [It’s ok to say no(op)](https://github.github.com/gh-aw/cracktro/#its-ok-to-noop) in the interactive presentation (cracktro).

Start with three checks:

1. Confirm whether your condition was actually true at runtime.
2. Confirm a matching write action exists in [`safe-outputs:`](https://github.github.com/gh-aw/reference/safe-outputs/).
3. Confirm your instructions define what to do when no condition matches.

To avoid silent no-write outcomes, include explicit fallback behavior such as: "If no incidents are found, post one status comment saying no action is required." This still gives users a visible status indicator and proves the workflow ran.

If you are unsure how to phrase conditions, ask the `agentic-workflows` [skill](https://github.github.com/gh-aw/reference/custom-agent-for-aw/#using-the-skill-files-for-agentic-workflows) to rewrite the conditional language, or iterate with `gh aw compile --watch`.

## Hands-On Exercise

Identify the pattern before opening the answer.

```text
🤔 [plan] Repository checks passed; no escalation criteria met
✅ [done] Task complete

### Summary
Reviewed signals and took no action.
```

<details>
<summary>Show answer</summary>

Pattern: **Summary says "done" but nothing was written**. Clarify write conditions and add a fallback write rule when you need visible output every run.

</details>

<!-- journey: all -->
## :white_check_mark: Checkpoint

- [ ] I can explain why a successful run might skip writing
- [ ] I can verify whether write conditions were truly met
- [ ] I can check that `safe-outputs:` includes the needed write action
- [ ] I can add a fallback output rule for no-action scenarios

<!-- /journey -->


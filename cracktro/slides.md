# Cracktro slide list

The canonical slide list for cracktro/deck.js, in runtime order (band headers and column examples included). Numbers
come from cracktro/fleet-data.js (2026-11-07 to 2026-12-06, workflows at 1f4a5b3); refresh both together.

### The workshop that writes itself {#title}

#### Summary

The title: a course about GitHub Agentic Workflows, kept current by 23 of them.

#### Keywords

title, gh-aw-workshop, agentic workflows, maintenance

#### Captions

- This is a workshop that writes itself.
- It teaches GitHub Agentic Workflows, and 23 of them keep it current.

### Part 1: Build your first workflow {#the-course}

#### Summary

Band header (Part 1: Build your first workflow): the core steps, read live from workshop/*.md.

#### Keywords

course, curriculum, steps, part 1

#### Captions

- Part 1: Build your first workflow.
- The core steps, read live from workshop/*.md.

### Part 2: Go deeper {#course-part-2}

#### Summary

Band header (Part 2: Go deeper): conditions, data, tools, memory, cost and quality.

#### Keywords

course, curriculum, steps, part 2

#### Captions

- Part 2: Go deeper.
- Conditions, data, tools, memory, cost and quality.

### Part 3: Central Agentic Ops {#course-part-3}

#### Summary

Band header (Part 3: Central Agentic Ops): watch and maintain the fleet from a dashboard.

#### Keywords

course, curriculum, steps, part 3

#### Captions

- Part 3: Central Agentic Ops.
- Watch and maintain the fleet from a dashboard.

### The course, step by step {#course}

#### Summary

Generated: one slide per core step, banded by curriculum part, built at load time from the curriculum tables in workshop/README.md and each step's title, lede, sections and checkpoint.

#### Keywords

course, steps, checkpoint, curriculum, generated

#### Captions

- What does a learner actually do?
- Each step, in course order, with what you work through and what you have at the checkpoint.

### The workshop {#the-workshop}

#### Summary

Band header (The workshop): a course about a tool that keeps moving.

#### Keywords

workshop, course, context

#### Captions

- The workshop.
- a course about a tool that keeps moving.

### From zero to a scheduled agent in your own repository {#what-it-teaches}

#### Summary

The course has 104 Markdown nodes: 36 core steps and 68 side quests, and every route ends with a scheduled workflow.

#### Keywords

curriculum, nodes, side quests, learning route

#### Captions

- What does the workshop teach?
- 104 nodes, 36 core steps and 68 side quests.
- Every route ends with a workflow running on a schedule in your own repository.

### A course about a moving target goes stale {#stale-by-default}

#### Summary

Four ways a course decays without a maintainer: the tool moves, links and screens rot, order breaks and learners get lost.

#### Keywords

drift, broken links, screenshots, course order

#### Captions

- Why does a course like this go stale?
- The tool moves, links and screenshots rot, steps fall out of order, and learners get lost quietly.

### 23 workflows, 2,240 runs in 30 days {#fleet-on-a-clock}

#### Summary

The fleet grouped by cadence: one hourly conductor, one author every 6 hours, 17 daily, one weekly and 3 on demand, 2,240 runs in 30 days.

#### Keywords

cadence, schedule, hourly, daily, runs

#### Captions

- How often does the fleet run?
- One workflow every hour, one every six hours, most of them daily: 2,240 runs in 30 days.

### 1,154 of 1,270 commits have an agent as author {#who-commits}

#### Summary

Commits to main per day since 2026-07-09: 1,154 of 1,270 name Copilot or a GitHub Actions bot as git author.

#### Keywords

commits, activity, git authors, Copilot

#### Captions

- Who writes the commits?
- 1,154 of 1,270 commits name an agent as git author.
- People still review and merge them.

### Agents propose the edits; people review {#agents-maintain}

#### Summary

The thesis: one maintainer cannot keep a fast-moving course current by hand, so agents propose the edits and people review them.

#### Keywords

thesis, proposals, review, concept

#### Captions

- One maintainer cannot keep up with a fast-moving course by hand.
- So agents propose the edits, and people review what they propose.

### One run {#how-a-run-works}

#### Summary

Band header (One run): trigger, agent, guardrails, proposal.

#### Keywords

run, flow, mechanics

#### Captions

- One run.
- trigger, agent, guardrails, proposal.

### Trigger → agent → guardrails → proposal → person {#one-run}

#### Summary

One workshop-author run: a schedule, a read-only agent adding one node, threat detection, a draft pull request limited to workshop Markdown, and a maintainer.

#### Keywords

workshop-author, safe outputs, threat detection, draft pull request, read-only agent

#### Captions

- What happens in one run?
- A schedule wakes a read-only agent, threat detection checks its proposal, and a draft pull request waits for a maintainer.

### 7,559 lines of Markdown, 56,299 lines of YAML {#markdown-to-lock}

#### Summary

Each workflow is a short Markdown file compiled by gh aw compile into a lock file: 7,559 lines in, 56,299 lines of Actions YAML out.

#### Keywords

compile, lock file, Markdown, GitHub Actions

#### Captions

- What do people actually edit?
- Short Markdown files; gh aw compile turns 7,559 lines into 56,299 lines of Actions YAML.

### 10 workflows wait while their last proposal is open {#one-at-a-time}

#### Summary

10 workflows use skip-if-match to skip a run while their previous pull request or issue is still open.

#### Keywords

skip-if-match, backpressure, reviewers, queries

#### Captions

- How do reviewers avoid a flood of duplicates?
- 10 workflows skip their run while their last proposal is still open.

### The authors {#the-authors}

#### Summary

Band header (The authors): workflows that open pull requests.

#### Keywords

authors, pull requests, band

#### Captions

- The authors.
- workflows that open pull requests.

### 10 workflows that open draft pull requests {#authors-roster}

#### Summary

The 10 workflows that open draft pull requests, each with its cadence and pull requests opened in 30 days.

#### Keywords

roster, authors, draft pull requests

#### Captions

- Who writes the workshop?
- 10 workflows open draft pull requests; none of them merge their own work.

### workshop-author {#workshop-author}

#### Summary

workshop-author: Incrementally authors the "Learning GitHub Agentic Workflows" workshop — adds exactly one new node per execution, building a choose-your-own-adventure graph where learners follow personalised routes toward a running agentic workflow. 120 runs in 30 days, 1 failed; 31 pull requests opened and 4 merged.

#### Keywords

workshop-author, author, create-pull-request, every 6 hours

#### Captions

- What does workshop-author do?
- Incrementally authors the "Learning GitHub Agentic Workflows" workshop — adds exactly one new node per execution, building a choose-your-own-adventure graph where learners follow personalised routes toward a running agentic workflow.
- In 30 days it ran 120 times, with 1 failures, and 31 pull requests opened and 4 merged.

### side-quest {#side-quest}

#### Summary

side-quest: Daily workshop editor that extracts one embedded primer or mini tutorial into a standalone side-quest adventure. 179 runs in 30 days, 0 failed; 17 pull requests opened and 1 merged.

#### Keywords

side-quest, author, create-pull-request, daily

#### Captions

- What does side-quest do?
- Daily workshop editor that extracts one embedded primer or mini tutorial into a standalone side-quest adventure.
- In 30 days it ran 179 times, with 0 failures, and 17 pull requests opened and 1 merged.

### security-side-quest {#security-side-quest}

#### Summary

security-side-quest: Daily workshop editor that creates one new security-focused side quest explaining a real attack vector or security risk, and connects it to the design decisions in the AW security architecture. 60 runs in 30 days, 0 failed; 0 issues opened.

#### Keywords

security-side-quest, author, create-pull-request, daily

#### Captions

- What does security-side-quest do?
- Daily workshop editor that creates one new security-focused side quest explaining a real attack vector or security risk, and connects it to the design decisions in the AW security architecture.
- In 30 days it ran 60 times, with 0 failures, and 0 issues opened.

### workshop-skill-activity-author {#workshop-skill-activity-author}

#### Summary

workshop-skill-activity-author: Daily workshop editor that opens PRs with one GitHub Skills-style activity improvement. 36 runs in 30 days, 0 failed; 17 pull requests opened and 3 merged.

#### Keywords

workshop-skill-activity-author, author, create-pull-request, daily

#### Captions

- What does workshop-skill-activity-author do?
- Daily workshop editor that opens PRs with one GitHub Skills-style activity improvement.
- In 30 days it ran 36 times, with 0 failures, and 17 pull requests opened and 3 merged.

### training-plan-research {#training-plan-research}

#### Summary

training-plan-research: Performs deep research on github/gh-aw (including downloading LLMs.txt), then proposes and authors one new workshop training node with research notes stored in XML comments. 4 runs in 30 days, 0 failed; 4 pull requests opened and 0 merged.

#### Keywords

training-plan-research, author, create-pull-request, weekly

#### Captions

- What does training-plan-research do?
- Performs deep research on github/gh-aw (including downloading LLMs.txt), then proposes and authors one new workshop training node with research notes stored in XML comments.
- In 30 days it ran 4 times, with 0 failures, and 4 pull requests opened and 0 merged.

### docs-linker {#docs-linker}

#### Summary

docs-linker: Daily workflow that cross-correlates workshop tasks and concepts with gh-aw documentation pages. 31 runs in 30 days, 0 failed; 16 pull requests opened and 4 merged.

#### Keywords

docs-linker, author, create-pull-request, daily

#### Captions

- What does docs-linker do?
- Daily workflow that cross-correlates workshop tasks and concepts with gh-aw documentation pages.
- In 30 days it ran 31 times, with 0 failures, and 16 pull requests opened and 4 merged.

### workflow-skills-editor {#workflow-skills-editor}

#### Summary

workflow-skills-editor: Daily workflow editor that trims workflow prompt bloat, removes duplication, and aligns workflow source content with GitHub Skills lesson tone. 185 runs in 30 days, 0 failed; 30 issues opened.

#### Keywords

workflow-skills-editor, author, create-pull-request, daily

#### Captions

- What does workflow-skills-editor do?
- Daily workflow editor that trims workflow prompt bloat, removes duplication, and aligns workflow source content with GitHub Skills lesson tone.
- In 30 days it ran 185 times, with 0 failures, and 30 issues opened.

### workshop-explanatory-diagrams {#workshop-explanatory-diagrams}

#### Summary

workshop-explanatory-diagrams: Daily workshop illustrator that finds one concept in the workshop worth explaining visually, generates or migrates a polished light/dark SVG diagram pair, and opens a PR with theme-aware markdown updates. 32 runs in 30 days, 30 failed; 20 issues opened.

#### Keywords

workshop-explanatory-diagrams, author, create-pull-request, daily

#### Captions

- What does workshop-explanatory-diagrams do?
- Daily workshop illustrator that finds one concept in the workshop worth explaining visually, generates or migrates a polished light/dark SVG diagram pair, and opens a PR with theme-aware markdown updates.
- In 30 days it ran 32 times, with 30 failures, and 20 issues opened.

### workshop-ui-screenshots {#workshop-ui-screenshots}

#### Summary

workshop-ui-screenshots: Daily scanner that finds image references in workshop markdown files, checks existing images for broken links, and generates paired light/dark conceptual SVG illustrations for missing or single-theme GitHub UI screenshots. 30 runs in 30 days, 30 failed; 19 issues opened.

#### Keywords

workshop-ui-screenshots, author, create-pull-request, create-issue, daily

#### Captions

- What does workshop-ui-screenshots do?
- Daily scanner that finds image references in workshop markdown files, checks existing images for broken links, and generates paired light/dark conceptual SVG illustrations for missing or single-theme GitHub UI screenshots.
- In 30 days it ran 30 times, with 30 failures, and 19 issues opened.

### workshop-presentation-linker {#workshop-presentation-linker}

#### Summary

workshop-presentation-linker: Daily all-you-can-eat maintenance of optional workshop links to the hosted gh-aw interactive presentation. 13 runs in 30 days, 13 failed; 10 issues opened.

#### Keywords

workshop-presentation-linker, author, create-pull-request, daily

#### Captions

- What does workshop-presentation-linker do?
- Daily all-you-can-eat maintenance of optional workshop links to the hosted gh-aw interactive presentation.
- In 30 days it ran 13 times, with 13 failures, and 10 issues opened.

### 85 pull requests proposed, 12 merged {#merge-funnel}

#### Summary

Author workflows opened 85 pull requests in 30 days; people merged 12, and the rest closed, mostly by expiry.

#### Keywords

merge rate, expiry, proposals, review

#### Captions

- How many proposals land?
- 85 opened, 12 merged by a person.
- Drafts are cheap and expire, so reviewers choose what lands.

### The critics {#the-critics}

#### Summary

Band header (The critics): workflows that file issues, not edits.

#### Keywords

critics, issues, band

#### Captions

- The critics.
- workflows that file issues, not edits.

### 8 workflows that file issues {#critics-roster}

#### Summary

The 8 workflows that read the course and file issues without editing files.

#### Keywords

roster, critics, issues, review

#### Captions

- Who checks the workshop?
- 8 workflows read it and file issues; they never edit a file.

### workshop-student-simulator {#workshop-student-simulator}

#### Summary

workshop-student-simulator: Daily Monte Carlo simulation of a configurable synthetic learner population attempting the "Learning GitHub Agentic Workflows" workshop. 165 runs in 30 days, 0 failed; 656 issues opened.

#### Keywords

workshop-student-simulator, critic, create-issue, daily

#### Captions

- What does workshop-student-simulator do?
- Daily Monte Carlo simulation of a configurable synthetic learner population attempting the "Learning GitHub Agentic Workflows" workshop.
- In 30 days it ran 165 times, with 0 failures, and 656 issues opened.

### curriculum-evaluator {#curriculum-evaluator}

#### Summary

curriculum-evaluator: Daily curriculum worrier and learning scientist that applies quantitative, evidence-based metrics to evaluate workshop quality and opens focused improvement issues with scored rubrics and actionable prompts. 60 runs in 30 days, 0 failed; 210 issues opened.

#### Keywords

curriculum-evaluator, critic, create-issue, daily

#### Captions

- What does curriculum-evaluator do?
- Daily curriculum worrier and learning scientist that applies quantitative, evidence-based metrics to evaluate workshop quality and opens focused improvement issues with scored rubrics and actionable prompts.
- In 30 days it ran 60 times, with 0 failures, and 210 issues opened.

### workshop-sync-check {#workshop-sync-check}

#### Summary

workshop-sync-check: Daily scan of workshop content against the latest gh-aw documentation. 139 runs in 30 days, 1 failed; 41 issues opened.

#### Keywords

workshop-sync-check, critic, create-issue, daily

#### Captions

- What does workshop-sync-check do?
- Daily scan of workshop content against the latest gh-aw documentation.
- In 30 days it ran 139 times, with 1 failures, and 41 issues opened.

### workshop-order-review {#workshop-order-review}

#### Summary

workshop-order-review: Daily reviewer that maps workshop page ordering, detects graph anomalies, and opens issues for agent follow-up. 98 runs in 30 days, 0 failed; 37 issues opened.

#### Keywords

workshop-order-review, critic, create-issue, daily

#### Captions

- What does workshop-order-review do?
- Daily reviewer that maps workshop page ordering, detects graph anomalies, and opens issues for agent follow-up.
- In 30 days it ran 98 times, with 0 failures, and 37 issues opened.

### markdown-dedup {#markdown-dedup}

#### Summary

markdown-dedup: Daily scanner that uses a Markdown AST parser (mistletoe / QMD-style) to chunk workshop and workflow markdown files into sections, computes TF-IDF cosine similarity to cluster near-duplicate segments (across files and within the same file), and opens agent-ready issues prompting automated consolidation. 30 runs in 30 days, 1 failed; 14 issues opened.

#### Keywords

markdown-dedup, critic, create-issue, daily

#### Captions

- What does markdown-dedup do?
- Daily scanner that uses a Markdown AST parser (mistletoe / QMD-style) to chunk workshop and workflow markdown files into sections, computes TF-IDF cosine similarity to cluster near-duplicate segments (across files and within the same file), and opens agent-ready issues prompting automated consolidation.
- In 30 days it ran 30 times, with 1 failures, and 14 issues opened.

### title-similarity-review {#title-similarity-review}

#### Summary

title-similarity-review: Daily scanner that extracts markdown titles and headings, detects clusters of semantically similar titles that appear too often, and opens focused issues for consolidation. 60 runs in 30 days, 2 failed; 2 issues opened.

#### Keywords

title-similarity-review, critic, create-issue, daily

#### Captions

- What does title-similarity-review do?
- Daily scanner that extracts markdown titles and headings, detects clusters of semantically similar titles that appear too often, and opens focused issues for consolidation.
- In 30 days it ran 60 times, with 2 failures, and 2 issues opened.

### workshop-link-checker {#workshop-link-checker}

#### Summary

workshop-link-checker: Daily broken-link validator for workshop markdown files. 30 runs in 30 days, 0 failed; 0 issues opened.

#### Keywords

workshop-link-checker, critic, create-issue, add-comment, daily

#### Captions

- What does workshop-link-checker do?
- Daily broken-link validator for workshop markdown files.
- In 30 days it ran 30 times, with 0 failures, and 0 issues opened.

### workshop-playwright-qa {#workshop-playwright-qa}

#### Summary

workshop-playwright-qa: Daily visual and accessibility QA of the rendered workshop pages. 30 runs in 30 days, 30 failed; 18 issues opened.

#### Keywords

workshop-playwright-qa, critic, create-issue, add-comment, upload-asset, daily

#### Captions

- What does workshop-playwright-qa do?
- Daily visual and accessibility QA of the rendered workshop pages.
- In 30 days it ran 30 times, with 30 failures, and 18 issues opened.

### Synthetic learners take the course every day {#synthetic-learners}

#### Summary

The student simulator replays the curriculum with personas built from personality, background and goal, a Monte Carlo step, then issues: 656 in 30 days.

#### Keywords

personas, Monte Carlo, student simulator, learner feedback

#### Captions

- How do you test a course without students?
- Synthetic learners with a personality, a background and a goal take it every day.
- Where they stall becomes an issue: 656 in 30 days.

### 1,076 issues filed, 1,053 closed {#issue-ledger}

#### Summary

Issues opened by each workflow in 30 days and how many closed: 1,076 filed, 1,053 closed.

#### Keywords

issue ledger, triage, opened, closed

#### Captions

- How much signal do the critics create?
- 1,076 issues in 30 days, and 1,053 are already closed.

### The conductor {#the-conductor}

#### Summary

Band header (The conductor): workshop-builder, every hour.

#### Keywords

conductor, workshop-builder, band

#### Captions

- The conductor.
- workshop-builder, every hour.

### Every hour: 720 runs in 30 days {#hourly-heartbeat}

#### Summary

workshop-builder ran 720 times in 30 days: 659 succeeded and 61 failed, one square per run.

#### Keywords

heartbeat, hourly, success rate, workshop-builder

#### Captions

- What keeps the fleet moving?
- workshop-builder, every hour: 720 runs and 61 failures in 30 days.

### Each hour it may start one of 17 workflows {#dispatch-map}

#### Summary

The builder's dispatch-workflow output lists 17 workflows and allows at most one dispatch per run.

#### Keywords

dispatch-workflow, orchestration, max one, fan-out

#### Captions

- How does the builder direct the others?
- It can dispatch one of 17 workflows per run, never more.

### On request {#on-request}

#### Summary

Band header (On request): chat, review, gate and release.

#### Keywords

on request, chat, band

#### Captions

- On request.
- chat, review, gate and release.

### Four workflows that run when asked {#ask-roster}

#### Summary

Four workflows that run when asked: a chat assistant, a pull request reviewer, a guideline gate and a release writer.

#### Keywords

roster, slash command, pull request review, release

#### Captions

- What runs only when asked?
- A chat assistant, a pull request reviewer, a guideline gate and a release writer.

### q {#q}

#### Summary

q: Intelligent assistant that answers questions, analyzes repositories, and can create PRs for workflow optimizations. 94 runs in 30 days, 69 failed; 0 issues opened.

#### Keywords

q, on request, add-comment, create-pull-request, on demand

#### Captions

- What does q do?
- Intelligent assistant that answers questions, analyzes repositories, and can create PRs for workflow optimizations.
- In 30 days it ran 94 times, with 69 failures, and 0 issues opened.

### aw-accuracy-reviewer {#aw-accuracy-reviewer}

#### Summary

aw-accuracy-reviewer: Reviews ready-for-review pull requests for GitHub Agentic Workflows accuracy and opens review comments on incorrect guidance. 8 runs in 30 days, 0 failed; 0 issues opened.

#### Keywords

aw-accuracy-reviewer, on request, create-pull-request-review-comment, on demand

#### Captions

- What does aw-accuracy-reviewer do?
- Reviews ready-for-review pull requests for GitHub Agentic Workflows accuracy and opens review comments on incorrect guidance.
- In 30 days it ran 8 times, with 0 failures, and 0 issues opened.

### guidelines-enforcer {#guidelines-enforcer}

#### Summary

guidelines-enforcer: Enforces workshop authoring and documentation guidelines across all markdown files. 115 runs in 30 days, 70 failed; 5 issues opened.

#### Keywords

guidelines-enforcer, on request, create-issue, create-pull-request, create-pull-request-review-comment, daily

#### Captions

- What does guidelines-enforcer do?
- Enforces workshop authoring and documentation guidelines across all markdown files.
- In 30 days it ran 115 times, with 70 failures, and 5 issues opened.

### manual-semver-release {#manual-semver-release}

#### Summary

manual-semver-release: Creates a GitHub release from the current ref by bumping patch, minor, or major and generating AI-polished release notes from a deterministic change list. 1 runs in 30 days, 0 failed; 0 issues opened.

#### Keywords

manual-semver-release, on request, update-release, on demand

#### Captions

- What does manual-semver-release do?
- Creates a GitHub release from the current ref by bumping patch, minor, or major and generating AI-polished release notes from a deterministic change list.
- In 30 days it ran 1 times, with 0 failures, and 0 issues opened.

### The whole fleet {#the-fleet}

#### Summary

Band header (The whole fleet): what 30 days of runs show.

#### Keywords

fleet, results, band

#### Captions

- The whole fleet.
- what 30 days of runs show.

### The agents read; declared outputs write {#guardrails}

#### Summary

Fleet-wide guardrails: every agent job requests only copilot-requests write, repository writes go through safe outputs, with network allowlists and expiring outputs.

#### Keywords

guardrails, permissions, safe outputs, network allowlist, expiry

#### Captions

- Why is it safe to let these run unattended?
- The agents only read; declared safe outputs do the writing, inside allowlists, and unreviewed items expire.

### 2,240 runs, 85% succeeded {#results}

#### Summary

Every workflow's runs in 30 days, sorted by volume: 1,905 succeeded and 308 failed.

#### Keywords

scoreboard, runs, success, failure

#### Captions

- How did the fleet do?
- 2,240 runs, 1,905 succeeded and 308 failed.

### 6 workflows failed more often than they succeeded {#gaps}

#### Summary

The 6 workflows that mostly failed in 30 days: guidelines-enforcer, q, workshop-explanatory-diagrams, workshop-playwright-qa, workshop-presentation-linker, workshop-ui-screenshots.

#### Keywords

failures, gaps, audit, next steps

#### Captions

- What is not working?
- 6 workflows failed more often than they succeeded.
- Their run logs are where the next fix starts.

### Take the workshop. Then let it take care of itself. {#finale}

#### Summary

The close: take the workshop at gh.io/gh-aw-workshop and read the gh-aw documentation.

#### Keywords

finale, call to action, documentation

#### Captions

- Where do you start?
- Take the workshop at gh.io slash gh-aw-workshop, then read the gh-aw docs.

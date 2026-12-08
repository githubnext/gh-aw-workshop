# Cracktro content rules

Load before adding public text, data, avatars or images to `<deck>/deck.js`.
Read `.github/cracktro.md` for the host's people mode, integrations and
publishing policy. Historical gh-aw exceptions live separately in
[default-deck.md](default-deck.md#gh-aw-reference-deck-only-policy-and-historical-exceptions);
they are not defaults or requirements for a new deck.

## Reusable rules

- Treat a published deck, including speaker notes, captions and bundled source,
  as public. Never expose private repository data, credentials or identifying
  details without authorization. Use synthetic examples when visibility or
  permission is uncertain, and label them `ILLUSTRATIVE`.
- Do not invent measurements. A measured claim needs a reproducible source,
  population, window, snapshot and refresh plan (`data-refresh.md`); say which
  parts are illustrative. Notes for an illustrative slide must include
  `illustrative`, `synthetic` or `simulated`.
- Default to `people: mascots`: `mona` is a maintainer and `ducky` a community
  contributor; either can represent a developer. Never substitute a real
  person's name, handle or avatar into that mode. `people: github` is a
  host-specific opt-in requiring consent; `aw.who` and `aw.crew` then support
  real logins and avatars. Record that choice in the layout.
- Use the supplied official mascot assets, never generated or redrawn
  imitations. Follow the
  [mascot guidelines](https://brand.github.com/graphic-elements/mascots):
  use them sparingly, never as logos, and use role icons for serious topics
  such as security, enterprise and money.
- Bundle diagrams and assets locally where possible. Any permitted remote
  avatar, live widget or source link needs an explicit host policy; check
  licensing and the host's network/privacy constraints. Do not inherit
  gh-aw's repository or URL allowlist.
- Use `refresh/evidence.md` to attach and verify short public source excerpts.
  Evidence links and permitted repositories follow the host's policy; pinned
  code links can contain a full SHA without putting that SHA in slide copy.
- Refer to slides by heading and stable `#<id>`, not a fragile position.
  Keep the canonical ordered list in `<slides>` rather than copying lists,
  counts or summaries into hand-written metadata.
- Validate the integrations the layout actually provides. An optional
  layout `tests` path identifies host browser tests; no particular
  `talk.spec.ts`, URL allowlist or asset allowlist ships as a universal policy.
  Report unavailable checks separately from passes.

Record a new deck's measured-data exceptions in that host's own policy, not
in the installed skill's historical gh-aw record.

<!-- page-journey: all -->
<!-- page-adventure: side-quest -->
# Side Quest: Authorize Your Token for SAML SSO

> _Optional: use this guide when your organization enforces SAML single sign-on (SSO) and a `gh` command returns a `403` error, then return to your main path._

## :dart: What You'll Do

You'll check whether your organization enforces SAML single sign-on, authorize the tokens that gh-aw uses for that organization, and confirm the error is gone. Organizations that enforce SSO block tokens they have not approved, even when your account is a member.

## :clipboard: Before You Start

- You tried [Install the gh-aw CLI Extension](06-install-gh-aw.md) and hit a `403` error, or you want to check ahead of time.
- You have a browser signed in to your GitHub account.

## Steps

### Recognize the SSO error

The error looks like this:

```text
HTTP 403: Resource protected by organization SAML enforcement
```

If you see it, continue with the steps below. A different `403` usually points to the organization Codespace token limitation in [Side Quest: Install gh-aw Troubleshooting](side-quest-06-01-install-troubleshooting.md).

### Authorize your gh token

1. Run this command in your terminal:

```bash
gh auth refresh --hostname github.com
```

2. Copy the one-time code shown in the terminal into the browser page, then sign in when asked.
3. When GitHub asks you to authorize your organization for SAML SSO, select **Authorize** for that organization and finish the sign-in.

### Authorize your Copilot token

Skip this part unless you stored a `COPILOT_GITHUB_TOKEN` secret (see [Method 2](side-quest-06-03b-copilot-github-token.md)).

1. Open [github.com/settings/tokens](https://github.com/settings/tokens) and find your token.
2. Click **Configure SSO** next to the token, then click **Authorize** for your organization.

> [!NOTE]
> Fine-grained tokens may need an organization owner to approve them in the organization's settings instead. If you don't see an authorize option, ask your owner.

> [!NOTE]
> Never paste a token into chat, an issue, or a log. Store `COPILOT_GITHUB_TOKEN` only as a repository secret.

### Re-run the check

Run the diagnostic again:

```bash
gh aw doctor
```

Expected result: the command finishes without a `403` error. If the error remains, run `gh auth refresh --hostname github.com` once more, then ask your organization administrator whether the token is still blocked.

> [!NOTE]
> <details>
> <summary><b>Enterprise users: GHES or a proxy-protected network.</b></summary>
>
> - On GitHub Enterprise Server, your administrator configures SAML SSO. Use your enterprise hostname in place of `github.com`, for example `gh auth refresh --hostname ghes.example.com`.
> - If your network uses an outbound proxy, sign-in and `gh aw doctor` can fail before SSO runs. Follow [Behind a corporate proxy](side-quest-06-01-install-troubleshooting.md#behind-a-corporate-proxy) first.
>
> </details>

## :white_check_mark: Checkpoint

- [ ] You confirmed whether your organization enforces SAML single sign-on
- [ ] Your `gh` token is authorized for your organization
- [ ] If you use `COPILOT_GITHUB_TOKEN`, that token is authorized for your organization
- [ ] `gh aw doctor` finishes without a `403` error

<!-- journey: all -->
**Return to:** [Install the gh-aw CLI Extension](06-install-gh-aw.md)
<!-- /journey -->

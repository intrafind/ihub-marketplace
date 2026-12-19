# GitHub

Connects iHub to GitHub through GitHub's MCP server: repositories, issues, pull requests, code
search and Actions. Works with github.com, GitHub Enterprise Cloud with data residency (ghe.com)
and GitHub Enterprise Server.

Install the **Email to GitHub Issue** app from this marketplace to turn the email open in Outlook
into a GitHub issue.

## Choose a sign-in mode

| Mode | Who GitHub sees | Use it when |
| --- | --- | --- |
| **Per-user OAuth** (recommended) | Each user, with their own GitHub account | People create issues or comments: they carry the author's name, and each user reaches only the repositories they may see |
| **Shared service account** | The owner of one personal access token | A bot account is fine, or for read-only use |

## Install with per-user sign-in

1. **Register a GitHub OAuth app.** On github.com: **Settings → Developer settings → OAuth Apps → New OAuth App**. For an organization, use the organization's settings instead. On GitHub Enterprise, use the same page of your instance.
   - **Homepage URL**: your iHub address.
   - **Authorization callback URL**: `https://<your iHub>/api/mcp/oauth/callback/<installation id>`, for example `https://ihub.example.com/api/mcp/oauth/callback/github`. The installation id is the one you give the installation in the next step.
   - Then **Generate a new client secret**.
2. In iHub: **Admin → Integrations → Catalog → GitHub → Install**.
3. Set the **Installation id** to the one in the callback URL.
4. **Sign-in**: *Per-user OAuth*. Enter the **OAuth client ID** and the **OAuth client secret**. Both are required: GitHub refuses the sign-in without the secret.
5. **Scopes**: keep `repo` and `read:org`, or add more for the tools you need (`project`, `gist`, `notifications`, `security_events`).
6. **Test connection.** You sign in with your own GitHub account once. This also loads the tool list that every user sees.
7. Each user connects their account once, from the **Connect** card in the chat or under **Settings → Integrations**.

If iHub runs behind a reverse proxy or under several addresses, set the **Public URL** under **Admin → MCP gateway** first. Otherwise the callback URL iHub sends may not match the one registered.

## Install with a shared token

Choose *Shared service account* and enter a personal access token with the scopes the tools need, for example `repo` and `read:org`. Every user acts as the owner of the token.

## Server URL

| GitHub | Server URL |
| --- | --- |
| github.com | `https://api.githubcopilot.com/mcp/` (default), or `https://api.githubcopilot.com/mcp/readonly` for read-only tools |
| GitHub Enterprise Cloud with data residency | `https://copilot-api.<subdomain>.ghe.com/mcp` |
| GitHub Enterprise Server | The URL of your own `github-mcp-server`, see below |

Changing the server URL, the client ID, the client secret or the scopes signs every user out. They connect again.

### GitHub Enterprise Server

GitHub's hosted MCP server does not serve GitHub Enterprise Server. Run GitHub's open-source
[github-mcp-server](https://github.com/github/github-mcp-server) in HTTP mode next to your instance:

```bash
github-mcp-server http --gh-host https://github.example.com --port 8082 --base-url https://github-mcp.example.com
```

Enter its URL, for example `https://github-mcp.example.com/mcp`, as the **Server URL**. In HTTP
mode the server takes the token of each request, so both sign-in modes work: the shared token, or
each user's own token after per-user sign-in.

- Per-user sign-in needs your instance to publish OAuth authorization server metadata (`/.well-known/oauth-authorization-server/login/oauth`). If the sign-in fails at discovery, set **Authorization server** (advanced) or use a shared token.
- If the MCP server has a private address, list its host name in `security.allowedHosts` of `contents/config/integrations.json`; iHub blocks private addresses otherwise.
- A self-signed or private CA certificate needs the host in iHub's SSL whitelist (`ssl.domainWhitelist`).

## Notes

- Creating or changing an issue, a comment or a pull request always asks the user to confirm first: iHub does not trust a remote server's own claim that a tool only reads.
- GitHub's interactive views (its own forms for issues and pull requests) are off. The assistant drafts in the chat, the user confirms the call, and the tool runs directly. Where the iHub version offers it, the user can change the values on the approval card first (**Edit**).
- Restrict the tools under **Actions** on the installation page, or with the header `X-MCP-Toolsets: repos,issues,pull_requests` (advanced, **Additional headers**) on the hosted server.

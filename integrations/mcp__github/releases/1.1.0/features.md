# GitHub 1.1.0

- **Per-user sign-in.** Choose *Per-user OAuth* and every user connects their own GitHub account once, from the chat's Connect card or **Settings → Integrations**. Issues, comments and pull requests then carry that user's name, and each user sees only the repositories their own account may see. You register one GitHub OAuth app and enter its client ID and secret. The shared personal access token stays available as the other sign-in mode.
- **Server URL.** The address of the MCP server is now an install field. It defaults to GitHub's hosted server, so existing installations keep working unchanged. Enter `https://copilot-api.<subdomain>.ghe.com/mcp` for GitHub Enterprise Cloud with data residency, or the URL of your own `github-mcp-server` in HTTP mode for GitHub Enterprise Server.
- **Scopes.** Per-user sign-in asks for `repo` and `read:org` by default, enough for repositories, issues and pull requests. Add scopes for the tools that need more.
- Needs iHub 5.7.0 or later.

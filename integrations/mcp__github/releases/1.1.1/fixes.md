## Per-user sign-in requires the OAuth client secret

**For:** admins

You could save the integration with per-user sign-in but without the **OAuth client secret**.
GitHub then refused every user's sign-in. The secret is now required for this mode. If you saved
the integration without it, enter it under **Admin → Integrations → GitHub** and connect again.
This check needs an iHub version that supports required client secrets; older versions ignore it.

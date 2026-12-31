# Contact form

The contact form sends inquiries to `/api/inquiries`.

- `_worker.js` is the Cloudflare Pages advanced-mode worker. For a deployment, copy it to `out/_worker.js` after building. It uses the `ASSETS` asset binding, the `INQUIRIES` and `RATE_LIMIT` KV bindings, and the `MAILER` service binding.
- `mailer.js` is the internal mailer Worker used by `MAILER`. It uses the Cloudflare Email Service binding `EMAIL`.

These files are copies of the source kept outside this directory in the original local workspace. Inquiries stored in Cloudflare KV are not included in this repository.

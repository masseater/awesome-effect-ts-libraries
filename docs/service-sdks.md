# Service SDKs

Call a specific third-party service with an SDK written in Effect.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- [`@timmo001/effect-gh`](https://www.npmjs.com/package/@timmo001/effect-gh) - GitHub REST and GraphQL APIs with typed errors. Use for GitHub.
- [`effect-attio`](https://www.npmjs.com/package/effect-attio) - The Attio REST API on HttpClient. Use for Attio.
- [`@putdotio/sdk`](https://www.npmjs.com/package/@putdotio/sdk) - The put.io API. Use for put.io.
- [`@distilled.cloud/stripe`](https://www.npmjs.com/package/@distilled.cloud/stripe) (pre-release, behind effect) - The Stripe API as Effects, generated from Stripe's OpenAPI description. Use instead of the stripe package.
- [`effect-prodigi`](https://www.npmjs.com/package/effect-prodigi) - The Prodigi print-on-demand API. Use to order prints through Prodigi.
- [`@doeixd/effect-email`](https://www.npmjs.com/package/@doeixd/effect-email) (behind effect) - Transactional email with provider adapters, SMTP, retries, fallbacks, durable queues and suppression lists. Use to send email from an Effect program, in place of nodemailer or a provider's SDK.
- [`@ayronforge/haversack`](https://www.npmjs.com/package/@ayronforge/haversack) - Effect services for Resend, Stripe, PostHog, Clerk, WorkOS, rate limiting on Durable Objects and Brazilian document validation, with React bindings for PostHog feature flags. Use when an app needs these SDKs as services with typed errors and test layers.

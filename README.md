# AI Code Architect

AI Code Architect is a web-based AI software development workspace built with Next.js, React, TypeScript, and Google's Gemini API.

## AI provider

This project uses the Google Gen AI JavaScript SDK (`@google/genai`) and defaults to `gemini-3.5-flash-lite`, subject to the model's availability and free-tier eligibility for your Google AI Studio project.

- Create an API key at [Google AI Studio](https://aistudio.google.com/apikey).
- Use a project that is eligible for the Gemini API Free Tier.
- Do not attach a billing account if your requirement is zero API charges. Requests that exceed free quotas should fail rather than become paid usage.
- Free-tier access, model availability, and request limits are controlled by Google and can vary by account, region, model, and time.
- Review Google's data-use terms before sending private or confidential source code.

## Current capabilities

- Describe coding tasks and receive AI-generated implementation guidance.
- Explain, debug, refactor, and draft code.
- Server-side Gemini API integration; the API key is not sent to the browser.

## Planned capabilities

- Import and analyze complete multi-file projects.
- Reviewable diffs with apply/reject controls.
- Persistent project storage and Git integration.
- Isolated build/test execution with resource and network restrictions.
- Multi-step agent workflows and audit history.

The current release is an initial foundation, not yet an autonomous multi-file coding agent. It does not claim to modify a repository or run project builds from the chat interface.

## Local development

1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `GEMINI_API_KEY` to your Google AI Studio key.
5. Optionally set `GEMINI_MODEL` to another model enabled for your free-tier project.
6. Run `npm run dev`.

Never commit API keys. Keep secrets in server-side environment variables.

## Cloudflare deployment

The repository includes OpenNext Cloudflare and Wrangler configuration. Configure Cloudflare deployment credentials in GitHub Actions secrets, then deploy using the included workflow. Configure `GEMINI_API_KEY` and `GEMINI_MODEL` as Cloudflare Worker secrets/variables for the deployed application.

Cloudflare hosting free-tier limits are separate from Gemini API free-tier quotas. Neither service is guaranteed to provide unlimited usage.

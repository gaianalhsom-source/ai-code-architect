# AI Code Architect

AI Code Architect is a web-based AI software development workspace built with Next.js, React, TypeScript, and the OpenAI API.

## Planned capabilities

- Analyze uploaded or connected code projects.
- Propose multi-file changes with reviewable diffs.
- Explain, debug, and refactor code.
- Run tests and builds in an isolated execution environment (planned; never execute untrusted project code on the web server).
- Export updated project files.

## Stack

- Next.js App Router
- React and TypeScript
- OpenAI API (server-side only)
- Monaco Editor

## Local development

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY`.
4. Set `OPENAI_MODEL` to a model available to your API project.
5. Run `npm run dev`.

Never commit API keys. Keep all secrets in server-side environment variables.

## Status

Initial repository setup. Core agent workflows, secure project storage, sandboxed test execution, and deployment configuration are the next implementation stages.

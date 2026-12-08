# Telecom billing assistant

An AI billing assistant for a telecom, built with Next.js, the Vercel AI SDK and Claude.

## Features

- **Tool calling with Zod schemas.** The agent answers from two tools, `getMyAccount` and `getMyInvoices({ lastN })`, backed by a mock billing service.
- **The customer id comes from the session, never from the model.** The tools are bound to the logged-in customer on the server and take no customer id as input, so a prompt can't reach another customer's data.
- **Greek and English.** The assistant replies in the user's language, explains bill changes by comparing line items, refuses questions about other customers and offers a human agent when it can't help.
- **Chat UI with shadcn/ui.** Streaming replies via `useChat`, a badge for every tool call, suggested questions and a switcher between the test customers.

## Getting started

Requires [Bun](https://bun.sh) and an Anthropic API key.

```bash
bun install
cp .env.example .env.local   # then set ANTHROPIC_API_KEY
bun dev
```

Open http://localhost:3000. Auth is simulated with a `customerId` cookie (`c1` by default), which you can switch from the header. Unknown values fall back to `c1`.

## Tests and evals

```bash
bun run test   # unit tests for the billing service (Vitest, no network)
bun run eval   # evals against the real model, needs ANTHROPIC_API_KEY
```

The evals in `src/evals/` run the same model, prompt, tools and step limit as the API route and check the results with deterministic assertions: which tools were called, amounts in the answer, language, refusal wording and that no other customer's data leaked. They call the real model, so they are kept out of `test`, and results can vary between runs.

## Project structure

```
src/
  app/                 page and /api/chat route
  components/chat/     chat UI
  lib/agent/           model, system prompt, tools
  lib/auth/            simulated session (customerId cookie)
  lib/billing/         types, mock data, billing service
  evals/               model evals
```

## Design decisions

- **One agent definition.** `getBillingAgentSettings(customerId)` returns the model, instructions, tools and step limit. The route and the evals both use it, so the evals test what ships.
- **Tools return data, the model explains it.** Tools return raw invoices with line items, and the prompt tells the model to use only that data and never guess amounts.
- **Tools are scoped to the customer on the server.** They are built per request with the customer id, so the model never sees or sets it.
- **The chat history is untrusted input.** `/api/chat` validates it against the tool schemas, keeps the last 20 messages, rejects messages over 4,000 characters and system messages from the client, and returns 400 on bad input. Stream errors are logged on the server and the client gets a generic message.
- **Bounded agent loop.** The agent stops after 5 steps.
- **Plain functions and mock data.** No database or classes, so the billing service is easy to swap for a real API.

## For production

- **Real auth:** replace the cookie with a verified session.
- **LLM-as-judge evals:** for tone and answer quality, next to the deterministic checks (see the TODO in `src/evals/billing.eval.ts`).
- **Tracing:** for every model and tool call, with latency, tokens and cost.
- **Rate limiting:** per user and IP on `/api/chat`, plus spending limits on the model.

## License

[MIT](LICENSE)

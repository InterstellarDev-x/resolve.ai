# resolve.ai

A research-answering API: takes a query, runs a live web search, and has an
LLM synthesize a sourced answer — with the model explicitly instructed to
say when the evidence is missing or conflicting rather than filling gaps.

## How it works

`POST /ask-ai` with `{ query }`:

1. The query goes to Tavily (`tavily_client.search`, `searchDepth: "advanced"`) for live web results.
2. Those results are formatted into a prompt template (`prompt.ts`) alongside the original query.
3. The combined prompt goes to an OpenAI model (`gpt-5-nano`) under a system prompt (`prompt.ts`) that requires: citing sources inline, refusing to invent facts/links/dates, describing disagreement between sources instead of silently picking one, and returning a fixed `<Answer>` / `<Followups>` structure (at most 4 follow-up questions, only if they'd materially help).
4. The model's answer is returned as-is; the follow-up-question and
   citation discipline lives entirely in the prompt, not in code that
   parses the response.

## Stack

- **Backend**: Express, the OpenAI SDK, Tavily search.
- **Frontend**: a Bun + React + Tailwind + shadcn scaffold — currently the
  template's own generic API tester panel, not yet a purpose-built chat UI
  for this endpoint.

## Running it

```bash
cd backend
bun install
bun run index.ts   # requires OPENAI_KEY and TAVILY_API_KEY
```

```bash
cd frontend
bun install
bun dev
```

## Status

The `/ask-ai` endpoint works end to end (search → grounded answer). The
frontend hasn't been built out past the starter template yet — that's the
next piece, plus the credit/auth check that's noted but not implemented in
the route.

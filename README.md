# Text Similarity — LCS Algorithm

A Next.js application that compares two texts using the Longest Common Subsequence (LCS)
algorithm. Enter two texts to see their longest shared sequence and a normalized similarity
score.

## How it works

The browser sends both texts to the app's `POST /api/analyze` endpoint. The server validates
the request, runs LCS using dynamic programming, and returns the result as JSON. The algorithm
compares characters in order, but they do not need to be adjacent. Comparison is case- and
whitespace-sensitive.

The similarity score is calculated as:

```text
similarity = (2 × LCS length / (first text length + second text length)) × 100
```

The algorithm takes `O(n × m)` time and space. Each text is limited to 1,000 characters to keep
the dynamic-programming table practical.

## Requirements

- Node.js compatible with the installed Next.js version
- npm

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No external API URL or environment variables are required; analysis is handled by the app's
own server endpoint.

## API

### `POST /api/analyze`

Request:

```json
{
  "firstText": "ABCBDAB",
  "secondText": "BDCABA"
}
```

Successful response:

```json
{
  "subsequence": "BCBA",
  "length": 4,
  "similarity": 61.53846153846154,
  "firstLength": 7,
  "secondLength": 6
}
```

Both fields must be non-empty strings. Invalid requests return `400`; texts exceeding the
character limit return `413`.

## Other commands

```bash
npm run lint
npm run build
npm run start
```

## Project structure

- `src/app/api/analyze/route.ts` — server endpoint for validating and analyzing text pairs
- `src/lib/lcs.ts` — LCS dynamic-programming implementation
- `src/lib/api/client.ts` — browser request to the app's endpoint
- `src/hooks/useAnalyze.ts` — request and result state for the interface

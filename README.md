# Bright Desk

Bright Desk is a study site for grades 5 to 8. Students browse lessons and ask questions about two topics:

- **Physics — Work, Force and Energy.** Pushes and pulls, measuring force, work, kinetic and potential energy, and power.
- **Algebra — Number System and Powers.** Natural numbers through rational numbers, squares and cubes, and exponents.

Each lesson has an explanation, a worked example, and a practice question. Grade filters on the topic pages show the lessons marked for that grade.

Questions are answered by the student’s own AI account through [TensorPass AI Connect](https://tensorpass.app/docs). Bright Desk does not keep a model key. The tutor can only use the lessons on this site: it looks up a lesson, calculates with the site’s formulas, and checks a practice answer. Browsing works without connecting. Asking needs AI Wallet or Sign in with OpenRouter from the connect window.

The TensorPass app can find the server from a `rel="mcp"` link on each page, from `/.well-known/ai-catalog.json`, and from the Server Card at `/api/mcp/server-card`. The MCP endpoint is `/api/mcp`.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run a production build:

```bash
npm run build
npm start
```

## Tests

The suite runs with [Vitest](https://vitest.dev) in Node. It does not start Next.js, open a browser, or listen on a port. Integration tests call the route handlers in process.

```bash
npm test
```

`npm run check` runs the same command. Both scripts are `vitest run`, so the process exits when the files finish. Vitest is a dev dependency (`vitest` ^5.1.2). `npm install` is enough; you do not install a separate test runner.

`vitest.config.mts` sets the environment to `node`, loads `tests/**/*.test.ts`, and maps the `@` import alias to the project root, the same alias `tsconfig.json` uses. Files that are not named `*.test.ts` are helpers, not test cases.

### Unit tests

These call the curriculum and HTTP helpers directly.

- `tests/unit/numbers.test.ts` checks rounding to three decimal places, dropping a negative zero, printing whole numbers without a decimal, and matching a practice answer. A match can be the lesson answer, a listed variant, or the same number written with a unit. A blank answer, a different number, a sign change, two numbers in one answer, a value outside 0.001, and a non-finite result all fail.
- `tests/unit/calculate.test.ts` checks the site formulas: work, weight, kinetic energy, gravitational potential energy, force, and power (using g = 9.8). Integer powers include `2^3 = 8` and negative exponents written as fractions (`1/8`, `-1/2`, `-1/8`). The unhappy cases refuse a missing formula, each missing input, `NaN`, a non-integer base or exponent, an unknown formula id, `0^0`, `0` to a negative power, a time of zero, and a result larger than a trillion.
- `tests/unit/lessons.test.ts` checks grade labels (`Grade 8`, `Grades 5–7`, `Grades 5, 8`), both published topics, unique lesson slugs and practice ids, and grades staying inside 5–8. A grade 8 physics list includes power and leaves out the grade 5 push-and-pull lesson. Search finds “push a wall” and a grade 8 negative-exponent lesson, and returns nothing for “photosynthesis”, a physics word limited to mathematics, or an unknown topic. It refuses a grade outside 5–8, a fractional grade, and a limit outside 1–6. Practice marks “60 joules” correct. “50 J” is wrong and the note includes the hint. A blank answer is wrong. `publicLesson` strips the answer so a model has to call `check_practice`. A missing lesson or practice id throws.
- `tests/unit/http.test.ts` checks the forwarded origin (`https://desk.example`) and the fallback to the request URL. Same-origin rules reject another site, another port, an origin of `null`, and a value that is not a URL. The client IP uses the first forwarded address, and a blank forwarded list falls back to `local`. One address stops after 60 requests while a different address still passes, and the blocked address is allowed again after one minute. It also checks the JSON-RPC error body, the 405 response that allows only POST, and the catalog and Server Card built from an origin: the catalog points at `/api/mcp/server-card`, and the card’s remote is `https://desk.example/api/mcp` with protocol `2025-06-18`. An origin that is not a URL is rejected.

### Integration tests

`tests/mcpFetch.ts` is the stand-in for `fetch`. The official MCP client (`@modelcontextprotocol/sdk`) talks to `http://127.0.0.1:3000/api/mcp`, and that helper turns each request into a call to `POST`, `GET`, or `DELETE` from `app/api/mcp/route.ts`. It sets `Origin` from the URL and `x-forwarded-for` to `203.0.113.10` when the client omits them. Any path other than `/api/mcp` returns 404. Nothing is bound to port 3000.

- `tests/integration/mcp.test.ts` connects that client and expects the five tools in order: `list_topics`, `search_lessons`, `get_lesson`, `calculate_quantity`, `check_practice`. Each tool is marked read-only (`readOnlyHint`) and not open-world (`openWorldHint`). `list_topics` returns science then mathematics. Work of 40 N over 3 m is 120 J, and the statement contains “120 joules”. A grade 8 mathematics search for “negative exponent” returns `zero-and-negative-exponents`. `get_lesson` for `no-such-lesson` is an error whose text is “No such lesson”. The same client also checks unhappy tool calls: work without a distance, `0^0`, a result that is too large, a missing lesson, a missing practice id, and a wrong practice answer. A grade of 9, an unknown formula, and an empty slug come back as tool errors, as does a call to `delete_lesson`. GET and DELETE return 405 with `Allow: POST`. A POST from `https://evil.example`, from origin `null`, or from another port returns 403. An empty body or a body that is not JSON returns 400, a body of 100,001 characters returns 413, and the 61st request from one address returns 429.
- `tests/integration/discovery.test.ts` calls the catalog and Server Card route handlers with `x-forwarded-host: desk.example` and `x-forwarded-proto: https`. The catalog is `application/ai-catalog+json`, the card is `application/mcp-server-card+json`, and both send `Access-Control-Allow-Origin: *`. The catalog entry is `urn:air:desk.example:mcp:bright-desk`. The card is named `desk.example/bright-desk`, titled Bright Desk, and its remote is the streamable HTTP endpoint `https://desk.example/api/mcp`. A forwarded host that is not a valid host makes both handlers throw.

## Optional sign-in

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` if you want the connect window to offer Sign in with TensorPass. Without that key, the window still offers AI Wallet and Sign in with OpenRouter.

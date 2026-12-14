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

To check the lesson search, the calculator, and the practice checker without starting the site:

```bash
npm run check
```

To run a production build:

```bash
npm run build
npm start
```

## Optional sign-in

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` if you want the connect window to offer Sign in with TensorPass. Without that key, the window still offers AI Wallet and Sign in with OpenRouter.

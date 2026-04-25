# FaceCraft

**A Face Theory-Based Chinese Pragmatic Rephraser**

FaceCraft is a web page that compares how one Chinese request can be rephrased across different face-saving strategies. It is designed as a small Chinese pragmatics project based on Face Theory and politeness strategies.

## Features

- Enter a Chinese request.
- Optionally add request background, such as relationship, situation, intimacy, or request burden.
- Generate five pragmatic rephrasings:
  - Direct Request
  - Negative Face-Saving
  - Positive Face-Supporting
  - Deferential / Formal
  - Off-record Hint
- Compare each version through:
  - Rephrased sentence
  - Face explanation
  - Directness, Politeness, and Deference scores
- Receive a recommended version based on the request and background.
- View a Theory Note and References section explaining the theoretical basis.

## Theoretical Basis

This project draws on Face Theory and politeness strategies. Positive face refers to the desire to be liked, valued, and socially connected. Negative face refers to the desire for autonomy, choice, and freedom from unwanted imposition.

A request may threaten negative face because it asks the hearer to do something. The five strategies in FaceCraft show different ways of managing face in Chinese communication through directness, mitigation, solidarity, deference, and indirectness.

## Tech Stack

- React
- Vite
- Express
- OpenAI-compatible chat completions API

## Local Development

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o
OPENAI_BASE_URL=http://35.164.11.19:3887/v1
PORT=8787
```

Run the frontend and backend together:

```bash
npm run dev:all
```

Open:

```text
http://localhost:5173
```

## Deployment Notes

This project has a frontend and a backend:

- The frontend can be deployed to Vercel.
- The backend can be deployed to Render, Railway, or another Node hosting platform.
- The API key should only be stored in backend environment variables.
- Do not commit `.env` or API keys to GitHub.

For a deployed frontend, set:

```env
VITE_API_BASE=https://your-backend-url
```

## References

Brown, P., & Levinson, S. C. (1987). *Politeness: Some universals in language usage.* Cambridge University Press.

Goffman, E. (1967). *Interaction ritual: Essays on face-to-face behavior.* Anchor Books.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

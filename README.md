# Angular AI Engineering Portfolio


A production-style Angular portfolio project demonstrating enterprise frontend engineering, reactive state management, reusable components, accessibility, performance patterns, testing, CI/CD readiness, and a lightweight AI-assisted code review feature.

## Highlights

- Angular 20 standalone architecture
- TypeScript and strict typing
- RxJS reactive programming
- NgRx Signals-based local application state patterns
- Lazy-loaded feature routes
- Angular Material UI
- SCSS architecture
- Responsive and accessible UI with WCAG-minded patterns
- REST API-ready service layer
- AI-assisted Angular code review demo using a provider-agnostic HTTP adapter
- Mock AI mode for local development without an API key
- Code review feedback with severity, category, explanation, and recommendation
- ESLint, unit testing, and CI workflow
- Clean feature-based folder structure

## AI Feature

The Code Review Assistant accepts Angular/TypeScript code and analyzes it for common frontend concerns such as:

- RxJS subscription safety
- Change detection and performance opportunities
- Accessibility issues
- Maintainability and component design
- Security concerns
- TypeScript best practices

By default, the app runs in **mock AI mode**, so it works without an external API key. A provider-agnostic `AiReviewService` is included so a backend proxy can be connected later. API keys should never be stored in Angular client-side code.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Suggested GitHub repository name

`angular-ai-engineering-portfolio`

## Suggested GitHub description

> Production-style Angular portfolio demonstrating RxJS, reusable architecture, accessibility, performance optimization, testing, CI/CD, and an AI-assisted code review feature.

## Architecture

```text
src/app/
├── core/
│   └── services/
│       ├── ai-review.service.ts
│       └── review-rules.service.ts
├── shared/
│   └── components/
├── features/
│   ├── dashboard/
│   └── code-review/
└── app.routes.ts
```

## Important security note

The browser should not call a paid AI provider directly with a secret API key. For production, connect `AiReviewService` to a backend endpoint such as `/api/ai/review`, where the provider key is stored securely on the server.

# Prima - Two-step Recipe Recommender

Web app built with React, Vite, TypeScript and Chakra UI to satisfy the interview exercise. It consumes [TheMealDB](https://www.themealdb.com/api.php) to suggest recipes from a two-step form, keeps feedback in `localStorage`, and includes a dynamic search field with live preview.

## How to run

With npm:

```bash
npm install
npm run dev              # http://localhost:5173
```

Or with Docker Compose:

```bash
docker compose up        # http://localhost:5173
```

## What you get

- Two-step form (cuisine/area → category) with back/forward navigation and preserved state.
- Dynamic category search with debounced live previews from the API (no full submit needed, only when area + category are set).
- Recommendation card sourced from TheMealDB with “New idea” and “Like / Dislike” feedback.
- History persisted in `localStorage` with badges and criteria recap.
- Loading, empty, and error handling for reference data, previews, and recommendations.

## Architecture

- **UI**: Chakra UI theme (`src/theme.ts`) with tokens for surfaces, borders, shadows, and badges. Page composition lives in the template `RecipePage` (`src/components/templates/MainPage.tsx`) with organisms (`RecipeStepsCard`, `RecommendationCard`, `FeedbacksPanel`) built from atoms (`SelectField`, `Pill`) and molecules (`PreviewList`).
- **Data**: `src/services/mealApi.ts` wraps TheMealDB endpoints (lists, filters, lookup, previews, recommendation picker with intersections + random fallback). React Query handles caching/fetch states.
- **State**: Local component state plus `useLocalHistory` (`src/hooks/useLocalHistory.ts`) for persistence, `useDebouncedValue` for live search, `useReferenceLists` for reference data.
- **Types**: Shared models in `src/types/meals.ts` and props in `src/types/props.ts`.

## Design choices

- Creamy palette with brand/sage/ink tokens; consistent surfaces/borders/shadows set in `src/theme.ts`.
- Atomic structure: `SelectField`, `Pill` (atoms); `PreviewList` (molecule); `RecipeStepsCard`, `RecommendationCard`, `FeedbacksPanel` (organisms); `RecipePage` template; `App` as orchestrator.
- Accessibility: labeled controls, keyboardable dropdowns, image fallbacks, Chakra focus styles.
- Performance/resilience: debounced search, React Query caching/stale times, intersection of area+category for previews, explicit empty/error states, localStorage history snapshot.

## Notes / trade-offs

- The recommendation request requires area + category to avoid noisy results.
- Quick preview shows only recipes that match both area and category, up to 5 items.
- Category previews are debounced (live search) to reduce API noise; they show only the first few matches.
- Images have fallbacks to keep the layout resilient. Labels, focusable controls, and Chakra semantics cover baseline accessibility.
- Responsive: single-column on mobile, 2/3 equal columns on lg/xl with consistent card widths and spacing tokens.

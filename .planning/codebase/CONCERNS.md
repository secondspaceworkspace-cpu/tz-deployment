# Concerns

## Technical Debt
- **Scroll Logic**: The custom `ScrollToTop` component in `App.tsx` contains complex manual scroll restoration and polling logic. This could be fragile across different browsers or if animation timings change.
- **Project Structure**: Some logic (like the `Home` component) is nested inside `App.tsx` instead of having its own file in `src/pages/Index.tsx` or similar, making `App.tsx` larger than necessary.

## Maintenance Risks
- **Data Hardcoding**: While centralized in `src/data/courses.ts`, adding or removing courses still requires a code change.
- **Dependencies**: Frequent use of many Radix UI primitives increases the surface area for dependency-related issues during upgrades.

## Quality Gaps
- **Lack of Tests**: Zero automated test coverage.
- **Accessibility**: Needs verification of ARIA labels for complex components like the Hero video or dynamic course cards.

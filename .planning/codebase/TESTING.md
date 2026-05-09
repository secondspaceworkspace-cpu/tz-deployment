# Testing

## Current Status
- **Automated Tests**: No unit or integration tests (Vitest/Jest) were found in the initial codebase scan.
- **Manual Testing**: Verified locally via development server.
- **Linting**: ESLint is configured to catch syntax and style issues.

## Proposed Strategy
- **Unit Testing**: Introduce Vitest for data logic in `src/data` and custom hooks in `src/hooks`.
- **Component Testing**: Use React Testing Library for core interactive components like `Contact` form and `CourseDetail` navigation.
- **E2E Testing**: Consider Playwright for critical user journeys (Navigation, Enrollment clicks).

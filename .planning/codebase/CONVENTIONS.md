# Conventions

## Coding Standards
- **Functional Components**: All components use functional syntax with hooks.
- **TypeScript**: Strict typing for props and data models.
- **Tailwind CSS**: Utility-first styling for all layouts and components.
- **Naming**:
  - Components: PascalCase (e.g., `CourseDetail.tsx`).
  - Hooks: `use` prefix (e.g., `use-toast.ts`).
  - Styles: Standard Tailwind class naming.

## UI/UX Patterns
- **Responsiveness**: Mobile-first design using Tailwind breakpoints (`sm`, `md`, `lg`).
- **Animations**: Subtle entry animations using Framer Motion.
- **Sticky Navigation**: "Pill" style navbar that transitions on scroll.

## Data Patterns
- **Centralized Data**: Static content is kept in `src/data/` to separate content from logic.
- **Type Definitions**: Data models (like `Course`) are defined for reuse in component props.

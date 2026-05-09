# Project Structure

## Directories

### `/src`
Main source code directory.
- `App.tsx`: Main routing and layout configuration.
- `main.tsx`: Entry point.
- `index.css`: Global styles and Tailwind imports.

### `/src/components`
Feature components used across pages.
- `Hero.tsx`: Landing page splash.
- `Courses.tsx`: Course catalog display.
- `CourseDetail.tsx`: Individual course info page.
- `Navbar.tsx`: Sticky navigation bar.
- `Contact.tsx`: Contact section with form.

### `/src/components/ui`
Atomic UI primitives (likely generated via shadcn/ui).
- Buttons, Cards, Inputs, Toasts, etc.

### `/src/pages`
Route-level components.
- `Index.tsx`: Main landing page (sometimes integrated into App.tsx as well).
- `NotFound.tsx`: 404 error page.

### `/src/data`
Static data files.
- `courses.ts`: Central source of truth for the course catalog.

### `/src/hooks`
Custom React hooks (e.g., `use-mobile.tsx`, `use-toast.ts`).

### `/public`
Static assets like images and branding.

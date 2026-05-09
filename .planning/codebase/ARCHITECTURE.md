# Architecture

## Overview
The application is a Single Page Application (SPA) built with React and Vite. It uses a modern component-based architecture with a clear separation between reusable UI primitives and feature-specific components.

## Routing
- **React Router DOM**: Handles client-side routing.
- **Dynamic Routes**: `/course/:courseId` loads the `CourseDetail` component based on a URL parameter.
- **Scroll Management**: A custom `ScrollToTop` component in `App.tsx` manages smooth scroll restoration and hash-link anchoring.

## State Management
- **Local State**: `useState` is used for UI toggles (e.g., mobile menu).
- **Static Data**: Course information is centralized in `src/data/courses.ts`, allowing for easy updates to the catalog.
- **Server State**: React Query is configured but usage seems minimal for the current static/local-heavy implementation.

## Layout Pattern
- **Top-Down**: `App.tsx` defines the main layout shell:
  - `Navbar` (Sticky/Pill design)
  - `Routes` (Main content area)
  - `Footer`
  - `Toaster` (Global notification container)

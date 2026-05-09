# Phase 1: Navigation Audit & Stabilization

## Goal
Verify and stabilize the scroll restoration and navigation logic, specifically focusing on the transition from `CourseDetail` back to the `Courses` section of the landing page.

## User Review Required
> [!IMPORTANT]
> The current implementation uses a polling mechanism to wait for DOM elements to appear after route transitions. This is necessary because of Framer Motion entry animations, but we will optimize the timing for better performance.

## Proposed Changes

### Core Navigation
#### [MODIFY] [App.tsx](file:///c:/Users/munee/Downloads/remix-of-visual-landing-page-website-template-main/remix-of-visual-landing-page-website-template-main/src/App.tsx)
- Optimize `ScrollToTop` polling interval and duration.
- Ensure `sessionStorage` cleanup is robust.

#### [MODIFY] [Navbar.tsx](file:///c:/Users/munee/Downloads/remix-of-visual-landing-page-website-template-main/remix-of-visual-landing-page-website-template-main/src/components/Navbar.tsx)
- Standardize all hash links to use the `scrollTo` session storage pattern if navigating from a non-home route.

#### [MODIFY] [CourseDetail.tsx](file:///c:/Users/munee/Downloads/remix-of-visual-landing-page-website-template-main/remix-of-visual-landing-page-website-template-main/src/components/CourseDetail.tsx)
- Verify the "Back to Courses" button correctly triggers the scroll restoration.

## Verification Plan

### Automated Tests
- None (manual verification required due to animation-dependent scroll logic).

### Manual Verification
1. Start the dev server (`npm run dev`).
2. Navigate to a specific course (e.g., AI Engineering).
3. Click "Back to Courses".
4. **Pass Criteria**: The browser transitions back to the home page and smoothly scrolls precisely to the Courses section without flickering or landing at the top.
5. Repeat for mobile view using browser dev tools.

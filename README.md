# ChemShaa Front-End Challenge - Stage 2

**Author:** Elias Warutere Gathoni

## Overview
This repository contains my submission for the ChemShaa Front-End Developer challenge. The objective was to duplicate the single waiting lobby screen from the live ChemShaa Android app and rebuild it as a highly polished, responsive web page.

## Key Technical Decisions & Features

### 1. The "Mobile-Constrained" Responsive Strategy
A common pitfall when adapting mobile interfaces for the web is stretching mobile components across a 1920px desktop viewport. To achieve true responsive scaling that respects the original design, I implemented a mobile-first UI wrapped within an `AppContainer`. On larger screens, the application constraints itself to a standard mobile width, floating centrally with a soft shadow to beautifully simulate the mobile app experience within a desktop browser.

### 2. Pixel-Perfect Accuracy & Typography
Great care was taken to mirror the exact visual hierarchy of the Android app:
*   **Typography:** Implemented a heavy Serif font for the branding and a clean, legible Sans-Serif for the body text to match the reference. 
*   **Strict Adherence:** Maintained the exact copy from the live app, including the deliberate grammatical repetition ("kicks off at at 2:00 PM") to demonstrate strict attention to detail.
*   **Monospace Timer:** The live countdown utilizes a monospace font to prevent the layout from shifting horizontally as the numbers tick every second.

### 3. Interactive State & The "More" Menu
While the prompt requested the single waiting lobby screen, I downloaded the live app and explored the user flow. Clicking the 3-dot menu icon reveals a secondary settings screen. To demonstrate my ability to handle interactive state and layout transitions, I built this "More" menu as a fully functional, slide-over drawer layered perfectly over the main lobby.

### 4. Animation Fluidity
To satisfy the "waiting lobby animations" requirement, the application avoids feeling static:
*   **Live Ticking Clock:** Engineered a custom React hook to calculate and update the countdown timer without causing performance bottlenecks.
*   **Framer Motion:** Implemented subtle, staggered fade-in and slide-up animations for the core UI elements upon page load, as well as the smooth lateral transition for the slide-over menu.

## Tech Stack
*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS
*   **Animations:** Framer Motion
*   **Icons:** Lucide-React

## Running Locally

To run this project on your local machine:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

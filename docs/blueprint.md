# **App Name**: Integrity Ed

## Core Features:

- Dynamic Course Content: Render all course content (text, questions, hero image URL, topic title, footer, etc.) based on Firestore data.
- Interactive Popover: Implement a popover button with supporting text sourced from Firestore.
- Modal Case Study: Create a modal that overlays the screen with case study text fetched from Firestore.
- MCQ with Inline Feedback: Implement multiple-choice questions that provide inline feedback based on the correctness of the user’s answers; track question completions in Firestore.
- Progress Bar: A progress bar visually tracks the user's progress as they correctly answer questions; store progress in Firestore.
- Completion Message: Display a completion message after both MCQs are answered correctly.

## Style Guidelines:

- Primary color: Deep teal (#0A4D5C) to reflect the Clarion Housing Learning brand.
- Accent color: Coral red (#ED5162) for interactive elements and highlights.
- Supporting colors: Soft blue (#9CB8C1), light grey-white (#F9FAFA), and muted slate (#7B98A2).
- Font: 'Inter' (sans-serif) for a clean and professional look. Note: currently only Google Fonts are supported.
- Pill-shaped buttons with hover elevation for a modern touch.
- Sticky header with the Clarion Housing logo and the title text 'Clarion Housing Learning'.
- Background: Light gradient from white to soft grey (linear-gradient(180deg, #fff 0%, #F9FAFA 60%)).
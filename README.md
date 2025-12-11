# Test Your Knowledge - Quiz Application

A pixel-perfect, interactive quiz application built with React, TypeScript, and Tailwind CSS.

## Features

- ✨ Pixel-perfect design matching Figma specifications
- 🎯 Interactive quiz with smooth transitions
- ♿ WCAG 2.1 accessibility compliant
- 🎨 Modern UI with hover states and animations
- 📱 Responsive design (desktop-focused)

## Tech Stack

- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # React components
│   ├── Quiz.tsx     # Main quiz component
│   ├── QuizCard.tsx # Question card component
│   ├── AnswerOption.tsx # Answer option component
│   ├── ProgressIndicator.tsx # Progress bar component
│   └── ResultsScreen.tsx # Results screen component
├── data/            # Quiz data
│   └── quizData.ts  # Questions and answers
├── types/           # TypeScript types
│   └── quiz.ts      # Quiz-related types
├── utils/           # Utility functions
│   └── quizReducer.ts # Quiz state management
├── App.tsx          # Root component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Accessibility Features

- Semantic HTML elements
- ARIA labels and attributes
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- Proper color contrast ratios

## Design Specifications

- Light blue and white color scheme
- Rounded corners and soft shadows
- Smooth transitions and hover effects
- Progress indicators
- Clean, minimalist interface


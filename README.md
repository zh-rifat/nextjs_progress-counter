# Progress Counter

A modern, interactive progress counter built with Next.js, TypeScript, and Tailwind CSS. This application allows users to track progress in real-time with customizable settings and visual feedback.

## Features

- ✨ **Real-time Progress Tracking**: Watch progress update instantly as you increment or decrement
- 📊 **Visual Progress Bar**: Beautiful gradient progress bar with percentage display
- ⚙️ **Customizable Settings**: 
  - Set total amount target
  - Define custom step sizes
  - Reset functionality
- 🎯 **Interactive Controls**: Large, accessible increment (+) and decrement (-) buttons
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean design with smooth animations and transitions
- ♿ **Accessibility**: ARIA labels and keyboard-friendly controls

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the progress counter.

## How to Use

1. **Set Total Amount**: Enter your target total in the "Total Amount" field
2. **Configure Step Size**: Set how much each button press should increase/decrease the progress
3. **Control Progress**: Use the - and + buttons to decrease or increase progress
4. **Monitor Progress**: Watch the real-time percentage and visual progress bar
5. **Reset**: Use the reset button to start over

## Technology Stack

- [Next.js 15](https://nextjs.org) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org) - Type safety and developer experience
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [React Hooks](https://reactjs.org/docs/hooks-intro.html) - State management and effects

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
└── components/
    └── ProgressCounter.tsx # Main progress counter component
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

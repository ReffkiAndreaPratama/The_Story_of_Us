# Romance

A modern web application built with React, Vite, TailwindCSS, and TypeScript.

## Features

- Fast development with Vite
- Type-safe with TypeScript
- Styling with TailwindCSS
- Smooth scrolling with Lenis
- Animations with Framer Motion and GSAP
- Audio effects with Howler
- Visual effects with Canvas Confetti
- Icons with React Icons

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd romace
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Server

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Production Build

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Development Guidelines

### Code Style

- Follow the existing code style in the project.
- Use TypeScript for all new logic.
- Component files should be `.jsx` or `.tsx` as appropriate.
- Styling is done with TailwindCSS classes; avoid custom CSS unless absolutely necessary.

### Project Structure

```
src/
  ├── App.jsx          # Main application component
  ├── main.jsx         # Entry point
  ├── main.ts          # Alternative TypeScript entry point
  ├── index.css        # Global CSS (Tailwind base)
  ├── style.css        # Additional custom styles
  ├── counter.ts       # Example utility/logic
  ├── assets/          # Static assets (images, icons, etc.)
  └── components/      # Reusable UI components
```

### Adding New Features

1. Create new components in `src/components/`.
2. Import and use them in `App.jsx` or other relevant files.
3. Add any new dependencies via `npm install <package>`.
4. Ensure TypeScript types are defined for new functionality.
5. Test the feature in development mode before committing.

### State Management

For simple state, use React's `useState` and `useEffect` hooks.
For more complex state considerations, evaluate if a state management library is needed (currently not used).

### Performance

- Lazy load components and assets where possible using React.lazy and Suspense.
- Optimize images and use appropriate formats.
- Keep bundle size in check by importing only what is needed.

## Available Scripts

In `package.json`:

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm run preview` – Preview production build
- (No test script configured yet)

## Dependencies

See `package.json` for the full list of production and development dependencies.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bugfix.
3. Make your changes.
4. Ensure the code lints and builds without errors.
5. Submit a pull request with a clear description of your changes.

## License

This project is private and proprietary. All rights reserved.

## Contact

For questions or support, please open an issue in the repository.
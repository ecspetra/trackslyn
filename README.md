# Trackslyn

A web audio player for discovering and previewing music. Trackslyn pulls 30-second song previews from the public [iTunes Search API](https://performance-partners.apple.com/search-api) and plays them in a custom-built player: no account, API key or backend needed.

**Live demo:** https://trackslyn.yuliia-tkachenko.dev/

![Trackslyn: Discover feed with the player open](docs/screenshots/desktop-player.png)

## Features

- **Discover feed:** an endless grid of random tracks that loads more as you scroll, with duplicates removed.
- **Search:** live, debounced track search. Results appear above the feed; `Esc` clears the query.
- **Custom audio player:** play/pause, previous/next, restart, loop, seekable timeline and volume. When a preview ends, the next track in the queue starts.
- **Media Session integration:** track info and artwork show up in OS media controls, and hardware media keys work.
- **Accessible:** semantic landmarks, ARIA labels, visible focus, and arrow-key navigation across the track grid.
- **Responsive:** on small screens the player collapses into a compact bar.
- **Resilient:** requests can be cancelled, failed loads have a retry action, and an error boundary catches crashes.

## Screenshots

| Search | Mobile |
| --- | --- |
| ![Search results](docs/screenshots/desktop-search.png) | ![Mobile player](docs/screenshots/mobile-player.png) |

<p align="center">
  <img src="docs/screenshots/mobile-search.png" alt="Mobile search" width="300" />
</p>

## Tech stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Create React App](https://create-react-app.dev/) (`react-scripts` 5)
- SCSS Modules ([Sass](https://sass-lang.com/)) + [classnames](https://github.com/JedWatson/classnames)
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/)
- Data: [iTunes Search API](https://performance-partners.apple.com/search-api)

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node.js)

### Installation

```bash
git clone https://github.com/ecspetra/trackslyn.git
cd trackslyn
npm install
```

### Run locally

```bash
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000) and reloads when you edit the code.

### Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the development server |
| `npm test` | Runs the unit tests in watch mode |
| `npm run typecheck` | Type-checks the project with `tsc` |
| `npm run build` | Builds an optimized production bundle into `build/` |

## Deployment

Trackslyn is a fully static app: it needs no environment variables or server, so the `build/` folder can be hosted anywhere.

```bash
npm run build
```

`package.json` sets `"homepage": "."`, so asset paths are relative and the build works from a domain root or from a sub-path.

To preview the production build locally:

```bash
npx serve -s build
```

### GitHub Pages

`gh-pages` is already a dev dependency, so you can publish the build folder in one command:

```bash
npm run build
npx gh-pages -d build
```

Then, in the repository settings, set GitHub Pages to serve from the `gh-pages` branch.

### Netlify / Vercel / other static hosts

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `build` |

## Project structure

```
src/
├── api/          # iTunes Search API client and discovery query generation
├── components/   # UI components, each with its own SCSS module
├── hooks/        # Audio, search, infinite scroll, Media Session and other hooks
├── player/       # Player state: reducer and React context
├── styles/       # Global styles, variables and mixins
├── types/        # Shared TypeScript types
└── utils/        # Helpers (time formatting, grid keyboard navigation, etc.)
```

## Credits

Music metadata, artwork and previews are provided by Apple via the iTunes Search API. The previews are used for demonstration only.

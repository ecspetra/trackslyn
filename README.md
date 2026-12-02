## Screenshots
![project-screenshot-1](public/assets/images/screenshot-1.png)
![project-screenshot-2](public/assets/images/screenshot-2.png)

## Description

Web audio player for discovering music. The home feed loads random tracks with infinite scroll, search finds any song, and a custom-built player plays 30-second previews with seek, volume, repeat and queue navigation. The layout is responsive from small phones to desktop.

## Link
https://trackslyn.yuliia-tkachenko.dev

## Scripts

- `npm start` — run the development server
- `npm test` — run unit tests
- `npm run typecheck` — run the TypeScript compiler
- `npm run build` — create a production build

## Project structure

```
src/
  api/          iTunes Search API client and response mapping
  components/   UI components, each with a co-located SCSS module
  hooks/        reusable hooks (audio, async requests, debounce, infinite scroll, click outside)
  player/       playback queue reducer and context
  styles/       design tokens, mixins and global styles
  types/        shared TypeScript types
  utils/        pure helpers
```

## Created with:
React, TypeScript, SCSS Modules, iTunes Search API

Designed and developed by Yuliia Tkachenko, 2024

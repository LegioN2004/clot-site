# Clot website

A standalone React + Tailwind CSS site for the Clot CLI. Bun runs Vite for development and production builds.

```sh
bun install --frozen-lockfile
bun run dev
```

Use `bun run build` to generate the static site in `dist/`, and `bun run preview` to serve that build locally. Asset URLs are relative so the build can live under a repository subpath.

The command lab presents excerpts and a duplicate-group scorecard from a supplied macOS arm64 test of Clot 0.3.2. The desktop concept previews the feature/desktop-gui branch using figures from that same test. Its examples run entirely in React. The original red blood cell illustration is rendered locally with Canvas.

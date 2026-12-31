# Clot website

A standalone React + Tailwind CSS site for the Clot CLI. Bun runs Vite for development and production builds.

```sh
bun install --frozen-lockfile
bun run dev
```

Use `bun run build` to generate the static site in `dist/`, and `bun run preview` to serve that build locally. Asset URLs are relative so the build can live under a repository subpath.

The command lab uses fictional model files. Its examples run entirely in React. The original red blood cell illustration is rendered locally with Canvas.

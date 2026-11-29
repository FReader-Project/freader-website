# FReader

FReader is a private-by-default reader for ebooks, comics, manga, PDFs, and
audiobooks. It keeps your library on your device and does not require an
account.

- **Website:** https://freader-website.vercel.app/
- **Downloads:** https://github.com/FReader-Project/freader-downloads/releases
- **User guide:** https://freader-website.vercel.app/docs

This repository contains the public FReader website and documentation, built
with Fumapress and Fumadocs. The application’s official download repository is
[`FReader-Project/freader-downloads`](https://github.com/FReader-Project/freader-downloads).

## Run locally

Requires Node.js 24 or newer and pnpm 12.

```sh
pnpm install
pnpm dev
```

Build the static site with `pnpm build`; generated files are written to
`dist/public`.

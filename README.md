# nyandocs

User documentation for [NyanJIT](https://github.com/nyanjit/nyanjit), [NyanCC](https://github.com/nyanjit/nyancc), NyanCL and Nyanfer, built with [Fumadocs](https://fumadocs.dev) (Next.js static export) and published to GitHub Pages at https://nyanjit.github.io/ from the `nyanjit/nyanjit.github.io` repository.

## Develop

```sh
npm install
npm run dev          # http://localhost:3000 (pages at /nyanjit, /nyancc, /nyancl and /nyanfer)
npm run check:mdx    # fast MDX syntax check (file:line:col)
npm run build        # static site in out/
npm run check:links  # broken internal links/anchors in out/
```

Content lives in `content/docs/`:

- `nyanjit/` — NyanJIT (Builder guide, compiling, advanced topics, IR and platform reference)
- `nyancc/` — NyanCC (guides, C language, Go interoperability, CLI and implementation-defined reference)
- `nyancl/` — NyanCL (tensor kernels and programs on CPU, CUDA and ROCm)
- `nyanfer/` — Nyanfer (model executors built on NyanCL)

See [WRITING.md](WRITING.md) for the style guide and MDX pitfalls.

## Deploy

`.github/workflows/pages.yml` builds and deploys on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

The base path comes from `actions/configure-pages`, so the same build works for a project site (`https://<owner>.github.io/<repo>/`), a user/organization site or a custom domain. To preview a project-site build locally:

```sh
PAGES_BASE_PATH=/docs npm run build
mkdir -p /tmp/preview && rm -rf /tmp/preview/docs && cp -r out /tmp/preview/docs
npx serve /tmp/preview   # open http://localhost:3000/docs/
```

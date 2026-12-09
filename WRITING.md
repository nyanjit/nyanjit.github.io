# Writing guide

This site is user documentation for NyanJIT (`../nyanjit`), NyanCC (`../nyancc`), NyanCL (`../nyancl`) and Nyanfer (`../nyanfer`), built with Fumadocs and published to GitHub Pages.

## Audience and scope

- Write for people who **use** the projects: Go programmers embedding NyanJIT, front-end authors targeting its IR, C programmers using NyanCC, Go programmers running tensor kernels with NyanCL, and people running models with Nyanfer. Not for contributors.
- Describe what the code does **today**. The source repos contain design proposals, plans, studies and dated status journals (`PLAN-*`, `STUDY-*`, "Status (2026-12-08)", "decided", "Addendum"). Use them as background only. Never copy dates, agent journals, TODO items or "not yet approved" material into a page. When a design doc and the code disagree, the code (and its tests) win.
- Verify API names, signatures, flags and file names against the source before writing them. Prefer examples adapted from `examples/`, tests, or README snippets that are known to work.
- Mark experimental or partial features with `<Callout type="warn" title="Experimental">`. Mark limitations plainly.

## Style

- Plain, direct English. Short paragraphs. Active voice. Present tense.
- Every page starts with frontmatter: `title` (short, sentence case) and `description` (one sentence). Do not repeat the title as an `# H1` in the body; start with prose or `##` sections.
- Lead with what the reader can do, then how, then details and edge cases.
- Code blocks always have a language (`go`, `c`, `sh`, `text`, `asm`). Add `title="main.go"` when a file name helps.
- Use tables for option/flag/type lists.
- Link to other pages with relative file links, e.g. `[Variables](./control-flow.mdx#variables)` or `[CLI reference](../reference/cli.mdx)`. Absolute site links look like `/nyancc/reference/cli`. **`<Card href>` is not rewritten**: always give Cards an absolute site link (`/nyanjit/getting-started`), never a relative `.mdx` path.
- Link to source files on GitHub only when it really helps: NyanJIT `https://github.com/nyanjit/nyanjit/blob/main/<path>`, NyanCC `https://github.com/nyanjit/nyancc/blob/main/<path>`.

## Names

- Project names in prose: **NyanJIT**, **NyanCC**, **NyanCL**, **Nyanfer**. Lower case (`nyanjit`, `nyancc`, `nyancl`, `nyanfer`) only for commands, Go packages, module/import paths, file names, URLs and site paths.
- Go module paths: `github.com/nyanjit/nyanjit` and `github.com/nyanjit/nyanjit/backend` for NyanJIT, `github.com/nyanjit/nyancc` for NyanCC, `github.com/nyanjit/nyancl` for NyanCL. Nyanfer's module is plain `nyanfer`. NyanCL and Nyanfer have no public repositories yet: no GitHub links or `go install` paths for them.
- Architectures: amd64, arm64, 386, riscv64, ppc64le, loong64 (Go names) unless quoting a GNU triple.

## MDX pitfalls

MDX is not Markdown. Outside code spans/blocks:

- `<` followed by a letter starts JSX. Write `&lt;` or put it in backticks: `` `<stdio.h>` ``, `` `a < b` ``.
- `{` starts a JS expression. Write `\{` or use backticks.
- HTML comments `<!-- -->` are not allowed; use `{/* comment */}`.
- Self-close void tags: `<br />`.

Run `npm run check:mdx -- <path>` after editing; it reports `file:line:col` for syntax errors. After `npm run build`, `npm run check:links` finds broken internal links and anchors (including relative `.mdx` links whose target does not exist).

## Components available in every page (no import needed)

`Callout` (`type`: `info` | `warn` | `error` | `success`, optional `title`), `Cards`/`Card` (`title`, `href`), `Tabs`/`Tab` (`<Tabs items={['amd64','arm64']}><Tab value="amd64">…</Tab></Tabs>`), `Steps`/`Step`, `Accordions`/`Accordion` (`title`), `Files`/`Folder`/`File`, `TypeTable`.

## Navigation

Each folder has a `meta.json`:

```json
{ "title": "Builder guide", "pages": ["overview", "values", "control-flow"] }
```

`pages` lists file names without extension in sidebar order. `"---Label---"` inserts a separator, `"...folder"` inlines a folder's pages. `icon` takes a Lucide icon name.

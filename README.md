# Tamago Blog Theme for Hexo

A small, Markdown-first notebook for essays and technical posts. The repository doubles as a ready-to-run demo and a theme you can copy into an existing Hexo blog.

![Tamago in dark mode with the sample lake illustration and section navigation](docs/preview.png)

## Run the demo

Use Node.js 22 or 24 with npm. Clone the repository or [download the ZIP](https://github.com/tamagorengs/tamago-blog-theme-hexo/archive/refs/heads/main.zip) and open the extracted folder in a terminal.

```sh
git clone https://github.com/tamagorengs/tamago-blog-theme-hexo.git
cd tamago-blog-theme-hexo
npm ci
npm start
```

If you downloaded the ZIP, run just the last two commands. Visit [localhost on port 4003](http://127.0.0.1:4003/). Stop the server with Control-C. To use another port, run `npx hexo server -i 127.0.0.1 -p 5000`.

Try the [field guide](http://127.0.0.1:4003/2025/04/11/field-guide/) and open [its Markdown](source/_posts/field-guide.md) alongside it. Click the illustration to zoom, jump between sections and expand a code block. The [short journal entry](source/_posts/first-entry.md) shows a simpler layout.

## Make it yours

| Change | File |
| --- | --- |
| Title, author, site URL, language, timezone | [Site configuration](_config.yml) |
| Accent word, intro, navigation and footer | [Theme overrides](_config.tamago.yml) |
| About and bookmarks | [About](source/about/index.md) and [Links](source/links/index.md) |
| Posts and illustrations | [Sample posts](source/_posts/) |
| New post defaults | [Post scaffold](scaffolds/post.md) |
| Colors, typography and layout | [Stylesheet](themes/tamago/source/css/main.css) |
| Page structure and navigation | [EJS layouts](themes/tamago/layout/) |
| Contents tracking, code controls and image viewer | [JavaScript](themes/tamago/source/js/main.js) |

Restart the server after changing configuration. Use the full public URL in `_config.yml`, including the path if you host at a subdirectory such as `https://example.org/blog/`. The sample pages and posts are public in every build until you edit or delete them.

## Write a post

```sh
npx hexo new "Morning walk"
```

Hexo creates Markdown and a matching asset folder in `source/_posts/`. Use the filenames printed by Hexo. Put a picture named `lake.jpg` in the folder and edit the Markdown.

```markdown
---
title: Morning walk
date: 2025-05-01 08:00:00
categories: [Personal, Journal]
tags: [walking, photography]
---

![Early sunlight on the lake](lake.jpg)

*The lake at eight in the morning.*
```

Keep the generated date for a new article. The date and filename determine its URL. Categories form a path, such as Personal / Journal. Tags are independent. Use `cover: lake.jpg` for a cover above the article. To keep a post private while writing, use `npx hexo new draft "Morning walk"`, then `npm run drafts`. The starter ignores files in `source/_drafts/` in Git. Back them up separately. Run `npx hexo publish Morning-walk` with the actual draft filename without its extension when ready.

The contents list appears automatically with four or more level-two or level-three headings. Set `toc: true` or `toc: false` in frontmatter to override it. Fenced code supports Copy and Expand. Terminal and plain text blocks omit line numbers. Light and dark colors follow your system preference.

## Use only the theme

See [the theme installation guide](themes/tamago/README.md). The reusable folder is `themes/tamago/`. Keep your own articles, URL scheme, site config and deployment workflow.

## Build and share

Run `npm run build` to regenerate `public/`. Preview the generated site with `npx hexo server --static -p 4003`. Check the home page, mobile navigation, post images and `/atom.xml` before publishing. No deployment destination is configured.

To package only the theme from a Git checkout, run `git archive --format=zip --prefix=tamago/ -o tamago-theme.zip HEAD:themes/tamago`. This exports the committed theme and its installation guide. Commit any intended changes before exporting.

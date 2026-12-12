# Tamago theme

## Install in an existing Hexo site

1. Copy this folder into `themes/tamago/` in your Hexo project. Back up any existing theme there first.
2. In the site’s `_config.yml`, set `theme: tamago`. Keep your existing URL, permalink and deployment settings.
3. Check that your site has an EJS renderer, a Markdown renderer and the index, archive, tag and category generators. The starter uses Hexo 8, hexo-renderer-ejs, hexo-renderer-marked and the corresponding hexo-generator packages.
4. In your site root, create `_config.tamago.yml` to override the defaults. Only link to pages that exist on your site.
5. Run `npx hexo clean`, then `npx hexo server`. Open the URL printed by Hexo.

```yaml
brand_accent: notes
intro: A few things I learned.
description: Essays, projects and sketches.
navigation:
  archive: /archives/
  about: /about/
footer:
  home: /
  archive: /archives/
```

The first wordmark segment comes from your site's `title`. The second comes from `brand_accent`. Set it to an empty string to omit it. Use `false` for an inherited menu item you want to hide. Set `feed_path: /atom.xml` only if your site generates an Atom feed. Add a matching navigation link if desired.

## Optional features

- Create `source/categories/index.md` with frontmatter keys `title: Categories` and `type: categories` for the grouped category index.
- Set `post_asset_folder: true` and enable `marked.prependRoot` and `marked.postAsset` with hexo-renderer-marked to use relative Markdown image names.
- Use `syntax_highlighter: highlight.js` with `highlight.wrap: true`, `highlight.hljs: false` and `highlight.line_number: true` for the theme's code toolbar and line numbers.
- Keep your site overrides outside this folder. To update, compare the new theme with your current copy and test locally before deploying.

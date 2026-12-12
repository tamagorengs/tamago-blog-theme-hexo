---
title: A field guide to Tamago
date: 2025-04-11 09:00:00
categories: [Technical, Guides]
tags: [markdown, hexo]
---

Open `source/_posts/field-guide.md` alongside this page to see how Markdown becomes a post. Try editing a sentence and refreshing the preview.

## Adding an image

![Golden sun over a lake between layers of blue mountains](lake.svg)

*First light at the lake. An original SVG illustration included with the starter.*

Select the illustration to enlarge it. The file lives in the folder named after this post. To add your own screenshot, put it in that same folder and write `![A short description](photo.png)`.

## Showing code

Fenced blocks support syntax highlighting, copying and an expanded view.

```javascript
const observations = ['mist', 'still water', 'a heron'];
for (const entry of observations) {
  console.log(entry);
}
```

### Terminal output

```text
mist
still water
a heron
```

## Keeping records

| Time | Observation |
| --- | --- |
| 06:40 | Mist over the water |
| 07:05 | Sun above the ridge |
| 07:20 | First boat on the lake |

> **Field note** — A short quotation or aside can give readers a pause between sections.

## Finding your way around

Use the contents links to jump between headings. On a narrow screen, tap **On this page** to open the list. Set `toc: false` in the frontmatter to hide it.

## Starting your own notebook

Run `npx hexo new "First walk"` in the project directory. Replace the two example articles when you're ready. The archive and categories update automatically.

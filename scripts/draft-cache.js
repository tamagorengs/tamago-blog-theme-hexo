'use strict';

// Hexo omits draft category and tag relations when it builds without --draft.
// Keep the preview database separate so unchanged drafts are indexed correctly.
if (hexo.env.args.draft || hexo.env.args.drafts || hexo.config.render_drafts) {
  hexo.database.options.path = require('node:path').join(
    hexo.base_dir,
    '.draft-db.json',
  );
}

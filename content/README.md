# Articles

One JSON file per article: `content/articles/<slug>.json`. The file name is the URL
(lowercase English words joined with hyphens). Pages, the article list and the
sitemap are built from it automatically. Never rename a published file.

- `date`: first published, `YYYY-MM-DD`. `updated`: optional, set on a real change.
- `cta`: `translation`, `courses` or `scholarship` (the WhatsApp box at the end).
- `en` and `ar`: both required, each with `title`, `description` (under 160 characters) and `blocks`.
- Blocks: `{"type":"h2","text"}`, `{"type":"p","text"}`, `{"type":"ul"|"ol","items":[]}`,
  `{"type":"table","head":[],"rows":[[]]}`, `{"type":"note","text"}`. Plain text only.
- `sources`: official pages checked for any fact that can change; `[]` if none.

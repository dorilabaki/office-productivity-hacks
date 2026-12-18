import { marked } from 'marked';

marked.use({ async: false });

// The page template already renders the title as the page's <h1>, so a leading
// "# Title" line in the markdown body would create a second <h1>.
function stripLeadingH1(md: string): string {
  return md.replace(/^\s*# [^\n]*\n+/, '');
}

// The site uses trailing slashes (next.config trailingSlash: true). Internal links
// without one cost Google a redirect hop, so add the slash before rendering.
function withTrailingSlash(html: string): string {
  return html.replace(/href="(\/[^"#?]*)([?#][^"]*)?"/g, (match, path: string, rest = '') => {
    if (path.endsWith('/') || /\.[a-z0-9]+$/i.test(path)) return match;
    return `href="${path}/${rest}"`;
  });
}

export function renderMarkdown(md: string): string {
  return withTrailingSlash(marked.parse(stripLeadingH1(md)) as string);
}

/**
 * The text a quote carries, and the message it starts. Plain text in, plain text out: the message
 * goes through the forum's own formatter when it is sent, like anything a member types.
 */

/** The longest quote taken from a whole post; a member's own selection is used as chosen. */
export const MAX_QUOTE = 2000;

/**
 * Text is kept ONLY from these elements, the way the post shows it to everyone: paragraphs, inline
 * formatting, links, headings, lists, code, mentions. Anything else (another quote, a spoiler,
 * media, tables, and above all another extension's hidden-content blocks such as "reply to see")
 * is dropped with everything inside it. An allow-list, so a block nobody has seen yet can't carry
 * what it hides into someone's inbox.
 */
const KEEP = new Set([
  'P',
  'BR',
  'B',
  'STRONG',
  'I',
  'EM',
  'U',
  'S',
  'DEL',
  'INS',
  'SUB',
  'SUP',
  'MARK',
  'A',
  'CODE',
  'PRE',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'UL',
  'OL',
  'LI',
  'SMALL',
  'ABBR',
  'TIME',
  'IMG',
]);

/**
 * Plain wrappers (a color, an alignment) are kept only without a class: a classed DIV or SPAN is
 * how other extensions draw spoilers and hidden blocks.
 */
const WRAPPERS = new Set(['DIV', 'SPAN']);

/** Elements that end a line of their own. */
const BLOCKS = new Set(['P', 'DIV', 'BR', 'PRE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'UL', 'OL']);

/**
 * The readable text of a post's rendered HTML, kept to the elements above. Parsed into an inert
 * document: unlike a detached element of the page, it loads no pictures and runs no handlers.
 */
export function textOfPost(html: string): string {
  const root = new DOMParser().parseFromString(html, 'text/html').body;

  const lines: string[] = [];
  let line = '';
  const flush = () => {
    lines.push(line.replace(/[ \t ]+/g, ' ').trim());
    line = '';
  };

  const walk = (node: Node) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === 3) {
        line += child.textContent || '';
        return;
      }
      if (child.nodeType !== 1) return;

      const el = child as Element;
      const wrapper = WRAPPERS.has(el.tagName) && !el.getAttribute('class');
      if (!KEEP.has(el.tagName) && !wrapper) return;

      if (el.tagName === 'IMG') {
        // An emoji keeps its character; any other picture stays out.
        if (el.classList.contains('emoji')) line += el.getAttribute('alt') || '';
        return;
      }
      if (el.tagName === 'LI') line += '- ';
      walk(el);
      if (!BLOCKS.has(el.tagName)) return;
      flush();
      // A blank line after a paragraph, heading or list, so Markdown keeps them apart; list items
      // and line breaks stay on consecutive lines.
      if (el.tagName !== 'LI' && el.tagName !== 'BR') lines.push('');
    });
  };

  walk(root);
  flush();

  // Blank lines between blocks, never more than one.
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** `text` cut at a word boundary to at most `max` characters, with an ellipsis when it was cut. */
export function shorten(text: string, max: number = MAX_QUOTE): string {
  if (text.length <= max) return text;

  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(' ');

  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:-]+$/, '') + '…';
}

/**
 * The message: the quote as a block quote, then who wrote it and where. "> " reads as a quote
 * with or without Markdown, and the bare link is turned into a link by Flarum's own formatter.
 */
export function messageFor(quote: string, attribution: string): string {
  const quoted = quote
    .split('\n')
    .map((line) => (line ? '> ' + line : '>'))
    .join('\n');

  return `${quoted}\n\n${attribution}\n\n`;
}

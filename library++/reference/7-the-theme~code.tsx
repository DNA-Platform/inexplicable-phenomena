import { ElementType } from 'react';
import { css, RuleSet } from 'styled-components';
import { $, selection } from '@dna-platform/chemistry';
import { $Theme } from '@dna-platform/public';

declare module 'styled-components' {
    export interface DefaultTheme extends $LibraryTheme {}
}

export class $LibraryTheme extends $Theme {
    font = "Georgia, 'Times New Roman', serif";
    size = '1.0625rem';
    leading = '1.6';
    measure = '40rem';
    space = '1.25rem';
    ink = '#1b1b1b';
    // SLATE, Doug, 2026-11-19: "make headings a bit less drastic, bold less drastic, maybe font color to be a bit
    // slate? I like subtlety in design and thoughtful choices about saliency, accent, comfort on the eyes" — the
    // headings' colour, a slate short of the ink; Georgia has no half-bold, so the colour does the quieting.
    slate = '#3b4a55';
    paper = '#ffffff';
    link = '#1f4e79';
    style: ElementType = selection.div`${this.parts()}`;

    protected parts(): RuleSet[] {
        return [this.page(), this.levels(), this.labels(), this.links(), this.apparatus(), this.figures(), this.front(), this.plate(), this.navigation(), this.listing(), this.insets()];
    }

    // THE LISTING IS HIS, Sprint 131, measured off his manual on 2026-11-17 on Doug's "the code should probably look
    // identical to what's in mine": JetBrains Mono at 12px on a 20.4px line, the ink #d6e1e3 on a night of deep teal,
    // keywords sky, strings amber, names mint, comments dimmed, the numbers in a 44px column of brass, his light
    // palette when the book wears the light switch; the bar his, the file tabs in the face, the words in the page's
    // own label voice. The pane scrolls within seven tenths of the window on the page; the editor's layer lets it
    // take the window. No shading anywhere, his "Not bookish with shading. Paperish as in unfinished"; the light
    // palette alone keeps a hairline inside, since paper on paper needs an edge.
    protected listing(): RuleSet {
        return css`
            .pd-listing { --night: oklch(0.294 0.028 222.6); --dusk-top: oklch(0.414 0.026 219.3); --dusk: oklch(0.334 0.030 219.3); --bar-line: oklch(0.472 0.042 183.1); --glow: #d6e1e3; --dim: oklch(0.508 0.053 170.2); --brass: #d8c48e; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); min-width: 0; margin-block: ${({ theme }) => theme.space}; background: var(--night); color: var(--glow); }
            .pd-book.pa-light-code .pd-listing { --night: #f6f7f4; --dusk-top: oklch(0.952 0.007 90); --dusk: #eceee8; --bar-line: oklch(0.912 0.027 90); --glow: #2b363c; --dim: oklch(0.738 0.033 88.3); --brass: #5d4a16; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
            .pd-listing-bar { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1px; min-width: 0; margin-block: 0; padding: 0 0 0 2px; background: linear-gradient(180deg, var(--dusk-top), var(--dusk)); border-block-end: thin solid var(--bar-line); }
            .pd-listing-bar .pd-file-tab { display: flex; align-items: center; gap: 7px; padding: 9px 14px 8px 12px; border: 0; border-block-start: 2px solid transparent; background: none; font: 500 12px/1 'JetBrains Mono', ui-monospace, monospace; color: color-mix(in oklch, var(--glow) 62%, var(--night)); cursor: pointer; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] { color: var(--glow); background: var(--night); border-block-start-color: var(--brass); }
            .pd-listing-bar .pd-mark { color: #9aa4b3; font-size: 13px; letter-spacing: -1px; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] .pd-mark { color: var(--brass); }
            .pd-listing-bar .pd-faces, .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { display: flex; align-items: center; gap: 2px; padding: 0 8px 0 4px; border-inline-start: thin solid color-mix(in oklch, var(--glow) 12%, transparent); }
            .pd-listing-bar .pd-options { margin-inline-start: auto; }
            .pd-listing-bar .pd-switch, .pd-listing-bar .pd-run-switch { border: 0; background: none; padding: 5px 7px; font-family: ${({ theme }) => theme.font}; font-size: 11.9px; letter-spacing: .15em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 55%, var(--night)); cursor: pointer; white-space: nowrap; }
            .pd-listing-bar .pd-switch[aria-pressed='true'], .pd-listing-bar .pd-run-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-listing-bar .pd-modes .pd-switch, .pd-listing-bar .pd-faces .pd-run-switch { color: var(--brass); }
            .pd-listing-bar .pd-modes .pd-switch[aria-pressed='true'], .pd-listing-bar .pd-faces .pd-run-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-listing .pd-pane { max-height: 70vh; min-width: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: transparent transparent; }
            .pd-listing .pd-pane:hover { scrollbar-color: var(--dim) transparent; }
            .pd-listing .pd-pane .pd-code { margin: 0; padding: 14px 0; border: 0; font: 400 12px/20.4px 'JetBrains Mono', ui-monospace, monospace; color: var(--glow); background: transparent; white-space: normal; overflow: visible; }
            .pd-listing .pd-code-line { display: block; white-space: pre; padding-inline-end: 18px; }
            .pd-listing .pd-code-line::before { content: attr(data-line); display: inline-block; width: 44px; margin: 0; padding-inline-end: 14px; text-align: end; color: var(--dim); opacity: 1; user-select: none; }
            .pd-book.pa-unnumbered-code .pd-listing .pd-code-line::before { content: ''; width: 14px; padding: 0; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line { white-space: pre-wrap; padding-inline-start: 58px; text-indent: -58px; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line::before { text-indent: 0; }
            .pd-listing .hljs-keyword, .pd-listing .hljs-built_in, .pd-listing .hljs-literal { color: var(--keyword); }
            .pd-listing .hljs-string, .pd-listing .hljs-regexp, .pd-listing .hljs-number { color: var(--string); }
            .pd-listing .hljs-title, .pd-listing .hljs-type, .pd-listing .hljs-tag, .pd-listing .hljs-name, .pd-listing .hljs-attr { color: var(--name); }
            .pd-listing .hljs-comment, .pd-listing .hljs-meta { color: var(--comment); }
            .pd-listing .pd-run { display: block; width: 100%; height: 70vh; border: 0; background: #fff; }
            /* THE EDITOR TAKES THE WINDOW: while the book is editing, the sheet lets its measure go and the editor's
               layer grids it. The appendix, a part of the table of contents, is a section of the table like any
               other and takes no rule of its own: Doug, 2026-11-19, on a faded smaller section behind a divider,
               "what is with the small weird fade, non-matching appendix part... Do we need dividers? So much space." */
            &:has(.pd-book.pa-editing) { max-width: none; margin-inline: 0; padding: 0; }
        `;
    }

    // THE NAVIGATION, one line of apparatus at the top and bottom of a chapter, drawn around the chapter by the book's
    // Navigated format: three glyphs, the arrow looking back on the left, the square for the table of contents in the
    // middle, the arrow looking on at the right, on Doug's "left arrow, square, right arrow for the next previous and
    // table. Visually engaging" (2026-11-16); a self edge, the first or the last chapter's, keeps its place unseen.
    // Doug, the same day: "We need to be able to move easily."
    protected navigation(): RuleSet {
        return css`
            .pd-navigation { display: flex; justify-content: center; align-items: baseline; gap: .15em; margin-block: calc(${({ theme }) => theme.space} / 2); }
            *:has(> .pd-navigation:first-child) { position: relative; }
            .pd-navigation:first-child { position: absolute; inset-block-start: .1rem; inset-inline-end: 0; margin-block: 0; z-index: 2; }
            .pd-navigation a { text-decoration: none; }
            .pd-navigation .pd-word { font-size: ${({ theme }) => theme.size}; line-height: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); transition: color .15s ease; }
            .pd-navigation a:hover .pd-word { color: ${({ theme }) => theme.ink}; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) { pointer-events: none; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) .pd-word { color: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
        `;
    }

    // THE FRONT, the cover drawn as a book, Sprint 125: shown alone while the cover is the open page, the running
    // head, the byline and the cover chapter itself unseen then and back the moment another page opens; a page
    // that opens comes in with a short fade, the library's one transition. Sketch 004, form a.
    protected front(): RuleSet {
        return css`
            .pd-front { display: none; }
            .pd-book:has(.pa-cover.pa-open) .pd-front { display: flex; }
            .pd-book:has(.pa-cover.pa-open) .pd-running-head, .pd-book:has(.pa-cover.pa-open) .pd-byline, .pd-book:has(.pa-cover.pa-open) .pa-cover.pa-open { display: none; }
            /* THE BOARD FILLS THE SCREEN, Doug, 2026-11-17: "make the book bigger... as large as possible given
               that my screen looks like this" — the board stands as tall as the screen allows, the book's upper
               margin above it and the same air below, its width following at a book's proportion and capped at
               the column on a narrow screen; every length on the board is an em of the board's own size, one
               twenty-second of its width, the size the 22rem board of Sprint 125 was drawn at, so the type and the
               frame grow with it as a print enlarges. The seven spaces taken from the screen's height are the
               three above and the three below, and one for the page to breathe at the bottom without a scrollbar. */
            .pd-front { --front-width: min(calc((100vh - 7 * ${({ theme }) => theme.space}) * 2 / 3), calc(min(${({ theme }) => theme.measure}, 100vw) - 2 * ${({ theme }) => theme.space})); position: relative; box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * ${({ theme }) => theme.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 .375em ${({ theme }) => theme.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, ${({ theme }) => theme.ink} 35%, ${({ theme }) => theme.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: ${({ theme }) => theme.paper}; }
            .pd-front::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 1.25em; background: linear-gradient(to right, color-mix(in srgb, ${({ theme }) => theme.ink} 22%, transparent), color-mix(in srgb, ${({ theme }) => theme.ink} 5%, transparent) 55%, transparent); z-index: 1; pointer-events: none; }
            .pd-front > a, .pd-front .pd-word { display: block; }
            .pd-front .pa-reference { color: inherit; text-decoration: none; }
            /* THE WHOLE BOOK IS CLICKABLE, Doug, 2026-12-06: "please make the whole book clickable, but only change
               the pointer for the links. So the easter egg is that you can click anywhere in the book." The board
               is an anchor filling the card beneath the words; the words let a press through and their own links
               take it back, so a press anywhere opens the book and a press on a line goes where the line goes,
               with no handler reading where the press landed. The board keeps the arrow, since it is not a line. */
            .pd-front .pd-board { position: absolute; inset: 0; z-index: 0; cursor: default; }
            .pd-front > :not(.pd-board) { position: relative; z-index: 1; pointer-events: none; }
            .pd-front .pa-reference { pointer-events: auto; cursor: pointer; }
            /* A TITLE IS NOT UNDERLINED, his same word: "don't make the title underlines. Please just make the font
               slightly darker, animated." */
            .pd-front a { transition: color .18s ease; }
            .pd-front a:hover { color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, #000); }
            .pd-front-name { font-size: 2.4em; line-height: 1.1; font-weight: bold; margin-block: .15em .33em; }
            .pd-front-name::after { content: ''; display: block; width: 1.45em; border-top: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); margin: .375em auto 0; }
            .pd-front-author { font-size: 1.15em; letter-spacing: .04em; }
            .pd-front-tagline { font-style: italic; opacity: .75; margin-top: 1.15em; font-size: .95em; }
            .pd-front > :nth-last-child(2) { margin-top: auto; }
            .pd-front-imprint { font-size: .74em; letter-spacing: .15em; text-transform: uppercase; opacity: .65; margin-top: .47em; }
            .pa-page.pa-open { animation: come .5s ease; }
            @keyframes come { from { opacity: 0; transform: translateY(1rem); } to { opacity: 1; transform: none; } }
        `;
    }

    // THE PLATE, a publication's small picture at the top left of its page with the text flowing under it, Sprint
    // 125; its opening carries no underline, the picture being the link. Sketch 002, form a.
    protected plate(): RuleSet {
        return css`
            .pd-plate { float: inline-start; width: 11rem; margin: .25rem 1.5rem 1rem 0; }
            .pd-plate .pd-image img { margin-block: 0; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 20%, ${({ theme }) => theme.paper}); box-shadow: 0 1px 3px rgba(0, 0, 0, .12); }
            .pd-plate .pa-opening { text-decoration: none; color: inherit; }
            .pd-plate .pa-opening .pd-word { display: block; font-size: .8rem; margin-top: .4rem; opacity: .75; text-decoration: underline; }
            .pd-chapter:has(> .pd-paragraph > .pd-plate) > .pd-paragraph:first-child { margin-block: 0; }
            @media (max-width: 640px) { .pd-plate { width: 7rem; margin-right: 1rem; } }
        `;
    }

    protected page(): RuleSet {
        return css`
            font-family: ${({ theme }) => theme.font};
            font-size: ${({ theme }) => theme.size};
            line-height: ${({ theme }) => theme.leading};
            color: ${({ theme }) => theme.ink};
            background: ${({ theme }) => theme.paper};
            max-width: ${({ theme }) => theme.measure};
            margin-inline: auto;
            padding: ${({ theme }) => theme.space};
        `;
    }

    protected levels(): RuleSet {
        return css`
            /* THE UPPER MARGIN STANDS EVERYWHERE, Doug, 2026-11-17: "No upper margin. That should be put back
               everywhere" — every page breathes above its first line. */
            .pd-book { margin-block: calc(2 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space}; counter-reset: chapter equation; }
            .pd-chapter { margin-block: ${({ theme }) => theme.space}; scroll-margin-block-start: ${({ theme }) => theme.space}; }
            .pa-page.pa-open { margin-block-start: calc(${({ theme }) => theme.space} / 2); }
            /* NO LINE BREAKS, Doug, 2026-11-16: "No line break", then "Still breaks EVERYWHERE!!!" — a section
               carries no rule and no extra padding anywhere in the library; margins alone separate. */
            .pd-section { margin-block: ${({ theme }) => theme.space}; }
            .pd-paragraph { margin-block: ${({ theme }) => theme.space}; }
            .pa-item { margin-block: calc(${({ theme }) => theme.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * ${({ theme }) => theme.size}); font-weight: bold; margin-block-end: ${({ theme }) => theme.space}; }
            /* A SUBTITLE READS AS A SECOND LINE OF THE TITLE, Doug, 2026-11-21: "Figure out how to write a subtitle
               that looks good" — the book's own size, not the title's, so the title stays the loudest thing on the
               page; the weight dropped to normal and the ink mixed toward the slate the headings wear, so it reads
               as a line of writing rather than a smaller heading; italic, which is how a second line of a title has
               been set since the title page. */
            .pd-title .pa-subtitle { display: block; font-size: ${({ theme }) => theme.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(${({ theme }) => theme.space} / 3); color: color-mix(in srgb, ${({ theme }) => theme.slate} 82%, ${({ theme }) => theme.paper}); }
            .pd-heading { font-weight: bold; font-size: calc(1.15 * ${({ theme }) => theme.size}); margin-block: ${({ theme }) => theme.space} 0; color: ${({ theme }) => theme.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)) { display: none; }
            .pd-line { white-space: pre-wrap; }
            .pd-word { overflow-wrap: break-word; }
            .pd-canonical.pd-chapter { counter-increment: chapter; }
            .pd-chapter .pd-title::before { display: block; margin-block-end: calc(${({ theme }) => theme.space} / 4); }
            .pd-canonical.pd-chapter .pd-title::before { content: 'Chapter ' counter(chapter); }
            /* A POST IS NOT COUNTED, Doug, 2026-11-21: a book numbers its chapters because a reader wants to know
               where they are in it, and a reader arriving at a post from a link is not anywhere in anything. */
            .pa-post.pd-chapter .pd-title::before { content: none; }
            /* THE DATELINE STANDS IN THE HEADER, under the title and the subtitle, where a blog post's date stands.
               An annotation's note is drawn after the chapter's writings wherever it is written, so the post is
               laid out as a column and the three pieces of its header are ordered — the theme placing a thing the
               chapter has marked, which is what being a post is interpreted to mean. */
            .pa-post.pd-chapter { display: flex; flex-direction: column; }
            .pa-post.pd-chapter > * { order: 3; }
            .pa-post.pd-chapter > :has(> .pd-title) { order: 1; }
            .pa-post.pd-chapter > .pa-dateline { order: 2; margin-block-end: calc(${({ theme }) => theme.space} / 2); }
            .pa-post .pd-title { margin-block-end: calc(${({ theme }) => theme.space} / 3); }
            /* A column does not collapse its margins, so a post's blocks carry half each and meet at one space. */
            .pa-post.pd-chapter > .pd-paragraph, .pa-post.pd-chapter > .pd-section { margin-block: calc(${({ theme }) => theme.space} / 2); }
        `;
    }

    protected labels(): RuleSet {
        return css`
            .pd-label, .pd-chapter .pd-title::before, .pa-post .pa-dateline {
                font-size: calc(0.7 * ${({ theme }) => theme.size});
                font-weight: normal;
                letter-spacing: 0.15em;
                text-transform: uppercase;
                opacity: 0.6;
            }
        `;
    }

    protected links(): RuleSet {
        return css`
            .pa-reference { color: ${({ theme }) => theme.link}; text-decoration-color: ${({ theme }) => theme.link}; text-underline-offset: 0.15em; }
            .pa-self-reference { color: inherit; text-decoration: none; }
            /* a heading references itself, and the inheriting above would take the headings' slate from it */
            .pd-heading.pa-self-reference { color: ${({ theme }) => theme.slate}; }
            .pa-referent { scroll-margin-block-start: ${({ theme }) => theme.space}; }
            .pa-content { color: ${({ theme }) => theme.link}; }
        `;
    }

    protected apparatus(): RuleSet {
        return css`
            /* THE HEADER IS ONE COMPACT BAND, Doug, 2026-11-16: "You need to organize the header in the theme. It
               takes up too much space and isn't used. Look how far down the title of the chapter is. Wait are you
               making every chapter like a cover?!?" — the running head a bordered line with no paragraph margin, the
               byline one small line beneath it, author and subject side by side, not a title block of rows. */
            .pd-running-head {
                font-size: calc(0.7 * ${({ theme }) => theme.size});
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-block: 0 calc(${({ theme }) => theme.space} / 2);
                padding-block-end: calc(${({ theme }) => theme.space} / 4);
                border-block-end: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 30%, ${({ theme }) => theme.paper});
            }
            /* THE RUNNING HEAD IS GREY, not the links' teal: the word inside the anchor wears the reference class, and
               the links' colour beat this rule on it from 16 to 19 November; Doug, 2026-11-19: "Why color on the
               title at the top?... Yeah you can fix that." */
            .pd-running-head a, .pd-running-head .pa-reference { text-decoration: none; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-running-head a:hover, .pd-running-head a:hover .pa-reference { color: ${({ theme }) => theme.ink}; }
            /* ONE HEADER, EVERY PAGE, ITS TABLE-NESS AN ATTRIBUTE, Doug, 2026-11-16: "I notice that your table of
               contents doesn't have the little square. Why isn't it the same thing as the others? Table of contents
               can be an attribute to capture polymorphism." — the same running head stands on every page, the square
               to the cover everywhere, the table's page included; only the title's destination flips, keyed here
               alone on the open table and the title's own data-to attribute. */
            .pd-running-head .pd-square { margin-inline-start: 0.6em; }
            .pd-running-head .pd-book-title[data-to="cover"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="table"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="cover"] { display: inline; }
        `;
    }

    protected figures(): RuleSet {
        return css`
            .pd-figure { max-width: 100%; }
            .pd-code {
                font-family: ui-monospace, monospace;
                font-size: calc(0.85 * ${({ theme }) => theme.size});
                line-height: 1.5;
                white-space: pre;
                overflow-x: auto;
                margin-block: ${({ theme }) => theme.space};
                padding: calc(0.75 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space};
                border-inline-start: 2px solid color-mix(in srgb, ${({ theme }) => theme.ink} 25%, ${({ theme }) => theme.paper});
            }
            .pd-code-line::before { content: attr(data-line); display: inline-block; width: 3ch; margin-inline-end: 1.5ch; text-align: end; opacity: 0.4; user-select: none; }
            .pd-image img, .pd-svg svg { display: block; max-width: 100%; height: auto; margin-block: ${({ theme }) => theme.space}; }
            .pd-document object { display: block; width: 100%; aspect-ratio: 1 / 1.4142; margin-block: ${({ theme }) => theme.space}; }
            .pd-math, .pd-date { white-space: nowrap; }
            .pd-equation { position: relative; counter-increment: equation; }
            .pd-equation::after { content: '(' counter(equation) ')'; position: absolute; inset-inline-end: 0; top: 50%; transform: translateY(-50%); }
        `;
    }

    // THE INSETS TAKE THE LISTING'S NIGHT, Doug, 2026-12-05: "code blocks should look like code resources, that
    // beautiful dark with highlighting against the book white of the view." So the palette is not a second one: the
    // seven values are the listing's own, read off his manual in Sprint 131, and only the furniture differs, since
    // an inset has no bar, no pane and no line numbers. It stands last in the parts so it beats the figure's own
    // .pd-code rule, which both carry at equal weight. The markdown scopes are mapped the way a reader expects a
    // heading, a link and a bullet to read: headings sky, link text and addresses amber, bullets and code mint.
    // AN EXAMPLE IS NUMBERED BY THE BOOK and not by the writing, since nothing in a writing knows where it stands
    // among its siblings; its two insets are joined, the source above what it prints, parted by a hairline.
    protected insets(): RuleSet {
        return css`
            .pd-inset { --night: oklch(0.294 0.028 222.6); --glow: #d6e1e3; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; margin-block: ${({ theme }) => theme.space}; padding: calc(0.9 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space}; border: 0; background: var(--night); color: var(--glow); font: 400 12px/20.4px 'JetBrains Mono', ui-monospace, monospace; white-space: pre; overflow-x: auto; }
            .pd-book.pa-light-code .pd-inset { --night: #f6f7f4; --glow: #2b363c; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
            .pd-inset .hljs-section, .pd-inset .hljs-keyword, .pd-inset .hljs-built_in, .pd-inset .hljs-literal { color: var(--keyword); font-weight: 400; }
            .pd-inset .hljs-string, .pd-inset .hljs-link, .pd-inset .hljs-regexp, .pd-inset .hljs-number { color: var(--string); }
            .pd-inset .hljs-bullet, .pd-inset .hljs-code, .pd-inset .hljs-title, .pd-inset .hljs-type, .pd-inset .hljs-tag, .pd-inset .hljs-name, .pd-inset .hljs-attr, .pd-inset .hljs-symbol { color: var(--name); }
            .pd-inset .hljs-comment, .pd-inset .hljs-meta, .pd-inset .hljs-quote { color: var(--comment); }
            .pd-inset .hljs-emphasis { font-style: italic; }
            .pd-inset .hljs-strong { font-weight: 700; }
            .pd-chapter { counter-reset: example; }
            .pd-example { counter-increment: example; margin-block: ${({ theme }) => theme.space}; }
            .pd-example::before { content: 'Example ' counter(example); display: block; font-size: calc(0.7 * ${({ theme }) => theme.size}); letter-spacing: 0.15em; text-transform: uppercase; color: ${({ theme }) => theme.slate}; opacity: 0.75; }
            .pd-example .pd-inset { margin-block: 0; }
            .pd-example .pd-inset + .pd-inset { border-block-start: 1px solid color-mix(in oklch, #d6e1e3 18%, transparent); }
            .pd-book.pa-light-code .pd-example .pd-inset + .pd-inset { border-block-start-color: color-mix(in srgb, ${({ theme }) => theme.ink} 15%, transparent); }
        `;
    }

}

export const LibraryTheme = $($LibraryTheme);

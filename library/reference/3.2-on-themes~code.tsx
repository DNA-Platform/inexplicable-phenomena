import { ElementType } from 'react';
import { css, RuleSet } from 'styled-components';
import { $, selection } from '@dna-platform/chemistry';
import { $Theme as $PublicTheme } from '@dna-platform/public';

declare module 'styled-components' {
    export interface DefaultTheme extends $Theme {}
}

export class $Theme extends $PublicTheme {
    font = "Georgia, 'Times New Roman', serif";
    codeFont = "'JetBrains Mono', ui-monospace, monospace";
    size = '0.9375rem';
    label = '0.8125rem';
    leading = '1.5';
    measure = '40rem';
    depth = '382px';
    narrowWidth = '40rem';
    mediumWidth = '75rem';
    space = '1.25rem';
    band = '2rem';
    linger = '0.4s';
    // Pencil Grey 9B: a 9B pencil laid down firmly, read off pencil makers' grade charts. A No. 2 line is #a1a1a1, too
    // light to read as text, and an 8B is #484848; the 9B is the softest grade that still reads as pencil.
    pencilGrey = '#303030';
    // Hofstadter Black: the black of the cover of Gödel, Escher, Bach in its twentieth anniversary edition, read off the
    // publisher's cover file. A dedication, and not pure black.
    hofstadtersBlack = '#060709';
    // Doug's Tiffany Blue, also Doug's Favorite Color: Tiffany Blue as Tiffany's own press material gives it, the colour
    // every accent in the library is mixed from.
    dougsTiffanyBlue = '#81d8d0';
    // Doug's Teaser Turquoise: the outline that fades in around the title of his teaser of May 2026.
    dougsOpalescentTurquoise = '#64d2d2';
    // Opalescent Baby Blue: the teaser's letters at rest, and where Opalescent Shimmer begins and ends.
    dougsOpalescentIce = '#c8f4fb';
    // Doug's Opalescent Seafoam: a green stop of the teaser's shimmer, the sea just past the shore.
    dougsOpalescentSeafoam = '#b8eee8';
    // Doug's Opalescent Mint: the greenest stop of the shimmer.
    dougsOpalescentMint = '#c1f5e8';
    // Doug's Opalescent Mist: the palest stop of the shimmer, nearly white.
    dougsOpalescentMist = '#d0f0f0';
    // Doug's Opalescent Sky: the blue stop of the shimmer.
    dougsOpalescentSky = '#d4eef8';
    // Doug's Opalescent Lilac: the violet stop of the shimmer, where the blue turns.
    dougsOpalescentLilac = '#e2d7fd';
    // Doug's Opalescent Rose: the pink stop of the shimmer.
    dougsOpalescentRose = '#f2d4f0';
    // Doug's Opalescent Honey: the one warm stop of the shimmer.
    dougsOpalescentHoney = '#feefc9';
    tinge = '7%';
    // Font Blue: the ink of the text, Pencil Grey 9B with the least of Doug's Favorite Color that can be seen, 7 parts in
    // 100, so the words are grey and the eye calls them blue only beside a grey that has none.
    ink = `color-mix(in oklch, ${this.pencilGrey}, ${this.dougsTiffanyBlue} ${this.tinge})`;
    // Heading Slate: the headings, a little short of Font Blue and a little bluer, so size and colour mark a heading and
    // weight never does.
    slate = '#3b4a55';
    // Paper White: the page, white with no shading, since a screen is lit from behind and paper is not.
    paper = '#ffffff';
    // Tiffany Tint: the head of the Navigator and the Navigator a figure draws, Paper White with half of Font Blue's tinge
    // of Doug's Tiffany Blue.
    tint = `color-mix(in oklch, ${this.paper}, ${this.dougsTiffanyBlue} ${Number.parseFloat(this.tinge) / 2}%)`;
    // Pale Tiffany Tint: the Navigator's paper below its head, Paper White with a quarter of Tiffany Tint's blue.
    paleTint = `color-mix(in oklch, ${this.paper}, ${this.dougsTiffanyBlue} ${Number.parseFloat(this.tinge) / 8}%)`;
    // Hairline Grey: the rule under the running head and the outline of the Navigator, Font Blue at 30 parts in 100.
    hairline = `color-mix(in srgb, ${this.ink} 30%, ${this.paper})`;
    // Link Navy: the one accent on a page of text, a link, deep enough to read as ink and blue enough to be pressed.
    link = '#1f4e79';
    // Code Editor Night: the ground of every illustration while the illustrations are dark, a slate with a little blue in
    // it, the night a code editor is read in.
    night = 'oklch(0.294 0.028 222.6)';
    // Doug's Annotation Blue: the paper of a note on the dark ground of an illustration, Code Editor Night with 28 parts in
    // 100 of Doug's Tiffany Blue. A colour that has to look the same on both grounds is two colours: its plain name is the
    // one on the dark ground, and the one on the light page is its Light.
    dougsAnnotationBlue = `color-mix(in oklch, ${this.night} 72%, ${this.dougsTiffanyBlue})`;
    // Doug's Annotation Light Blue: the paper of a note on the white page, a metamer of the eye's making. The canonical's
    // outline is a line of Doug's Tiffany Blue one pixel wide, and a line that fine keeps most of its lightness and loses
    // most of its colour, so the paper that reads as the same blue keeps 55 parts in 100 of Tiffany's depth and 45 of its colour.
    dougsAnnotationLightBlue = `oklch(from ${this.dougsTiffanyBlue} calc(1 - (1 - l) * 0.55) calc(c * 0.45) h)`;
    // Doug's Highlighter Blue: the ink of a highlighter, Doug's Tiffany Blue keeping 42 parts in 100 of its depth and 55 of
    // its colour, a little more vivid than the paper of a note. It is rgb(196, 241, 236).
    dougsHighlighterBlue = `oklch(from ${this.dougsTiffanyBlue} calc(1 - (1 - l) * 0.42) calc(c * 0.55) h)`;
    // Highlighted Font Blue: Font Blue beneath Doug's Highlighter Blue. A highlighter's ink lies over the print and multiplies
    // it, so the words darken and cool by the ink's own amounts, red to 196 parts in 255, green to 241 and blue to 236, and
    // read as the same ink on the blue; a selection is drawn in it, so a highlight is left exactly as it was dragged.
    highlightedFontBlue = `rgb(from ${this.ink} calc(r * 196 / 255) calc(g * 241 / 255) calc(b * 236 / 255))`;
    // Visual Studio Code Red: the red of a pressed button in Visual Studio Code's dark theme, rgb(247, 92, 102) on its
    // near-black ground, read off a screenshot. Code Red, an emergency, and the editor it comes from: it marks a deletion,
    // and on the dark ground it glows.
    visualStudioCodeRed = '#f75c66';
    // Visual Studio Code Red Light: Visual Studio Code Red on the light page. A hairline of red on white keeps its lightness
    // and loses its colour, so the red that reads the same there is a tenth deeper and a sixth more vivid; and a red light
    // says stop before anything is deleted.
    visualStudioCodeRedLight = `oklch(from ${this.visualStudioCodeRed} calc(l - 0.1) calc(c * 1.16) h)`;
    // Lamplight Brass: the warm gold an abstraction's labels wear on Code Editor Night, the light a name glows with when
    // it is pointed at, in the figures and the words alike.
    lamplightBrass = '#d8c48e';
    // Writing Navy: the light listing's colour for a name, worn in a diagram by a class a chapter is made of.
    writingInk = '#23407a';
    // Type Honey: Doug's Opalescent Honey darkened until it reads on paper, worn by a type on a writing.
    typeInk = '#8a5a0b';
    // Manual Plum: Doug's Opalescent Rose darkened, worn by a class only the manual declares.
    manualInk = '#8e3f7f';
    // Holding Teal: Doug's Tiffany Blue darkened until it reads on paper, the line of a whole that contains its parts.
    holdingInk = '#1f8a80';
    // Kind Violet: the light listing's colour for a keyword, the line of a type of a type.
    kindInk = '#5a4fa8';
    style: ElementType = selection.div.withConfig({ componentId: 'theme-style' })`${this.parts()}`;

    protected parts(): RuleSet[] {
        return [this.page(), this.levels(), this.labels(), this.links(), this.apparatus(), this.figures(), this.front(), this.navigation(), this.listing(), this.insets(), this.squares(), this.wireframes(), this.margins(), this.looks(), this.abstractions(), this.hierarchy()];
    }

    protected squares(): RuleSet {
        return css`
            button.pd-canonical-interactive { position: relative; display: inline-grid; place-items: center; width: 10px; height: 10px; padding: 0; border: 0; background: none; line-height: 0; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); cursor: pointer; }
            button.pd-canonical-interactive:hover { color: ${({ theme }) => theme.ink}; }
            .pd-interactive { --on: ${({ theme }) => theme.dougsTiffanyBlue}; --share: 60%; --depth: .58; }
            .pd-trace-chip > .pd-interactive, .pd-book:not(.pa-light-code) :is(.pd-figure-interactives > .pd-fold-interactive, .pd-illustrator .pd-interactive) { --share: 45%; --depth: .84; }
            :is(.pd-canonical-interactive, .pd-reading-interactive, .pd-reset-interactive, .pd-remove-interactive[data-state='note']) { --on: ${({ theme }) => theme.dougsOpalescentLilac}; }
            .pd-summary-interactive { --on: ${({ theme }) => theme.dougsOpalescentHoney}; }
            :is(.pd-fold-interactive, .pd-arrow-interactive) { --on: ${({ theme }) => theme.dougsOpalescentSky}; }
            .pd-figures-fold-interactive { --on: ${({ theme }) => theme.lamplightBrass}; }
            .pd-remove-interactive[data-state='highlight'] { --on: ${({ theme }) => theme.dougsHighlighterBlue}; }
            .pd-shape { --deep: oklch(from var(--on) var(--depth) max(c, .085) h); display: block; flex: none; overflow: visible; pointer-events: none; }
            .pd-bookmark-interactive > .pd-shape, .pd-remove-interactive[data-state='bookmark'] > .pd-shape:first-child { --deep: var(--on); }
            .pd-shape > path { fill: none; }
            .pd-shape > .pd-shape-line { stroke: currentColor; stroke-miterlimit: 10; }
            .pd-shape.pa-on > .pd-shape-rest { fill: color-mix(in srgb, var(--on) var(--share), transparent); }
            .pd-shape.pa-on > .pd-shape-area { fill: var(--on); }
            .pd-shape.pa-on > .pd-shape-line, .pd-arrow-interactive:is(:hover, :focus-visible) > .pd-shape > .pd-shape-line { stroke: var(--deep); }
            .pd-shape.pa-on > .pd-shape-sign { stroke: oklch(from var(--on) .46 max(c, .085) h); }
            .pd-interactive:not(.pd-arrow-interactive):is(:hover, :focus-visible) > .pd-shape:not(.pa-on) > .pd-shape-area { fill: color-mix(in srgb, var(--on) 42%, transparent); }
            .pd-remove-interactive > .pd-shape + .pd-shape { --on: color-mix(in srgb, ${({ theme }) => theme.visualStudioCodeRed} 28%, ${({ theme }) => theme.paper}); --deep: ${({ theme }) => theme.visualStudioCodeRedLight}; }
        `;
    }

    protected abstractions(): RuleSet {
        return css`
            .pd-abstraction { --sheet: var(--night); --well: color-mix(in oklch, var(--night) 80%, black); --line: color-mix(in oklch, var(--glow) 86%, var(--sheet)); --bright: color-mix(in oklch, var(--glow) 40%, white); }
            .pd-book.pa-light-code .pd-abstraction { --bright: color-mix(in oklch, var(--glow) 40%, black); }
            .pd-abstraction .pd-plates { display: flex; flex-direction: column; gap: 14px; box-sizing: border-box; padding: 14px; background: var(--night); }
            .pd-illustrator .pd-abstraction .pd-plates { grid-row: 1 / -1; min-height: 0; overflow: auto; }
            .pd-abstraction .pd-plate { position: relative; isolation: isolate; flex: none; container-type: inline-size; overflow-x: auto; padding: 16px 18px 18px; background: var(--sheet); border: 2px solid var(--line); cursor: pointer; }
            .pd-abstraction .pd-plate:hover { border-color: var(--bright); }
            .pd-abstraction :is(.pd-art, .pd-head) { font: 400 clamp(7px, calc(100cqw / (var(--columns, 62) * 0.6 + 0.6)), 14px)/1.25 'Figure Mono', 'Cascadia Mono', Consolas, monospace; color: var(--glow); }
            .pd-abstraction .pd-art { position: relative; margin: 0; white-space: pre; background: none; }
            .pd-abstraction .pd-head { display: flex; flex-wrap: wrap; gap: .25lh 3ch; margin: 0 0 1lh; padding-inline-start: 1ch; white-space: pre; }
            .pd-abstraction .pd-in { position: relative; display: inline-block; vertical-align: top; height: 1lh; }
            .pd-abstraction .pd-in::before { content: ''; position: absolute; inset: -.5lh -.5ch; z-index: -1; background: var(--well); }
            .pd-abstraction :is(.pd-f, .pd-l) { color: var(--line); }
            .pd-abstraction .pd-f.pa-over { color: var(--bright); }
            .pd-abstraction :is(.pd-f, .pd-l, .pd-d, .pd-k, .pd-x):not(.pd-r) { font-weight: 700; }
            .pd-abstraction .pd-n, .pd-abstraction .pd-on { color: var(--glow); }
            .pd-abstraction .pd-on { font-weight: 700; }
            .pd-abstraction .pd-c { color: color-mix(in oklch, var(--glow) 52%, var(--sheet)); }
            .pd-abstraction .pd-r { color: color-mix(in oklch, var(--glow) 64%, var(--sheet)); }
            .pd-abstraction .pd-d { color: var(--name); }
            .pd-abstraction .pd-r.pd-d { color: color-mix(in oklch, var(--name) 80%, var(--sheet)); }
            .pd-abstraction .pd-x.pd-d { color: var(--name); }
            .pd-abstraction .pd-k { color: var(--keyword); }
            .pd-abstraction .pd-r.pd-k { color: color-mix(in oklch, var(--keyword) 80%, var(--sheet)); }
            .pd-abstraction .pd-x.pd-k { color: var(--keyword); }
            .pd-abstraction .pd-t, .pd-abstraction .pd-n.pd-ty { color: color-mix(in oklch, var(--brass) 88%, var(--glow)); }
            .pd-abstraction .pd-b { color: color-mix(in oklch, var(--glow) 34%, var(--sheet)); }
            .pd-abstraction .pd-m { padding: 0; border: 0; background: none; font: inherit; color: color-mix(in oklch, var(--glow) 42%, var(--sheet)); cursor: pointer; }
            .pd-abstraction .pd-m:hover { color: var(--glow); text-decoration: underline; text-underline-offset: 3px; }
            .pd-abstraction .pd-p { font-style: italic; }
            .pd-abstraction a { color: inherit; text-decoration: none; }
            .pd-abstraction a.pd-on:hover { text-decoration: underline; text-underline-offset: 3px; }
            .pd-abstraction .pa-noted { text-decoration: underline dotted ${({ theme }) => theme.dougsTiffanyBlue} 2px; text-underline-offset: 3px; }
            .pd-abstraction .pd-plate-note { position: absolute; inset-block-start: 8px; inset-inline-end: 10px; }
            .pd-abstraction .pd-to-figure { position: absolute; inset-block-end: 8px; inset-inline-start: 10px; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 3px; background: none; color: var(--dim); cursor: pointer; }
            .pd-abstraction .pd-to-figure::before { content: ''; position: absolute; inset: 4px 6px; box-sizing: border-box; border: 1px solid currentColor; border-radius: 1px; }
            .pd-abstraction .pd-to-figure::after { content: ''; position: absolute; inset: 9px 8px; background: currentColor; }
            .pd-abstraction .pd-to-figure:hover { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-abstraction .pd-plates > .pd-plate > .pd-caption { padding-inline: 28px; }
            .pd-abstraction .pd-caption { margin: 14px 0 0; text-align: center; font: italic 400 13px/1.4 ${({ theme }) => theme.font}; color: color-mix(in oklch, var(--glow) 72%, var(--sheet)); }
            .pd-abstraction .pd-caption .pd-label { margin-inline-end: .8em; font-style: normal; font-size: ${({ theme }) => theme.label}; letter-spacing: .08em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 58%, var(--sheet)); }
            .pd-diagram { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 22px 28px; container-type: inline-size; box-sizing: border-box; width: auto; max-width: none; margin: ${({ theme }) => theme.space} 0; padding: 18px 20px 16px; background: var(--night); color: var(--glow); }
            .pd-diagram > .pd-plate { flex: none; container-type: normal; box-sizing: border-box; width: fit-content; max-width: 100%; margin: 0; padding: 12px 16px 10px; cursor: auto; }
            .pd-diagram :is(.pd-art, .pd-head) { font-size: clamp(6px, calc((100cqw - 32px) / (var(--columns, 62) * 0.6 + 0.6)), 12px); line-height: 1.2; }
            .pd-diagram .pd-caption { margin-block-start: 10px; }
            .pd-diagram .pd-frame { display: grid; }
            .pd-diagram .pd-frame > * { grid-area: 1 / 1; min-width: 0; }
            .pd-diagram .pd-frame > .pd-rest { visibility: hidden; }
            .pd-diagram .pd-frame > .pd-art { min-height: 10lh; }
            .pd-diagram .pd-art [role='button'], .pd-diagram .pd-opened > [role='button'], .pd-diagram .pd-count { cursor: pointer; }
            .pd-diagram :is(.pd-opened > [role='button'], .pd-count):hover { color: var(--bright); }
            .pd-diagram :is(.pd-art [role='button'], .pd-art a, .pd-opened > [role='button'], .pd-count):focus-visible { outline: 1px solid ${({ theme }) => theme.dougsTiffanyBlue}; outline-offset: 2px; }
            .pd-section:not(.pa-presentation .pa-slide) > .pd-diagram.pa-opened ~ .pd-paragraph { display: none; }
            @media (max-width: ${({ theme }) => theme.narrowWidth}) {
                .pa-presentation .pa-slide > .pd-diagram.pa-opened ~ .pd-paragraph { display: none; }
                .pd-diagram > .pd-definition .pd-composition { grid-template-columns: minmax(0, 1fr); }
            }
            .pd-diagram > .pd-definition { flex: none; box-sizing: border-box; width: 100%; padding: 14px 16px 16px; background: ${({ theme }) => theme.paper}; color: ${({ theme }) => theme.ink}; font: 400 ${({ theme }) => theme.size}/1.6 ${({ theme }) => theme.font}; text-align: start; }
            .pd-definition :is(p, div) { margin: 0; }
            .pd-definition ::highlight(pa-lit-figure) { color: ${({ theme }) => theme.ink}; text-shadow: none; background-color: color-mix(in oklch, ${({ theme }) => theme.lamplightBrass} 35%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-definition-name { display: inline-block; margin-inline-end: .7em; padding: 1px 8px 2px; border: 1px solid ${({ theme }) => theme.ink}; font: 700 13px/1.35 ${({ theme }) => theme.codeFont}; vertical-align: 1px; }
            .pd-definition .pd-definition-standing { margin-inline-end: .45em; font-style: italic; color: color-mix(in oklch, ${({ theme }) => theme.ink} 62%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-relations { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-block-start: 14px; }
            .pd-definition .pd-relation { padding: 3px 12px 4px; border: 1px solid color-mix(in oklch, ${({ theme }) => theme.ink} 16%, ${({ theme }) => theme.paper}); border-radius: 999px; background: #fff; font: 400 13px/1.4 ${({ theme }) => theme.font}; letter-spacing: .04em; cursor: pointer; }
            .pd-definition .pd-term { margin-inline-end: .6em; font: 400 11px/1.4 ${({ theme }) => theme.font}; letter-spacing: .1em; text-transform: uppercase; color: color-mix(in oklch, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-relation.pd-relation-count { border-color: transparent; background: none; padding-inline: 4px; font: 400 12px/1.5 ${({ theme }) => theme.codeFont}; letter-spacing: 0; color: color-mix(in oklch, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-relation.pa-type { color: color-mix(in oklch, ${({ theme }) => theme.lamplightBrass} 80%, ${({ theme }) => theme.ink}); }
            .pd-definition .pd-relation:is(:hover, :focus-visible) { border-color: ${({ theme }) => theme.dougsTiffanyBlue}; background: color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 14%, #fff); outline: none; }
            .pd-definition .pd-composition { display: grid; grid-template-columns: 96px minmax(0, 1fr); column-gap: 20px; align-items: baseline; margin-block-start: 12px; padding-block: 5px; border-block: 1px solid color-mix(in oklch, ${({ theme }) => theme.ink} 12%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-composition + .pd-composition { margin-block-start: 0; border-block-start: 0; }
            .pd-definition .pd-composition > .pd-term { margin: 0; line-height: 22px; }
            .pd-definition .pd-composition-rows { display: grid; grid-template-columns: repeat(auto-fill, minmax(248px, 1fr)); column-gap: 28px; }
            .pd-definition .pd-composition-row { display: grid; grid-template-columns: 46px max-content minmax(0, 1fr); column-gap: 10px; align-items: baseline; font: 400 12px/22px ${({ theme }) => theme.codeFont}; cursor: pointer; }
            .pd-definition .pd-composition-member { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: color-mix(in oklch, ${({ theme }) => theme.ink} 72%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-composition-term { font: 400 10.5px/22px ${({ theme }) => theme.font}; letter-spacing: .1em; text-transform: uppercase; color: color-mix(in oklch, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-definition .pd-composition-object, .pd-definition .pd-subclass-names { font: 400 14px/22px ${({ theme }) => theme.font}; }
            .pd-definition .pd-composition-count { font: 400 12px/22px ${({ theme }) => theme.codeFont}; color: color-mix(in oklch, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); cursor: pointer; }
            .pd-definition .pd-composition-count:is(:hover, :focus-visible) { color: ${({ theme }) => theme.ink}; outline: none; }
            .pd-definition .pd-subclass { cursor: pointer; }
            .pd-definition .pd-subclass-count { margin-inline-start: 1em; }
            .pd-definition .pd-subclass-separator { margin-inline: .5em; color: color-mix(in oklch, ${({ theme }) => theme.ink} 40%, ${({ theme }) => theme.paper}); }
            .pd-definition :is(.pd-composition-row:is(:hover, :focus-visible) .pd-composition-object, .pd-subclass:is(:hover, :focus-visible)) { text-decoration: underline 1px ${({ theme }) => theme.dougsTiffanyBlue}; text-underline-offset: 4px; }
            .pd-definition :is(.pd-composition-row, .pd-subclass):focus-visible { outline: none; }
            .pd-definition .pd-definition-references { display: flex; flex-wrap: wrap; gap: 8px; margin-block-start: 16px; }
            .pd-definition .pd-definition-reference { display: inline-flex; align-items: baseline; gap: 10px; padding: 5px 13px 6px; border: 1px solid color-mix(in oklch, ${({ theme }) => theme.ink} 16%, ${({ theme }) => theme.paper}); border-radius: 999px; background: #fff; font: 400 13px/1.4 ${({ theme }) => theme.font}; color: color-mix(in oklch, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); text-decoration: none; }
            .pd-definition .pd-definition-reference .pd-term { margin: 0; }
            .pd-definition .pd-definition-reference:hover { border-color: ${({ theme }) => theme.dougsTiffanyBlue}; background: color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 12%, #fff); }
            .pd-abstraction .pd-class-note { position: absolute; display: flex; align-items: center; height: 1lh; padding-inline-start: .5ch; }
            .pd-abstraction button.pd-canonical-interactive, .pd-abstraction button.pd-canonical-interactive:hover { color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-abstraction .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 12px 0 2px; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--note); font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
        `;
    }

    protected looks(): RuleSet {
        return css`
            .pd-looks { display: flex; flex-wrap: wrap; gap: 6px; }
            .pd-looks .pd-switch { padding: 3px 11px 4px; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 14%, ${({ theme }) => theme.paper}); border-radius: 999px; background: ${({ theme }) => theme.paper}; font: 400 ${({ theme }) => theme.label}/1.4 ${({ theme }) => theme.font}; letter-spacing: .04em; color: color-mix(in srgb, ${({ theme }) => theme.ink} 68%, ${({ theme }) => theme.paper}); cursor: pointer; }
            .pd-looks .pd-switch:hover { color: ${({ theme }) => theme.ink}; }
            .pd-looks .pd-switch[aria-pressed='true'] { border-color: ${({ theme }) => theme.dougsTiffanyBlue}; background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 14%, ${({ theme }) => theme.paper}); color: ${({ theme }) => theme.ink}; }
        `;
    }

    protected wireframes(): RuleSet {
        return css`
            .pd-wireframe { display: block; margin-block: ${({ theme }) => theme.space}; padding: 14px 18px; background: var(--night); color: var(--glow); }
            .pd-wireframe-head { display: flex; align-items: center; justify-content: space-between; min-height: 22px; margin: 0 26px 12px 0; }
            .pd-wireframe-title { font: 400 ${({ theme }) => theme.label}/1 ${({ theme }) => theme.font}; letter-spacing: .08em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pd-wireframe .pd-frame { position: relative; display: block; width: min(100%, calc(290px * var(--ratio))); height: 290px; margin: 0 auto; border-radius: 8px; background: var(--dusk); box-shadow: inset 0 0 0 1px var(--bar-line), 0 18px 40px -18px rgb(0 0 0 / .6); transition: width .5s cubic-bezier(.4, 0, .2, 1); }
            .pd-wireframe .pd-region { position: absolute; box-sizing: border-box; display: flex; flex-direction: column; gap: 5px; overflow: hidden; container-type: inline-size; padding: 8px clamp(4px, 1.8%, 9px); border: 0; border-radius: 4px; font: inherit; text-align: start; cursor: pointer; transition: left .5s cubic-bezier(.4, 0, .2, 1), top .5s cubic-bezier(.4, 0, .2, 1), width .5s cubic-bezier(.4, 0, .2, 1), height .5s cubic-bezier(.4, 0, .2, 1), opacity .3s ease, box-shadow .2s ease, filter .2s ease; }
            .pd-wireframe .pd-region:hover { filter: brightness(1.06); box-shadow: 0 0 0 1px color-mix(in oklch, var(--glow) 45%, transparent); }
            .pd-wireframe .pd-region:is(.pd-chosen, .pd-lit, [data-lit]) { box-shadow: 0 0 0 2px var(--brass); }
            .pd-wireframe .pd-region.pd-covered { opacity: .12; pointer-events: none; }
            .pd-wireframe .pd-region-name { flex: none; margin-block-end: 3px; font: 400 clamp(5px, 16cqw, 10.5px)/1 ${({ theme }) => theme.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
            .pd-wireframe .pd-region-name > a { color: inherit; text-decoration: none; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a)::after { content: ''; position: absolute; inset: 0; border-radius: 4px; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a):focus-visible { outline: none; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a):focus-visible::after { outline: auto; outline-offset: -2px; }
            .pd-wireframe .pd-line { display: block; flex: none; width: 70%; height: 3px; border-radius: 2px; }
            .pd-wireframe .pd-line:nth-child(3n) { width: 52%; }
            .pd-wireframe .pd-line:nth-child(4n + 1) { width: 84%; }
            .pd-wireframe .pd-line:nth-child(5n + 2) { width: 61%; }
            .pd-wireframe .pd-region-navigator { background: ${({ theme }) => theme.tint}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-navigator .pd-line { width: 58%; background: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-navigator > .pd-line:nth-child(n + 4) { margin-inline-start: 10px; }
            .pd-wireframe .pd-region-navigator > .pd-line:nth-child(5) { background: ${({ theme }) => theme.link}; }
            .pd-wireframe .pd-region-page { background: ${({ theme }) => theme.paper}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page .pd-line { height: 4px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 18%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page > .pd-line:nth-child(2) { width: 45%; height: 6px; margin-block-end: 4px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page > .pd-line:nth-child(7) { width: 30%; background: ${({ theme }) => theme.link}; }
            .pd-wireframe .pd-region-illustrator { padding-block-start: 20px; background: linear-gradient(var(--dusk-top), var(--dusk-top)) top / 100% 13px no-repeat, var(--night); color: var(--glow); }
            .pd-wireframe .pd-region-illustrator .pd-line { opacity: .85; }
            .pd-wireframe .pd-plate { display: flex; flex: none; flex-direction: column; gap: 4px; padding: 6px 7px; border-radius: 3px; background: color-mix(in oklch, var(--glow) 10%, var(--night)); }
            .pd-wireframe :is(.pd-region > .pd-plate:nth-of-type(2), .pd-part > .pd-plate:first-of-type) { background: ${({ theme }) => theme.paper}; }
            .pd-wireframe :is(.pd-region > .pd-plate:nth-of-type(2), .pd-part > .pd-plate:first-of-type) .pd-line { margin-inline-start: 0; background: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 2) { background: var(--keyword); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n) { margin-inline-start: 12px; background: var(--string); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 1) { margin-inline-start: 12px; background: var(--name); }
            .pd-wireframe .pd-part { position: relative; display: flex; flex: none; flex-direction: column; gap: 5px; border-radius: 2px; pointer-events: none; }
            .pd-wireframe .pd-part > a { position: absolute; inset: 0; font-size: 0; pointer-events: auto; }
            .pd-wireframe .pd-part + .pd-part { margin-block-start: 2px; }
            .pd-wireframe .pd-part:is(.pd-lit, [data-lit]) { outline: 2px solid var(--brass); outline-offset: 3px; }
            .pd-wireframe .pd-part-mark { display: block; box-sizing: border-box; }
            .pd-wireframe :is(.pd-part-contents, .pd-part-sections) .pd-line:nth-child(n + 2) { margin-inline-start: 10px; }
            .pd-wireframe :is(.pd-part-contents .pd-line:nth-child(3), .pd-part-sections .pd-line:nth-child(2)) { background: ${({ theme }) => theme.link}; }
            .pd-wireframe :is(.pd-part-sections, .pd-part-annotations) { padding-block-start: 8px; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 16%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-part-title .pd-line { width: 45%; height: 6px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-part-figure { height: 24%; min-height: 18px; background: var(--night); }
            .pd-wireframe .pd-region-page > .pd-part:not(.pd-part-margin) { margin-inline-end: 9px; }
            .pd-wireframe .pd-part-margin { position: absolute; inset-block-start: 36px; inset-inline-end: 6px; width: 6px; gap: 4px; margin: 0; }
            .pd-wireframe .pd-part-margin .pd-part-mark { width: 6px; height: 6px; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-part-tabs { position: absolute; inset: 0 0 auto 0; flex-direction: row; gap: 0; height: 14px; margin: 0; background: var(--dusk-top); }
            .pd-wireframe :is(.pd-part-tabs:is(.pd-lit, [data-lit]), .pd-part-tabs > a:focus-visible) { outline-offset: -2px; }
            .pd-wireframe .pd-part-tabs .pd-part-mark { width: 24%; border-block-start: 2px solid transparent; }
            .pd-wireframe .pd-part-tabs .pd-part-mark:first-child { background: var(--night); border-block-start-color: var(--brass); }
            .pd-wireframe .pd-part-illustrations { gap: 7px; }
            .pd-wireframe .pd-caption > span { grid-area: 1 / 1; }
            .pd-wireframe .pd-caption > [aria-hidden='true'] { visibility: hidden; }
            .pd-wireframe .pd-caption { display: grid; min-height: 1lh; margin: 12px auto 0; text-align: center; font: italic 13px/18px ${({ theme }) => theme.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
        `;
    }

    protected margins(): RuleSet {
        return css`
            .pd-figure.pa-margin { position: relative; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before, :is(.pd-paragraph, .pd-figure).pa-margin::after { content: ''; position: absolute; top: 0; bottom: 0; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before { right: 100%; width: 3.5rem; }
            :is(.pd-paragraph, .pd-figure).pa-margin::after { left: 100%; width: 1.5rem; }
            .pa-margin > .pd-note { display: block; box-sizing: border-box; width: 100%; margin-block: .5em 0; padding: 4px 10px; border: 1px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: ${({ theme }) => theme.dougsAnnotationLightBlue}; font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: ${({ theme }) => theme.ink}; caret-color: ${({ theme }) => theme.ink}; white-space: pre-wrap; overflow-anchor: none; }
            .pa-margin > textarea.pd-note { scroll-margin-block: 1rem; field-sizing: content; min-height: 3lh; padding-block: 8px 10px; max-height: min(45vh, 12lh); overflow-y: auto; scrollbar-width: thin; outline: 0; resize: none; }
            .pd-title.pa-margin { display: flex; flex-wrap: wrap; align-items: baseline; }
            .pd-title.pa-margin > .pa-subtitle { order: 1; flex-basis: 100%; }
            .pd-title.pa-margin > .pd-note { order: 2; }
            :is(.pd-title, .pd-heading, .pd-paragraph).pa-margin { position: relative; }
            .pd-interactives { display: flex; color: color-mix(in srgb, ${({ theme }) => theme.ink} 74%, ${({ theme }) => theme.paper}); pointer-events: none; }
            .pd-paragraph-interactives, .pd-figure-interactives { position: absolute; inset-block-start: 1px; inset-inline-start: calc(100% + 4px); z-index: 2; flex-direction: column; align-items: center; width: 30px; }
            .pd-figure-interactives { inset-block-start: 1px; }
            .pd-title-interactives, .pd-heading-interactives { position: relative; z-index: 2; display: inline-flex; vertical-align: middle; margin-inline-start: .3em; }
            .pd-interactives > * { pointer-events: auto; opacity: 0; visibility: hidden; transition: opacity .18s ease ${({ theme }) => theme.linger}, visibility 0s linear calc(${({ theme }) => theme.linger} + .18s); }
            .pa-margin:hover > .pd-interactives > *, .pd-interactives:has(:focus-visible) > *, .pd-figure.pa-folded > .pd-interactives > :is(.pd-fold-interactive, .pd-bookmark-interactive[aria-pressed='true']), .pa-margin.pa-noted > .pd-interactives > .pd-canonical-interactive, .pd-interactives > :is(.pd-canonical-interactive, .pd-summary-interactive)[aria-pressed='true'] { opacity: 1; visibility: visible; transition: opacity .09s ease .06s, visibility 0s linear .06s; }
            .pa-page .pa-margin[data-passed]:not(:hover, .pa-folded) > .pd-interactives:not(:has(:focus-visible)) > * { transition: opacity 0s linear .06s, visibility 0s linear .06s; }
            .pd-interactives .pd-interactive { position: relative; display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 22px; height: 20px; margin: 0; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
            .pd-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: ${({ theme }) => theme.ink}; }
            .pd-interactives > .pd-summary-interactive { touch-action: none; }
            .pd-interactives > .pd-turns { display: flex; width: 30px; height: 20px; }
            .pd-interactives .pd-turns > .pd-interactive { width: 15px; }
            .pd-figure-interactives > .pd-fold-interactive { position: absolute; inset-block-start: 0; inset-inline-end: calc(100% + 4px); color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
            .pd-figure-interactives > .pd-fold-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-tip { display: none; }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip, .pd-marks) .pd-tip { display: block; position: absolute; z-index: 6; padding: 3px 8px 4px; border: 1px solid ${({ theme }) => theme.hairline}; border-radius: 3px; background: ${({ theme }) => theme.paper}; color: ${({ theme }) => theme.ink}; font: 400 12px/1.35 ${({ theme }) => theme.font}; letter-spacing: 0; text-transform: none; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
            :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline-start: calc(100% + 6px); inset-block-start: 50%; transform: translateY(-50%); }
            .pd-figure-interactives > .pd-fold-interactive > .pd-tip { inset-inline: auto calc(100% + 2px); }
            :is(.pd-title-interactives, .pd-heading-interactives, .pd-navigator-interactives, .pd-illustrator-interactives, .pd-catalogue-head, .pd-parts, .pd-marks) .pd-tip { inset-block-start: calc(100% + 6px); inset-inline-start: 50%; transform: translateX(-50%); }
            .pd-trace-chip .pd-tip { inset-block-end: calc(100% + 10px); inset-inline-start: 50%; transform: translateX(-50%); }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip) .pd-interactive:is(:hover, :focus-visible) > .pd-tip, .pd-mark:hover > .pd-tip, .pd-mark > a:focus-visible + .pd-tip { opacity: 1; transition-delay: .45s; }
            .pd-catalogue-entry > .pd-interactive:first-child > .pd-tip { display: block; position: absolute; z-index: 6; inset-block-start: 50%; inset-inline-start: calc(100% + 4px); transform: translateY(-50%); padding: 3px 8px 4px; border: 1px solid ${({ theme }) => theme.hairline}; border-radius: 3px; background: ${({ theme }) => theme.paper}; color: ${({ theme }) => theme.visualStudioCodeRedLight}; font: 400 12px/1.35 ${({ theme }) => theme.font}; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
            .pd-catalogue-entry > .pd-interactive:first-child:is(:hover, :focus-visible) > .pd-tip { opacity: 1; transition-delay: .45s; }
            .pd-paragraph.pa-folded { display: none; }
            .pd-book .pd-figure.pa-folded.pa-folded { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 0; min-height: 26px; padding-block: 0; }
            .pd-figure.pa-folded > :not(.pd-interactives, .pd-note, .pd-plate, .pd-wireframe-head, .pd-card, code), .pd-figure.pa-folded > .pd-card ~ .pd-card, .pd-figure.pa-folded > .pd-card > :not(.pd-card-head), .pd-figure.pa-folded > .pd-plate > :not(.pd-caption), .pd-figure.pa-folded > .pd-wireframe-head > :not(.pd-wireframe-title) { display: none; }
            .pd-figure.pa-folded > .pd-plate { width: auto; padding: 0; border: 0; background: none; box-shadow: none; }
            .pd-figure.pa-folded > .pd-plate > .pd-caption { margin: 0; line-height: 26px; }
            .pd-figure.pa-folded > .pd-wireframe-head { margin: 0; line-height: 26px; }
            .pd-figure.pa-folded > .pd-card > .pd-card-head > .pd-fold { visibility: hidden; }
            .pd-figure.pa-folded > code { height: 26px; line-height: 26px; overflow: clip; }
            .pd-section:has(> .pd-heading.pa-folded:first-child) > :not(:first-child), .pd-section:has(> :first-child > .pd-heading.pa-folded) > :not(:first-child) { display: none; }
            .pa-margin > .pd-bands { position: absolute; inset: 0; z-index: 0; pointer-events: none; mix-blend-mode: multiply; }
            .pa-margin > .pd-bands > span { position: absolute; background: ${({ theme }) => theme.dougsHighlighterBlue}; }
            .pd-paragraph.pa-summarized > .pd-bands { opacity: .28; }
            ::highlight(pa-trace) { text-decoration: underline dotted color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 80%, ${({ theme }) => theme.ink}) 1.5px; }
            ::highlight(pa-trace-figure) { color: #ffffff; text-shadow: 0 0 6px ${({ theme }) => theme.lamplightBrass}; }
            .pd-wireframe ::highlight(pa-trace-figure) { color: ${({ theme }) => theme.ink}; text-shadow: none; background-color: color-mix(in oklch, ${({ theme }) => theme.lamplightBrass} 35%, ${({ theme }) => theme.paper}); }
            .pa-page .pd-paragraph.pa-off-trace { opacity: .16; transition: opacity .3s ease; }
            .pd-trace-chip { position: fixed; z-index: 50; inset-block-end: 18px; inset-inline-start: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 14px; background: ${({ theme }) => theme.night}; color: ${({ theme }) => theme.tint}; font: 400 12px/1 ${({ theme }) => theme.font}; box-shadow: 0 10px 24px -12px rgb(0 0 0 / .5); }
            .pd-trace-chip > .pd-trace-name { font-weight: 400; color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-trace-chip > .pd-interactive { position: relative; display: grid; place-items: center; width: 14px; height: 18px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
            .pd-trace-chip > .pd-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.paper}; }
            ::highlight(pa-unfocused) { color: color-mix(in srgb, ${({ theme }) => theme.ink} 40%, ${({ theme }) => theme.paper}); }
            ::highlight(pa-lit-figure) { color: #ffffff; text-shadow: 0 0 6px ${({ theme }) => theme.lamplightBrass}; }
            ::highlight(pa-lit-word) { background-color: color-mix(in oklch, ${({ theme }) => theme.lamplightBrass} 35%, ${({ theme }) => theme.paper}); }
            .pa-page .pd-paragraph.pa-margin:not(.pa-paused)::selection, .pa-page .pd-paragraph.pa-margin:not(.pa-paused) ::selection { background-color: ${({ theme }) => theme.dougsHighlighterBlue}; color: ${({ theme }) => theme.highlightedFontBlue}; }
            .pd-summary { display: none; }
            .pd-paragraph.pa-summarized { position: relative; }
            .pd-paragraph.pa-summarized { color: color-mix(in srgb, ${({ theme }) => theme.ink} 30%, ${({ theme }) => theme.paper}); }
            .pd-paragraph.pa-summarized :not(.pd-summary, .pd-summary *, .pd-note, .pd-interactives, .pd-interactives *) { color: inherit; }
            .pd-paragraph.pa-summarized > .pd-summary { position: absolute; inset: 0; z-index: 1; display: block; overflow: hidden; pointer-events: none; color: ${({ theme }) => theme.ink}; background: linear-gradient(${({ theme }) => theme.paper}, ${({ theme }) => theme.paper}) left top / 100% var(--above, 0px) no-repeat, linear-gradient(to right, ${({ theme }) => theme.paper} var(--through, 0px), transparent calc(var(--through, 0px) + 3em)) left var(--above, 0px) / 100% 1lh no-repeat; }
        `;
    }

    protected listing(): RuleSet {
        return css`
            .pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-diagram, .pa-presentation { --night: ${({ theme }) => theme.night}; --note: ${({ theme }) => theme.dougsAnnotationBlue}; --dusk-top: oklch(0.414 0.026 219.3); --dusk: oklch(0.334 0.030 219.3); --bar-line: oklch(0.472 0.042 183.1); --glow: #d6e1e3; --dim: oklch(0.508 0.053 170.2); --brass: #d8c48e; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; --toward: 0%; }
            .pd-listing { display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); min-width: 0; margin-block: ${({ theme }) => theme.space}; background: var(--night); color: var(--glow); }
            .pd-book.pa-light-code :is(.pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-diagram, .pa-presentation) { --night: #f6f7f4; --note: color-mix(in oklch, var(--night) 72%, ${({ theme }) => theme.dougsTiffanyBlue}); --dusk-top: oklch(0.952 0.007 90); --dusk: #eceee8; --bar-line: oklch(0.912 0.027 90); --glow: #2b363c; --dim: oklch(0.738 0.033 88.3); --brass: #5d4a16; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; --toward: 60%; }
            .pd-book.pa-light-code .pd-listing { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
            .pd-listing-bar { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1px; min-width: 0; margin-block: 0; padding: 0 0 0 2px; background: linear-gradient(180deg, var(--dusk-top), var(--dusk)); border-block-end: thin solid var(--bar-line); }
            .pd-listing-bar .pd-file-tab { display: flex; align-items: center; white-space: nowrap; gap: 7px; padding: 9px 14px 8px 12px; border: 0; border-block-start: 2px solid transparent; background: none; font: 500 12px/1 ${({ theme }) => theme.codeFont}; color: color-mix(in oklch, var(--glow) 62%, var(--night)); cursor: pointer; }
            .pd-listing-bar .pd-file-tab:hover { color: var(--glow); }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] { color: var(--glow); background: var(--night); border-block-start-color: var(--brass); }
            .pd-listing-bar .pd-mark { color: #9aa4b3; font-size: 13px; letter-spacing: -1px; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] .pd-mark { color: var(--brass); }
            .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { display: flex; align-items: center; gap: 2px; padding: 0 8px 0 4px; border-inline-start: thin solid color-mix(in oklch, var(--glow) 12%, transparent); }
            .pd-listing-bar::after { content: ''; flex-basis: 100%; order: 1; }
            .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { order: 2; }
            .pd-listing-bar .pd-options { margin-inline-start: auto; }
            .pd-listing-bar .pd-switch { border: 0; background: none; padding: 5px 7px; font-family: ${({ theme }) => theme.font}; font-size: 11.9px; letter-spacing: .15em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 55%, var(--night)); cursor: pointer; white-space: nowrap; }
            .pd-listing-bar .pd-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-listing-bar .pd-modes .pd-switch { color: var(--brass); }
            .pd-listing-bar .pd-light-switch { display: inline-flex; align-items: center; gap: 6px; padding: 5px 9px; }
            .pd-listing-bar .pd-light-switch .pd-dark, .pd-listing-bar .pd-light-switch .pd-light { box-sizing: border-box; width: 10px; height: 10px; border-radius: 50%; border: 1px solid color-mix(in oklch, var(--glow) 40%, transparent); }
            .pd-listing-bar .pd-light-switch:hover :is(.pd-dark, .pd-light) { border-color: var(--glow); }
            .pd-listing-bar .pd-light-switch .pd-dark { background: ${({ theme }) => theme.night}; }
            .pd-listing-bar .pd-light-switch .pd-light { background: ${({ theme }) => theme.paper}; }
            .pd-listing-bar .pd-light-switch[aria-pressed='false'] .pd-dark, .pd-listing-bar .pd-light-switch[aria-pressed='true'] .pd-light { box-shadow: 0 0 0 2px var(--dusk), 0 0 0 3px var(--brass); }
            .pd-listing-bar .pd-modes .pd-light-switch.pd-switch[aria-pressed] { background: none; }
            .pd-listing-bar .pd-modes .pd-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-illustrator-bar { position: relative; box-sizing: border-box; min-block-size: ${({ theme }) => theme.band}; flex-wrap: nowrap; overflow: visible; padding: 0 2px; }
            .pd-illustrator :is(.pd-plates, .pd-previews, .pd-pane, .pd-illustrations) { scrollbar-width: thin; scrollbar-color: transparent transparent; }
            .pd-illustrator :is(.pd-plates, .pd-previews, .pd-pane, .pd-illustrations):hover { scrollbar-color: color-mix(in oklch, var(--glow) 30%, transparent) transparent; }
            .pd-illustrator-bar::after { display: none; }
            .pd-illustrator-bar .pd-modes { flex: none; order: 1; margin-inline-start: auto; padding-inline-end: 0; }
            .pd-illustrator-bar.pa-margin > .pd-illustrator-interactives { flex: none; align-self: center; margin-inline: 6px 2px; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pd-illustrator-bar.pa-margin:hover > .pd-illustrator-interactives > * { opacity: 1; visibility: visible; transition: opacity .09s ease .06s, visibility 0s linear .06s; }
            .pd-illustrator-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-illustrator-bar.pa-margin > .pd-note { position: absolute; inset-block-start: 100%; inset-inline: 0; z-index: 4; width: auto; margin: 0; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--note); color: var(--glow); caret-color: var(--glow); }
            .pd-illustrator-bar > .pd-file-tab { flex: 0 1 auto; min-width: 0; overflow: hidden; }
            .pd-illustrator-bar > .pd-file-tab[aria-pressed='true'] { flex-shrink: 0; }
            .pd-tab-name { min-width: 0; overflow-x: clip; text-overflow: ellipsis; }
            .pd-tab-count { flex: none; align-self: center; box-sizing: border-box; inline-size: 22px; block-size: 22px; margin-inline-start: 6px; padding: 0; border: 1px solid color-mix(in oklch, var(--glow) 32%, transparent); border-radius: 3px; background: none; font: 500 11px/20px ${({ theme }) => theme.codeFont}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); text-align: center; cursor: pointer; }
            .pd-tab-count:hover, .pd-tab-count[aria-expanded='true'] { border-color: color-mix(in oklch, var(--glow) 62%, transparent); color: var(--glow); }
            .pd-tab-list { position: absolute; inset-block-start: 100%; inset-inline-start: 0; z-index: 3; display: flex; flex-direction: column; min-inline-size: 14rem; padding-block: 4px; background: var(--dusk); box-shadow: 0 8px 20px rgb(0 0 0 / .3); }
            .pd-tab-list > .pd-file-tab { border-block-start: 0; border-inline-start: 2px solid transparent; }
            .pd-tab-list > .pd-file-tab:hover { background: color-mix(in oklch, var(--glow) 8%, transparent); }
            .pd-illustrator > .pd-illustrations { background: var(--night); }
            .pd-listing-bar .pd-words-away-switch { order: 1; position: relative; inline-size: 30px; block-size: 30px; padding: 0; font-size: 0; }
            .pd-listing-bar .pd-words-away-switch::before { content: ''; position: absolute; inset-block-start: 50%; inset-inline-start: 50%; box-sizing: border-box; width: 8px; height: 8px; margin: -4px 0 0 -2px; border: solid currentColor; border-width: 0 0 1.4px 1.4px; transform: rotate(45deg); transition: transform .25s ease, margin .25s ease; }
            .pd-listing-bar .pd-words-away-switch[aria-pressed='true']::before { margin: -4px 0 0 -6px; transform: rotate(-135deg); }
            .pd-listing-bar .pd-words-away-switch:hover { color: var(--glow); }
            .pd-listing-bar .pd-pop-out { position: relative; inline-size: 30px; block-size: 30px; padding: 0; border: 0; background: none; color: var(--brass); cursor: pointer; }
            .pd-listing-bar .pd-pop-out::before { content: ''; position: absolute; inset-block-start: 11px; inset-inline-start: 9px; box-sizing: border-box; width: 10px; height: 10px; border: 1.2px solid currentColor; border-radius: 1.5px; clip-path: polygon(0 0, 45% 0, 45% 40%, 60% 55%, 100% 55%, 100% 100%, 0 100%); }
            .pd-listing-bar .pd-pop-out::after { content: ''; position: absolute; inset-block-start: 8px; inset-inline-start: 15px; box-sizing: border-box; width: 7px; height: 7px; border: solid currentColor; border-width: 1.2px 1.2px 0 0; }
            .pd-listing-bar .pd-pop-out:hover { color: var(--glow); }
            .pd-book.pa-popped-out .pd-pop-out, .pd-book.pa-popped-out .pd-words-away-switch { display: none; }
            .pd-listing > .pd-options { display: flex; align-items: center; justify-content: flex-end; gap: 2px; min-height: 30px; padding: 4px 8px 0; }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch), .pd-listing > .pd-options .pd-switch { position: relative; inline-size: 28px; block-size: 24px; padding: 0; border: 0; border-radius: 3px; background: none; color: color-mix(in oklch, var(--glow) 55%, var(--night)); font-size: 0; letter-spacing: 0; cursor: pointer; }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch):hover, .pd-listing > .pd-options .pd-switch:hover, .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch)[aria-pressed='true'], .pd-listing > .pd-options .pd-switch[aria-pressed='true'] { color: var(--glow); }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch)[aria-pressed='true'], .pd-listing > .pd-options .pd-switch[aria-pressed='true'] { background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch)[aria-pressed='true']:hover, .pd-listing > .pd-options .pd-switch[aria-pressed='true']:hover { background: color-mix(in oklch, var(--glow) 20%, transparent); }
            .pd-options .pd-wrap-switch::before { content: '↵'; font: 400 15px/24px ${({ theme }) => theme.codeFont}; }
            .pd-options .pd-numbers-switch::before { content: '#'; font: 400 14px/24px ${({ theme }) => theme.codeFont}; }
            .pd-object-model > .pd-options .pd-switch::before { content: ''; position: absolute; inset: 7px 8px; border-block: 1px solid currentColor; }
            .pd-object-model > .pd-options .pd-switch::after { content: ''; position: absolute; inset-inline: 8px; inset-block-start: 11.5px; border-block-start: 1px solid currentColor; }
            .pd-viewer > .pd-options .pd-switch::before { content: ''; position: absolute; box-sizing: border-box; border: 1px solid currentColor; border-radius: 2px; }
            .pd-viewer > .pd-options .pd-phone .pd-switch::before { inset: 5px 10px; border-radius: 3px; }
            .pd-viewer > .pd-options .pd-tablet .pd-switch::before { inset: 5px 8px; }
            .pd-viewer > .pd-options .pd-desktop .pd-switch::before { inset: 7px 5px 8px; }
            .pd-listing .pd-pane { max-height: 70vh; min-width: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: transparent transparent; }
            .pd-listing .pd-pane:hover { scrollbar-color: var(--dim) transparent; }
            .pd-listing .pd-pane .pd-code { margin: 0; padding: 14px 0; border: 0; font: 400 12px/20.4px ${({ theme }) => theme.codeFont}; color: var(--glow); background: transparent; box-shadow: none; white-space: normal; overflow: visible; }
            .pd-listing .pd-code-line { display: block; white-space: pre; padding-inline-end: 18px; }
            .pd-listing .pd-code-line::before { content: attr(data-line); display: inline-block; width: 44px; margin: 0; padding-inline-end: 14px; text-align: end; color: var(--dim); opacity: 1; user-select: none; }
            .pd-book.pa-unnumbered-code .pd-listing .pd-code-line::before { content: ''; width: 14px; padding: 0; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line { white-space: pre-wrap; padding-inline-start: 58px; text-indent: -58px; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line::before { text-indent: 0; }
            .pd-code .hljs-keyword, .pd-code .hljs-built_in, .pd-code .hljs-literal { color: var(--keyword); }
            .pd-code .hljs-string, .pd-code .hljs-regexp, .pd-code .hljs-number { color: var(--string); }
            .pd-code .hljs-title, .pd-code .hljs-type, .pd-code .hljs-tag, .pd-code .hljs-name, .pd-code .hljs-attr { color: var(--name); }
            .pd-code .hljs-comment, .pd-code .hljs-meta { color: var(--comment); }
            .pd-code .hljs-titled, .pd-code .hljs-titled .hljs-linked { color: color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue}, var(--glow) var(--toward)); }
            .pd-code .hljs-field { color: color-mix(in oklch, color-mix(in oklch, ${({ theme }) => theme.dougsOpalescentTurquoise}, var(--dim) 40%), var(--glow) var(--toward)); }
            .pd-code .hljs-linked { color: color-mix(in oklch, ${({ theme }) => theme.dougsOpalescentSky}, var(--glow) var(--toward)); }
            .pd-code .hljs-optional { color: color-mix(in oklch, ${({ theme }) => theme.dougsOpalescentHoney}, var(--glow) var(--toward)); }
            .pd-code .hljs-sign { color: var(--dim); }
            &:has(.pd-book.pa-editing) { max-width: none; margin-inline: 0; padding: 0; }
        `;
    }

    protected navigation(): RuleSet {
        return css`
            .pd-navigation { display: flex; justify-content: center; align-items: baseline; gap: .15em; margin-block: calc(${({ theme }) => theme.space} / 2); }
            .pd-navigation a { text-decoration: none; }
            .pd-navigation .pd-word { font-size: ${({ theme }) => theme.size}; line-height: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); transition: color .15s ease; }
            .pd-navigation a:hover .pd-word { color: ${({ theme }) => theme.ink}; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) { pointer-events: none; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) .pd-word { color: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
        `;
    }

    protected front(): RuleSet {
        return css`
            .pd-front { display: none; }
            .pd-book:has(.pa-cover.pa-open) .pd-front { display: flex; }
            .pd-book:has(.pa-cover.pa-open) .pd-running-head, .pd-book:has(.pa-cover.pa-open) .pa-cover.pa-open { display: none; }
            .pd-front { --front-width: min(calc((100vh - 7 * ${({ theme }) => theme.space}) * 2 / 3), calc(min(${({ theme }) => theme.measure}, 100vw) - 2 * ${({ theme }) => theme.space})); position: relative; inset-inline-start: min(0px, calc((100% - var(--front-width)) / 2)); box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * ${({ theme }) => theme.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 .375em ${({ theme }) => theme.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, ${({ theme }) => theme.ink} 35%, ${({ theme }) => theme.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: ${({ theme }) => theme.paper}; }
            .pd-front::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 1.25em; background: linear-gradient(to right, color-mix(in srgb, ${({ theme }) => theme.ink} 22%, transparent), color-mix(in srgb, ${({ theme }) => theme.ink} 5%, transparent) 55%, transparent); z-index: 1; pointer-events: none; }
            .pd-front > a, .pd-front .pd-word { display: block; }
            .pd-front .pa-reference { color: inherit; text-decoration: none; }
            .pd-front .pd-board { position: absolute; inset: 0; z-index: 0; cursor: default; }
            .pd-front > :not(.pd-board) { position: relative; z-index: 1; pointer-events: none; }
            .pd-front .pa-reference { pointer-events: auto; cursor: pointer; }
            .pd-front a { transition: color .18s ease; }
            .pd-front a:hover { color: ${({ theme }) => theme.hofstadtersBlack}; }
            .pd-front-name { font-size: 2.4em; line-height: 1.1; font-weight: normal; margin-block: .15em .33em; }
            .pd-front-name::after { content: ''; display: block; width: 1.45em; border-top: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); margin: .375em auto 0; }
            .pd-front-author { font-size: 1.15em; letter-spacing: .04em; }
            .pd-front-tagline { font-style: italic; opacity: .75; margin-top: 1.15em; font-size: .95em; text-wrap: balance; }
            .pd-front > :last-child { margin-top: auto; }
            .pd-front-imprint { font-size: .74em; letter-spacing: .15em; text-transform: uppercase; opacity: .65; margin-top: .47em; }
            .pd-front .pd-front-imprint .pd-word { display: inline; }
            .pd-front-imprint .pd-label { margin-inline-end: .25em; font-size: inherit; font-style: italic; letter-spacing: .02em; text-transform: none; opacity: .8; }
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
            .pd-book { margin-block: calc(2 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space}; counter-reset: chapter equation; }
            .pd-chapter { margin-block: ${({ theme }) => theme.space}; scroll-margin-block-start: ${({ theme }) => theme.space}; }
            .pa-page.pa-open { margin-block-start: calc(${({ theme }) => theme.space} / 2); }
            .pa-page:focus { outline: none; }
            .pd-section { margin-block: ${({ theme }) => theme.space}; }
            .pd-paragraph { margin-block: calc(.8 * ${({ theme }) => theme.size}); }
            .pa-item { margin-block: calc(${({ theme }) => theme.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * ${({ theme }) => theme.size}); font-weight: normal; margin-block-end: ${({ theme }) => theme.space}; }
            .pd-title .pa-subtitle { display: block; font-size: ${({ theme }) => theme.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(${({ theme }) => theme.space} / 3); color: color-mix(in srgb, ${({ theme }) => theme.slate} 82%, ${({ theme }) => theme.paper}); }
            .pd-heading { font-weight: normal; font-size: calc(1.15 * ${({ theme }) => theme.size}); margin-block: ${({ theme }) => theme.space} 0; color: ${({ theme }) => theme.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)):not(:has(> .pa-reference:not(.pa-self-reference))) { display: none; }
            .pd-presentations, .pa-presentation > :is(.pd-presentation-bar, .pd-veil) { display: none; }
            .pa-presentation .pa-slide { background: linear-gradient(var(--night), var(--night)) top / 100% 37px no-repeat; }
            .pa-presentation .pa-slide > .pa-self-reference { position: relative; z-index: 1; display: block; width: fit-content; max-width: 55%; padding: 14px 18px 0; }
            .pa-presentation .pa-slide .pd-heading { min-height: 22px; margin: 0; font: 400 ${({ theme }) => theme.label}/22px ${({ theme }) => theme.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pa-presentation .pa-slide > .pd-figure { margin-block-start: 0; }
            .pa-presentation .pa-slide > .pd-wireframe { margin-block-start: -36px; }
            .pa-presentation .pd-wireframe-title { visibility: hidden; }
            .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives { color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-book:not(.pa-light-code) .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives .pd-interactive { --share: 45%; --depth: .84; }
            @media not all and (max-width: ${({ theme }) => theme.narrowWidth}) {
                .pa-presented { position: relative; }
                .pa-presentation:not(.pa-shown) { display: none; }
                .pa-presentation { display: grid; grid-template-columns: minmax(0, 1fr); container: presentation / inline-size; }
                .pa-presentation .pd-section:not(.pa-slide) { display: contents; }
                .pa-presentation .pd-section:not(.pa-slide):not(.pa-open) > :not(.pd-section) { display: none; }
                :is(.pa-presentation, .pa-presentation .pd-section:not(.pa-slide)) > .pa-self-reference { grid-area: 1 / 1; align-self: start; }
                .pa-presentation .pa-slide { grid-area: 1 / 1; min-width: 0; margin-block: 0; }
                .pa-presentation .pa-slide:not(.pa-open) { visibility: hidden; }
                .pa-presentation .pa-slide { transition: opacity .2s ease-out; }
                .pa-presentation .pa-slide:not(.pa-open) { opacity: .4; }
                .pa-presentation > .pd-veil { grid-area: 1 / 1; z-index: 2; display: block; opacity: 0; pointer-events: none; background: color-mix(in srgb, ${({ theme }) => theme.paper} 60%, transparent); }
                .pa-presentation > .pd-veil.pa-turning { opacity: 1; transition: opacity .12s ease-out; }
                .pa-presentation .pd-heading { scroll-margin-block-start: 100vh; }
                .pa-presentation .pa-slide > .pd-figure { scroll-margin-block-start: 50vh; }
                .pa-presentation .pa-slide > .pd-figure:not(.pa-folded) { box-sizing: border-box; min-height: calc(${({ theme }) => theme.depth} - 36px); }
                .pa-presentation .pa-slide > .pd-wireframe:not(.pa-folded) { min-height: ${({ theme }) => theme.depth}; }
                @container presentation (max-width: 540px) {
                    .pa-presentation .pa-slide > .pd-figure:not(.pa-folded) { min-height: calc(${({ theme }) => theme.depth} - 18px); }
                    .pa-presentation .pa-slide > .pd-wireframe:not(.pa-folded) { min-height: calc(${({ theme }) => theme.depth} + 18px); }
                }
                .pa-presentation .pa-slide > .pd-diagram:not(.pa-folded) { align-content: center; }
                .pa-presentation .pa-slide > .pd-diagram .pd-art { min-height: 10lh; }
                .pa-presentation .pa-slide:has(> .pd-diagram) { padding-block-end: ${({ theme }) => theme.space}; }
                .pa-presentation .pd-heading:not(.pa-slide *) { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
                .pa-presentation .pa-slide > .pd-diagram.pa-opened ~ .pd-paragraph { visibility: hidden; }
                .pa-presentation .pa-slide > .pd-diagram.pa-opened { position: relative; }
                .pa-presentation .pa-slide > .pd-diagram > .pd-definition { position: absolute; inset-block-start: 100%; inset-inline: 0; width: auto; padding: ${({ theme }) => theme.space} 0 0; }
                .pd-presentations { position: absolute; inset-block-start: 0; inset-inline-end: 0; display: flex; align-items: center; gap: 16px; height: calc(1.5 * ${({ theme }) => theme.size} * ${({ theme }) => theme.leading}); font: 400 ${({ theme }) => theme.label}/1 ${({ theme }) => theme.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
                .pa-presented .pd-presentations a { color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); text-decoration: none; }
                .pa-presented .pd-presentations :is(a:hover, .pa-here > a) { color: ${({ theme }) => theme.ink}; }
                .pa-presentation > .pd-presentation-bar { grid-area: 1 / 1; align-self: start; justify-self: end; z-index: 3; display: flex; align-items: center; gap: min(6px, 1cqw); max-width: calc(100% - 46px - 11rem); height: 22px; margin: 14px clamp(28px, calc(100% - 528px), 112px) 0 0; font-size: 11px; line-height: 22px; color: var(--dim); }
                .pa-presentation > .pd-presentation-bar a { color: inherit; text-decoration: none; }
                .pa-presentation > .pd-presentation-bar a:hover { color: var(--glow); }
                .pa-presentation .pd-marks { display: flex; gap: 1px; min-width: 0; }
                .pa-presentation .pd-mark { position: relative; width: 14px; min-width: 5px; }
                .pa-presentation .pd-mark > a { position: relative; display: block; height: 22px; overflow: hidden; font-size: 0; }
                .pa-presentation .pd-mark > a::before { content: ''; position: absolute; inset: 7px max(1px, 50% - 4px); box-sizing: border-box; border: 1px solid currentColor; }
                .pa-presentation .pd-mark.pa-here > a { color: var(--brass); }
                .pa-presentation .pd-mark.pa-here > a::before { background: currentColor; }
                .pa-presentation .pd-mark-desktop { flex: none; }
                .pa-presentation .pd-mark-desktop > a::before { inset: 7px 1px 8px; }
                .pa-presentation .pd-mark-tablet > a::before { inset: 5px max(1px, 50% - 4px); }
                .pa-presentation .pd-mark-phone > a::before { inset: 6px max(1px, 50% - 3px); border-radius: 2px; }
            }
            @media (prefers-reduced-motion: reduce) {
                .pa-presentation .pa-slide { transition: none; }
            }
            .pd-line { white-space: pre-wrap; }
            .pd-word { overflow-wrap: break-word; }
            .pd-canonical.pd-chapter { counter-set: chapter var(--index); }
        `;
    }

    protected labels(): RuleSet {
        return css`
            .pd-label {
                font-size: ${({ theme }) => theme.label};
                font-weight: normal;
                letter-spacing: 0.15em;
                text-transform: uppercase;
                opacity: 0.6;
            }
        `;
    }

    protected links(): RuleSet {
        return css`
            :is(a[href], button, [role='button']):not(.pd-interactive):active, .pd-interactive:not(.pd-summary-interactive):active > :not(.pd-tip) { opacity: .6; transition: none; }
            a.pa-reference { color: inherit; text-decoration-line: underline; text-decoration-thickness: 1px; text-underline-offset: 0.15em; text-decoration-color: transparent; transition: text-decoration-color 0.6s ease ${({ theme }) => theme.linger}; }
            a.pa-reference:hover { text-decoration-color: currentColor; transition: none; }
            a.pa-reference:has(> .pa-silent) { cursor: text; text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-quiet), .pa-table-of-contents a.pa-reference, .pd-navigation a.pa-reference { text-decoration-color: transparent; }
            .pa-table-of-contents a.pa-reference:hover { text-decoration-color: currentColor; }
            a.pa-reference:has(> .pa-marked) { color: ${({ theme }) => theme.pencilGrey}; text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-marked):hover { text-decoration-color: currentColor; }
            a.pa-reference:has(> .pa-cited) { color: ${({ theme }) => theme.pencilGrey}; text-decoration-color: currentColor; }
            .pa-self-reference { color: inherit; text-decoration: none; }
            .pd-heading.pa-self-reference { color: ${({ theme }) => theme.slate}; }
            a.pa-self-reference:has(> .pd-heading) { cursor: default; text-decoration-color: transparent; }
            .pa-referent { scroll-margin-block-start: ${({ theme }) => theme.space}; }
            .pd-title.pa-referent { scroll-margin-block-start: 100vh; }
            .pa-content { color: inherit; }
        `;
    }

    protected apparatus(): RuleSet {
        return css`
            .pd-running-head {
                font-size: ${({ theme }) => theme.label};
                letter-spacing: 0.08em;
                text-transform: uppercase;
                display: flex;
                align-items: baseline;
                margin-block: 0 calc(${({ theme }) => theme.space} / 2);
                padding-block-end: calc(${({ theme }) => theme.space} / 4);
                border-block-end: 1px solid ${({ theme }) => theme.hairline};
            }
            .pd-running-head a, .pd-running-head .pa-reference { text-decoration: none; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-running-head a:hover, .pd-running-head a:hover .pa-reference { color: ${({ theme }) => theme.ink}; }
            .pd-running-head .pd-canonical-interactive { margin-inline-start: 0.6em; }
            .pd-running-head .pd-turns { display: inline-flex; align-items: baseline; gap: .6em; margin-inline-start: auto; }
            .pd-running-head .pd-turns .pd-label { font-size: inherit; letter-spacing: inherit; opacity: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-running-head .pd-navigation { margin-block: 0; }
            .pd-running-head .pd-book-title[data-to="cover"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="table"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="cover"] { display: inline; }
        `;
    }

    protected figures(): RuleSet {
        return css`
            .pd-figure { max-width: 100%; }
            .pd-image img { display: block; max-width: 100%; height: auto; outline: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 16%, ${({ theme }) => theme.paper}); }
            .pd-code-line::before { content: attr(data-line); display: inline-block; width: 3ch; margin-inline-end: 1.5ch; text-align: end; opacity: 0.4; user-select: none; }
            .pd-image img { display: block; max-width: 100%; height: auto; margin-block: ${({ theme }) => theme.space}; }
            .pd-svg { display: block; margin-block: ${({ theme }) => theme.space}; padding: ${({ theme }) => theme.space}; background: var(--night); color: var(--glow); }
            .pd-svg svg { display: block; max-width: 100%; height: auto; margin: 0 auto; }
            .pd-document object { display: block; width: 100%; aspect-ratio: 1 / 1.4142; margin-block: ${({ theme }) => theme.space}; }
            .pd-math, .pd-date { white-space: nowrap; }
            .pd-equation { position: relative; counter-increment: equation; }
            .pd-equation::after { content: '(' counter(equation) ')'; position: absolute; inset-inline-end: 0; top: 50%; transform: translateY(-50%); }
        `;
    }

    protected hierarchy(): RuleSet {
        return css`
            .pd-hierarchy { --card-ink: var(--glow); --card-dim: var(--dim); --card-rule: color-mix(in oklch, var(--glow) 18%, transparent); --card-new: var(--string); --card-said: var(--name); --card-note: var(--note); display: block; padding: 10px 14px 12px 6px; background: var(--night); margin-block: ${({ theme }) => theme.space}; font: 400 12.5px/20px ${({ theme }) => theme.codeFont}; color: var(--card-ink); }
            .pd-listing .pd-hierarchy { margin: 0; padding: 10px 14px 14px 6px; background: none; }
            .pd-hierarchy .pd-card { margin: 0; padding: 0; }
            .pd-hierarchy .pd-card-head { display: flex; align-items: center; gap: 6px; min-height: 24px; border-radius: 3px; }
            .pd-hierarchy .pd-card-head:hover { background: color-mix(in oklch, var(--glow) 5%, transparent); }
            .pd-hierarchy .pd-fold { flex: none; width: 14px; height: 24px; padding: 0; border: 0; background: none; color: var(--card-dim); cursor: pointer; }
            .pd-hierarchy .pd-fold::before { content: ''; display: inline-block; box-sizing: border-box; width: 6px; height: 6px; margin-bottom: 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
            .pd-hierarchy .pd-fold[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
            .pd-hierarchy .pd-fold:disabled { visibility: hidden; }
            .pd-hierarchy .pd-fold:hover { color: var(--card-ink); }
            .pd-hierarchy .pd-class { padding: 0 4px; border: 0; background: none; font: inherit; font-weight: 500; color: inherit; cursor: pointer; }
            .pd-hierarchy .pd-class[aria-pressed='true'] { background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 24%, transparent); }
            .pd-hierarchy .pd-base { color: color-mix(in oklch, var(--card-said) 70%, var(--night)); white-space: nowrap; }
            .pd-hierarchy .pd-remark { color: var(--card-dim); white-space: nowrap; }
            .pd-hierarchy .pd-remark { font: italic 400 12px/1 ${({ theme }) => theme.font}; }
            .pd-hierarchy .pd-card.pd-planned > .pd-card-head .pd-class { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-card.pd-struck > .pd-card-head .pd-class { text-decoration: line-through; color: var(--card-dim); }
            .pd-hierarchy .pd-members { display: none; margin: 0 0 4px 18px; padding: 2px 0 2px 10px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-shown > .pd-members, .pd-book.pa-detailed .pd-hierarchy .pd-members { display: block; }
            .pd-hierarchy .pd-member { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11.5px; line-height: 18px; }
            .pd-hierarchy .pd-member.pd-protected { color: var(--card-dim); }
            .pd-hierarchy .pd-member.pd-planned { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-says { display: block; font: italic 12px/18px ${({ theme }) => theme.font}; color: var(--card-said); }
            .pd-hierarchy .pd-children { margin-inline-start: 7px; padding-inline-start: 11px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-folded > .pd-children { display: none; }
            .pd-hierarchy .pd-canonical-interactive { flex: none; margin-inline-start: 4px; color: ${({ theme }) => theme.dougsTiffanyBlue}; opacity: 0; transition: opacity .15s ease; }
            .pd-hierarchy .pd-card-head:hover > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive:focus-visible, .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive[aria-pressed='true'] { opacity: 1; }
            .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive { color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-hierarchy .pd-note { display: block; box-sizing: border-box; width: calc(100% - 18px); margin: 2px 0 6px 18px; padding: 4px 10px; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--card-note); font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: var(--card-ink); white-space: pre-wrap; }
            .pd-hierarchy textarea.pd-note { field-sizing: content; min-height: 3lh; overflow: hidden; outline: 0; resize: none; }
        `;
    }

    protected insets(): RuleSet {
        return css`
            .pd-code { margin-block: ${({ theme }) => theme.space}; padding: calc(0.9 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space}; border: 0; background: var(--night); color: var(--glow); font: 400 12px/20.4px ${({ theme }) => theme.codeFont}; white-space: pre; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
            .pd-code.pa-margin { overflow: visible; }
            .pd-code.pa-margin > code { display: block; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
            .pa-light-code .pd-code { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
        `;
    }
}

export const Theme = $($Theme);

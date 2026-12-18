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
    // Type Honey: Doug's Opalescent Honey darkened until it reads on paper, worn by a type said of a writing.
    typeInk = '#8a5a0b';
    // Manual Plum: Doug's Opalescent Rose darkened, worn by a class only the manual declares.
    manualInk = '#8e3f7f';
    // Holding Teal: Doug's Tiffany Blue darkened until it reads on paper, the line of a whole that holds its parts.
    holdingInk = '#1f8a80';
    // Kind Violet: the light listing's colour for a keyword, the line of a type of a type.
    kindInk = '#5a4fa8';
    style: ElementType = selection.div`${this.parts()}`;

    protected parts(): RuleSet[] {
        return [this.page(), this.levels(), this.labels(), this.links(), this.apparatus(), this.figures(), this.front(), this.navigation(), this.listing(), this.insets(), this.squares(), this.wireframes(), this.margins(), this.looks(), this.abstractions()];
    }

    protected squares(): RuleSet {
        return css`
            button.pd-canonical-interactive { position: relative; display: inline-block; width: 10px; height: 10px; padding: 0; border: 0; background: none; line-height: 0; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); cursor: pointer; }
            button.pd-canonical-interactive::before { content: ''; position: absolute; inset: 0; box-sizing: border-box; border: 1px solid currentColor; }
            button.pd-canonical-interactive::after { content: ''; position: absolute; inset: 3px; box-sizing: border-box; border: 1px solid currentColor; opacity: 0; }
            button.pd-canonical-interactive[aria-pressed='true']::after { opacity: 1; }
            button.pd-canonical-interactive:hover { color: ${({ theme }) => theme.ink}; }
        `;
    }

    protected abstractions(): RuleSet {
        return css`
            @font-face { font-family: 'Figure Mono'; font-weight: 400; font-style: normal; font-display: swap; src: url('https://cdn.jsdelivr.net/gh/JetBrains/JetBrainsMono@v2.304/fonts/webfonts/JetBrainsMono-Regular.woff2') format('woff2'); }
            @font-face { font-family: 'Figure Mono'; font-weight: 700; font-style: normal; font-display: swap; src: url('https://cdn.jsdelivr.net/gh/JetBrains/JetBrainsMono@v2.304/fonts/webfonts/JetBrainsMono-Bold.woff2') format('woff2'); }
            @font-face { font-family: 'Figure Mono'; font-weight: 400; font-style: italic; font-display: swap; src: url('https://cdn.jsdelivr.net/gh/JetBrains/JetBrainsMono@v2.304/fonts/webfonts/JetBrainsMono-Italic.woff2') format('woff2'); }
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
            .pd-drawing { container-type: inline-size; display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 22px 28px; box-sizing: border-box; width: auto; max-width: none; margin: ${({ theme }) => theme.space} 0; padding: 18px 20px 16px; background: var(--night); color: var(--glow); }
            .pd-drawing > .pd-plate { flex: none; container-type: normal; box-sizing: border-box; width: fit-content; max-width: 100%; margin: 0; padding: 12px 16px 10px; cursor: auto; }
            .pd-drawing :is(.pd-art, .pd-head) { font-size: clamp(6px, calc((100cqw - 32px) / (var(--columns, 62) * 0.6 + 0.6)), 12px); line-height: 1.2; }
            .pd-drawing .pd-caption { margin-block-start: 10px; }
            .pd-book.pa-editing .pd-drawing > .pd-plate { cursor: pointer; }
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
            .pd-wireframe .pd-devices { display: flex; gap: 4px; }
            .pd-wireframe .pd-device { position: relative; width: 26px; height: 22px; padding: 0; border: 0; border-radius: 3px; background: none; color: var(--dim); cursor: pointer; }
            .pd-wireframe .pd-device::before { content: ''; position: absolute; box-sizing: border-box; border: 1px solid currentColor; border-radius: 2px; }
            .pd-wireframe .pd-desktop::before { inset: 6px 4px 7px; }
            .pd-wireframe .pd-phone::before { inset: 4px 9px; border-radius: 3px; }
            .pd-wireframe .pd-device:hover, .pd-wireframe .pd-device[aria-pressed='true'] { color: var(--glow); }
            .pd-wireframe .pd-device[aria-pressed='true'] { background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-wireframe .pd-frame { position: relative; display: block; width: min(100%, calc(290px * var(--ratio))); height: 290px; margin: 0 auto; border-radius: 8px; background: var(--dusk); box-shadow: inset 0 0 0 1px var(--bar-line), 0 18px 40px -18px rgb(0 0 0 / .6); transition: width .5s cubic-bezier(.4, 0, .2, 1); }
            .pd-wireframe .pd-region { position: absolute; box-sizing: border-box; display: flex; flex-direction: column; gap: 5px; overflow: hidden; padding: 8px 9px; border: 0; border-radius: 4px; font: inherit; text-align: start; cursor: pointer; transition: left .5s cubic-bezier(.4, 0, .2, 1), top .5s cubic-bezier(.4, 0, .2, 1), width .5s cubic-bezier(.4, 0, .2, 1), height .5s cubic-bezier(.4, 0, .2, 1), opacity .3s ease, box-shadow .2s ease, filter .2s ease; }
            .pd-wireframe .pd-region:hover { filter: brightness(1.06); box-shadow: 0 0 0 1px color-mix(in oklch, var(--glow) 45%, transparent); }
            .pd-wireframe .pd-region[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--brass); }
            .pd-wireframe .pd-region.pd-covered { opacity: .12; pointer-events: none; }
            .pd-wireframe .pd-region-name { flex: none; margin-block-end: 3px; font: 400 10.5px/1 ${({ theme }) => theme.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
            .pd-wireframe .pd-line { display: block; flex: none; width: 70%; height: 3px; border-radius: 2px; }
            .pd-wireframe .pd-line:nth-child(3n) { width: 52%; }
            .pd-wireframe .pd-line:nth-child(4n + 1) { width: 84%; }
            .pd-wireframe .pd-line:nth-child(5n + 2) { width: 61%; }
            .pd-wireframe .pd-region-navigator { background: ${({ theme }) => theme.tint}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-navigator .pd-line { width: 58%; background: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-navigator .pd-line:nth-child(n + 4) { margin-inline-start: 10px; }
            .pd-wireframe .pd-region-navigator .pd-line:nth-child(5) { background: ${({ theme }) => theme.link}; }
            .pd-wireframe .pd-region-page { background: ${({ theme }) => theme.paper}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page .pd-line { height: 4px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 18%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page .pd-line:nth-child(2) { width: 45%; height: 6px; margin-block-end: 4px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-page .pd-line:nth-child(7) { width: 30%; background: ${({ theme }) => theme.link}; }
            .pd-wireframe .pd-region-illustrator { padding-block-start: 20px; background: linear-gradient(var(--dusk-top), var(--dusk-top)) top / 100% 13px no-repeat, var(--night); color: var(--glow); }
            .pd-wireframe .pd-region-illustrator .pd-line { opacity: .85; }
            .pd-wireframe .pd-plate { display: flex; flex: none; flex-direction: column; gap: 4px; padding: 6px 7px; border-radius: 3px; background: color-mix(in oklch, var(--glow) 10%, var(--night)); }
            .pd-wireframe .pd-plate:nth-of-type(2) { background: ${({ theme }) => theme.paper}; }
            .pd-wireframe .pd-plate:nth-of-type(2) .pd-line { margin-inline-start: 0; background: color-mix(in srgb, ${({ theme }) => theme.ink} 22%, ${({ theme }) => theme.paper}); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 2) { background: var(--keyword); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n) { margin-inline-start: 12px; background: var(--string); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 1) { margin-inline-start: 12px; background: var(--name); }
            .pd-wireframe .pd-caption { display: block; min-height: 1.4em; margin: 12px auto 0; text-align: center; font: italic 13px/1.4 ${({ theme }) => theme.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
        `;
    }

    protected margins(): RuleSet {
        return css`
            .pd-figure.pa-margin { position: relative; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before, :is(.pd-paragraph, .pd-figure).pa-margin::after { content: ''; position: absolute; top: 0; bottom: 0; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before { right: 100%; width: 3.5rem; }
            :is(.pd-paragraph, .pd-figure).pa-margin::after { left: 100%; width: 1.5rem; }
            .pa-margin > .pd-note { display: block; box-sizing: border-box; width: 100%; margin-block: .5em 0; padding: 4px 10px; border: 1px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: ${({ theme }) => theme.dougsAnnotationLightBlue}; font: 400 ${({ theme }) => theme.size}/1.45 ${({ theme }) => theme.font}; color: ${({ theme }) => theme.ink}; caret-color: ${({ theme }) => theme.ink}; white-space: pre-wrap; overflow-anchor: none; }
            .pa-margin > textarea.pd-note { field-sizing: content; min-height: 3lh; padding-block: 8px 10px; max-height: min(45vh, 12lh); overflow-y: auto; scrollbar-width: thin; outline: 0; resize: none; }
            .pd-title.pa-margin { display: flex; flex-wrap: wrap; align-items: baseline; }
            .pd-title.pa-margin > .pa-subtitle { order: 1; flex-basis: 100%; }
            .pd-title.pa-margin > .pd-note { order: 2; }
            :is(.pd-title, .pd-heading, .pd-paragraph).pa-margin { position: relative; }
            .pd-interactives { display: flex; color: color-mix(in srgb, ${({ theme }) => theme.ink} 74%, ${({ theme }) => theme.paper}); pointer-events: none; }
            .pd-paragraph-interactives, .pd-figure-interactives { position: absolute; inset-block-start: -1px; inset-inline-start: calc(100% + 4px); z-index: 2; flex-direction: column; width: 26px; }
            .pd-figure-interactives { inset-block-start: 0; }
            .pd-title-interactives, .pd-heading-interactives { position: relative; z-index: 2; display: inline-flex; vertical-align: middle; margin-inline-start: .3em; }
            .pd-interactives > * { pointer-events: auto; opacity: 0; visibility: hidden; transition: opacity .18s ease ${({ theme }) => theme.linger}, visibility 0s linear calc(${({ theme }) => theme.linger} + .18s); }
            .pa-margin:hover > .pd-interactives > *, .pd-interactives:focus-within > *, .pd-figure.pa-folded > .pd-interactives > :is(.pd-fold-interactive, .pd-bookmark-interactive[aria-pressed='true']), .pa-margin.pa-noted > .pd-interactives > .pd-canonical-interactive, .pd-interactives > :is(.pd-canonical-interactive, .pd-summary-interactive)[aria-pressed='true'] { opacity: 1; visibility: visible; transition: opacity .09s ease .06s, visibility 0s linear .06s; }
            .pa-page:has(.pa-margin:hover) .pa-margin:not(:hover, .pa-folded) > .pd-interactives:not(:focus-within) > * { transition: opacity 0s linear .06s, visibility 0s linear .06s; }
            .pd-interactives .pd-interactive { position: relative; display: block; box-sizing: border-box; width: 26px; height: 24px; margin: 0; padding: 0; border: 0; background: none; font: 400 16px/21px ${({ theme }) => theme.font}; text-align: center; color: inherit; cursor: pointer; }
            .pd-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: ${({ theme }) => theme.ink}; }
            .pd-interactives .pd-interactive::before, .pd-interactives .pd-interactive::after { content: none; position: absolute; box-sizing: border-box; }
            .pd-interactives > .pd-notes-interactive::before { content: ''; inset-block-start: 5px; inset-inline-start: 9px; width: 10px; height: 10px; border: 1px solid currentColor; }
            .pd-interactives > .pd-notes-interactive::after { content: ''; inset-block-start: 8px; inset-inline-start: 6px; width: 10px; height: 10px; border: 1px solid currentColor; background: ${({ theme }) => theme.paper}; }
            .pd-interactives > .pd-notes-interactive[aria-pressed='true'] { color: color-mix(in oklch, ${({ theme }) => theme.holdingInk} 68%, ${({ theme }) => theme.dougsTiffanyBlue}); }
            .pd-interactives > .pd-notes-interactive[aria-pressed='true']::after { background: ${({ theme }) => theme.dougsAnnotationLightBlue}; }
            .pd-interactives > .pd-notes-interactive[aria-pressed='true']:is(:hover, :focus-visible) { color: ${({ theme }) => theme.holdingInk}; }
            .pd-interactives > .pd-canonical-interactive { color: color-mix(in oklch, ${({ theme }) => theme.holdingInk} 68%, ${({ theme }) => theme.dougsTiffanyBlue}); }
            .pd-interactives > .pd-canonical-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.holdingInk}; }
            .pd-interactives > .pd-canonical-interactive::before { content: ''; inset: 5.5px 6.5px; border: 1px solid currentColor; }
            .pd-interactives > .pd-canonical-interactive::after { content: ''; inset: 8.5px 9.5px; border: 1px solid currentColor; opacity: 0; }
            .pd-interactives > .pd-canonical-interactive[aria-pressed='true']::after { opacity: 1; }
            .pa-margin.pa-noted > .pd-interactives > .pd-canonical-interactive::after { opacity: 1; border-color: ${({ theme }) => theme.dougsTiffanyBlue}; background: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-interactives > .pd-reading-interactive { display: flex; align-items: center; justify-content: center; gap: 4px; }
            .pd-interactives > .pd-reading-interactive::before, .pd-interactives > .pd-reading-interactive::after { content: ''; position: static; width: 7px; height: 7px; border: 1px solid currentColor; border-radius: 50%; background: ${({ theme }) => theme.paper}; }
            .pd-interactives > .pd-reading-interactive[aria-pressed='true']::before, .pd-interactives > .pd-reading-interactive[aria-pressed='false']::after { background: currentColor; }
            .pd-interactives > .pd-summary-interactive { touch-action: none; }
            .pd-interactives > .pd-summary-interactive::before { content: ''; inset-block-start: 6px; inset-inline-start: 5px; width: 16px; height: 12px; border: 1px solid currentColor; border-radius: 3px; }
            .pd-interactives > .pd-summary-interactive::after { content: ''; inset-block-start: 9px; inset-inline-start: 8px; width: 10px; height: 6px; background: linear-gradient(currentColor, currentColor) top left / 100% 1px no-repeat, linear-gradient(currentColor, currentColor) bottom left / 60% 1px no-repeat; }
            .pd-interactives > .pd-summary-interactive:is(:active, [aria-pressed='true']) { color: ${({ theme }) => theme.ink}; }
            .pd-interactives > .pd-summary-interactive:is(:active, [aria-pressed='true'])::before { border-color: ${({ theme }) => theme.holdingInk}; background: ${({ theme }) => theme.dougsHighlighterBlue}; }
            .pd-interactives > .pd-bookmark-interactive { color: color-mix(in oklch, ${({ theme }) => theme.holdingInk} 68%, ${({ theme }) => theme.dougsTiffanyBlue}); }
            .pd-interactives > .pd-bookmark-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.holdingInk}; }
            .pd-interactives > .pd-bookmark-interactive::before, .pd-interactives > .pd-bookmark-interactive::after { content: ''; inset: 0 4px; -webkit-mask: var(--ribbon) center / 100% 100% no-repeat; mask: var(--ribbon) center / 100% 100% no-repeat; }
            .pd-interactives > .pd-bookmark-interactive::before { --ribbon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z'/%3E%3C/svg%3E"); background: ${({ theme }) => theme.dougsTiffanyBlue}; opacity: 0; }
            .pd-interactives > .pd-bookmark-interactive::after { --ribbon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z' fill='none' stroke='%23000' stroke-width='1' stroke-linejoin='round'/%3E%3C/svg%3E"); background: currentColor; }
            .pd-interactives > .pd-bookmark-interactive[aria-pressed='true']::before { opacity: 1; }
            .pd-interactives > .pd-fold-interactive::before { content: ''; inset-block-start: 5px; inset-inline-start: 6px; width: 13px; height: 13px; border: 1px solid currentColor; }
            .pd-interactives > .pd-fold-interactive::after { content: ''; inset-block-start: 6px; inset-inline-start: 7px; width: 11px; height: 11px; background: linear-gradient(currentColor, currentColor) center / 7px 1px no-repeat; }
            .pd-interactives > .pd-fold-interactive[aria-pressed='true']::after { background: linear-gradient(currentColor, currentColor) center / 7px 1px no-repeat, linear-gradient(currentColor, currentColor) center / 1px 7px no-repeat; }
            .pd-interactives > .pd-turns { display: flex; width: 26px; height: 24px; }
            .pd-interactives .pd-turns > .pd-interactive { width: 13px; }
            .pd-interactives .pd-turns > .pd-interactive::before { content: ''; inset-block-start: 7px; inset-inline-start: 3px; width: 8px; height: 10px; background: currentColor; -webkit-mask: var(--turn) center / 8px 10px no-repeat; mask: var(--turn) center / 8px 10px no-repeat; }
            .pd-interactives .pd-turns > .pd-undo-interactive::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M7 1L1.5 5L7 9z'/%3E%3C/svg%3E"); }
            .pd-interactives .pd-turns > .pd-redo-interactive::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M1 1L6.5 5L1 9z'/%3E%3C/svg%3E"); }
            .pd-interactives .pd-turns > .pd-undo-interactive[data-state='wraps']::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M7 1L1.5 5L7 9z' fill='none' stroke='%23000' stroke-width='1' stroke-linejoin='round'/%3E%3C/svg%3E"); }
            .pd-interactives .pd-turns > .pd-redo-interactive[data-state='wraps']::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M1 1L6.5 5L1 9z' fill='none' stroke='%23000' stroke-width='1' stroke-linejoin='round'/%3E%3C/svg%3E"); }
            .pd-interactives > .pd-reset-interactive::before { content: ''; inset-block-start: 5px; inset-inline-start: 6px; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--reset) center / 14px 14px no-repeat; mask: var(--reset) center / 14px 14px no-repeat; --reset: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M11.6 8.6A4.8 4.8 0 1 1 9.4 2.8' fill='none' stroke='%23000' stroke-width='1.1' stroke-linecap='round'/%3E%3Cpath d='M8.2 0.9L11 2.6L8.6 4.9' fill='none' stroke='%23000' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
            .pd-interactives > .pd-reset-interactive:is([data-state='all'], [data-state='as-it-was'])::after { content: ''; inset-block-start: 11px; inset-inline-start: 12px; width: 2px; height: 2px; border-radius: 50%; background: currentColor; }
            .pd-interactives > .pd-reset-interactive[data-state='as-it-was']::after { inset-block-start: 10px; inset-inline-start: 11px; width: 4px; height: 4px; }
            .pd-tip { display: none; }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip) .pd-tip { display: block; position: absolute; z-index: 6; padding: 3px 8px 4px; border: 1px solid ${({ theme }) => theme.hairline}; border-radius: 3px; background: ${({ theme }) => theme.paper}; color: ${({ theme }) => theme.ink}; font: 400 12px/1.35 ${({ theme }) => theme.font}; letter-spacing: 0; text-transform: none; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
            :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline-start: calc(100% + 6px); inset-block-start: 50%; transform: translateY(-50%); }
            :is(.pd-title-interactives, .pd-heading-interactives, .pd-navigator-interactives, .pd-illustrator-interactives, .pd-catalogue-head, .pd-parts) .pd-tip { inset-block-start: calc(100% + 6px); inset-inline-start: 50%; transform: translateX(-50%); }
            .pd-trace-chip .pd-tip { inset-block-end: calc(100% + 10px); inset-inline-start: 50%; transform: translateX(-50%); }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip) .pd-interactive:is(:hover, :focus-visible) > .pd-tip { opacity: 1; transition-delay: .45s; }
            .pd-catalogue-entry > .pd-interactive:first-child > .pd-tip { display: block; position: absolute; z-index: 6; inset-block-start: 50%; inset-inline-start: calc(100% + 4px); transform: translateY(-50%); padding: 3px 8px 4px; border: 1px solid ${({ theme }) => theme.hairline}; border-radius: 3px; background: ${({ theme }) => theme.paper}; color: ${({ theme }) => theme.visualStudioCodeRedLight}; font: 400 12px/1.35 ${({ theme }) => theme.font}; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
            .pd-catalogue-entry > .pd-interactive:first-child:is(:hover, :focus-visible) > .pd-tip { opacity: 1; transition-delay: .45s; }
            .pd-paragraph.pa-folded { display: none; }
            .pd-fold-bar { display: none; }
            .pd-figure.pa-folded { display: block; min-height: 0; padding: 0; background: none; box-shadow: none; }
            .pd-figure.pa-folded > :not(.pd-fold-bar, .pd-interactives, .pd-canonical-interactive, .pd-note) { display: none; }
            .pd-figure.pa-folded > .pd-fold-bar { display: flex; align-items: center; min-height: 2.5rem; padding: 0; background: none; font: italic 400 ${({ theme }) => theme.size}/1.4 ${({ theme }) => theme.font}; color: ${({ theme }) => theme.slate}; }
            .pd-section:has(> .pd-heading.pa-folded:first-child) > :not(:first-child), .pd-section:has(> :first-child > .pd-heading.pa-folded) > :not(:first-child) { display: none; }
            .pa-margin > .pd-bands { position: absolute; inset: 0; z-index: 0; pointer-events: none; mix-blend-mode: multiply; }
            .pa-margin > .pd-bands > span { position: absolute; background: ${({ theme }) => theme.dougsHighlighterBlue}; }
            .pd-paragraph.pa-summarized > .pd-bands { opacity: .28; }
            ::highlight(pa-trace) { text-decoration: underline dotted color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 80%, ${({ theme }) => theme.ink}) 1.5px; }
            ::highlight(pa-trace-figure) { color: #ffffff; text-shadow: 0 0 6px ${({ theme }) => theme.lamplightBrass}; }
            .pa-page .pd-paragraph.pa-off-trace { opacity: .16; transition: opacity .3s ease; }
            .pd-trace-chip { position: fixed; z-index: 50; inset-block-end: 18px; inset-inline-start: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 14px; background: ${({ theme }) => theme.night}; color: ${({ theme }) => theme.tint}; font: 400 12px/1 ${({ theme }) => theme.font}; box-shadow: 0 10px 24px -12px rgb(0 0 0 / .5); }
            .pd-trace-chip > .pd-trace-name { font-weight: 400; color: ${({ theme }) => theme.dougsTiffanyBlue}; }
            .pd-trace-chip > .pd-interactive { position: relative; width: 14px; height: 18px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
            .pd-trace-chip > .pd-interactive::before { content: ''; position: absolute; inset-block-start: 4px; inset-inline-start: 3px; width: 8px; height: 10px; background: currentColor; -webkit-mask: var(--turn) center / 8px 10px no-repeat; mask: var(--turn) center / 8px 10px no-repeat; }
            .pd-trace-chip > .pd-interactive:nth-child(1)::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M7 1L1.5 5L7 9z'/%3E%3C/svg%3E"); }
            .pd-trace-chip > .pd-interactive:nth-child(4)::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M1 1L6.5 5L1 9z'/%3E%3C/svg%3E"); }
            .pd-trace-chip > .pd-interactive:nth-child(5)::before { inset-block-start: 4px; inset-inline-start: 2px; width: 10px; height: 10px; -webkit-mask: none; mask: none; background: linear-gradient(45deg, transparent calc(50% - .6px), currentColor calc(50% - .6px), currentColor calc(50% + .6px), transparent calc(50% + .6px)), linear-gradient(-45deg, transparent calc(50% - .6px), currentColor calc(50% - .6px), currentColor calc(50% + .6px), transparent calc(50% + .6px)); }
            .pd-trace-chip > .pd-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.paper}; }
            ::highlight(pa-unfocused) { color: color-mix(in srgb, ${({ theme }) => theme.ink} 40%, ${({ theme }) => theme.paper}); }
            ::highlight(pa-lit-figure) { color: #ffffff; text-shadow: 0 0 6px ${({ theme }) => theme.lamplightBrass}; }
            ::highlight(pa-lit-word) { background-color: color-mix(in oklch, ${({ theme }) => theme.lamplightBrass} 35%, ${({ theme }) => theme.paper}); }
            .pd-interactives > .pd-figures-fold-interactive::before { content: ''; inset-block-start: 7px; inset-inline-start: 5px; width: 16px; height: 10px; border: 1px solid currentColor; border-radius: 1px; }
            .pd-interactives > .pd-figures-fold-interactive::after { content: ''; inset-block-start: 8px; inset-inline-start: 6px; width: 14px; height: 8px; background: linear-gradient(currentColor, currentColor) center / 6px 1px no-repeat; }
            .pd-interactives > .pd-figures-fold-interactive[aria-pressed='true']::after { background: linear-gradient(currentColor, currentColor) center / 6px 1px no-repeat, linear-gradient(currentColor, currentColor) center / 1px 6px no-repeat; }
            .pd-interactives > .pd-focus-interactive::before { content: ''; inset-block-start: 5px; inset-inline-start: 6px; width: 14px; height: 14px; border: 1px solid currentColor; border-radius: 50%; }
            .pd-interactives > .pd-focus-interactive::after { content: ''; inset-block-start: 11px; inset-inline-start: 12px; width: 2px; height: 2px; border-radius: 50%; background: currentColor; }
            .pd-interactives > .pd-focus-interactive[aria-pressed='true'] { color: color-mix(in oklch, ${({ theme }) => theme.holdingInk} 68%, ${({ theme }) => theme.dougsTiffanyBlue}); }
            .pd-interactives > .pd-focus-interactive[aria-pressed='true']::after { inset-block-start: 9px; inset-inline-start: 10px; width: 6px; height: 6px; }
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
            .pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-drawing { --night: ${({ theme }) => theme.night}; --note: ${({ theme }) => theme.dougsAnnotationBlue}; --dusk-top: oklch(0.414 0.026 219.3); --dusk: oklch(0.334 0.030 219.3); --bar-line: oklch(0.472 0.042 183.1); --glow: #d6e1e3; --dim: oklch(0.508 0.053 170.2); --brass: #d8c48e; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; --toward: 0%; }
            .pd-listing { display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); min-width: 0; margin-block: ${({ theme }) => theme.space}; background: var(--night); color: var(--glow); }
            .pd-book.pa-light-code :is(.pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-drawing) { --night: #f6f7f4; --note: color-mix(in oklch, var(--night) 72%, ${({ theme }) => theme.dougsTiffanyBlue}); --dusk-top: oklch(0.952 0.007 90); --dusk: #eceee8; --bar-line: oklch(0.912 0.027 90); --glow: #2b363c; --dim: oklch(0.738 0.033 88.3); --brass: #5d4a16; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; --toward: 60%; }
            .pd-book.pa-light-code .pd-listing { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
            .pd-listing-bar { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1px; min-width: 0; margin-block: 0; padding: 0 0 0 2px; background: linear-gradient(180deg, var(--dusk-top), var(--dusk)); border-block-end: thin solid var(--bar-line); }
            .pd-listing-bar .pd-file-tab { display: flex; align-items: center; white-space: nowrap; gap: 7px; padding: 9px 14px 8px 12px; border: 0; border-block-start: 2px solid transparent; background: none; font: 500 12px/1 ${({ theme }) => theme.codeFont}; color: color-mix(in oklch, var(--glow) 62%, var(--night)); cursor: pointer; }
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
            .pd-illustrator-interactives > .pd-notes-interactive::after { background: var(--night); }
            .pd-illustrator-bar.pa-margin > .pd-note { position: absolute; inset-block-start: 100%; inset-inline: 0; z-index: 4; width: auto; margin: 0; border: 0; border-inline-start: 2px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: var(--note); color: var(--glow); caret-color: var(--glow); }
            .pd-illustrator-bar > .pd-file-tab { flex: 0 1 auto; min-width: 0; overflow: hidden; }
            .pd-tab-count { flex: none; align-self: center; box-sizing: border-box; inline-size: 22px; block-size: 22px; margin-inline-start: 6px; padding: 0; border: 1px solid color-mix(in oklch, var(--glow) 32%, transparent); border-radius: 3px; background: none; font: 500 11px/20px ${({ theme }) => theme.codeFont}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); text-align: center; cursor: pointer; }
            .pd-tab-count:hover, .pd-tab-count[aria-expanded='true'] { border-color: color-mix(in oklch, var(--glow) 62%, transparent); color: var(--glow); }
            .pd-tab-list { position: absolute; inset-block-start: 100%; inset-inline-start: 0; z-index: 3; display: flex; flex-direction: column; min-inline-size: 14rem; padding-block: 4px; background: var(--dusk); box-shadow: 0 8px 20px rgb(0 0 0 / .3); }
            .pd-tab-list > .pd-file-tab { border-block-start: 0; border-inline-start: 2px solid transparent; }
            .pd-tab-list > .pd-file-tab:hover { background: color-mix(in oklch, var(--glow) 8%, transparent); }
            .pd-illustrator > .pd-illustrations { background: var(--night); }
            .pd-listing-bar .pd-slide { order: 1; position: relative; inline-size: 30px; block-size: 30px; padding: 0; font-size: 0; }
            .pd-listing-bar .pd-slide::before { content: ''; position: absolute; inset-block-start: 50%; inset-inline-start: 50%; box-sizing: border-box; width: 8px; height: 8px; margin: -4px 0 0 -2px; border: solid currentColor; border-width: 0 0 1.4px 1.4px; transform: rotate(45deg); transition: transform .25s ease, margin .25s ease; }
            .pd-listing-bar .pd-slide[aria-pressed='true']::before { margin: -4px 0 0 -6px; transform: rotate(-135deg); }
            .pd-listing-bar .pd-slide:hover { color: var(--glow); }
            .pd-listing-bar .pd-pop-out { position: relative; inline-size: 30px; block-size: 30px; padding: 0; border: 0; background: none; color: var(--brass); cursor: pointer; }
            .pd-listing-bar .pd-pop-out::before { content: ''; position: absolute; inset-block-start: 11px; inset-inline-start: 9px; box-sizing: border-box; width: 10px; height: 10px; border: 1.2px solid currentColor; border-radius: 1.5px; clip-path: polygon(0 0, 45% 0, 45% 40%, 60% 55%, 100% 55%, 100% 100%, 0 100%); }
            .pd-listing-bar .pd-pop-out::after { content: ''; position: absolute; inset-block-start: 8px; inset-inline-start: 15px; box-sizing: border-box; width: 7px; height: 7px; border: solid currentColor; border-width: 1.2px 1.2px 0 0; }
            .pd-listing-bar .pd-pop-out:hover { color: var(--glow); }
            .pd-book.pa-popped-out .pd-pop-out, .pd-book.pa-popped-out .pd-slide { display: none; }
            .pd-listing > .pd-options { display: flex; align-items: center; justify-content: flex-end; gap: 2px; min-height: 30px; padding: 4px 8px 0; }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch), .pd-listing > .pd-options .pd-switch { position: relative; inline-size: 28px; block-size: 24px; padding: 0; border: 0; border-radius: 3px; background: none; color: color-mix(in oklch, var(--glow) 55%, var(--night)); font-size: 0; letter-spacing: 0; cursor: pointer; }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch):hover, .pd-listing > .pd-options .pd-switch:hover, .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch)[aria-pressed='true'], .pd-listing > .pd-options .pd-switch[aria-pressed='true'] { color: var(--glow); }
            .pd-options .pd-switch:is(.pd-wrap-switch, .pd-numbers-switch)[aria-pressed='true'], .pd-listing > .pd-options .pd-switch[aria-pressed='true'] { background: color-mix(in oklch, var(--glow) 10%, transparent); }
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
            .pd-front { --front-width: min(calc((100vh - 7 * ${({ theme }) => theme.space}) * 2 / 3), calc(min(${({ theme }) => theme.measure}, 100vw) - 2 * ${({ theme }) => theme.space})); position: relative; box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * ${({ theme }) => theme.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 .375em ${({ theme }) => theme.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, ${({ theme }) => theme.ink} 35%, ${({ theme }) => theme.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: ${({ theme }) => theme.paper}; }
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
            .pd-section { margin-block: ${({ theme }) => theme.space}; }
            .pd-paragraph { margin-block: ${({ theme }) => theme.space}; }
            .pa-item { margin-block: calc(${({ theme }) => theme.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * ${({ theme }) => theme.size}); font-weight: normal; margin-block-end: ${({ theme }) => theme.space}; }
            .pd-title .pa-subtitle { display: block; font-size: ${({ theme }) => theme.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(${({ theme }) => theme.space} / 3); color: color-mix(in srgb, ${({ theme }) => theme.slate} 82%, ${({ theme }) => theme.paper}); }
            .pd-heading { font-weight: normal; font-size: calc(1.15 * ${({ theme }) => theme.size}); margin-block: ${({ theme }) => theme.space} 0; color: ${({ theme }) => theme.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)):not(:has(> .pa-reference:not(.pa-self-reference))) { display: none; }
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
            a.pa-reference { color: inherit; text-decoration-line: underline; text-decoration-thickness: 1px; text-underline-offset: 0.15em; text-decoration-color: transparent; transition: text-decoration-color 0.6s ease ${({ theme }) => theme.linger}; }
            a.pa-reference:hover { text-decoration-color: currentColor; transition: none; }
            a.pa-reference:has(> .pa-silent) { cursor: text; text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-quiet), .pa-table-of-contents a.pa-reference, .pd-navigation a.pa-reference { text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-marked) { color: ${({ theme }) => theme.pencilGrey}; text-decoration-color: transparent; }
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
            .pd-running-head .pd-view { display: none; }
            .pd-book:has(.pa-content-catalogue) .pd-running-head .pd-view { display: inline-block; margin-inline-end: 0.6em; }
            .pd-running-head .pd-view .pd-switch { position: relative; box-sizing: border-box; inline-size: calc(${({ theme }) => theme.label} * 0.7); block-size: calc(${({ theme }) => theme.label} * 0.7); vertical-align: calc(${({ theme }) => theme.label} * 0.35); padding: 0; border: 0.8px solid color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); border-radius: 0; background: none; font-size: 0; cursor: pointer; }
            .pd-running-head .pd-view .pd-switch::before { content: ''; position: absolute; inset: -0.5rem; }
            .pd-running-head .pd-view .pd-switch:hover { border-color: ${({ theme }) => theme.ink}; }
            .pd-running-head .pd-view .pd-switch[aria-pressed='true']::after { content: ''; position: absolute; inset: 24%; border: 0.8px solid currentColor; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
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

    protected insets(): RuleSet {
        return css`
            .pd-code { margin-block: ${({ theme }) => theme.space}; padding: calc(0.9 * ${({ theme }) => theme.space}) ${({ theme }) => theme.space}; border: 0; background: var(--night); color: var(--glow); font: 400 12px/20.4px ${({ theme }) => theme.codeFont}; white-space: pre; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
            .pa-light-code .pd-code { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({ theme }) => theme.ink} 12%, transparent); }
        `;
    }
}

export const Theme = $($Theme);

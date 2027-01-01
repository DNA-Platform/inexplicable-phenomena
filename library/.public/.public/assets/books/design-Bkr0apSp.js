var wd=Object.defineProperty;var o=(p,e)=>wd(p,"name",{value:e,configurable:!0});import{jsxs as d,jsx as i,Fragment as D}from"react/jsx-runtime";import{$ as l,selection as ve,$check as T,persist as Bo,$Atom as Re,next as Tn,$Chemical as $d}from"@dna-platform/chemistry";import{$Theme as yd,specify as S,$Parenthetical as fa,$Paragraph as P,$Word as L,$Content as je,AnnotationSpecification as H,$TableOfContents as $n,$Chapter as z,$Section as A,$Reference as Ro,$Writing as we,$Format as le,Word as F,Reference as Ce,Self as xd,$Cover as mt,$Annotation as j,html as J,$Title as be,$Referent as ba,$Heading as Me,$Part as Ae,binder as Mo,$Append as ka,identifier as an,$Code as Od,highlighting as Cd,$Book as va,$Summary as Wo,$Figure as Y,Code as Ad,Referent as Id,FigureSpecification as Td,Theme as Fo,Paginated as Sd,Title as ee,Author as Dd,Subject as Pd,$Synopsis as Nd,Parenthetical as I,Paragraph as g,Section as v,Heading as w,Content as B,$Composition as Bd,Means as f,Reminder as Z,Append as U,List as Rd,Line as We,Part as ft}from"@dna-platform/public";import{css as q}from"styled-components";import{Fragment as Ie,Suspense as Md}from"react";import Eo from"highlight.js";const Aa=class Aa extends yd{constructor(){super(...arguments),this.font="Georgia, 'Times New Roman', serif",this.codeFont="'JetBrains Mono', ui-monospace, monospace",this.size="0.9375rem",this.label="0.8125rem",this.leading="1.5",this.measure="40rem",this.depth="382px",this.narrowWidth="40rem",this.mediumWidth="75rem",this.space="1.25rem",this.band="2rem",this.linger="0.4s",this.pencilGrey="#303030",this.hofstadtersBlack="#060709",this.dougsTiffanyBlue="#81d8d0",this.dougsOpalescentTurquoise="#64d2d2",this.dougsOpalescentIce="#c8f4fb",this.dougsOpalescentSeafoam="#b8eee8",this.dougsOpalescentMint="#c1f5e8",this.dougsOpalescentMist="#d0f0f0",this.dougsOpalescentSky="#d4eef8",this.dougsOpalescentLilac="#e2d7fd",this.dougsOpalescentRose="#f2d4f0",this.dougsOpalescentHoney="#feefc9",this.tinge="7%",this.ink=`color-mix(in oklch, ${this.pencilGrey}, ${this.dougsTiffanyBlue} ${this.tinge})`,this.slate="#3b4a55",this.paper="#ffffff",this.tint=`color-mix(in oklch, ${this.paper}, ${this.dougsTiffanyBlue} ${Number.parseFloat(this.tinge)/2}%)`,this.paleTint=`color-mix(in oklch, ${this.paper}, ${this.dougsTiffanyBlue} ${Number.parseFloat(this.tinge)/8}%)`,this.hairline=`color-mix(in srgb, ${this.ink} 30%, ${this.paper})`,this.link="#1f4e79",this.night="oklch(0.294 0.028 222.6)",this.dougsAnnotationBlue=`color-mix(in oklch, ${this.night} 72%, ${this.dougsTiffanyBlue})`,this.dougsAnnotationLightBlue=`oklch(from ${this.dougsTiffanyBlue} calc(1 - (1 - l) * 0.55) calc(c * 0.45) h)`,this.dougsHighlighterBlue=`oklch(from ${this.dougsTiffanyBlue} calc(1 - (1 - l) * 0.42) calc(c * 0.55) h)`,this.highlightedFontBlue=`rgb(from ${this.ink} calc(r * 196 / 255) calc(g * 241 / 255) calc(b * 236 / 255))`,this.visualStudioCodeRed="#f75c66",this.visualStudioCodeRedLight=`oklch(from ${this.visualStudioCodeRed} calc(l - 0.1) calc(c * 1.16) h)`,this.lamplightBrass="#d8c48e",this.writingInk="#23407a",this.typeInk="#8a5a0b",this.manualInk="#8e3f7f",this.holdingInk="#1f8a80",this.kindInk="#5a4fa8",this.style=ve.div.withConfig({componentId:"theme-style"})`${this.parts()}`}parts(){return[this.page(),this.levels(),this.labels(),this.links(),this.apparatus(),this.figures(),this.front(),this.navigation(),this.listing(),this.insets(),this.squares(),this.wireframes(),this.margins(),this.looks(),this.abstractions()]}squares(){return q`
            button.pd-canonical-interactive { position: relative; display: inline-grid; place-items: center; width: 10px; height: 10px; padding: 0; border: 0; background: none; line-height: 0; color: color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); cursor: pointer; }
            button.pd-canonical-interactive:hover { color: ${({theme:e})=>e.ink}; }
            .pd-interactive { --on: ${({theme:e})=>e.dougsTiffanyBlue}; --share: 60%; --depth: .58; }
            .pd-trace-chip > .pd-interactive, .pd-book:not(.pa-light-code) :is(.pd-figure-interactives > .pd-fold-interactive, .pd-illustrator .pd-interactive) { --share: 45%; --depth: .84; }
            :is(.pd-canonical-interactive, .pd-reading-interactive, .pd-reset-interactive, .pd-remove-interactive[data-state='note']) { --on: ${({theme:e})=>e.dougsOpalescentLilac}; }
            .pd-summary-interactive { --on: ${({theme:e})=>e.dougsOpalescentHoney}; }
            :is(.pd-fold-interactive, .pd-arrow-interactive) { --on: ${({theme:e})=>e.dougsOpalescentSky}; }
            .pd-figures-fold-interactive { --on: ${({theme:e})=>e.lamplightBrass}; }
            .pd-remove-interactive[data-state='highlight'] { --on: ${({theme:e})=>e.dougsHighlighterBlue}; }
            .pd-shape { --deep: oklch(from var(--on) var(--depth) max(c, .085) h); display: block; flex: none; overflow: visible; pointer-events: none; }
            .pd-bookmark-interactive > .pd-shape, .pd-remove-interactive[data-state='bookmark'] > .pd-shape:first-child { --deep: var(--on); }
            .pd-shape > path { fill: none; }
            .pd-shape > .pd-shape-line { stroke: currentColor; stroke-miterlimit: 10; }
            .pd-shape.pa-on > .pd-shape-rest { fill: color-mix(in srgb, var(--on) var(--share), transparent); }
            .pd-shape.pa-on > .pd-shape-area { fill: var(--on); }
            .pd-shape.pa-on > .pd-shape-line, .pd-arrow-interactive:is(:hover, :focus-visible) > .pd-shape > .pd-shape-line { stroke: var(--deep); }
            .pd-shape.pa-on > .pd-shape-sign { stroke: oklch(from var(--on) .46 max(c, .085) h); }
            .pd-interactive:not(.pd-arrow-interactive):is(:hover, :focus-visible) > .pd-shape:not(.pa-on) > .pd-shape-area { fill: color-mix(in srgb, var(--on) 42%, transparent); }
            .pd-remove-interactive > .pd-shape + .pd-shape { --on: color-mix(in srgb, ${({theme:e})=>e.visualStudioCodeRed} 28%, ${({theme:e})=>e.paper}); --deep: ${({theme:e})=>e.visualStudioCodeRedLight}; }
        `}abstractions(){return q`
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
            .pd-abstraction .pa-noted { text-decoration: underline dotted ${({theme:e})=>e.dougsTiffanyBlue} 2px; text-underline-offset: 3px; }
            .pd-abstraction .pd-plate-note { position: absolute; inset-block-start: 8px; inset-inline-end: 10px; }
            .pd-abstraction .pd-to-figure { position: absolute; inset-block-end: 8px; inset-inline-start: 10px; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 3px; background: none; color: var(--dim); cursor: pointer; }
            .pd-abstraction .pd-to-figure::before { content: ''; position: absolute; inset: 4px 6px; box-sizing: border-box; border: 1px solid currentColor; border-radius: 1px; }
            .pd-abstraction .pd-to-figure::after { content: ''; position: absolute; inset: 9px 8px; background: currentColor; }
            .pd-abstraction .pd-to-figure:hover { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-abstraction .pd-plates > .pd-plate > .pd-caption { padding-inline: 28px; }
            .pd-abstraction .pd-caption { margin: 14px 0 0; text-align: center; font: italic 400 13px/1.4 ${({theme:e})=>e.font}; color: color-mix(in oklch, var(--glow) 72%, var(--sheet)); }
            .pd-abstraction .pd-caption .pd-label { margin-inline-end: .8em; font-style: normal; font-size: ${({theme:e})=>e.label}; letter-spacing: .08em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 58%, var(--sheet)); }
            .pd-diagram { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 22px 28px; container-type: inline-size; box-sizing: border-box; width: auto; max-width: none; margin: ${({theme:e})=>e.space} 0; padding: 18px 20px 16px; background: var(--night); color: var(--glow); }
            .pd-diagram > .pd-plate { flex: none; container-type: normal; box-sizing: border-box; width: fit-content; max-width: 100%; margin: 0; padding: 12px 16px 10px; cursor: auto; }
            .pd-diagram :is(.pd-art, .pd-head) { font-size: clamp(6px, calc((100cqw - 32px) / (var(--columns, 62) * 0.6 + 0.6)), 12px); line-height: 1.2; }
            .pd-diagram .pd-caption { margin-block-start: 10px; }
            .pd-diagram .pd-frame { display: grid; }
            .pd-diagram .pd-frame > * { grid-area: 1 / 1; min-width: 0; }
            .pd-diagram .pd-frame > .pd-rest { visibility: hidden; }
            .pd-diagram .pd-frame > .pd-art { min-height: 10lh; }
            .pd-diagram .pd-art [role='button'], .pd-diagram .pd-opened > [role='button'], .pd-diagram .pd-count { cursor: pointer; }
            .pd-diagram :is(.pd-opened > [role='button'], .pd-count):hover { color: var(--bright); }
            .pd-diagram :is(.pd-art [role='button'], .pd-art a, .pd-opened > [role='button'], .pd-count):focus-visible { outline: 1px solid ${({theme:e})=>e.dougsTiffanyBlue}; outline-offset: 2px; }
            .pd-section:not(.pa-presentation .pa-slide) > .pd-diagram.pa-opened ~ .pd-paragraph { display: none; }
            @media (max-width: ${({theme:e})=>e.narrowWidth}) {
                .pa-presentation .pa-slide > .pd-diagram.pa-opened ~ .pd-paragraph { display: none; }
                .pd-diagram > .pd-definition .pd-composition { grid-template-columns: minmax(0, 1fr); }
            }
            .pd-diagram > .pd-definition { flex: none; box-sizing: border-box; width: 100%; padding: 14px 16px 16px; background: ${({theme:e})=>e.paper}; color: ${({theme:e})=>e.ink}; font: 400 ${({theme:e})=>e.size}/1.6 ${({theme:e})=>e.font}; text-align: start; }
            .pd-definition :is(p, div) { margin: 0; }
            .pd-definition ::highlight(pa-lit-figure) { color: ${({theme:e})=>e.ink}; text-shadow: none; background-color: color-mix(in oklch, ${({theme:e})=>e.lamplightBrass} 35%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-definition-name { display: inline-block; margin-inline-end: .7em; padding: 1px 8px 2px; border: 1px solid ${({theme:e})=>e.ink}; font: 700 13px/1.35 ${({theme:e})=>e.codeFont}; vertical-align: 1px; }
            .pd-definition .pd-definition-standing { margin-inline-end: .45em; font-style: italic; color: color-mix(in oklch, ${({theme:e})=>e.ink} 62%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-relations { display: flex; flex-wrap: wrap; gap: 6px 8px; margin-block-start: 14px; }
            .pd-definition .pd-relation { padding: 3px 12px 4px; border: 1px solid color-mix(in oklch, ${({theme:e})=>e.ink} 16%, ${({theme:e})=>e.paper}); border-radius: 999px; background: #fff; font: 400 13px/1.4 ${({theme:e})=>e.font}; letter-spacing: .04em; cursor: pointer; }
            .pd-definition .pd-term { margin-inline-end: .6em; font: 400 11px/1.4 ${({theme:e})=>e.font}; letter-spacing: .1em; text-transform: uppercase; color: color-mix(in oklch, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-relation.pd-relation-count { border-color: transparent; background: none; padding-inline: 4px; font: 400 12px/1.5 ${({theme:e})=>e.codeFont}; letter-spacing: 0; color: color-mix(in oklch, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-relation.pa-type { color: color-mix(in oklch, ${({theme:e})=>e.lamplightBrass} 80%, ${({theme:e})=>e.ink}); }
            .pd-definition .pd-relation:is(:hover, :focus-visible) { border-color: ${({theme:e})=>e.dougsTiffanyBlue}; background: color-mix(in oklch, ${({theme:e})=>e.dougsTiffanyBlue} 14%, #fff); outline: none; }
            .pd-definition .pd-composition { display: grid; grid-template-columns: 96px minmax(0, 1fr); column-gap: 20px; align-items: baseline; margin-block-start: 12px; padding-block: 5px; border-block: 1px solid color-mix(in oklch, ${({theme:e})=>e.ink} 12%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-composition + .pd-composition { margin-block-start: 0; border-block-start: 0; }
            .pd-definition .pd-composition > .pd-term { margin: 0; line-height: 22px; }
            .pd-definition .pd-composition-rows { display: grid; grid-template-columns: repeat(auto-fill, minmax(248px, 1fr)); column-gap: 28px; }
            .pd-definition .pd-composition-row { display: grid; grid-template-columns: 46px max-content minmax(0, 1fr); column-gap: 10px; align-items: baseline; font: 400 12px/22px ${({theme:e})=>e.codeFont}; cursor: pointer; }
            .pd-definition .pd-composition-member { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: color-mix(in oklch, ${({theme:e})=>e.ink} 72%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-composition-term { font: 400 10.5px/22px ${({theme:e})=>e.font}; letter-spacing: .1em; text-transform: uppercase; color: color-mix(in oklch, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
            .pd-definition .pd-composition-object, .pd-definition .pd-subclass-names { font: 400 14px/22px ${({theme:e})=>e.font}; }
            .pd-definition .pd-composition-count { font: 400 12px/22px ${({theme:e})=>e.codeFont}; color: color-mix(in oklch, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); cursor: pointer; }
            .pd-definition .pd-composition-count:is(:hover, :focus-visible) { color: ${({theme:e})=>e.ink}; outline: none; }
            .pd-definition .pd-subclass { cursor: pointer; }
            .pd-definition .pd-subclass-count { margin-inline-start: 1em; }
            .pd-definition .pd-subclass-separator { margin-inline: .5em; color: color-mix(in oklch, ${({theme:e})=>e.ink} 40%, ${({theme:e})=>e.paper}); }
            .pd-definition :is(.pd-composition-row:is(:hover, :focus-visible) .pd-composition-object, .pd-subclass:is(:hover, :focus-visible)) { text-decoration: underline 1px ${({theme:e})=>e.dougsTiffanyBlue}; text-underline-offset: 4px; }
            .pd-definition :is(.pd-composition-row, .pd-subclass):focus-visible { outline: none; }
            .pd-definition .pd-definition-references { display: flex; flex-wrap: wrap; gap: 8px; margin-block-start: 16px; }
            .pd-definition .pd-definition-reference { display: inline-flex; align-items: baseline; gap: 10px; padding: 5px 13px 6px; border: 1px solid color-mix(in oklch, ${({theme:e})=>e.ink} 16%, ${({theme:e})=>e.paper}); border-radius: 999px; background: #fff; font: 400 13px/1.4 ${({theme:e})=>e.font}; color: color-mix(in oklch, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); text-decoration: none; }
            .pd-definition .pd-definition-reference .pd-term { margin: 0; }
            .pd-definition .pd-definition-reference:hover { border-color: ${({theme:e})=>e.dougsTiffanyBlue}; background: color-mix(in oklch, ${({theme:e})=>e.dougsTiffanyBlue} 12%, #fff); }
            .pd-abstraction .pd-class-note { position: absolute; display: flex; align-items: center; height: 1lh; padding-inline-start: .5ch; }
            .pd-abstraction button.pd-canonical-interactive, .pd-abstraction button.pd-canonical-interactive:hover { color: ${({theme:e})=>e.dougsTiffanyBlue}; }
            .pd-abstraction .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 12px 0 2px; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({theme:e})=>e.dougsTiffanyBlue}; background: var(--note); font: 400 ${({theme:e})=>e.size}/1.45 ${({theme:e})=>e.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
        `}looks(){return q`
            .pd-looks { display: flex; flex-wrap: wrap; gap: 6px; }
            .pd-looks .pd-switch { padding: 3px 11px 4px; border: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 14%, ${({theme:e})=>e.paper}); border-radius: 999px; background: ${({theme:e})=>e.paper}; font: 400 ${({theme:e})=>e.label}/1.4 ${({theme:e})=>e.font}; letter-spacing: .04em; color: color-mix(in srgb, ${({theme:e})=>e.ink} 68%, ${({theme:e})=>e.paper}); cursor: pointer; }
            .pd-looks .pd-switch:hover { color: ${({theme:e})=>e.ink}; }
            .pd-looks .pd-switch[aria-pressed='true'] { border-color: ${({theme:e})=>e.dougsTiffanyBlue}; background: color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 14%, ${({theme:e})=>e.paper}); color: ${({theme:e})=>e.ink}; }
        `}wireframes(){return q`
            .pd-wireframe { display: block; margin-block: ${({theme:e})=>e.space}; padding: 14px 18px; background: var(--night); color: var(--glow); }
            .pd-wireframe-head { display: flex; align-items: center; justify-content: space-between; min-height: 22px; margin: 0 26px 12px 0; }
            .pd-wireframe-title { font: 400 ${({theme:e})=>e.label}/1 ${({theme:e})=>e.font}; letter-spacing: .08em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pd-wireframe .pd-frame { position: relative; display: block; width: min(100%, calc(290px * var(--ratio))); height: 290px; margin: 0 auto; border-radius: 8px; background: var(--dusk); box-shadow: inset 0 0 0 1px var(--bar-line), 0 18px 40px -18px rgb(0 0 0 / .6); transition: width .5s cubic-bezier(.4, 0, .2, 1); }
            .pd-wireframe .pd-region { position: absolute; box-sizing: border-box; display: flex; flex-direction: column; gap: 5px; overflow: hidden; container-type: inline-size; padding: 8px clamp(4px, 1.8%, 9px); border: 0; border-radius: 4px; font: inherit; text-align: start; cursor: pointer; transition: left .5s cubic-bezier(.4, 0, .2, 1), top .5s cubic-bezier(.4, 0, .2, 1), width .5s cubic-bezier(.4, 0, .2, 1), height .5s cubic-bezier(.4, 0, .2, 1), opacity .3s ease, box-shadow .2s ease, filter .2s ease; }
            .pd-wireframe .pd-region:hover { filter: brightness(1.06); box-shadow: 0 0 0 1px color-mix(in oklch, var(--glow) 45%, transparent); }
            .pd-wireframe .pd-region:is(.pd-chosen, .pd-lit, [data-lit]) { box-shadow: 0 0 0 2px var(--brass); }
            .pd-wireframe .pd-region.pd-covered { opacity: .12; pointer-events: none; }
            .pd-wireframe .pd-region-name { flex: none; margin-block-end: 3px; font: 400 clamp(5px, 16cqw, 10.5px)/1 ${({theme:e})=>e.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
            .pd-wireframe .pd-region-name > a { color: inherit; text-decoration: none; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a)::after { content: ''; position: absolute; inset: 0; border-radius: 4px; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a):focus-visible { outline: none; }
            .pd-wireframe :is(.pd-region-name[role='button'], .pd-region-name > a):focus-visible::after { outline: auto; outline-offset: -2px; }
            .pd-wireframe .pd-line { display: block; flex: none; width: 70%; height: 3px; border-radius: 2px; }
            .pd-wireframe .pd-line:nth-child(3n) { width: 52%; }
            .pd-wireframe .pd-line:nth-child(4n + 1) { width: 84%; }
            .pd-wireframe .pd-line:nth-child(5n + 2) { width: 61%; }
            .pd-wireframe .pd-region-navigator { background: ${({theme:e})=>e.tint}; color: color-mix(in srgb, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-navigator .pd-line { width: 58%; background: color-mix(in srgb, ${({theme:e})=>e.ink} 22%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-navigator > .pd-line:nth-child(n + 4) { margin-inline-start: 10px; }
            .pd-wireframe .pd-region-navigator > .pd-line:nth-child(5) { background: ${({theme:e})=>e.link}; }
            .pd-wireframe .pd-region-page { background: ${({theme:e})=>e.paper}; color: color-mix(in srgb, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-page .pd-line { height: 4px; background: color-mix(in srgb, ${({theme:e})=>e.ink} 18%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-page > .pd-line:nth-child(2) { width: 45%; height: 6px; margin-block-end: 4px; background: color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-page > .pd-line:nth-child(7) { width: 30%; background: ${({theme:e})=>e.link}; }
            .pd-wireframe .pd-region-illustrator { padding-block-start: 20px; background: linear-gradient(var(--dusk-top), var(--dusk-top)) top / 100% 13px no-repeat, var(--night); color: var(--glow); }
            .pd-wireframe .pd-region-illustrator .pd-line { opacity: .85; }
            .pd-wireframe .pd-plate { display: flex; flex: none; flex-direction: column; gap: 4px; padding: 6px 7px; border-radius: 3px; background: color-mix(in oklch, var(--glow) 10%, var(--night)); }
            .pd-wireframe :is(.pd-region > .pd-plate:nth-of-type(2), .pd-part > .pd-plate:first-of-type) { background: ${({theme:e})=>e.paper}; }
            .pd-wireframe :is(.pd-region > .pd-plate:nth-of-type(2), .pd-part > .pd-plate:first-of-type) .pd-line { margin-inline-start: 0; background: color-mix(in srgb, ${({theme:e})=>e.ink} 22%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 2) { background: var(--keyword); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n) { margin-inline-start: 12px; background: var(--string); }
            .pd-wireframe .pd-region-illustrator .pd-line:nth-child(3n + 1) { margin-inline-start: 12px; background: var(--name); }
            .pd-wireframe .pd-part { position: relative; display: flex; flex: none; flex-direction: column; gap: 5px; border-radius: 2px; pointer-events: none; }
            .pd-wireframe .pd-part > a { position: absolute; inset: 0; font-size: 0; pointer-events: auto; }
            .pd-wireframe .pd-part + .pd-part { margin-block-start: 2px; }
            .pd-wireframe .pd-part:is(.pd-lit, [data-lit]) { outline: 2px solid var(--brass); outline-offset: 3px; }
            .pd-wireframe .pd-part-mark { display: block; box-sizing: border-box; }
            .pd-wireframe :is(.pd-part-contents, .pd-part-sections) .pd-line:nth-child(n + 2) { margin-inline-start: 10px; }
            .pd-wireframe :is(.pd-part-contents .pd-line:nth-child(3), .pd-part-sections .pd-line:nth-child(2)) { background: ${({theme:e})=>e.link}; }
            .pd-wireframe :is(.pd-part-sections, .pd-part-annotations) { padding-block-start: 8px; border-block-start: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 16%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-part-title .pd-line { width: 45%; height: 6px; background: color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-part-figure { height: 24%; min-height: 18px; background: var(--night); }
            .pd-wireframe .pd-region-page > .pd-part:not(.pd-part-margin) { margin-inline-end: 9px; }
            .pd-wireframe .pd-part-margin { position: absolute; inset-block-start: 36px; inset-inline-end: 6px; width: 6px; gap: 4px; margin: 0; }
            .pd-wireframe .pd-part-margin .pd-part-mark { width: 6px; height: 6px; border: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); }
            .pd-wireframe .pd-part-tabs { position: absolute; inset: 0 0 auto 0; flex-direction: row; gap: 0; height: 14px; margin: 0; background: var(--dusk-top); }
            .pd-wireframe :is(.pd-part-tabs:is(.pd-lit, [data-lit]), .pd-part-tabs > a:focus-visible) { outline-offset: -2px; }
            .pd-wireframe .pd-part-tabs .pd-part-mark { width: 24%; border-block-start: 2px solid transparent; }
            .pd-wireframe .pd-part-tabs .pd-part-mark:first-child { background: var(--night); border-block-start-color: var(--brass); }
            .pd-wireframe .pd-part-illustrations { gap: 7px; }
            .pd-wireframe .pd-caption > span { grid-area: 1 / 1; }
            .pd-wireframe .pd-caption > [aria-hidden='true'] { visibility: hidden; }
            .pd-wireframe .pd-caption { display: grid; min-height: 1lh; margin: 12px auto 0; text-align: center; font: italic 13px/18px ${({theme:e})=>e.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
        `}margins(){return q`
            .pd-figure.pa-margin { position: relative; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before, :is(.pd-paragraph, .pd-figure).pa-margin::after { content: ''; position: absolute; top: 0; bottom: 0; }
            :is(.pd-paragraph, .pd-figure).pa-margin::before { right: 100%; width: 3.5rem; }
            :is(.pd-paragraph, .pd-figure).pa-margin::after { left: 100%; width: 1.5rem; }
            .pa-margin > .pd-note { display: block; box-sizing: border-box; width: 100%; margin-block: .5em 0; padding: 4px 10px; border: 1px solid ${({theme:e})=>e.dougsTiffanyBlue}; background: ${({theme:e})=>e.dougsAnnotationLightBlue}; font: 400 ${({theme:e})=>e.size}/1.45 ${({theme:e})=>e.font}; color: ${({theme:e})=>e.ink}; caret-color: ${({theme:e})=>e.ink}; white-space: pre-wrap; overflow-anchor: none; }
            .pa-margin > textarea.pd-note { scroll-margin-block: 1rem; field-sizing: content; min-height: 3lh; padding-block: 8px 10px; max-height: min(45vh, 12lh); overflow-y: auto; scrollbar-width: thin; outline: 0; resize: none; }
            .pd-title.pa-margin { display: flex; flex-wrap: wrap; align-items: baseline; }
            .pd-title.pa-margin > .pa-subtitle { order: 1; flex-basis: 100%; }
            .pd-title.pa-margin > .pd-note { order: 2; }
            :is(.pd-title, .pd-heading, .pd-paragraph).pa-margin { position: relative; }
            .pd-interactives { display: flex; color: color-mix(in srgb, ${({theme:e})=>e.ink} 74%, ${({theme:e})=>e.paper}); pointer-events: none; }
            .pd-paragraph-interactives, .pd-figure-interactives { position: absolute; inset-block-start: 1px; inset-inline-start: calc(100% + 4px); z-index: 2; flex-direction: column; align-items: center; width: 30px; }
            .pd-figure-interactives { inset-block-start: 1px; }
            .pd-title-interactives, .pd-heading-interactives { position: relative; z-index: 2; display: inline-flex; vertical-align: middle; margin-inline-start: .3em; }
            .pd-interactives > * { pointer-events: auto; opacity: 0; visibility: hidden; transition: opacity .18s ease ${({theme:e})=>e.linger}, visibility 0s linear calc(${({theme:e})=>e.linger} + .18s); }
            .pa-margin:hover > .pd-interactives > *, .pd-interactives:has(:focus-visible) > *, .pd-figure.pa-folded > .pd-interactives > :is(.pd-fold-interactive, .pd-bookmark-interactive[aria-pressed='true']), .pa-margin.pa-noted > .pd-interactives > .pd-canonical-interactive, .pd-interactives > :is(.pd-canonical-interactive, .pd-summary-interactive)[aria-pressed='true'] { opacity: 1; visibility: visible; transition: opacity .09s ease .06s, visibility 0s linear .06s; }
            .pa-page .pa-margin[data-passed]:not(:hover, .pa-folded) > .pd-interactives:not(:has(:focus-visible)) > * { transition: opacity 0s linear .06s, visibility 0s linear .06s; }
            .pd-interactives .pd-interactive { position: relative; display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 22px; height: 20px; margin: 0; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
            .pd-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: ${({theme:e})=>e.ink}; }
            .pd-interactives > .pd-summary-interactive { touch-action: none; }
            .pd-interactives > .pd-turns { display: flex; width: 30px; height: 20px; }
            .pd-interactives .pd-turns > .pd-interactive { width: 15px; }
            .pd-figure-interactives > .pd-fold-interactive { position: absolute; inset-block-start: 0; inset-inline-end: calc(100% + 4px); color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
            .pd-figure-interactives > .pd-fold-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-tip { display: none; }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip, .pd-marks) .pd-tip { display: block; position: absolute; z-index: 6; padding: 3px 8px 4px; border: 1px solid ${({theme:e})=>e.hairline}; border-radius: 3px; background: ${({theme:e})=>e.paper}; color: ${({theme:e})=>e.ink}; font: 400 12px/1.35 ${({theme:e})=>e.font}; letter-spacing: 0; text-transform: none; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
            :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline-start: calc(100% + 6px); inset-block-start: 50%; transform: translateY(-50%); }
            .pd-figure-interactives > .pd-fold-interactive > .pd-tip { inset-inline: auto calc(100% + 2px); }
            :is(.pd-title-interactives, .pd-heading-interactives, .pd-navigator-interactives, .pd-illustrator-interactives, .pd-catalogue-head, .pd-parts, .pd-marks) .pd-tip { inset-block-start: calc(100% + 6px); inset-inline-start: 50%; transform: translateX(-50%); }
            .pd-trace-chip .pd-tip { inset-block-end: calc(100% + 10px); inset-inline-start: 50%; transform: translateX(-50%); }
            :is(.pd-interactives, .pd-catalogue-head, .pd-parts, .pd-trace-chip) .pd-interactive:is(:hover, :focus-visible) > .pd-tip, .pd-mark:hover > .pd-tip, .pd-mark > a:focus-visible + .pd-tip { opacity: 1; transition-delay: .45s; }
            .pd-catalogue-entry > .pd-interactive:first-child > .pd-tip { display: block; position: absolute; z-index: 6; inset-block-start: 50%; inset-inline-start: calc(100% + 4px); transform: translateY(-50%); padding: 3px 8px 4px; border: 1px solid ${({theme:e})=>e.hairline}; border-radius: 3px; background: ${({theme:e})=>e.paper}; color: ${({theme:e})=>e.visualStudioCodeRedLight}; font: 400 12px/1.35 ${({theme:e})=>e.font}; white-space: nowrap; box-shadow: 0 8px 18px -10px rgb(0 0 0 / .4); opacity: 0; pointer-events: none; transition: opacity .1s ease; }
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
            .pa-margin > .pd-bands > span { position: absolute; background: ${({theme:e})=>e.dougsHighlighterBlue}; }
            .pd-paragraph.pa-summarized > .pd-bands { opacity: .28; }
            ::highlight(pa-trace) { text-decoration: underline dotted color-mix(in oklch, ${({theme:e})=>e.dougsTiffanyBlue} 80%, ${({theme:e})=>e.ink}) 1.5px; }
            ::highlight(pa-trace-figure) { color: #ffffff; text-shadow: 0 0 6px ${({theme:e})=>e.lamplightBrass}; }
            .pd-wireframe ::highlight(pa-trace-figure) { color: ${({theme:e})=>e.ink}; text-shadow: none; background-color: color-mix(in oklch, ${({theme:e})=>e.lamplightBrass} 35%, ${({theme:e})=>e.paper}); }
            .pa-page .pd-paragraph.pa-off-trace { opacity: .16; transition: opacity .3s ease; }
            .pd-trace-chip { position: fixed; z-index: 50; inset-block-end: 18px; inset-inline-start: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 14px; background: ${({theme:e})=>e.night}; color: ${({theme:e})=>e.tint}; font: 400 12px/1 ${({theme:e})=>e.font}; box-shadow: 0 10px 24px -12px rgb(0 0 0 / .5); }
            .pd-trace-chip > .pd-trace-name { font-weight: 400; color: ${({theme:e})=>e.dougsTiffanyBlue}; }
            .pd-trace-chip > .pd-interactive { position: relative; display: grid; place-items: center; width: 14px; height: 18px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
            .pd-trace-chip > .pd-interactive:is(:hover, :focus-visible) { color: ${({theme:e})=>e.paper}; }
            ::highlight(pa-unfocused) { color: color-mix(in srgb, ${({theme:e})=>e.ink} 40%, ${({theme:e})=>e.paper}); }
            ::highlight(pa-lit-figure) { color: #ffffff; text-shadow: 0 0 6px ${({theme:e})=>e.lamplightBrass}; }
            ::highlight(pa-lit-word) { background-color: color-mix(in oklch, ${({theme:e})=>e.lamplightBrass} 35%, ${({theme:e})=>e.paper}); }
            .pa-page .pd-paragraph.pa-margin:not(.pa-paused)::selection, .pa-page .pd-paragraph.pa-margin:not(.pa-paused) ::selection { background-color: ${({theme:e})=>e.dougsHighlighterBlue}; color: ${({theme:e})=>e.highlightedFontBlue}; }
            .pd-summary { display: none; }
            .pd-paragraph.pa-summarized { position: relative; }
            .pd-paragraph.pa-summarized { color: color-mix(in srgb, ${({theme:e})=>e.ink} 30%, ${({theme:e})=>e.paper}); }
            .pd-paragraph.pa-summarized :not(.pd-summary, .pd-summary *, .pd-note, .pd-interactives, .pd-interactives *) { color: inherit; }
            .pd-paragraph.pa-summarized > .pd-summary { position: absolute; inset: 0; z-index: 1; display: block; overflow: hidden; pointer-events: none; color: ${({theme:e})=>e.ink}; background: linear-gradient(${({theme:e})=>e.paper}, ${({theme:e})=>e.paper}) left top / 100% var(--above, 0px) no-repeat, linear-gradient(to right, ${({theme:e})=>e.paper} var(--through, 0px), transparent calc(var(--through, 0px) + 3em)) left var(--above, 0px) / 100% 1lh no-repeat; }
        `}listing(){return q`
            .pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-diagram, .pa-presentation { --night: ${({theme:e})=>e.night}; --note: ${({theme:e})=>e.dougsAnnotationBlue}; --dusk-top: oklch(0.414 0.026 219.3); --dusk: oklch(0.334 0.030 219.3); --bar-line: oklch(0.472 0.042 183.1); --glow: #d6e1e3; --dim: oklch(0.508 0.053 170.2); --brass: #d8c48e; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; --toward: 0%; }
            .pd-listing { display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); min-width: 0; margin-block: ${({theme:e})=>e.space}; background: var(--night); color: var(--glow); }
            .pd-book.pa-light-code :is(.pd-listing, .pd-code, .pd-svg, .pd-hierarchy, .pd-wireframe, .pd-note, .pd-illustrator, .pd-diagram, .pa-presentation) { --night: #f6f7f4; --note: color-mix(in oklch, var(--night) 72%, ${({theme:e})=>e.dougsTiffanyBlue}); --dusk-top: oklch(0.952 0.007 90); --dusk: #eceee8; --bar-line: oklch(0.912 0.027 90); --glow: #2b363c; --dim: oklch(0.738 0.033 88.3); --brass: #5d4a16; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; --toward: 60%; }
            .pd-book.pa-light-code .pd-listing { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({theme:e})=>e.ink} 12%, transparent); }
            .pd-listing-bar { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1px; min-width: 0; margin-block: 0; padding: 0 0 0 2px; background: linear-gradient(180deg, var(--dusk-top), var(--dusk)); border-block-end: thin solid var(--bar-line); }
            .pd-listing-bar .pd-file-tab { display: flex; align-items: center; white-space: nowrap; gap: 7px; padding: 9px 14px 8px 12px; border: 0; border-block-start: 2px solid transparent; background: none; font: 500 12px/1 ${({theme:e})=>e.codeFont}; color: color-mix(in oklch, var(--glow) 62%, var(--night)); cursor: pointer; }
            .pd-listing-bar .pd-file-tab:hover { color: var(--glow); }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] { color: var(--glow); background: var(--night); border-block-start-color: var(--brass); }
            .pd-listing-bar .pd-mark { color: #9aa4b3; font-size: 13px; letter-spacing: -1px; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] .pd-mark { color: var(--brass); }
            .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { display: flex; align-items: center; gap: 2px; padding: 0 8px 0 4px; border-inline-start: thin solid color-mix(in oklch, var(--glow) 12%, transparent); }
            .pd-listing-bar::after { content: ''; flex-basis: 100%; order: 1; }
            .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { order: 2; }
            .pd-listing-bar .pd-options { margin-inline-start: auto; }
            .pd-listing-bar .pd-switch { border: 0; background: none; padding: 5px 7px; font-family: ${({theme:e})=>e.font}; font-size: 11.9px; letter-spacing: .15em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 55%, var(--night)); cursor: pointer; white-space: nowrap; }
            .pd-listing-bar .pd-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-listing-bar .pd-modes .pd-switch { color: var(--brass); }
            .pd-listing-bar .pd-light-switch { display: inline-flex; align-items: center; gap: 6px; padding: 5px 9px; }
            .pd-listing-bar .pd-light-switch .pd-dark, .pd-listing-bar .pd-light-switch .pd-light { box-sizing: border-box; width: 10px; height: 10px; border-radius: 50%; border: 1px solid color-mix(in oklch, var(--glow) 40%, transparent); }
            .pd-listing-bar .pd-light-switch:hover :is(.pd-dark, .pd-light) { border-color: var(--glow); }
            .pd-listing-bar .pd-light-switch .pd-dark { background: ${({theme:e})=>e.night}; }
            .pd-listing-bar .pd-light-switch .pd-light { background: ${({theme:e})=>e.paper}; }
            .pd-listing-bar .pd-light-switch[aria-pressed='false'] .pd-dark, .pd-listing-bar .pd-light-switch[aria-pressed='true'] .pd-light { box-shadow: 0 0 0 2px var(--dusk), 0 0 0 3px var(--brass); }
            .pd-listing-bar .pd-modes .pd-light-switch.pd-switch[aria-pressed] { background: none; }
            .pd-listing-bar .pd-modes .pd-switch[aria-pressed='true'] { color: var(--glow); background: color-mix(in oklch, var(--glow) 10%, transparent); }
            .pd-illustrator-bar { position: relative; box-sizing: border-box; min-block-size: ${({theme:e})=>e.band}; flex-wrap: nowrap; overflow: visible; padding: 0 2px; }
            .pd-illustrator :is(.pd-plates, .pd-previews, .pd-pane, .pd-illustrations) { scrollbar-width: thin; scrollbar-color: transparent transparent; }
            .pd-illustrator :is(.pd-plates, .pd-previews, .pd-pane, .pd-illustrations):hover { scrollbar-color: color-mix(in oklch, var(--glow) 30%, transparent) transparent; }
            .pd-illustrator-bar::after { display: none; }
            .pd-illustrator-bar .pd-modes { flex: none; order: 1; margin-inline-start: auto; padding-inline-end: 0; }
            .pd-illustrator-bar.pa-margin > .pd-illustrator-interactives { flex: none; align-self: center; margin-inline: 6px 2px; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pd-illustrator-bar.pa-margin:hover > .pd-illustrator-interactives > * { opacity: 1; visibility: visible; transition: opacity .09s ease .06s, visibility 0s linear .06s; }
            .pd-illustrator-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-illustrator-bar.pa-margin > .pd-note { position: absolute; inset-block-start: 100%; inset-inline: 0; z-index: 4; width: auto; margin: 0; border: 0; border-inline-start: 2px solid ${({theme:e})=>e.dougsTiffanyBlue}; background: var(--note); color: var(--glow); caret-color: var(--glow); }
            .pd-illustrator-bar > .pd-file-tab { flex: 0 1 auto; min-width: 0; overflow: hidden; }
            .pd-illustrator-bar > .pd-file-tab[aria-pressed='true'] { flex-shrink: 0; }
            .pd-tab-name { min-width: 0; overflow-x: clip; text-overflow: ellipsis; }
            .pd-tab-count { flex: none; align-self: center; box-sizing: border-box; inline-size: 22px; block-size: 22px; margin-inline-start: 6px; padding: 0; border: 1px solid color-mix(in oklch, var(--glow) 32%, transparent); border-radius: 3px; background: none; font: 500 11px/20px ${({theme:e})=>e.codeFont}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); text-align: center; cursor: pointer; }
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
            .pd-options .pd-wrap-switch::before { content: '↵'; font: 400 15px/24px ${({theme:e})=>e.codeFont}; }
            .pd-options .pd-numbers-switch::before { content: '#'; font: 400 14px/24px ${({theme:e})=>e.codeFont}; }
            .pd-object-model > .pd-options .pd-switch::before { content: ''; position: absolute; inset: 7px 8px; border-block: 1px solid currentColor; }
            .pd-object-model > .pd-options .pd-switch::after { content: ''; position: absolute; inset-inline: 8px; inset-block-start: 11.5px; border-block-start: 1px solid currentColor; }
            .pd-viewer > .pd-options .pd-switch::before { content: ''; position: absolute; box-sizing: border-box; border: 1px solid currentColor; border-radius: 2px; }
            .pd-viewer > .pd-options .pd-phone .pd-switch::before { inset: 5px 10px; border-radius: 3px; }
            .pd-viewer > .pd-options .pd-tablet .pd-switch::before { inset: 5px 8px; }
            .pd-viewer > .pd-options .pd-desktop .pd-switch::before { inset: 7px 5px 8px; }
            .pd-listing .pd-pane { max-height: 70vh; min-width: 0; overflow: auto; scrollbar-width: thin; scrollbar-color: transparent transparent; }
            .pd-listing .pd-pane:hover { scrollbar-color: var(--dim) transparent; }
            .pd-listing .pd-pane .pd-code { margin: 0; padding: 14px 0; border: 0; font: 400 12px/20.4px ${({theme:e})=>e.codeFont}; color: var(--glow); background: transparent; box-shadow: none; white-space: normal; overflow: visible; }
            .pd-listing .pd-code-line { display: block; white-space: pre; padding-inline-end: 18px; }
            .pd-listing .pd-code-line::before { content: attr(data-line); display: inline-block; width: 44px; margin: 0; padding-inline-end: 14px; text-align: end; color: var(--dim); opacity: 1; user-select: none; }
            .pd-book.pa-unnumbered-code .pd-listing .pd-code-line::before { content: ''; width: 14px; padding: 0; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line { white-space: pre-wrap; padding-inline-start: 58px; text-indent: -58px; }
            .pd-book.pa-wrapped-code .pd-listing .pd-code-line::before { text-indent: 0; }
            .pd-code .hljs-keyword, .pd-code .hljs-built_in, .pd-code .hljs-literal { color: var(--keyword); }
            .pd-code .hljs-string, .pd-code .hljs-regexp, .pd-code .hljs-number { color: var(--string); }
            .pd-code .hljs-title, .pd-code .hljs-type, .pd-code .hljs-tag, .pd-code .hljs-name, .pd-code .hljs-attr { color: var(--name); }
            .pd-code .hljs-comment, .pd-code .hljs-meta { color: var(--comment); }
            .pd-code .hljs-titled, .pd-code .hljs-titled .hljs-linked { color: color-mix(in oklch, ${({theme:e})=>e.dougsTiffanyBlue}, var(--glow) var(--toward)); }
            .pd-code .hljs-field { color: color-mix(in oklch, color-mix(in oklch, ${({theme:e})=>e.dougsOpalescentTurquoise}, var(--dim) 40%), var(--glow) var(--toward)); }
            .pd-code .hljs-linked { color: color-mix(in oklch, ${({theme:e})=>e.dougsOpalescentSky}, var(--glow) var(--toward)); }
            .pd-code .hljs-optional { color: color-mix(in oklch, ${({theme:e})=>e.dougsOpalescentHoney}, var(--glow) var(--toward)); }
            .pd-code .hljs-sign { color: var(--dim); }
            &:has(.pd-book.pa-editing) { max-width: none; margin-inline: 0; padding: 0; }
        `}navigation(){return q`
            .pd-navigation { display: flex; justify-content: center; align-items: baseline; gap: .15em; margin-block: calc(${({theme:e})=>e.space} / 2); }
            .pd-navigation a { text-decoration: none; }
            .pd-navigation .pd-word { font-size: ${({theme:e})=>e.size}; line-height: 1; color: color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); transition: color .15s ease; }
            .pd-navigation a:hover .pd-word { color: ${({theme:e})=>e.ink}; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) { pointer-events: none; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) .pd-word { color: color-mix(in srgb, ${({theme:e})=>e.ink} 22%, ${({theme:e})=>e.paper}); }
        `}front(){return q`
            .pd-front { display: none; }
            .pd-book:has(.pa-cover.pa-open) .pd-front { display: flex; }
            .pd-book:has(.pa-cover.pa-open) .pd-running-head, .pd-book:has(.pa-cover.pa-open) .pa-cover.pa-open { display: none; }
            .pd-front { --front-width: min(calc((100vh - 7 * ${({theme:e})=>e.space}) * 2 / 3), calc(min(${({theme:e})=>e.measure}, 100vw) - 2 * ${({theme:e})=>e.space})); position: relative; box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * ${({theme:e})=>e.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 50%, ${({theme:e})=>e.paper}); box-shadow: inset 0 0 0 .375em ${({theme:e})=>e.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, ${({theme:e})=>e.ink} 35%, ${({theme:e})=>e.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: ${({theme:e})=>e.paper}; }
            .pd-front::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 1.25em; background: linear-gradient(to right, color-mix(in srgb, ${({theme:e})=>e.ink} 22%, transparent), color-mix(in srgb, ${({theme:e})=>e.ink} 5%, transparent) 55%, transparent); z-index: 1; pointer-events: none; }
            .pd-front > a, .pd-front .pd-word { display: block; }
            .pd-front .pa-reference { color: inherit; text-decoration: none; }
            .pd-front .pd-board { position: absolute; inset: 0; z-index: 0; cursor: default; }
            .pd-front > :not(.pd-board) { position: relative; z-index: 1; pointer-events: none; }
            .pd-front .pa-reference { pointer-events: auto; cursor: pointer; }
            .pd-front a { transition: color .18s ease; }
            .pd-front a:hover { color: ${({theme:e})=>e.hofstadtersBlack}; }
            .pd-front-name { font-size: 2.4em; line-height: 1.1; font-weight: normal; margin-block: .15em .33em; }
            .pd-front-name::after { content: ''; display: block; width: 1.45em; border-top: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 50%, ${({theme:e})=>e.paper}); margin: .375em auto 0; }
            .pd-front-author { font-size: 1.15em; letter-spacing: .04em; }
            .pd-front-tagline { font-style: italic; opacity: .75; margin-top: 1.15em; font-size: .95em; text-wrap: balance; }
            .pd-front > :last-child { margin-top: auto; }
            .pd-front-imprint { font-size: .74em; letter-spacing: .15em; text-transform: uppercase; opacity: .65; margin-top: .47em; }
            .pd-front .pd-front-imprint .pd-word { display: inline; }
            .pd-front-imprint .pd-label { margin-inline-end: .25em; font-size: inherit; font-style: italic; letter-spacing: .02em; text-transform: none; opacity: .8; }
        `}page(){return q`
            font-family: ${({theme:e})=>e.font};
            font-size: ${({theme:e})=>e.size};
            line-height: ${({theme:e})=>e.leading};
            color: ${({theme:e})=>e.ink};
            background: ${({theme:e})=>e.paper};
            max-width: ${({theme:e})=>e.measure};
            margin-inline: auto;
            padding: ${({theme:e})=>e.space};
        `}levels(){return q`
            .pd-book { margin-block: calc(2 * ${({theme:e})=>e.space}) ${({theme:e})=>e.space}; counter-reset: chapter equation; }
            .pd-chapter { margin-block: ${({theme:e})=>e.space}; scroll-margin-block-start: ${({theme:e})=>e.space}; }
            .pa-page.pa-open { margin-block-start: calc(${({theme:e})=>e.space} / 2); }
            .pa-page:focus { outline: none; }
            .pd-section { margin-block: ${({theme:e})=>e.space}; }
            .pd-paragraph { margin-block: calc(.8 * ${({theme:e})=>e.size}); }
            .pa-item { margin-block: calc(${({theme:e})=>e.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * ${({theme:e})=>e.size}); font-weight: normal; margin-block-end: ${({theme:e})=>e.space}; }
            .pd-title .pa-subtitle { display: block; font-size: ${({theme:e})=>e.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(${({theme:e})=>e.space} / 3); color: color-mix(in srgb, ${({theme:e})=>e.slate} 82%, ${({theme:e})=>e.paper}); }
            .pd-heading { font-weight: normal; font-size: calc(1.15 * ${({theme:e})=>e.size}); margin-block: ${({theme:e})=>e.space} 0; color: ${({theme:e})=>e.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)):not(:has(> .pa-reference:not(.pa-self-reference))) { display: none; }
            .pd-presentations, .pa-presentation > :is(.pd-presentation-bar, .pd-veil) { display: none; }
            .pa-presentation .pa-slide { background: linear-gradient(var(--night), var(--night)) top / 100% 37px no-repeat; }
            .pa-presentation .pa-slide > .pa-self-reference { position: relative; z-index: 1; display: block; width: fit-content; max-width: 55%; padding: 14px 18px 0; }
            .pa-presentation .pa-slide .pd-heading { min-height: 22px; margin: 0; font: 400 ${({theme:e})=>e.label}/22px ${({theme:e})=>e.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pa-presentation .pa-slide > .pd-figure { margin-block-start: 0; }
            .pa-presentation .pa-slide > .pd-wireframe { margin-block-start: -36px; }
            .pa-presentation .pd-wireframe-title { visibility: hidden; }
            .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives { color: color-mix(in oklch, var(--glow) 70%, var(--night)); }
            .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives .pd-interactive:is(:hover, :focus-visible, :active) { color: var(--glow); }
            .pd-book:not(.pa-light-code) .pa-presentation .pa-slide > .pa-self-reference .pd-heading-interactives .pd-interactive { --share: 45%; --depth: .84; }
            @media not all and (max-width: ${({theme:e})=>e.narrowWidth}) {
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
                .pa-presentation > .pd-veil { grid-area: 1 / 1; z-index: 2; display: block; opacity: 0; pointer-events: none; background: color-mix(in srgb, ${({theme:e})=>e.paper} 60%, transparent); }
                .pa-presentation > .pd-veil.pa-turning { opacity: 1; transition: opacity .12s ease-out; }
                .pa-presentation .pd-heading { scroll-margin-block-start: 100vh; }
                .pa-presentation .pa-slide > .pd-figure { scroll-margin-block-start: 50vh; }
                .pa-presentation .pa-slide > .pd-figure:not(.pa-folded) { box-sizing: border-box; min-height: calc(${({theme:e})=>e.depth} - 36px); }
                .pa-presentation .pa-slide > .pd-wireframe:not(.pa-folded) { min-height: ${({theme:e})=>e.depth}; }
                @container presentation (max-width: 540px) {
                    .pa-presentation .pa-slide > .pd-figure:not(.pa-folded) { min-height: calc(${({theme:e})=>e.depth} - 18px); }
                    .pa-presentation .pa-slide > .pd-wireframe:not(.pa-folded) { min-height: calc(${({theme:e})=>e.depth} + 18px); }
                }
                .pa-presentation .pa-slide > .pd-diagram:not(.pa-folded) { align-content: center; }
                .pa-presentation .pa-slide > .pd-diagram .pd-art { min-height: 10lh; }
                .pa-presentation .pa-slide:has(> .pd-diagram) { padding-block-end: ${({theme:e})=>e.space}; }
                .pa-presentation .pd-heading:not(.pa-slide *) { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
                .pa-presentation .pa-slide > .pd-diagram.pa-opened ~ .pd-paragraph { visibility: hidden; }
                .pa-presentation .pa-slide > .pd-diagram.pa-opened { position: relative; }
                .pa-presentation .pa-slide > .pd-diagram > .pd-definition { position: absolute; inset-block-start: 100%; inset-inline: 0; width: auto; padding: ${({theme:e})=>e.space} 0 0; }
                .pd-presentations { position: absolute; inset-block-start: 0; inset-inline-end: 0; display: flex; align-items: center; gap: 16px; height: calc(1.5 * ${({theme:e})=>e.size} * ${({theme:e})=>e.leading}); font: 400 ${({theme:e})=>e.label}/1 ${({theme:e})=>e.font}; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
                .pa-presented .pd-presentations a { color: color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); text-decoration: none; }
                .pa-presented .pd-presentations :is(a:hover, .pa-here > a) { color: ${({theme:e})=>e.ink}; }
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
        `}labels(){return q`
            .pd-label {
                font-size: ${({theme:e})=>e.label};
                font-weight: normal;
                letter-spacing: 0.15em;
                text-transform: uppercase;
                opacity: 0.6;
            }
        `}links(){return q`
            :is(a[href], button, [role='button']):not(.pd-interactive):active, .pd-interactive:not(.pd-summary-interactive):active > :not(.pd-tip) { opacity: .6; transition: none; }
            a.pa-reference { color: inherit; text-decoration-line: underline; text-decoration-thickness: 1px; text-underline-offset: 0.15em; text-decoration-color: transparent; transition: text-decoration-color 0.6s ease ${({theme:e})=>e.linger}; }
            a.pa-reference:hover { text-decoration-color: currentColor; transition: none; }
            a.pa-reference:has(> .pa-silent) { cursor: text; text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-quiet), .pa-table-of-contents a.pa-reference, .pd-navigation a.pa-reference { text-decoration-color: transparent; }
            .pa-table-of-contents a.pa-reference:hover { text-decoration-color: currentColor; }
            a.pa-reference:has(> .pa-marked) { color: ${({theme:e})=>e.pencilGrey}; text-decoration-color: transparent; }
            a.pa-reference:has(> .pa-marked):hover { text-decoration-color: currentColor; }
            a.pa-reference:has(> .pa-cited) { color: ${({theme:e})=>e.pencilGrey}; text-decoration-color: currentColor; }
            .pa-self-reference { color: inherit; text-decoration: none; }
            .pd-heading.pa-self-reference { color: ${({theme:e})=>e.slate}; }
            a.pa-self-reference:has(> .pd-heading) { cursor: default; text-decoration-color: transparent; }
            .pa-referent { scroll-margin-block-start: ${({theme:e})=>e.space}; }
            .pd-title.pa-referent { scroll-margin-block-start: 100vh; }
            .pa-content { color: inherit; }
        `}apparatus(){return q`
            .pd-running-head {
                font-size: ${({theme:e})=>e.label};
                letter-spacing: 0.08em;
                text-transform: uppercase;
                display: flex;
                align-items: baseline;
                margin-block: 0 calc(${({theme:e})=>e.space} / 2);
                padding-block-end: calc(${({theme:e})=>e.space} / 4);
                border-block-end: 1px solid ${({theme:e})=>e.hairline};
            }
            .pd-running-head a, .pd-running-head .pa-reference { text-decoration: none; color: color-mix(in srgb, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); }
            .pd-running-head a:hover, .pd-running-head a:hover .pa-reference { color: ${({theme:e})=>e.ink}; }
            .pd-running-head .pd-canonical-interactive { margin-inline-start: 0.6em; }
            .pd-running-head .pd-turns { display: inline-flex; align-items: baseline; gap: .6em; margin-inline-start: auto; }
            .pd-running-head .pd-turns .pd-label { font-size: inherit; letter-spacing: inherit; opacity: 1; color: color-mix(in srgb, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); }
            .pd-running-head .pd-navigation { margin-block: 0; }
            .pd-running-head .pd-book-title[data-to="cover"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="table"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="cover"] { display: inline; }
        `}figures(){return q`
            .pd-figure { max-width: 100%; }
            .pd-image img { display: block; max-width: 100%; height: auto; outline: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 16%, ${({theme:e})=>e.paper}); }
            .pd-code-line::before { content: attr(data-line); display: inline-block; width: 3ch; margin-inline-end: 1.5ch; text-align: end; opacity: 0.4; user-select: none; }
            .pd-image img { display: block; max-width: 100%; height: auto; margin-block: ${({theme:e})=>e.space}; }
            .pd-svg { display: block; margin-block: ${({theme:e})=>e.space}; padding: ${({theme:e})=>e.space}; background: var(--night); color: var(--glow); }
            .pd-svg svg { display: block; max-width: 100%; height: auto; margin: 0 auto; }
            .pd-document object { display: block; width: 100%; aspect-ratio: 1 / 1.4142; margin-block: ${({theme:e})=>e.space}; }
            .pd-math, .pd-date { white-space: nowrap; }
            .pd-equation { position: relative; counter-increment: equation; }
            .pd-equation::after { content: '(' counter(equation) ')'; position: absolute; inset-inline-end: 0; top: 50%; transform: translateY(-50%); }
        `}insets(){return q`
            .pd-code { margin-block: ${({theme:e})=>e.space}; padding: calc(0.9 * ${({theme:e})=>e.space}) ${({theme:e})=>e.space}; border: 0; background: var(--night); color: var(--glow); font: 400 12px/20.4px ${({theme:e})=>e.codeFont}; white-space: pre; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
            .pd-code.pa-margin { overflow: visible; }
            .pd-code.pa-margin > code { display: block; overflow-x: auto; scrollbar-width: thin; scrollbar-color: var(--dim) transparent; }
            .pa-light-code .pd-code { box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({theme:e})=>e.ink} 12%, transparent); }
        `}};o(Aa,"$Theme");let Pn=Aa;const Wd=l(Pn),Ia=class Ia extends Pn{parts(){return[...super.parts(),this.viewer(),this.hierarchy()]}viewer(){return q`
            .pd-viewer { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; --frame: color-mix(in oklch, var(--night) 84%, var(--glow)); --frame-line: color-mix(in oklch, var(--glow) 55%, transparent); }
            .pd-design.pa-tablet-device .pd-viewer, .pd-viewer .pd-preview.pd-tablet { --width: 820; --height: 1180; --bezel: 26; --chin: 26; --radius: 46; --screen-radius: 18; --base: 0; --overhang: 0; }
            .pd-design.pa-phone-device .pd-viewer, .pd-viewer .pd-preview.pd-phone { --width: 390; --height: 844; --bezel: 16; --chin: 16; --radius: 58; --screen-radius: 44; --base: 0; --overhang: 0; }
            .pd-viewer .pd-preview.pd-screen-preview { --width: 398; --height: 224; --bezel: 12; --chin: 12; --radius: 10; --screen-radius: 2; --base: 26; --overhang: 0; }
            .pd-viewer .pd-preview.pd-desktop { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; }
            .pd-viewer .pd-stage, .pd-viewer .pd-preview { --drawn-width: calc(var(--width) + 2 * var(--bezel) + 2 * var(--overhang)); --drawn-height: calc(var(--height) + var(--bezel) + var(--chin) + var(--base)); }
            .pd-viewer .pd-stage { --s: min(tan(atan2(calc(100cqw - 4 * ${({theme:e})=>e.space}), calc(var(--drawn-width) * 1px))), tan(atan2(calc(100cqh - 4 * ${({theme:e})=>e.space}), calc(var(--drawn-height) * 1px)))); container-type: size; position: relative; overflow: hidden; min-height: 0; }
            .pd-book:not(.pa-editing) .pd-viewer .pd-stage { height: 70vh; }
            .pd-viewer:has(> .pd-stage) > .pd-options { position: relative; z-index: 2; box-sizing: border-box; block-size: 0; min-height: 0; padding-block: 0; align-items: flex-start; overflow: visible; }
            .pd-viewer:has(> .pd-stage) > .pd-options > * { translate: 0 8px; }
            .pd-viewer .pd-previews { --k: min(0.42, tan(atan2(calc(100cqw - 64px), 1692px))); --s: var(--k); grid-row: 1 / -1; container-type: inline-size; display: flex; flex-direction: column; align-items: center; gap: 26px; overflow: auto; min-height: 0; padding: 28px 0 40px; }
            .pd-viewer .pd-previews > .pd-screens { display: flex; flex-direction: column; align-items: center; gap: 26px; }
            .pd-viewer .pd-screen-preview .pd-lens { display: none; }
            .pd-viewer .pd-screen-preview .pd-base { border-radius: 0; background: linear-gradient(var(--frame-line), var(--frame-line)) bottom / 150px 5px no-repeat, linear-gradient(var(--frame), var(--frame)) top / 46px 100% no-repeat; outline: 0; }
            .pd-viewer .pd-screen-preview .pd-base::before { content: none; }
            .pd-viewer .pd-preview { display: flex; flex-direction: column; align-items: center; gap: 10px; }
            .pd-viewer .pd-caption { font: 400 11px/1 ${({theme:e})=>e.font}; letter-spacing: .16em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 62%, transparent); }
            .pd-viewer .pd-preview:hover .pd-caption { color: var(--glow); }
            .pd-viewer .pd-caption button.pd-canonical-interactive { margin-inline-start: 10px; vertical-align: -1px; color: ${({theme:e})=>e.dougsTiffanyBlue}; }
            .pd-viewer .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 10px 0 0; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({theme:e})=>e.dougsTiffanyBlue}; background: var(--note); font: 400 ${({theme:e})=>e.size}/1.45 ${({theme:e})=>e.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
            .pd-viewer .pd-frame { position: relative; flex: none; width: calc(var(--drawn-width) * var(--k) * 1px); height: calc(var(--drawn-height) * var(--k) * 1px); }
            .pd-viewer .pd-device { display: flex; flex-direction: column; align-items: center; width: calc(var(--drawn-width) * 1px); height: calc(var(--drawn-height) * 1px); }
            .pd-viewer .pd-preview .pd-device { position: absolute; inset-block-start: 0; inset-inline-start: 0; transform: scale(var(--k)); transform-origin: 0 0; }
            .pd-viewer .pd-stage .pd-device { position: absolute; inset-inline-start: 50cqw; inset-block-start: 50cqh; transform: translate(-50%, -50%) scale(var(--s)); }
            .pd-viewer .pd-body { position: relative; flex: none; width: calc((var(--width) + 2 * var(--bezel)) * 1px); height: calc((var(--height) + var(--bezel) + var(--chin)) * 1px); border-radius: calc(var(--radius) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen { position: absolute; inset-block-start: calc(var(--bezel) * 1px); inset-inline-start: calc(var(--bezel) * 1px); overflow: hidden; width: calc(var(--width) * 1px); height: calc(var(--height) * 1px); border-radius: calc(var(--screen-radius) * 1px); background: #ffffff; outline: calc(1px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen iframe, .pd-viewer .pd-screen img { display: block; width: 100%; height: 100%; border: 0; background: #ffffff; object-fit: cover; }
            .pd-viewer .pd-preview iframe { pointer-events: none; }
            .pd-viewer .pd-open { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
            .pd-viewer .pd-open:hover { background: color-mix(in srgb, ${({theme:e})=>e.night} 7%, transparent); }
            .pd-viewer .pd-open:active { opacity: 1; background: color-mix(in srgb, ${({theme:e})=>e.night} 16%, transparent); }
            .pd-viewer .pd-preview:hover .pd-body { outline-color: ${({theme:e})=>e.dougsTiffanyBlue}; }
            .pd-viewer .pd-island { display: none; position: absolute; inset-block-start: calc((var(--bezel) + 11) * 1px); inset-inline-start: 50%; width: 110px; height: 32px; margin-inline-start: -55px; border-radius: 16px; background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-lens { position: absolute; inset-block-start: calc(var(--bezel) * 0.5px - 4px); inset-inline-start: 50%; width: 8px; height: 8px; margin-inline-start: -4px; border-radius: 50%; outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base { position: relative; flex: none; width: 100%; height: calc(var(--base) * 1px); border-radius: 0 0 calc(var(--base) * 2px) calc(var(--base) * 2px) / 0 0 calc(var(--base) * 1px) calc(var(--base) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 50%; width: 220px; height: 40%; margin-inline-start: -110px; border-radius: 0 0 10px 10px; background: color-mix(in oklch, var(--glow) 20%, transparent); }
            .pd-design.pa-phone-device .pd-stage .pd-island, .pd-viewer .pd-preview.pd-phone .pd-island { display: block; }
            .pd-design.pa-phone-device .pd-stage .pd-lens, .pd-viewer .pd-preview.pd-phone .pd-lens { display: none; }
            .pd-design.pa-phone-device .pd-stage .pd-base, .pd-design.pa-tablet-device .pd-stage .pd-base, .pd-viewer .pd-preview.pd-phone .pd-base, .pd-viewer .pd-preview.pd-tablet .pd-base { display: none; }
            .pd-preview-figure { container-type: inline-size; display: flex; flex-direction: column; align-items: center; margin-block: ${({theme:e})=>e.space}; padding: 4px 18px 14px; background: var(--night); color: var(--glow); }
            .pd-preview-figure > .pd-preview { --k: min(tan(atan2(290px, calc(var(--drawn-height) * 1px))), tan(atan2(calc(100cqw - 20px), calc(var(--drawn-width) * 1px)))); --s: var(--k); }
            .pd-preview-figure > .pd-caption { margin: 12px auto 0; text-align: center; text-transform: none; letter-spacing: normal; font: italic 13px/18px ${({theme:e})=>e.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
            .pd-figure.pd-preview-figure.pa-folded > .pd-caption { display: block; margin: 0; line-height: 26px; }
            @media not all and (max-width: ${({theme:e})=>e.narrowWidth}) {
                .pa-presentation .pa-slide:not(.pa-open) > .pd-preview-figure iframe { display: none; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure { margin-block-start: -36px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: ${({theme:e})=>e.depth}; padding-block-start: 40px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure.pa-folded > .pd-caption { visibility: hidden; }
                @container presentation (max-width: 540px) {
                    .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: calc(${({theme:e})=>e.depth} + 18px); }
                }
            }
            .pd-design.pa-design-alone .pd-viewer .pd-stage { container-type: normal; }
            .pd-design.pa-design-alone .pd-viewer .pd-device { position: static; transform: none; }
            .pd-design.pa-design-alone .pd-viewer .pd-screen iframe, .pd-design.pa-design-alone .pd-viewer .pd-screen img { position: fixed; inset: 0; z-index: 50; width: 100vw; height: 100vh; }
        `}hierarchy(){return q`
            .pd-hierarchy { --card-ink: var(--glow); --card-dim: var(--dim); --card-rule: color-mix(in oklch, var(--glow) 18%, transparent); --card-new: var(--string); --card-said: var(--name); --card-note: var(--note); display: block; padding: 10px 14px 12px 6px; background: var(--night); margin-block: ${({theme:e})=>e.space}; font: 400 12.5px/20px ${({theme:e})=>e.codeFont}; color: var(--card-ink); }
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
            .pd-hierarchy .pd-class[aria-pressed='true'] { background: color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 24%, transparent); }
            .pd-hierarchy .pd-base { color: color-mix(in oklch, var(--card-said) 70%, var(--night)); white-space: nowrap; }
            .pd-hierarchy .pd-remark { color: var(--card-dim); white-space: nowrap; }
            .pd-hierarchy .pd-remark { font: italic 400 12px/1 ${({theme:e})=>e.font}; }
            .pd-hierarchy .pd-card.pd-planned > .pd-card-head .pd-class { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-card.pd-struck > .pd-card-head .pd-class { text-decoration: line-through; color: var(--card-dim); }
            .pd-hierarchy .pd-members { display: none; margin: 0 0 4px 18px; padding: 2px 0 2px 10px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-shown > .pd-members, .pd-book.pa-detailed .pd-hierarchy .pd-members { display: block; }
            .pd-hierarchy .pd-member { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11.5px; line-height: 18px; }
            .pd-hierarchy .pd-member.pd-protected { color: var(--card-dim); }
            .pd-hierarchy .pd-member.pd-planned { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-says { display: block; font: italic 12px/18px ${({theme:e})=>e.font}; color: var(--card-said); }
            .pd-hierarchy .pd-children { margin-inline-start: 7px; padding-inline-start: 11px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-folded > .pd-children { display: none; }
            .pd-hierarchy .pd-canonical-interactive { flex: none; margin-inline-start: 4px; color: ${({theme:e})=>e.dougsTiffanyBlue}; opacity: 0; transition: opacity .15s ease; }
            .pd-hierarchy .pd-card-head:hover > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive:focus-visible, .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive, .pd-hierarchy .pd-canonical-interactive[aria-pressed='true'] { opacity: 1; }
            .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-canonical-interactive { color: ${({theme:e})=>e.dougsTiffanyBlue}; }
            .pd-hierarchy .pd-note { display: block; box-sizing: border-box; width: calc(100% - 18px); margin: 2px 0 6px 18px; padding: 4px 10px; border: 0; border-inline-start: 2px solid ${({theme:e})=>e.dougsTiffanyBlue}; background: var(--card-note); font: 400 ${({theme:e})=>e.size}/1.45 ${({theme:e})=>e.font}; color: var(--card-ink); white-space: pre-wrap; }
            .pd-hierarchy textarea.pd-note { field-sizing: content; min-height: 3lh; overflow: hidden; outline: 0; resize: none; }
        `}};o(Ia,"$DesignTheme");let yt=Ia;const Fd=l(yt);var Ed=Object.defineProperty,Ld=Object.getOwnPropertyDescriptor,jd=o((p,e,n,t)=>{for(var a=Ld(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&Ed(e,n,a),a},"__decorateClass$b");const Ta=class Ta extends fa{constructor(){super(...arguments),this.specification=new Bn}get entries(){const e=this.parent;return e instanceof P?e.text.find(L).flatMap(n=>n.annotations.expressed(je)??[]):[]}get names(){return this.entries.filter(({name:e})=>!e.includes("."))}get resources(){return this.entries.filter(({name:e})=>e.includes("."))}};o(Ta,"$Index");let Nn=Ta;const Sa=class Sa extends H{$linksEachWord(e){T(e instanceof P&&e.text.find(L).every(n=>n.annotations.expressed(je)!==void 0),"each word of an index is a link to the chapter that defines it, and one of these is not")}};o(Sa,"IndexSpecification");let Bn=Sa;jd([S("each word of an index is a link to the chapter that defines it")],Bn.prototype,"$linksEachWord");const Fe=l(Nn),Da=class Da extends $n{constructor(){super(...arguments),this.style=ve.nav.withConfig({componentId:"contents-style"})`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(${({theme:e})=>e.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; margin-block: 0 calc(${({theme:e})=>e.space} / 4); }
        .pa-table-of-contents .pd-section > :not(:first-child) { margin-inline-start: ${({theme:e})=>e.space}; }
        .pa-table-of-contents a.pa-reference { color: ${({theme:e})=>e.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: ${({theme:e})=>e.ink}; }
    `}get chapters(){if(this._chapters!==void 0)return this._chapters;const{cover:e,synopsis:n,table:t,text:a}=this.book??{},s=a?.find(z)??[],r=new Map(s.map(u=>[u.mention?.identifier,u])),c=o(u=>u.is(fa)?[]:[...u.annotations.find(Ro).flatMap(({identifier:m})=>r.get(m)??[]),...u.text.find(we).flatMap(c)],"named"),h=t?.text.find(A).flatMap(c)??[];return this._chapters=[...new Set([e,n,t,...h,...s])].filter(u=>u!==void 0)}get index(){const e=o(a=>[...a.text.find(P).flatMap(s=>s.annotations.find(Nn)),...a.text.find(A).flatMap(e)],"within"),n=this.book?.table?.text.find(A).flatMap(e)??[],t=new Map(this.book?.text.find(z).map(a=>[a.mention?.identifier,a]));return new Map(n.flatMap(({names:a})=>a).flatMap(({name:a,identifier:s})=>{const r=t.get(s);return r===void 0?[]:[[a,r]]}))}};o(Da,"$TableOfContents");let sn=Da;const _d=l(sn);var qd=Object.defineProperty,zd=Object.getOwnPropertyDescriptor,Hd=o((p,e,n,t)=>{for(var a=zd(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&qd(e,n,a),a},"__decorateClass$a");const Pa=class Pa extends P{$Define(){super.$Define(),this.classes.add(this,"pd-navigation")}$Bound(){const e=this.chapter,n=this.book;e!==void 0&&n!==void 0&&[...this.text].length===0&&this.text.add(this,...Lo(e,n)),super.$Bound()}};o(Pa,"$Navigation");let xt=Pa;function Lo(p,e){const n=l(F),t=o((a,s,r)=>{const c=l(a===p?xd:Ce);return d(n,{children:[i(c,{children:a.mention?.identifier}),s]},r)},"turn");if(p.is($n)){const a=l(Ce);return[d(n,{children:[i(a,{children:e.means?.identifier}),"◁"]},"book"),t(p,"☐","table"),t(p.next,"▷","next")]}return[t(p.previous,"◁","previous"),t(e.table??p,"☐","table"),t(p.next,"▷","next")]}o(Lo,"turns");const Na=class Na extends le{constructor(){super(...arguments),this.specification=new Rn,this.style=ve.div.withConfig({componentId:"navigation-style"})`
        &:not(:has(.pa-page.pa-open)) { display: none; }
        & > .pd-chapter.pa-page.pa-open { margin-block-start: 0; }
    `}get layer(){if(this._layer!==void 0)return this._layer;const e=this.style,[n]=[...this.text],t=l(n);return this._layer=({className:a,children:s})=>d(e,{className:a,children:[s,i(t,{})]})}defines(e){e.classes.add(this,"pa-navigated"),e.containers.add(this,this.layer)}erase(e){e.containers.revert(this),e.classes.revert(this)}$Define(){super.$Define();const e=l(Jd);this.text.add(this,i(e,{}))}};o(Na,"$Navigated");let Ot=Na;const Ba=class Ba extends H{$isOnAChapter(e){T(e instanceof z,"navigated is an annotation on a chapter, and this is not one")}};o(Ba,"NavigatedSpecification");let Rn=Ba;Hd([S("navigated is an annotation on a chapter")],Rn.prototype,"$isOnAChapter");const jo=l(xt),Kd=l(Ot),Jd=jo;var Vd=Object.defineProperty,Ud=Object.getOwnPropertyDescriptor,_o=o((p,e,n,t)=>{for(var a=Ud(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&Vd(e,n,a),a},"__decorateClass$9");const bt=o(p=>`${p?.book?.title?.name??""} / ${p?.title?.name??""}`,"chapterPlace"),ct=class ct extends z{get numbered(){return[...this.classes].includes("pd-canonical")}get index(){return(this.book?.text.find(ct).filter(n=>n.numbered)??[]).indexOf(this)+1}get next(){return this.turn(1)}get previous(){return this.turn(-1)}container(e){const n={"--index":this.index};return super.container({style:n,...e})}turn(e){const n=this.book?.table?.annotations.expressed(sn)?.chapters??this.book?.text.find(z)??[],t=n.indexOf(this);return t===-1?this:n[t+e]??this}$Bound(){if(!this.is(mt)){const e=l(Kd);this.annotations.add(this,i(e,{})),this.annotations.define()}super.$Bound()}};o(ct,"$Chapter");let G=ct;const Ra=class Ra extends j{constructor(){super(...arguments),this.specification=new rn,this.span=ve.span.withConfig({componentId:"subtitle-style"}).attrs({className:"pa-subtitle"})``}get line(){return J.copy(this.text).trim()}note(){const e=this.span;return i(e,{children:this.line})}defines(e){e.classes.add(this,"pa-subtitled")}erase(e){e.classes.revert(this)}};o(Ra,"$Subtitle");let Mn=Ra;const Ma=class Ma extends H{$isOnATitle(e){T(e instanceof be,"a subtitle is an annotation on a title, and this is not one")}$hasItsLine(e){T(e.annotations.find(Mn).every(n=>n.line!==""),"a subtitle has its line, and this one is empty")}};o(Ma,"SubtitleSpecification");let rn=Ma;_o([S("a subtitle is an annotation on a title")],rn.prototype,"$isOnATitle");_o([S("a subtitle has its line")],rn.prototype,"$hasItsLine");const ne=l(G),$e=l(Mn);var Gd=Object.defineProperty,Yd=Object.getOwnPropertyDescriptor,wa=o((p,e,n,t)=>{for(var a=Yd(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&Gd(e,n,a),a},"__decorateClass$8");const Wa=class Wa extends j{defines(e){for(const n of e.annotations.after(this))n instanceof ba&&e.annotations.express(n,!1)}};o(Wa,"$Anonymous");let Ct=Wa;const Fa=class Fa extends L{constructor(){super(...arguments),this.$folder=void 0}get open(){const e=this.$folder;return e===void 0?!1:e.$shut===void 0?e.standing:!e.$shut}container(e){return super.container({role:"button",tabIndex:0,"aria-expanded":this.open,onClick:o(n=>this.press(n),"onClick"),onKeyDown:o(n=>this.key(n),"onKeyDown"),...e})}press(e){e.preventDefault(),this.$folder!==void 0&&(this.$folder.$shut=this.open)}key(e){(e.key==="Enter"||e.key===" ")&&this.press(e)}$Define(){super.$Define(),this.classes.add(this,"pd-toggle")}};o(Fa,"$Toggle");let At=Fa;const pt=class pt extends Me{constructor(){super(...arguments),this.$shut=void 0}get standing(){const e=this.parent;if(!(e instanceof A))return!1;const n=this.book?.bookmark,t=n?.annotations.expressed(Ae)?.name??"";if(t!=="")return t===this.name||e.text.find(A).some(c=>c.text.find(pt)[0]?.name===t);const a=n?.mention?.identifier??"",s=o(c=>c.text.find(P).some(h=>h.annotations.expressed(je)?.identifier===a)||c.text.find(A).some(s),"lists"),r=this.chapter?.text.find(A)??[];return a!==""&&r.some(s)?s(e):r[0]===e}container(e){return super.container({onClick:o(n=>this.press(n),"onClick"),...e})}write(){const e=this._toggle??=l(nc);return d(D,{children:[i(e,{folder:this}),super.write()]})}press(e){e.defaultPrevented||(this.$shut=void 0)}$Define(){super.$Define(),this.classes.add(this,"pd-fold");const e=l(ec);this.annotations.add(this,i(e,{}))}};o(pt,"$Fold");let Oe=pt;const Ea=class Ea extends le{constructor(){super(...arguments),this.specification=new _e}defines(e){super.defines(e),e.classes.add(this,"pa-part-cover"),e.classes.remove(this,"pd-canonical")}erase(e){super.erase(e),e.classes.revert(this)}};o(Ea,"$PartCover");let Wn=Ea;const La=class La extends H{$isOnAChapter(e){T(e instanceof z,"a part cover is an annotation on a chapter, and this is not one")}$namesItsPart(e){T(e.annotations.expressed(Ae)!==void 0,"a part cover names the part it covers, and this one carries no part")}$isTitledAsItsPart(e){if(!(e instanceof z))return;const n=e.annotations.expressed(Ae)?.name;T(e.canonical?.name===n,`a part cover is titled as its part is named, and this one is titled "${e.canonical?.name}" of the part "${n}"`)}};o(La,"PartCoverSpecification");let _e=La;wa([S("a part cover is an annotation on a chapter")],_e.prototype,"$isOnAChapter");wa([S("a part cover names the part it covers")],_e.prototype,"$namesItsPart");wa([S("a part cover is titled as its part is named")],_e.prototype,"$isTitledAsItsPart");const Zd=l(Ct),qo=l(At),Xd=l(Oe),Qd=l(Wn),ec=Zd,nc=qo,ja=class ja extends L{get name(){return J.copy(this.text).trim()}write(){return this.name}$Define(){super.$Define(),this.classes.add(this,"pd-signature")}};o(ja,"$Signature");let It=ja;const tc=l(It),ic=tc,mo=Mo.reference("[Public Identity](/inexplicable-phenomena/public-identity/)"),ac=o(p=>{if(p===void 0||mo===void 0||p.means?.identifier!==mo.identifier)return;const e=l(ic);return i(e,{children:p.name})},"signatureOf");var sc=Object.defineProperty,rc=Object.getOwnPropertyDescriptor,oc=o((p,e,n,t)=>{for(var a=rc(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&sc(e,n,a),a},"__decorateClass$7");const _a=class _a extends j{constructor(){super(...arguments),this.specification=new En}get chapters(){const e=this.parent,n=this.book;if(!(e instanceof A)||n===void 0)return[];const t=e.text.find(P).map(a=>a.annotations.expressed(je)?.identifier);return n.text.find(z).filter(a=>t.includes(a.mention?.identifier))}defines(e){e.classes.add(this,"pa-appendix")}erase(e){e.classes.revert(this)}};o(_a,"$Appendix");let Fn=_a;const qa=class qa extends H{$isOnASection(e){T(e instanceof A,"an appendix is an annotation on a part of a table of contents, and this is not one")}};o(qa,"AppendixSpecification");let En=qa;oc([S("an appendix is an annotation on a part of a table of contents")],En.prototype,"$isOnASection");const yn=o(p=>(p.table?.text.find(A)??[]).flatMap(e=>e.annotations.expressed(Fn)?.chapters??[]),"appendixOf"),$a=o(p=>`${an.slug(p.title?.name??"")}-`,"filePrefix"),zo=o(p=>p?.book===void 0?[]:yn(p.book).filter(e=>e!==p).flatMap(e=>e.annotations.find(ka).reverse()),"allAppendixFiles"),Ho=o(p=>p===void 0?[]:zo(p).filter(e=>e.$identifier.startsWith($a(p))),"appendixFiles"),Ge=o((p,e,n="")=>{if(p===void 0)return;const t=zo(p).filter(a=>n===""||a.$type===n);return t.find(a=>a.$identifier===`${$a(p)}${e}`)??t.find(a=>a.$identifier===e)},"appendixFile"),he=o(p=>{const{chapter:e}=p,n=`${p.$identifier}${p.$type}`;if(e?.book===void 0||!yn(e.book).includes(e))return n;const t=e.book.text.find(z).map($a).find(a=>a!=="-"&&n.startsWith(a));return t===void 0?n:n.slice(t.length)},"fileName"),dc=l(Fn),za=class za extends P{constructor(){super(...arguments),this.$start=void 0}write(){const e=this.book;if(e===void 0)return null;const n=l(F),t=l(Ce),a=l(pc),s=l(jo),r=e.bookmark,c=r!==void 0&&"index"in r&&typeof r.index=="number"?r.index:0,h=r===void 0?-1:yn(e).indexOf(r),u=h>-1?`Appendix ${h+1}`:c>0?`Chapter ${c}`:"",[m,b,k]=r===void 0?[]:Lo(r,e);return d(D,{children:[i("span",{className:"pd-book-title","data-to":"table",children:d(n,{children:[i(t,{children:this.$start?.mention?.identifier}),e.title?.name]})}),i("span",{className:"pd-book-title","data-to":"cover",children:d(n,{children:[i(t,{children:e.means?.identifier}),e.title?.name]})}),i("span",{className:"pd-canonical-interactive",children:d(n,{children:[i(t,{children:e.means?.identifier}),"☐"]})}),r===void 0?null:d("span",{className:"pd-turns",children:[u===""?null:i(a,{children:u}),d(s,{chapter:r,children:[m,b,k]})]},r.mention?.identifier)]})}$Define(){super.$Define(),this.classes.add(this,"pd-running-head")}};o(za,"$RunningHead");let Tt=za;const Ha=class Ha extends L{$Define(){super.$Define(),this.classes.add(this,"pd-label")}};o(Ha,"$Label");let St=Ha;const cc=l(Tt),xn=l(St),pc=xn;var lc=Object.defineProperty,hc=Object.getOwnPropertyDescriptor,ya=o((p,e,n,t)=>{for(var a=hc(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&lc(e,n,a),a},"__decorateClass$6");const Ka=class Ka extends mt{constructor(){super(...arguments),this.style=ve.header.withConfig({componentId:"cover-style"})`
        .pd-chapter.pa-cover { margin-block: ${({theme:e})=>e.space} calc(2 * ${({theme:e})=>e.space}); }
        .pa-cover .pd-title { margin-block: 0; font-size: calc(2.25 * ${({theme:e})=>e.size}); line-height: 1.2; }
        .pa-cover .pd-title::before { content: 'Cover'; }
        .pa-biography .pd-title::before { content: 'Biography'; }
        .pa-autobiography .pd-title::before { content: 'Autobiography'; }
    `}};o(Ka,"$Cover");let Ln=Ka;const Ja=class Ja extends j{constructor(){super(...arguments),this.specification=new _n}get line(){return J.copy(this.text)}write(){return this.line}};o(Ja,"$Tagline");let jn=Ja;const Va=class Va extends H{$isOnACover(e){T(e instanceof z&&e.is(Ln),"a tagline is an annotation on a cover, and this is not one")}};o(Va,"TaglineSpecification");let _n=Va;ya([S("a tagline is an annotation on a cover")],_n.prototype,"$isOnACover");const Ua=class Ua extends j{constructor(){super(...arguments),this.specification=new dn}get line(){return J.copy(this.text).trim()}};o(Ua,"$TitleLine");let on=Ua;const Ga=class Ga extends H{$isOnATitle(e){T(e instanceof be,"a title line is an annotation on a title, and this is not one")}$areTheirTitlesName(e){if(!(e instanceof be))return;const n=[...e.annotations.find(on)].reverse().map(t=>t.line).join(" ");T(n===e.name,`the lines of a title are the title's own name, and these are "${n}" where the title is "${e.name}"`)}};o(Ga,"TitleLineSpecification");let dn=Ga;ya([S("a title line is an annotation on a title")],dn.prototype,"$isOnATitle");ya([S("the lines of a title are the title's own name")],dn.prototype,"$areTheirTitlesName");const Ya=class Ya extends L{$Define(){super.$Define(),this.classes.add(this,"pd-front-name")}};o(Ya,"$FrontName");let Dt=Ya;const Za=class Za extends L{$Define(){super.$Define(),this.classes.add(this,"pd-front-line")}};o(Za,"$FrontLine");let Pt=Za;const Xa=class Xa extends L{$Define(){super.$Define(),this.classes.add(this,"pd-front-author")}};o(Xa,"$FrontAuthor");let Nt=Xa;const Qa=class Qa extends L{$Define(){super.$Define(),this.classes.add(this,"pd-front-tagline")}};o(Qa,"$FrontTagline");let Bt=Qa;const es=class es extends L{constructor(){super(...arguments),this.$label=""}write(){if(this.$label==="")return super.write();const e=l(xn);return d(D,{children:[i(e,{children:this.$label})," ",super.write()]})}$Define(){super.$Define(),this.classes.add(this,"pd-front-imprint")}};o(es,"$FrontImprint");let Rt=es;const ns=class ns extends P{constructor(){super(...arguments),this.$start=void 0}get lines(){return[...this.book?.title?.annotations.find(on)??[]].reverse()}write(){const e=this.book;if(e===void 0)return null;const n=l($c),t=l(yc),a=l(xc),s=l(Oc),r=l(Cc),c=l(Ce),h=e.cover?.annotations.expressed(jn),u=this.lines,m=this.$start?.mention?.identifier;return d(D,{children:[i("a",{className:"pd-board",href:m,tabIndex:-1,"aria-hidden":"true"}),d(n,{children:[i(c,{children:m}),u.length===0?e.title?.name:u.map((b,k)=>i(t,{children:b.line},k))]}),d(a,{children:[i(c,{children:e.author?.means?.identifier}),ac(e.author)??e.author?.name]}),h===void 0?null:i(s,{children:h.line}),d(r,{label:"Subject",children:[i(c,{children:e.subject?.means?.identifier}),e.subject?.name]})]})}$Define(){super.$Define(),this.classes.add(this,"pd-front")}};o(ns,"$Front");let Mt=ns;const uc=l(Ln),gc=l(jn),fo=l(on),mc=l(Dt),fc=l(Pt),bc=l(Nt),kc=l(Bt),vc=l(Rt),wc=l(Mt),$c=mc,yc=fc,xc=bc,Oc=kc,Cc=vc,ts=class ts extends Re{constructor(){super(...arguments),this.path="",this.at=0,this.day="",this.opening=""}get places(){return this.path===""?[]:this.path.split(`
`)}arrive(e){const n=new Date().toDateString(),t=this.day===n?this.places:[];if(t.length>0&&t[this.at]===e)return;const a=[...t.slice(0,this.at+1),e];this.path=a.join(`
`),this.at=a.length-1,this.day=n}back(){return this.step(-1)}forward(){return this.step(1)}step(e){const n=this.places;if(!(n.length<2))return this.at=(this.at+e+n.length)%n.length,n[this.at]}};o(ts,"$Journey");let Wt=ts;const Ee=new Wt,is=class is{constructor(){this.key="manuscript"}get isOpen(){return this.record!==void 0}get spot(){return this.record?.spot??""}set spot(e){this.isOpen&&this.store?.setItem(this.key,JSON.stringify({...this.record,spot:e}))}get store(){return typeof sessionStorage>"u"?void 0:sessionStorage}get record(){return JSON.parse(this.store?.getItem(this.key)??"null")??void 0}enter(e){const n=new URLSearchParams(e).get("edit");return n==="off"?this.store?.removeItem(this.key):n!==null&&!this.isOpen&&this.store?.setItem(this.key,"{}"),n!==null}};o(is,"Manuscript");let Ft=is;const Le=new Ft,as=class as extends Re{constructor(){super(...arguments),this.spot=""}move(e){return e===this.spot?!1:(this.spot=e,Le.spot=e,!0)}};o(as,"$Whereabouts");let Et=as;const cn=new Et;cn[Bo]=!1;Eo.registerLanguage("specification",()=>{const p={match:[/\[/,/[^\]\n]+/,/\]\(/,/[^)\n]*/,/\)/],scope:{1:"sign",2:"linked",3:"sign",4:"sign",5:"sign"}},e={scope:"comment",match:new RegExp("(?<= )\\/\\/.*")},n=[{scope:"optional",match:/[A-Z][A-Za-z]*(?=\?)/},{scope:"field",match:/[A-Z][A-Za-z]*/},{scope:"sign",match:/[?,]/}];return{name:"specification",contains:[{begin:/^#(?= Title:)/,beginScope:"sign",end:/:/,endScope:"sign",contains:n,starts:{scope:"titled",end:/$/,contains:[p,e]}},{begin:/^(?:#|-)(?= [A-Z][A-Za-z]*\??(?:, [A-Z][A-Za-z]*\??)*:)/,beginScope:"sign",end:/:/,endScope:"sign",contains:n,starts:{end:/$/,contains:[p,e]}},p,e]}});const Ko=o((p,e)=>e==="markdown"?Eo.highlight(p,{language:"specification",ignoreIllegals:!0}).value:Cd(p,e),"specifying"),ss=class ss extends Od{constructor(){super(...arguments),this.$identifier="specification",this.$type=".md",this.$language="markdown",this.$highlighter=Ko}$Define(){super.$Define(),this.classes.add(this,"pd-specification")}};o(ss,"$Specification");let Lt=ss;l(Lt);var Ac=Object.defineProperty,Ic=Object.getOwnPropertyDescriptor,Tc=o((p,e,n,t)=>{for(var a=Ic(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&Ac(e,n,a),a},"__decorateClass$5");const rs=class rs extends j{constructor(){super(...arguments),this.specification=new Te}erase(e){e.classes.revert(this)}};o(rs,"$Option");let ae=rs;const os=class os extends H{$isOnABook(e){T(e instanceof va,"this is an annotation on a book, and this is not one")}};o(os,"OfABookSpecification");let Te=os;Tc([S("this is an annotation on a book")],Te.prototype,"$isOnABook");const ds=class ds extends L{constructor(){super(...arguments),this.$annotation=void 0,this.$inverse=!1}get on(){return(this.$annotation!==void 0&&[this.book.$is].flat().includes(this.$annotation))!==this.$inverse}$Switch(...e){this.$Writing(...e),this.containers.replace(this,"span","button")}container(e){return super.container({type:"button","aria-pressed":this.on,onClick:o(()=>this.press(),"onClick"),...e})}press(){const e=this.book,n=this.$annotation;if(n===void 0)return;const t=[e.$is].flat();e.$is=t.includes(n)?t.filter(a=>a!==n):[n,...t]}$Define(){super.$Define(),this.classes.add(this,"pd-switch")}};o(ds,"$Switch");let ke=ds;const cs=class cs extends ke{constructor(){super(...arguments),this.$family=[]}get on(){const e=this.book,n=this.$annotation;if(n===void 0)return!1;const t=[e.$is].flat();return t.some(a=>this.$family.includes(a))?t.includes(n):e.annotations.expressed(n)!==void 0}press(){const e=this.book,n=this.$annotation;if(n===void 0)return;const t=[e.$is].flat().filter(a=>!this.$family.includes(a));e.$is=[n,...t],requestAnimationFrame(()=>requestAnimationFrame(()=>this.follow()))}follow(){const e=[...document.querySelectorAll(".pd-listing-bar")].find(t=>t.getClientRects().length>0);if(e===void 0)return;const n=e.getBoundingClientRect();(n.top<0||n.bottom>innerHeight)&&e.scrollIntoView({block:"start"})}};o(cs,"$Tab");let jt=cs;const Sc=l(ke),Jo=l(jt),lt=class lt extends j{constructor(){super(...arguments),this.specification=new Te}defines(e){for(const n of e.annotations.after(this))n instanceof lt&&e.annotations.express(n,!1)}erase(e){e.classes.revert(this)}};o(lt,"$Mode");let _t=lt;const ps=class ps extends _t{defines(e){super.defines(e),e.classes.add(this,"pa-editor-mode")}};o(ps,"$EditorMode");let pn=ps;const ls=class ls extends ae{defines(e){e.classes.add(this,"pa-words-away")}};o(ls,"$WordsAway");let qt=ls;const hs=class hs extends ke{constructor(){super(...arguments),this.$annotation=Ht}container(e){return super.container({"aria-label":this.on?"bring the words back":"slide the illustrator over the words",...e})}write(){return null}$Define(){super.$Define(),this.classes.add(this,"pd-words-away-switch")}};o(hs,"$WordsAwaySwitch");let zt=hs;const us=class us extends le{constructor(){super(...arguments),this.specification=new Te,this.stylesheet="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap",this.$openFile=void 0,this.style=ve.div.withConfig({componentId:"editor-style"})`
        body:has(& > .pd-book.pa-editing) { margin: 0; }
        &:has(> .pd-book.pa-editing) { display: grid; grid-template-columns: 17rem minmax(0, 44rem) minmax(34rem, 1fr); align-items: start; min-height: 100vh; transition: grid-template-columns .25s ease; }
        &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 17rem 0rem minmax(34rem, 1fr); transition-delay: 0s; }
        & > .pd-book.pa-editing { display: contents; }
        & > .pd-book.pa-editing > * { grid-column: 2; box-sizing: border-box; min-width: 0; padding-inline: 1.5rem; transition: opacity .15s ease .2s, display .15s allow-discrete .2s; }
        & > .pd-book:not(.pa-editing) > .pd-container:has(.pa-table-of-contents:not(.pa-open)) { display: none; }
        & > .pd-book.pa-editing > .pd-front { position: fixed; z-index: 1; inset-block-start: calc(8px + 3 * ${({theme:e})=>e.space}); inset-inline-start: max(calc(8px + ${({theme:e})=>e.space}), calc(50vw - var(--front-width) / 2)); margin: 0; padding-inline: 2em; opacity: 0; pointer-events: none; transition: opacity .2s ease, display .2s allow-discrete; }
        & > .pd-book.pa-editing > .pd-running-head { box-sizing: border-box; min-block-size: calc(2 * ${({theme:e})=>e.space} + ${({theme:e})=>e.band}); align-items: center; padding-block: calc(2 * ${({theme:e})=>e.space}) 0; }
        & > .pd-book.pa-editing.pa-words-away > :not(.pd-illustrator):not(.pd-container:has(.pa-table-of-contents)) { display: none; opacity: 0; transition: opacity .08s ease, display .08s allow-discrete; }
        @starting-style { & > .pd-book.pa-editing > * { opacity: 0; } }
        & > .pd-book.pa-editing .pa-page.pa-open > .pd-listing { display: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { grid-column: 1; grid-row: 1 / span 99; position: sticky; top: calc(2 * ${({theme:e})=>e.space}); height: calc(100vh - 3 * ${({theme:e})=>e.space}); margin: calc(2 * ${({theme:e})=>e.space}) 2rem ${({theme:e})=>e.space} 0; overflow: auto; padding: 0; font-size: .86em; background: ${({theme:e})=>e.paleTint}; border: 1px solid ${({theme:e})=>e.hairline}; border-inline-start: 0; box-shadow: none; scrollbar-width: thin; scrollbar-color: transparent transparent; }
        & > .pd-book.pa-editing.pa-paper > .pd-container:has(.pa-table-of-contents) { background: ${({theme:e})=>e.paper}; box-shadow: inset -1px 0 0 color-mix(in srgb, ${({theme:e})=>e.ink} 8%, ${({theme:e})=>e.paper}); }
        & > .pd-book.pa-editing:is(.pa-band, .pa-rule, .pa-wash) > .pd-container:has(.pa-table-of-contents) { background: ${({theme:e})=>e.paper}; box-shadow: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents):hover { scrollbar-color: color-mix(in srgb, ${({theme:e})=>e.ink} 25%, transparent) transparent; }
        & > .pd-book.pa-editing .pa-table-of-contents.pa-page:not(.pa-open) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) > .pd-navigation { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents { margin-block: 0; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-title, & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph:has(> .pa-parenthetical), & > .pd-book.pa-editing .pa-table-of-contents .pa-parenthetical { display: none; }
        & > .pd-book.pa-editing > .pd-illustrator { display: grid; grid-column: 3; grid-row: 1 / span 99; grid-template-rows: auto minmax(0, 1fr); position: sticky; top: 0; height: 100vh; padding: calc(2 * ${({theme:e})=>e.space}) 2rem ${({theme:e})=>e.space}; margin-block: 0; background: ${({theme:e})=>e.paper}; }
        & > .pd-book.pa-editing > .pd-illustrator .pd-listing { margin: 0; min-height: 0; }
        & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: none; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations { display: grid; grid-auto-rows: minmax(0, 1fr); min-height: 0; position: relative; isolation: isolate; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations > .pd-drawn { display: grid; grid-auto-rows: minmax(0, 1fr); min-height: 0; }
        & > .pd-book.pa-editing > .pd-illustrator > .pd-illustrations > .pd-drawn:not(.pa-shown) { position: absolute; inset: 0; z-index: -1; content-visibility: hidden; }
        & > .pd-book.pa-editing.pa-popped-out > .pd-illustrator { position: fixed; inset: 0; z-index: 40; height: 100vh; padding: 0; }
        .pd-illustrator, .pa-table-of-contents .pd-files, .pa-table-of-contents .pd-canonical-interactive, .pa-table-of-contents .pd-toggle { display: none; }
        @media (width > ${({theme:e})=>e.mediumWidth}) {
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents), & > .pd-book.pa-editing > .pd-illustrator :is(.pd-pane, .pd-plates, .pd-previews) { overscroll-behavior: contain; }
        }
        @media (${({theme:e})=>e.narrowWidth} < width <= ${({theme:e})=>e.mediumWidth}) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 13rem minmax(0, 44rem); }
            & > .pd-book.pa-editing > * { padding-inline: 1.5rem 2.25rem; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { margin-inline-end: 1rem; }
            & > .pd-book.pa-editing:not(.pa-popped-out) > .pd-illustrator { grid-column: 2; grid-row: 100; position: static; height: auto; padding: 0 2.25rem calc(2 * ${({theme:e})=>e.space}) 1.5rem; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: 70vh; }
            & > .pd-book.pa-editing :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline: auto calc(100% + 6px); }
        }
        @media (max-width: ${({theme:e})=>e.narrowWidth}) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { display: block; }
            & > .pd-book.pa-editing { display: block; margin-block: 0; }
            & > .pd-book.pa-editing > * { padding-inline: 12px 34px; }
            & > .pd-book.pa-editing :is(.pd-paragraph-interactives, .pd-figure-interactives) .pd-tip { inset-inline: auto calc(100% + 6px); }
            & > .pd-book.pa-editing .pd-diagram { margin-inline: -12px 0; padding: 25px 8px 16px; }
            & > .pd-book.pa-editing > .pd-running-head { min-block-size: calc(${({theme:e})=>e.space} + ${({theme:e})=>e.band}); padding-block-start: ${({theme:e})=>e.space}; }
            & .pd-running-head .pd-book-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            & .pd-running-head .pd-turns { flex: none; padding-inline-start: 1em; white-space: nowrap; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { display: none; transition: none; }
            & > .pd-book.pa-editing.pa-words-away > :not(.pd-illustrator):not(.pd-container:has(.pa-table-of-contents)) { display: revert; }
            & > .pd-book.pa-editing > .pd-illustrator { position: static; height: auto; padding: 0 0 ${({theme:e})=>e.space}; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-pane { max-height: 70vh; }
            & > .pd-book.pa-editing > .pd-illustrator .pd-words-away-switch { display: none; }
        }
        @media (max-width: ${({theme:e})=>e.narrowWidth}) and (hover: none) {
            & > .pd-book.pa-editing > * { padding-inline: 20px; }
            & > .pd-book.pa-editing .pa-page .pd-interactives, & > .pd-book.pa-editing > .pd-illustrator .pd-illustrator-interactives { display: none; }
            & > .pd-book.pa-editing .pa-page .pa-margin::before, & > .pd-book.pa-editing .pa-page .pa-margin::after { content: none; }
            & > .pd-book.pa-editing .pd-diagram { margin-inline: 0; }
        }
    `}get editing(){const e=this.book;if(e===void 0)return!1;const n=e.bookmark??e.cover;return n===void 0||n.is(mt)||n===e.synopsis||n.is($n)?!1:e.is(pn)?!0:yn(e).includes(n)}note(){return i("link",{rel:"stylesheet",href:this.stylesheet})}defines(e){super.defines(e),e.classes.add(this,"pa-editor"),e instanceof va&&this.editing&&e.classes.add(this,"pa-editing")}erase(e){super.erase(e),e.classes.revert(this)}};o(us,"$Editor");let pe=us;const Vo=l(pn),Ht=l(qt),Dc=l(zt),Pc=l(pe),gs=class gs extends L{constructor(){super(...arguments),this.$label="",this.$pressed=!1,this.$disabled=!1,this.$state="",this.$tip="",this.$press=void 0}$Interactive(...e){this.$Writing(...e),this.containers.replace(this,"span","button")}container(e){const n=i("span",{className:"pd-tip","aria-hidden":"true",children:this.$tip||this.$label});return super.container({type:"button","aria-label":this.$label,"aria-pressed":this.$pressed,disabled:this.$disabled,"data-state":this.$state||void 0,onClick:o(t=>this.press(t),"onClick"),...e,children:d(D,{children:[e.children,n]})})}press(e){e.preventDefault(),this.$press?.(e)}$Define(){super.$Define(),this.classes.add(this,"pd-interactive")}};o(gs,"$Interactive");let qn=gs;const ms=class ms extends qn{get level(){return this.$pressed?1:0}shape(e){return{outline:se(e),area:se(e)}}write(){return this.draw(e=>this.shape(e))}draw(e){const{cells:n,width:t}=Nc(),{outline:a,area:s,whole:r=s,behind:c,beneath:h,sign:u}=e(n),m=this.level;return d("svg",{className:m>0?"pd-shape pa-on":"pd-shape",viewBox:`0 0 ${n} ${n}`,width:t,height:t,"aria-hidden":"true",children:[c===void 0?null:i("path",{className:"pd-shape-rest",d:c}),i("path",{className:"pd-shape-rest",d:r}),i("path",{className:"pd-shape-area",d:s,style:m>0&&m<1?{clipPath:`inset(${100-m*100}% 0 0 0)`}:void 0}),h===void 0?null:i("path",{className:"pd-shape-line",d:h}),i("path",{className:"pd-shape-line",d:a}),u===void 0?null:i("path",{className:"pd-shape-line pd-shape-sign",d:u})]})}$Define(){super.$Define(),this.classes.add(this,"pd-shaped-interactive")}};o(ms,"$ShapedInteractive");let Q=ms;const fs=class fs extends Q{get level(){return this.$state==="written"?1:0}container(e){return super.container({title:void 0,...e})}shape(e){return{...super.shape(e),sign:this.$pressed?On(3.5,3.5,e-3.5,e-3.5):void 0}}$Define(){super.$Define(),this.classes.add(this,"pd-canonical-interactive")}};o(fs,"$CanonicalInteractive");let Kt=fs;const bs=class bs extends Q{shape(e){const n=On(.5,4.5,e-4.5,e-.5);return{outline:n,area:n,behind:bo(e,!0),beneath:bo(e)}}$Define(){super.$Define(),this.classes.add(this,"pd-notes-interactive")}};o(bs,"$NotesInteractive");let Jt=bs;const ks=class ks extends Q{shape(e){const n=e-.5;return{outline:`${se(e)}M.5 ${n}L${n} .5`,area:`M.5 .5H${n}L.5 ${n}Z`,whole:se(e)}}$Define(){super.$Define(),this.classes.add(this,"pd-reading-interactive")}};o(ks,"$ReadingInteractive");let Vt=ks;const vs=class vs extends Q{constructor(){super(...arguments),this.$hold=void 0}container(e){return super.container({onPointerDown:o(n=>this.down(n),"onPointerDown"),onLostPointerCapture:o(()=>this.$hold?.(!1),"onLostPointerCapture"),...e})}shape(e){const n=e-.5,t=`M.5 .5H${n}V${e-kt(e)}H${e/2}V${n}H.5Z`;return{outline:t,area:t}}press(){}down(e){e.currentTarget.setPointerCapture(e.pointerId),this.$hold?.(!0)}$Define(){super.$Define(),this.classes.add(this,"pd-summary-interactive")}};o(vs,"$SummaryInteractive");let Ut=vs;const ws=class ws extends Q{shape(e){const n=e/2;return{...super.shape(e),sign:`M3 ${n}H${e-3}${this.$pressed?`M${n} 3V${e-3}`:""}`}}$Define(){super.$Define(),this.classes.add(this,"pd-fold-interactive")}};o(ws,"$FoldInteractive");let Gt=ws;const $s=class $s extends Q{shape(e){const n=e-.5,t=e-kt(e);return{outline:`${se(e)}M.5 ${t}H${n}`,area:On(.5,.5,n,t),whole:se(e)}}$Define(){super.$Define(),this.classes.add(this,"pd-figures-fold-interactive")}};o($s,"$FiguresFoldInteractive");let Yt=$s;const ys=class ys extends Q{shape(e){return Uo(e)}$Define(){super.$Define(),this.classes.add(this,"pd-bookmark-interactive")}};o(ys,"$BookmarkInteractive");let Zt=ys;const xs=class xs extends Q{get level(){return 1}write(){return d(D,{children:[this.draw(e=>this.kept(e)),super.write()]})}kept(e){return this.$state==="bookmark"?Uo(e):this.$state==="highlight"?Bc(e):super.shape(e)}shape(e){const n=e-.5;return{outline:`${se(e)}M.5 .5L${n} ${n}M${n} .5L.5 ${n}`,area:se(e)}}$Define(){super.$Define(),this.classes.add(this,"pd-remove-interactive")}};o(xs,"$RemoveInteractive");let Xt=xs;const Os=class Os extends Q{get level(){return Math.max(0,["this","all","as-it-was"].indexOf(this.$state))/2}shape(e){const n=e-.5,t=`M${n} .5L${kt(e)-1} ${e/2}L${n} ${n}Z`;return{outline:`${t}M.5 0V${e}`,area:t}}$Define(){super.$Define(),this.classes.add(this,"pd-reset-interactive")}};o(Os,"$ResetInteractive");let Qt=Os;const Cs=class Cs extends Q{constructor(){super(...arguments),this.$state="left"}get level(){return 0}shape(e){const n=e/2,t=(e-1)/2,s=`M${{left:[[n+t/2,n-t],[n-t/2,n],[n+t/2,n+t]],right:[[n-t/2,n-t],[n+t/2,n],[n-t/2,n+t]],up:[[n-t,n+t/2],[n,n-t/2],[n+t,n+t/2]],down:[[n-t,n-t/2],[n,n+t/2],[n+t,n-t/2]]}[this.$state].map(r=>r.join(" ")).join("L")}Z`;return{outline:s,area:s}}$Define(){super.$Define(),this.classes.add(this,"pd-arrow-interactive")}};o(Cs,"$ArrowInteractive");let qe=Cs;const As=class As extends qe{$Define(){super.$Define(),this.classes.add(this,"pd-undo-interactive")}};o(As,"$UndoInteractive");let ei=As;const Is=class Is extends qe{constructor(){super(...arguments),this.$state="right"}$Define(){super.$Define(),this.classes.add(this,"pd-redo-interactive")}};o(Is,"$RedoInteractive");let ni=Is;const Ts=class Ts extends qe{$Define(){super.$Define(),this.classes.add(this,"pd-swap-interactive")}};o(Ts,"$SwapInteractive");let ti=Ts;function Nc(){const p=typeof devicePixelRatio=="number"?devicePixelRatio:1,e=Math.max(1,Math.round(p*.8)),n=14*p/e,t=Math.floor((n-1)/2)*2+1,a=Math.max(11,n-t>1?t+2:t);return{cells:a,width:a*e/p}}o(Nc,"grid");function se(p){return On(.5,.5,p-.5,p-.5)}o(se,"square");function On(p,e,n,t){return`M${p} ${e}H${n}V${t}H${p}Z`}o(On,"rectangle");function bo(p,e=!1){const n=`M4.5 4.5V.5H${p-.5}V${p-4.5}H${p-4.5}`;return e?`${n}V4.5Z`:n}o(bo,"corner");function Uo(p){const e=p-.5,n=`M.5 .5H${e}V${e}L${p/2} ${p-kt(p)}L.5 ${e}Z`;return{outline:n,area:n}}o(Uo,"bookmark");function Bc(p){const e=p-.5;return{outline:`${se(p)}M.5 ${p/2}H${e}`,area:On(.5,p/2,e,e),whole:se(p)}}o(Bc,"highlight");function kt(p){return Math.round((p-1)/3)+.5}o(kt,"third");const Go=l(qn),xa=l(Kt),Rc=l(Jt),Mc=l(Vt),Wc=l(Ut),Fc=l(Gt),Ec=l(Yt),Lc=l(Zt),jc=l(Xt),_c=l(Qt),Yo=l(qe),qc=l(ei),zc=l(ni),Zo=l(ti),Ss=class Ss extends Re{constructor(){super(...arguments),this.kept="",this.history="",this.resetting="",this.plain=!1}get all(){try{return JSON.parse(this.kept||"{}")}catch{return{}}}get steps(){try{const e=JSON.parse(this.history||"{}").steps;return Array.isArray(e)&&e.length>0?e:[this.kept||"{}"]}catch{return[this.kept||"{}"]}}get at(){try{const e=JSON.parse(this.history||"{}").at;return typeof e=="number"?e:this.steps.length-1}catch{return this.steps.length-1}}get stage(){try{const{stage:e,at:n}=JSON.parse(this.resetting||"{}");return n===this.at&&typeof e=="number"?e:0}catch{return 0}}of(e){return this.all[e]??[]}content(e,n){return this.of(e).find(([t])=>t===n)?.[1]}say(e,n,t=""){const a=this.all;a[e]=[...this.of(e).filter(([s])=>s!==n),[n,t]],this.keep(a)}unsay(e,n){const t=this.all,a=this.of(e).filter(([s])=>s!==n);a.length>0?t[e]=a:delete t[e],this.keep(t)}change(e){const n=this.all,t=this.all;for(const[a,s,r]of e){const c=(t[a]??[]).filter(([u])=>u!==s),h=r===void 0?c:[...c,[s,r]];h.length>0?t[a]=h:delete t[a]}return this.keep(t),wt(n,this.all)}reset(e,n){const t=this.stage,a=this.all,s=t===0?this.kept||"{}":String(JSON.parse(this.resetting).before);if(t===2)this.keep(JSON.parse(s));else{const r=this.all;for(const[c,h]of Object.entries(r)){const u=h.filter(([m,b])=>t===0?!e(c,m,b):!c.startsWith(n));u.length>0?r[c]=u:delete r[c]}this.keep(r)}return this.resetting=t===2?"":JSON.stringify({stage:t+1,before:s,at:this.at}),wt(a,this.all)}undo(){return this.step(-1)}redo(){return this.step(1)}keep(e){const n=JSON.stringify(e);if(n===(this.kept||"{}"))return;const t=[...this.steps.slice(0,this.at+1),n].slice(-100);this.history=JSON.stringify({steps:t,at:t.length-1}),this.kept=n}get wraps(){const e=this.steps.length-1;return{back:e>0&&this.at===0,next:e>0&&this.at===e}}step(e){const n=this.steps;if(n.length<2)return[];const t=(this.at+e+n.length)%n.length,a=this.all;return this.history=JSON.stringify({steps:n,at:t}),this.kept=n[t],wt(a,this.all)}};o(Ss,"$Interactions");let ii=Ss;const C=new ii,Ds=class Ds extends j{get start(){return Number(J.copy(this.text).trim().split(/\s+/u)[0])}get end(){return Number(J.copy(this.text).trim().split(/\s+/u)[1])}defines(e){e.classes.add(this,"pa-highlighted"),requestAnimationFrame(()=>this.paint(e))}erase(e){e.classes.revert(this),this.unpaint()}paint(e){this.unpaint();const n=document.getElementById(String(e.id.value??""));n===null||e.annotations.expressed(this)===void 0||(this._range=ge(n,this.start,this.end),this._range!==void 0&&ko().add(this._range))}unpaint(){this._range!==void 0&&ko().delete(this._range),this._range=void 0}};o(Ds,"$HighlightInteraction");let ai=Ds;const Ps=class Ps extends j{defines(e){e.classes.add(this,"pa-folded")}erase(e){e.classes.revert(this)}};o(Ps,"$FoldInteraction");let si=Ps;const Ns=class Ns extends j{defines(e){e.classes.add(this,"pa-bookmarked")}erase(e){e.classes.revert(this)}};o(Ns,"$BookmarkInteraction");let ri=Ns;const Bs=class Bs extends j{defines(e){e.classes.add(this,"pa-summarized"),requestAnimationFrame(()=>this.fit(e))}erase(e){e.classes.revert(this)}fit(e){const n=document.getElementById(String(e.id.value??""))?.querySelector(":scope > .pd-summary"),t=n?.firstElementChild,a=t==null?void 0:[...t.getClientRects()].pop();if(n==null||a===void 0)return;const s=n.getBoundingClientRect();n.style.setProperty("--above",`${a.top-s.top}px`),n.style.setProperty("--through",`${a.right-s.left}px`)}};o(Bs,"$SummaryInteraction");let oi=Bs;const Hc="button, textarea, .pd-note, .pd-summary";function ze(p){const e=[],n=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);for(let t=n.nextNode();t!==null;t=n.nextNode()){const a=t.parentElement?.closest(Hc);(a==null||!p.contains(a))&&e.push(t)}return e}o(ze,"textsOf");function Xe(p,e,n){const t=e.nodeType===Node.TEXT_NODE?void 0:e.childNodes[n]??null;let a=0;for(const s of ze(p)){if(s===e)return a+n;if(!(t===void 0?(s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)!==0:t===null?e.contains(s)||(s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)!==0:(s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)!==0&&!t.contains(s)))return a;a+=s.length}return a}o(Xe,"offsetOf");function ge(p,e,n){let t=0,a;for(const s of ze(p)){const r=t+s.length;if(a===void 0&&e<r&&(a=[s,e-t]),a!==void 0&&n<=r)return new StaticRange({startContainer:a[0],startOffset:a[1],endContainer:s,endOffset:n-t});t=r}}o(ge,"rangeOf");function Kc(p,e){const n=l(Xc),t=l(Qc),a=l(ep);if(p==="highlight")return i(n,{children:e});if(p==="fold")return i(t,{children:e});if(p==="bookmark")return i(a,{})}o(Kc,"interaction");function wt(p,e){return[...new Set([...Object.keys(p),...Object.keys(e)])].filter(n=>JSON.stringify(p[n])!==JSON.stringify(e[n]))}o(wt,"differ");function ko(){const p=CSS.highlights.get("pa-highlight");if(p!==void 0)return p;const e=new Highlight;return CSS.highlights.set("pa-highlight",e),e}o(ko,"highlights");const Rs=class Rs extends j{constructor(){super(...arguments),this.$phrases=""}get phrases(){return this.$phrases.split(";").map(e=>e.trim()).filter(e=>e!=="")}};o(Rs,"$Trace");let zn=Rs;const Ms=class Ms extends Re{constructor(){super(...arguments),this.following=""}get followed(){try{return this.following===""?void 0:JSON.parse(this.following)}catch{return}}get places(){return this.followed?.places}};o(Ms,"$Trail");let di=Ms;const xe=new di,Ws=class Ws{constructor(){this.delay=2e3,this.shown=!1}point(e){if(e?.place===this.sentence?.place)return;const n=e?.element!==this.sentence?.element;this.sentence=e,n?this.wait():this.shown&&this.show(e)}show(e){if(this.shown=e!==void 0,e===void 0){CSS.highlights.delete("pa-unfocused");return}const{element:n,start:t,end:a,length:s}=e,r=[t>0?ge(n,0,t):void 0,a<s?ge(n,a,s):void 0].filter(c=>c!==void 0);CSS.highlights.set("pa-unfocused",new Highlight(...r))}wait(){clearTimeout(this.waiting),this.show(void 0),this.sentence!==void 0&&(this.waiting=setTimeout(()=>this.show(this.sentence),this.delay))}};o(Ws,"Focus");let ci=Ws;const Jc=new ci,Vc=l(zn),Uc=l(ai),Gc=l(si),Yc=l(ri),Zc=l(oi),Xc=Uc,Qc=Gc,ep=Yc;var np=Object.defineProperty,tp=Object.getOwnPropertyDescriptor,Xo=o((p,e,n,t)=>{for(var a=tp(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&np(e,n,a),a},"__decorateClass$4");const Fs=class Fs extends Re{constructor(){super(...arguments),this.notes="",this.shown=!0,this.expanded=""}get open(){try{return JSON.parse(this.expanded||"[]")}catch{return[]}}get all(){try{return JSON.parse(this.notes||"{}")}catch{return{}}}of(e){return this.all[e]??""}write(e,n){const t=this.all;n.trim()===""?delete t[e]:t[e]=n,this.notes=JSON.stringify(t)}expands(e){return this.shown&&this.open.includes(e)}expand(e,n){const t=this.open.filter(a=>a!==e);this.expanded=JSON.stringify(n?[...t,e]:t)}};o(Fs,"$Notes");let pi=Fs;const x=new pi,li="(max-width: 40rem) and (hover: none)",Qo=o(()=>matchMedia("(hover: none)").matches,"touched"),ip=o(p=>p?.focus({preventScroll:!Qo()}),"focus"),Es=class Es extends le{constructor(){super(...arguments),this.specification=new ln,this.$place="",this.$interactives=void 0,this.$beneath=[],this.bands="",this.holding=!1,this.interactive=!1}get noted(){return x.of(this.$place)}get noting(){return x.expands(this.$place)}get writing(){return this.parent instanceof we?this.parent:void 0}get aside(){return this.writing===void 0||this.writing.parent instanceof j}get summarizes(){return this.writing?.is(Wo)===!0}get folded(){return C.content(this.$place,"fold")!==void 0}get bookmarked(){return C.content(this.$place,"bookmark")!==void 0}get inUse(){return this.folded||this.noting||this.noted!==""}get highlighted(){const e=C.content(this.$place,"highlight")?.split(" ").map(Number);return e===void 0?void 0:[e[0],e[1]]}get interactives(){const e=this.writing;return this.$interactives!==void 0?this.$interactives:e instanceof be?fp:e instanceof Me?mp:e instanceof Y?gp:up}get book(){return super.book}note(){const e=this.interactives;return d(D,{children:[this.bands===""?null:i("span",{className:"pd-bands",children:JSON.parse(this.bands).map(([n,t,a,s],r)=>i("span",{style:{left:n,top:t,width:a,height:s}},r))}),x.shown&&this.noting?i("textarea",{className:"pd-note","aria-label":`the note on ${this.$place}`,defaultValue:this.noted,ref:ip,onFocus:o(n=>this.room(n.currentTarget),"onFocus"),onClick:o(n=>n.preventDefault(),"onClick"),onChange:o(n=>this.change(n.currentTarget),"onChange"),onBlur:o(n=>this.wrote(n.currentTarget.value),"onBlur"),onKeyDown:o(n=>this.key(n),"onKeyDown")}):null,i(e,{margin:this})]})}canonical(){const e=l(xa);return i(e,{pressed:this.noting,state:this.noted===""?"":"written",label:`a note on ${this.$place}`,tip:this.noting?"Close the note":this.noted===""?"Write a note":"Open the note",press:o(n=>this.press(n),"press")})}arrange(e){this.interactive=e!==null&&!matchMedia(li).matches&&(this.interactive||this.inUse||e.checkVisibility({visibilityProperty:!0})),e!==null&&this.measure(e)}measure(e){if(!(this.writing instanceof P)||this.aside||e.getClientRects().length===0)return;const n=e.getBoundingClientRect(),t=getComputedStyle(e),a=this.band(e,n.top+Number.parseFloat(t.paddingTop),n,Number.parseFloat(t.lineHeight));a!==this.bands&&(this.bands=a)}band(e,n,t,a){const s=this.highlighted,r=s===void 0?void 0:ge(e,s[0],s[1]);if(r===void 0)return"";const c=new Range;c.setStart(r.startContainer,r.startOffset),c.setEnd(r.endContainer,r.endOffset);const h=new Map;for(const y of ze(e)){if(!c.intersectsNode(y))continue;const N=new Range;N.selectNodeContents(y),y===r.startContainer&&N.setStart(y,r.startOffset),y===r.endContainer&&N.setEnd(y,r.endOffset);for(const E of N.getClientRects()){if(E.width===0)continue;const _=Math.round(E.top+E.height/2),V=[...h.keys()].find(O=>Math.abs(O-_)<a/2)??_,ie=h.get(V);h.set(V,ie===void 0?[E.left,E.right,E.top+E.height/2]:[Math.min(ie[0],E.left),Math.max(ie[1],E.right),ie[2]])}}const u=o(y=>Math.round(y*devicePixelRatio)/devicePixelRatio,"snap"),m=document.createElement("canvas").getContext("2d");m!==null&&(m.font=getComputedStyle(e).font);const b=m?.measureText(" ").width??0,k=[...h.values()].sort((y,N)=>y[2]-N[2]);return JSON.stringify(k.map(([y,N,E],_)=>{const V=_<k.length-1?N+b:N,ie=n+Math.round((E-n-a/2)/a)*a,O=u(ie),An=u(y),vd=u(ie+a);return[An-t.left,O-t.top,u(V)-An,vd-O]}))}defines(e){super.defines(e),e.classes.add(this,"pa-margin"),x.shown&&this.noted!==""&&e.classes.add(this,"pa-noted"),C.plain&&e instanceof P&&e.classes.add(this,"pa-paused");const n=xe.places;n!==void 0&&e instanceof P&&!this.aside&&!n.includes(this.$place)&&e.classes.add(this,"pa-off-trace"),e.id.value===void 0&&e.id.set(this,an.slug(this.$place))}erase(e){e.classes.revert(this),e.id.revert(this),super.erase(e)}press(e){e.preventDefault();const n=this.noting;n&&this.draft!==void 0&&this.wrote(this.draft),x.shown||(x.shown=!0),x.expand(this.$place,!n)}room(e){if(Qo())return;const{top:n,bottom:t}=e.getBoundingClientRect();(n<0||t>innerHeight)&&e.scrollIntoView({block:"nearest",behavior:"smooth"})}change(e){this.draft=e.value,this.room(e)}wrote(e){x.write(this.$place,e),this.draft=void 0,this.book?.relocate()}key(e){e.key==="Escape"&&(e.currentTarget.blur(),x.expand(this.$place,!1))}apply(){const e=this.writing;if(e===void 0)return;const n=l(Zc),t=matchMedia(li).matches?[]:C.of(this.$place).map(([a,s])=>Kc(a,s)).filter(a=>a!==void 0);e.$is=this.holding?[...t,i(n,{})]:t,this.arrange(document.getElementById(String(e.id.value??"")))}hold(e){e!==this.holding&&(this.holding=e,this.apply())}highlight(e,n){e===void 0||n===void 0||n<=e?C.unsay(this.$place,"highlight"):C.say(this.$place,"highlight",`${e} ${n}`),this.apply()}};o(Es,"$Margin");let de=Es;const Ls=class Ls extends H{$isOnAWriting(e){T(e instanceof be||e instanceof Me||e instanceof P||e instanceof Y,"a margin is an annotation on a title, a heading, a paragraph or a figure, and this is none of them")}$hasItsPlace(e){T(e.annotations.find(de).every(n=>n.$place!==""),"a margin has its place, and this one has none")}};o(Ls,"MarginSpecification");let ln=Ls;Xo([S("a margin is an annotation on a title, a heading, a paragraph or a figure")],ln.prototype,"$isOnAWriting");Xo([S("a margin has its place")],ln.prototype,"$hasItsPlace");const js=class js extends L{constructor(){super(...arguments),this.$margin=void 0}write(){const e=this.$margin;return e===void 0?null:this.cells(e)}cells(e){return[this.note(e),this.notes()]}notes(){const e=l(Rc);return i(e,{pressed:x.shown,label:x.shown?"Hide the notes":"Show the notes",press:o(()=>{x.shown=!x.shown},"press")},"notes")}note(e){return i(Ie,{children:e.canonical()},"note")}reading(e){const n=l(Mc),t=C.plain;return i(n,{pressed:!t,label:t?"Turn paragraph interactions on":"Turn paragraph interactions off",press:o(()=>e.book?.read(),"press")},"reading")}summary(e){if(!e.summarizes)return null;const n=l(Wc);return i(n,{pressed:e.holding,label:"Hold for summary",tip:e.holding?"Let go to read it all":"Hold for the summary",hold:o(t=>e.hold(t),"hold")},"summary")}bookmark(e){const n=l(Lc);return i(n,{pressed:e.bookmarked,label:"Bookmark",tip:e.bookmarked?"Take the bookmark away":"Bookmark this figure",press:o(()=>e.book?.bookmarkAt(e),"press")},"bookmark")}fold(e){const n=l(Fc);return i(n,{pressed:e.folded,label:e.folded?"Unfold":"Fold",tip:e.folded?"Unfold":e.writing instanceof Y?"Fold this figure and its paragraphs":"Fold this section",press:o(()=>e.book?.fold(e),"press")},"fold")}figuresFold(e){const n=e.$beneath;if(n.length===0)return null;const t=l(Ec),a=n.every(s=>C.content(s,"fold")!==void 0);return i(t,{pressed:a,label:a?"Unfold every figure beneath":"Fold every figure beneath",press:o(()=>e.book?.foldFigures(e),"press")},"figures")}turns(e){const n=l(qc),t=l(zc),a=C.wraps;return d("span",{className:"pd-turns",children:[i(n,{label:"Undo",tip:a.back?"Undo, back round to all of them":"Undo",press:o(()=>e.book?.undo(),"press")}),i(t,{label:"Redo",tip:a.next?"Redo, back round to none of them":"Redo",press:o(()=>e.book?.redo(),"press")})]},"turns")}reset(e){const n=l(_c),t=C.stage;return i(n,{state:["this","all","as-it-was"][t],label:["Reset this","Reset all","As it was"][t],press:o(()=>e.book?.reset(e),"press")},"reset")}$Define(){super.$Define(),this.classes.add(this,"pd-interactives")}};o(js,"$Interactives");let He=js;const _s=class _s extends He{write(){return this.$margin?.interactive===!0?super.write():null}};o(_s,"$WritingInteractives");let Ke=_s;const qs=class qs extends Ke{cells(e){return C.plain?[this.note(e),this.reading(e),this.notes()]:[this.note(e),this.reading(e),this.notes(),this.summary(e),this.turns(e),this.reset(e)]}$Define(){super.$Define(),this.classes.add(this,"pd-paragraph-interactives")}};o(qs,"$ParagraphInteractives");let hi=qs;const zs=class zs extends Ke{cells(e){return e.folded?[this.fold(e),this.bookmark(e),e.noted===""?null:this.note(e)]:[this.fold(e),this.bookmark(e),this.note(e),this.notes(),this.turns(e),this.reset(e)]}$Define(){super.$Define(),this.classes.add(this,"pd-figure-interactives")}};o(zs,"$FigureInteractives");let ui=zs;const Hs=class Hs extends Ke{cells(e){return[this.note(e),this.notes(),this.fold(e),this.figuresFold(e),this.turns(e),this.reset(e)]}$Define(){super.$Define(),this.classes.add(this,"pd-heading-interactives")}};o(Hs,"$HeadingInteractives");let gi=Hs;const Ks=class Ks extends Ke{cells(e){return[this.note(e),this.notes(),this.figuresFold(e),this.turns(e),this.reset(e)]}$Define(){super.$Define(),this.classes.add(this,"pd-title-interactives")}};o(Ks,"$TitleInteractives");let mi=Ks;const Js=class Js extends He{$Define(){super.$Define(),this.classes.add(this,"pd-navigator-interactives")}};o(Js,"$NavigatorInteractives");let fi=Js;const Vs=class Vs extends He{$Define(){super.$Define(),this.classes.add(this,"pd-illustrator-interactives")}};o(Vs,"$IllustratorInteractives");let bi=Vs;function ap(p,e){const n=bt(p),t=me(p),a=t.map((s,r)=>{const c=(s instanceof be?s.name:s instanceof Y?he(s):J.copy(s.text)).trim().split(/\s+/u).slice(0,6).join(" ");return`${n} / ${r+1} ${c}`});for(const[s,r]of t.entries())ed(r,a[s],e,void 0,sp(r,t,a))}o(ap,"margins");function ed(p,e,n,t,a=[]){if(p.annotations.find(de).length>0)return;const s=l(hp);p.annotations.append(n,i(s,{place:e,interactives:t,beneath:a}))}o(ed,"withMargin");function sp(p,e,n){return(p instanceof be?e:p instanceof Me&&p.parent instanceof A?me(p.parent):[]).filter(a=>a instanceof Y).map(a=>n[e.indexOf(a)])}o(sp,"placesBeneath");function me(p){return[...p.text].flatMap(e=>e instanceof te?[]:e instanceof be||e instanceof Me||e instanceof P||e instanceof Y?[e]:e instanceof A?me(e):[])}o(me,"writings");const nd=l(de);l(He);const rp=l(hi),op=l(ui),dp=l(gi),cp=l(mi),pp=l(fi),lp=l(bi),hp=nd,up=rp,gp=op,mp=dp,fp=cp,Us=class Us extends ae{defines(e){e.classes.add(this,"pa-light-code")}};o(Us,"$LightCode");let ki=Us;const Gs=class Gs extends ke{constructor(){super(...arguments),this.$annotation=bp}container(e){return super.container({"aria-label":this.on?"dark illustrations":"light illustrations",...e})}write(){return d(D,{children:[i("span",{className:"pd-dark"}),i("span",{className:"pd-light"})]})}$Define(){super.$Define(),this.classes.add(this,"pd-light-switch")}};o(Gs,"$LightSwitch");let vi=Gs;const Ys=class Ys extends ae{defines(e){e.classes.add(this,"pa-wrapped-code")}};o(Ys,"$WrappedCode");let wi=Ys;const Zs=class Zs extends ke{constructor(){super(...arguments),this.$annotation=vp}container(e){return super.container({"aria-label":this.on?"stop wrapping the lines":"wrap the lines",...e})}write(){return null}$Define(){super.$Define(),this.classes.add(this,"pd-wrap-switch")}};o(Zs,"$WrapSwitch");let $i=Zs;const Xs=class Xs extends ae{defines(e){e.classes.add(this,"pa-unnumbered-code")}};o(Xs,"$UnnumberedCode");let yi=Xs;const Qs=class Qs extends ke{constructor(){super(...arguments),this.$annotation=$p,this.$inverse=!0}container(e){return super.container({"aria-label":this.on?"hide the line numbers":"show the line numbers",...e})}write(){return null}$Define(){super.$Define(),this.classes.add(this,"pd-numbers-switch")}};o(Qs,"$NumbersSwitch");let xi=Qs;const er=class er extends ae{defines(e){e.classes.add(this,"pa-popped-out")}};o(er,"$PoppedOut");let Hn=er;const nr=class nr extends P{constructor(){super(...arguments),this.$identifier="",this.$type="",this.$illustrator=void 0,this.languages={tsx:"typescript",ts:"typescript",mjs:"javascript",js:"javascript",css:"css",html:"xml",svg:"xml",json:"json",md:"markdown"}}get editor(){return this._editor??=this.book?.annotations.expressed(pe)}get appends(){return this._appends??=[...this.chapter?.annotations.find(ka).reverse()??[],...Ho(this.chapter)]}get files(){const e=this.appends;if(this.$identifier!==""){const t=e.filter(s=>s.$identifier===this.$identifier&&(this.$type===""||s.$type===this.$type)),a=t.length>0?void 0:this._shared??=Ge(this.chapter,this.$identifier,this.$type);return a===void 0?t:[a]}const n=this.figures;return e.filter(t=>!n.some(a=>a.append===t))}get figures(){if(this._figures!==void 0)return this._figures;const e=this.chapter;return e===void 0?[]:this._figures=[e,...e.text.find(A)].flatMap(n=>n.text.find(Y))}get openFile(){const e=this.files,n=this.editor?.$openFile;return n!==void 0&&e.includes(n)?n:e[0]}get language(){return this.languages[this.openFile?.$type.replace(/^\./u,"")??""]??""}get component(){return Dp}get hidden(){return this.$illustrator===void 0&&this.parent instanceof z&&this.editor?.editing===!0}get noting(){return x.shown?x.open:[]}get drafts(){return this._drafts??={}}$Listing(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.openFile;if(e===void 0||this.hidden)return null;const n=l(Pp),t=l(Ad);return d(D,{children:[this.$illustrator===void 0?i(n,{listing:this}):this.options(),i("div",{className:"pd-pane",children:i(t,{identifier:e.$identifier,type:e.$type,language:this.language,highlighter:Ko,numbered:!0})})]})}options(){const e=l(Tp),n=l(Sp);return d("span",{className:"pd-options",children:[i(e,{}),i(n,{})]})}place(...e){const n=this.openFile;return this._chapterPlace??=bt(this.chapter),[this._chapterPlace,n===void 0?"":he(n),...e].join(" / ")}square(e,n){if(!x.shown)return null;const t=l(xa);return i(t,{pressed:this.noting.includes(e),label:`a note on ${n}`,press:o(()=>this.note(e),"press")})}writing(e,n){return i("textarea",{className:"pd-note","aria-label":`the note on ${n}`,defaultValue:x.of(e),autoFocus:!0,onChange:o(t=>{this.drafts[e]=t.currentTarget.value},"onChange"),onBlur:o(t=>this.wrote(e,t.currentTarget.value),"onBlur"),onKeyDown:o(t=>this.closing(t,e),"onKeyDown")},e)}note(e){const n=this.noting;n.includes(e)&&this.drafts[e]!==void 0&&this.wrote(e,this.drafts[e]),x.expand(e,!n.includes(e))}wrote(e,n){x.write(e,n),delete this.drafts[e]}closing(e,n){e.key==="Escape"&&(e.currentTarget.blur(),x.expand(n,!1))}$Define(){super.$Define(),this.classes.add(this,"pd-listing")}};o(nr,"$Listing");let te=nr;const tr=class tr extends P{constructor(){super(...arguments),this.$listing=void 0}$ListingBar(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.$listing;if(e===void 0)return null;const n=l(sd),t=l(ad);return d(D,{children:[e.files.map(a=>i(n,{listing:e,file:a},`${a.$identifier}${a.$type}`)),e.options(),i("span",{className:"pd-modes",children:i(t,{})})]})}$Define(){super.$Define(),this.classes.add(this,"pd-listing-bar")}};o(tr,"$ListingBar");let Oi=tr;const ir=class ir extends L{constructor(){super(...arguments),this.$listing=void 0,this.$illustrator=void 0,this.$file=void 0}get holder(){return this.$illustrator??this.$listing}get on(){return this.$file!==void 0&&this.holder?.openFile===this.$file}get name(){return this.$file===void 0?"":he(this.$file)}$FileTab(...e){this.$Writing(...e),this.containers.replace(this,"span","button")}container(e){return super.container({type:"button","aria-pressed":this.on,onClick:o(()=>this.press(),"onClick"),...e})}write(){return d(D,{children:[i("span",{className:"pd-mark",children:"‹›"}),i("span",{className:"pd-tab-name",children:this.name})]})}press(){const e=this.holder?.editor;e!==void 0&&this.$file!==void 0&&(e.$openFile=this.$file),this.$illustrator!==void 0&&(this.$illustrator.$expanded=!1)}$Define(){super.$Define(),this.classes.add(this,"pd-file-tab")}};o(ir,"$FileTab");let Ci=ir;const td=o(p=>[...new Set((p?.text.find(te)??[]).flatMap(e=>e.files))],"chapterTabs"),ar=class ar extends P{constructor(){super(...arguments),this.$popOut=void 0,this.$expanded=!1,this.shown=3,this._drawn=[]}get editor(){return this.book?.annotations.expressed(pe)}get open(){const e=this.book;return e?.bookmark??e?.cover}get illustrations(){return this.open?.text.find(te)??[]}get tabs(){return td(this.open)}get openFile(){const e=this.tabs,n=this.editor?.$openFile;return n!==void 0&&e.includes(n)?n:e[0]}get front(){const e=this.tabs;if(e.length<=this.shown)return e;const n=this.openFile,t=e.slice(0,this.shown-1);return[...t,n!==void 0&&!t.includes(n)?n:e[this.shown-1]]}get rest(){const e=this.front;return this.tabs.filter(n=>!e.includes(n))}$Illustrator(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.open,n=this.openFile;if(e===void 0||n===void 0)return null;const t=l(Np),a=l(nd),s=this.illustrations.filter(r=>r.files.includes(n));return this._drawn=this.kept(s),d(D,{children:[i(t,{illustrator:this,children:i(a,{place:`${this.book?.title?.name??""} / Illustrator`,interactives:lp})}),i("div",{className:"pd-illustrations",children:this._drawn.map(r=>{const c=r.component,h=this.place(r);return i("div",{className:s.includes(r)?"pd-drawn pa-shown":"pd-drawn","data-place":h,children:i(c,{chapter:r.chapter,identifier:r.$identifier,type:r.$type,illustrator:this})},h)})})]})}place(e){const{chapter:n}=e;return[bt(n),n?.text.find(te).indexOf(e)].join(" / ")}kept(e){const n=e.map(a=>this.place(a)),t=this._drawn.filter(a=>{const s=this.place(a);return e.includes(a)||!n.includes(s)&&this.isLoaded(s)});return[...new Set([...t,...e])]}isLoaded(e){return[...[...document.querySelectorAll(".pd-illustrator .pd-drawn")].find(({dataset:t})=>t.place===e)?.querySelectorAll("iframe")??[]].every(({contentDocument:t})=>t?.readyState==="complete"&&t.URL!=="about:blank")}$Define(){super.$Define(),this.classes.add(this,"pd-illustrator")}};o(ar,"$Illustrator");let Ai=ar;const sr=class sr extends P{constructor(){super(...arguments),this.$illustrator=void 0}$IllustratorBar(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.$illustrator;if(e===void 0)return null;const n=l(sd),t=l(Bp),a=l(ad),s=l(Rp),r=l(Dc),c=e.rest;return d(D,{children:[e.front.map(h=>i(n,{illustrator:e,file:h},`${h.$identifier}${h.$type}`)),c.length===0?null:i(t,{illustrator:e}),d("span",{className:"pd-modes",children:[i(a,{}),i(s,{illustrator:e}),i(r,{})]}),c.length===0||!e.$expanded?null:i("span",{className:"pd-tab-list",children:c.map(h=>i(n,{illustrator:e,file:h},`${h.$identifier}${h.$type}`))})]})}$Define(){super.$Define(),this.classes.add(this,"pd-listing-bar","pd-illustrator-bar")}};o(sr,"$IllustratorBar");let Ii=sr;const rr=class rr extends L{constructor(){super(...arguments),this.$illustrator=void 0}get count(){return this.$illustrator?.rest.length??0}$TabCount(...e){this.$Writing(...e),this.containers.replace(this,"span","button")}container(e){const n=this.count;return super.container({type:"button","aria-expanded":this.$illustrator?.$expanded===!0,"aria-label":`${n} more ${n===1?"tab":"tabs"}`,onClick:o(()=>this.press(),"onClick"),...e})}write(){return this.count}press(){const e=this.$illustrator;e!==void 0&&(e.$expanded=!e.$expanded)}$Define(){super.$Define(),this.classes.add(this,"pd-tab-count")}};o(rr,"$TabCount");let Ti=rr;const or=class or extends L{constructor(){super(...arguments),this.$illustrator=void 0}$PopOut(...e){this.$Writing(...e),this.containers.replace(this,"span","button")}container(e){return super.container({type:"button","aria-label":"open this tab in a browser tab of its own",onClick:o(()=>this.press(),"onClick"),...e})}write(){return null}press(){const e=this.$illustrator?.openFile;e!==void 0&&this.$illustrator?.$popOut?.(he(e))}$Define(){super.$Define(),this.classes.add(this,"pd-pop-out")}};o(or,"$PopOut");let Si=or;const bp=l(ki),kp=l(vi),vp=l(wi),wp=l($i),$p=l(yi),yp=l(xi),vo=l(Hn),Kn=l(te),id=l(Oi),xp=l(Ci),Op=l(Ai),Cp=l(Ii),Ap=l(Ti),Ip=l(Si),ad=kp,Tp=wp,Sp=yp,Dp=Kn,Pp=id,sd=xp,Np=Cp,Bp=Ap,Rp=Ip,dr=class dr extends P{constructor(){super(...arguments),this.here=-1,this._held=!1}get navigator(){return this.parent}get entries(){const e=this.book,n=[];for(const t of e?.margins??[]){const a=t.writing;if(a===void 0)continue;const s=C.of(t.$place),r=x.of(t.$place).trim();if(s.length===0&&r==="")continue;const c=J.copy(a.text).replace(/\s+/gu," ").trim(),h=rd(a),u=od(a)||h;for(const[m,b]of s){if(m==="highlight"){const[k,y]=b.split(" ").map(Number);n.push({margin:t,kind:m,text:Fp(Mp(a)??c,k,y)||c,group:u})}if(m==="bookmark"){const{number:k=0}=a;n.push({margin:t,kind:m,text:Wp(a)||c,group:h,figure:k>0?`Figure ${k}`:void 0})}}r!==""&&n.push({margin:t,kind:"note",text:r,group:u})}return[...n.filter(t=>t.kind==="bookmark"),...n.filter(t=>t.kind!=="bookmark")]}write(){const e=this.entries;if(e.length===0)return null;const n=this.navigator?.closed??[],t=this.navigator?.swapped??!1,a=l(Go),s=l(Yo),r=l(jc),c=l(Zo),h=l(xn);return d(D,{children:[d("span",{className:"pd-catalogue-head",children:[i(h,{children:"annotations"}),d("span",{className:"pd-turns",children:[i(s,{state:"left",label:"The annotation before",press:o(()=>this.step(-1),"press")}),i(s,{state:"right",label:"The next annotation",press:o(()=>this.step(1),"press")})]}),i(c,{label:t?"Move the annotations down":"Move the annotations up",state:t?"down":"up",press:o(()=>this.navigator?.swap(),"press")})]}),e.map((u,m)=>d(Ie,{children:[u.group!==e[m-1]?.group?i("span",{className:"pd-catalogue-group",children:i(a,{label:n.includes(u.group)?`Open ${u.group}`:`Close ${u.group}`,state:n.includes(u.group)?"closed":"open",press:o(()=>this.navigator?.fold(u.group),"press"),children:u.group})}):null,n.includes(u.group)?null:d("span",{className:`pd-catalogue-entry pd-catalogue-${u.kind}${m===this.here?" pa-here":""}`,children:[i(r,{state:u.kind,label:`Delete this ${u.kind}`,press:o(()=>this.remove(u),"press")}),i(a,{label:u.text,press:o(()=>this.visit(m),"press"),children:u.text}),u.figure===void 0?null:i("span",{className:"pd-catalogue-figure",children:u.figure})]})]},`${u.margin.$place} ${u.kind}`))]})}visit(e){const n=this.entries[e];n!==void 0&&(this.here=e,this._held=!0,this.navigator?.fold(n.group,!1),this.book?.visit(n.margin,n.kind))}step(e){const n=this.turn(e);n>=0&&this.visit(n)}turn(e){const n=this.entries,t=n.length;if(t===0)return-1;if(this.here>=0&&this.here<t)return(this.here+e+t)%t;const a=innerHeight*.4,s=n.map(r=>wo(r)?.top);if(e>0){const r=s.findIndex(c=>c!==void 0&&c>a);return r===-1?0:r}for(let r=t-1;r>=0;r-=1)if(s[r]!==void 0&&(s[r]??0)<=a)return r;return t-1}locate(){if(!this._held){const e=innerHeight*.4;let n=-1,t=1/0;this.entries.forEach((a,s)=>{const r=wo(a);if(r===void 0||r.bottom<0||r.top>innerHeight)return;const c=Math.abs(r.top-e);c<t&&(t=c,n=s)}),n!==this.here&&(this.here=n)}}release(){this._held=!1}remove(e){const n=this.book;e.kind==="highlight"&&e.margin.highlight(),e.kind==="bookmark"&&n?.bookmarkAt(e.margin),e.kind==="note"&&(x.write(e.margin.$place,""),x.expand(e.margin.$place,!1)),n?.relocate()}$Define(){super.$Define(),this.classes.add(this,"pd-annotation-catalogue")}};o(dr,"$AnnotationCatalogue");let hn=dr;function wo(p){const e=document.getElementById(String(p.margin.writing?.id.value??""));if(e===null)return;const n=C.content(p.margin.$place,"fold");if(!e.checkVisibility({visibilityProperty:!0})&&n!==void 0&&n!==""){const t=p.margin.book?.margins.find(a=>a.$place===n)?.writing;return t===void 0?void 0:document.getElementById(String(t.id.value??""))?.getBoundingClientRect()}if(e.checkVisibility({visibilityProperty:!0})){if(p.kind==="highlight"){const t=p.margin.highlighted,a=t===void 0?void 0:ge(e,t[0],t[1]);if(a!==void 0){const s=document.createRange();return s.setStart(a.startContainer,a.startOffset),s.setEnd(a.endContainer,a.endOffset),s.getBoundingClientRect()}}return p.kind==="note"?e.querySelector(":scope > textarea.pd-note")?.getBoundingClientRect()??e.getBoundingClientRect():e.getBoundingClientRect()}}o(wo,"boxOf");function Mp(p){const e=document.getElementById(String(p.id.value??""));return e===null?void 0:ze(e).map(n=>n.data).join("")}o(Mp,"shown");function Wp(p){const{$name:e=""}=p;return e||od(p)||rd(p)}o(Wp,"shortName");function rd(p){return p.chapter?.title?.name??""}o(rd,"titleOf");function od(p){let e=p;for(;e.parent instanceof we&&e.parent!==e&&!(e instanceof z);)if(e=e.parent,e instanceof A){const n=e.text.find(Me)[0];return n===void 0?"":n.name.replace(/\s+/gu," ").trim()}return""}o(od,"sectionOf");function Fp(p,e,n){let t=Math.max(0,e),a=Math.min(p.length,n);for(;t>0&&!/\s/u.test(p[t-1]);)t-=1;for(;a<p.length&&!/\s/u.test(p[a]);)a+=1;return p.slice(t,a).replace(/\s+/gu," ").trim()}o(Fp,"wholeWords");const Ep=l(hn),cr=class cr extends P{constructor(){super(...arguments),this.here=-1}get open(){return this.book?.bookmark}get sections(){const e=o(t=>t.mention!==void 0,"named");return(this.open?.text.find(A).filter(e)??[]).flatMap(t=>[t,...t.text.find(A).filter(e)])}write(){const e=this.sections;if(e.length===0)return null;const n=this.here,t=this.open,a=l(xn);return d(D,{children:[d("span",{className:"pd-catalogue-head",children:[i(a,{children:"sections"}),d("span",{className:"pd-turns",children:[this.turn(e[n-1]?.mention?.identifier,"◁"),this.turn(e[n+1]?.mention?.identifier,"▷")]},n)]}),i("span",{className:"pd-catalogue-group",children:this.turn(t?.mention?.identifier,t?.title?.name)},t?.mention?.identifier),e.map((s,r)=>i("span",{className:[this.groups(s)?"pd-catalogue-group":"pd-catalogue-entry",r===n?"pa-here":""].filter(Boolean).join(" "),children:this.turn(s.mention?.identifier,s.canonical?.name)},s.mention?.identifier))]})}groups(e){return e.parent===this.open&&e.text.find(A).some(n=>n.mention!==void 0)}locate(){const e=this.sections.map(r=>String(r.canonical?.id.value??"")),n=innerHeight*.4,t=e.findLastIndex(r=>{const c=document.getElementById(r);return c!==null&&c.checkVisibility({visibilityProperty:!0})&&c.getBoundingClientRect().top<=n}),s=Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight?Math.max(t,e.indexOf(this.book?.spot??"")):t;s!==this.here&&(this.here=s)}turn(e,n){const t=l(F),a=l(Ce);return e===void 0?i(t,{children:n}):d(t,{children:[i(a,{children:e}),n]})}$Define(){super.$Define(),this.classes.add(this,"pd-section-catalogue")}};o(cr,"$SectionCatalogue");let Jn=cr;const Lp=l(Jn);var jp=Object.defineProperty,_p=Object.getOwnPropertyDescriptor,qp=o((p,e,n,t)=>{for(var a=_p(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&jp(e,n,a),a},"__decorateClass$3");const pr=class pr extends Re{constructor(){super(...arguments),this.split=0,this.swapped=!1,this.folded=""}get closed(){try{return JSON.parse(this.folded||"[]")}catch{return[]}}fold(e,n=!this.closed.includes(e)){const t=this.closed.filter(s=>s!==e),a=JSON.stringify(n?[...t,e]:t);a!==(this.folded||"[]")&&(this.folded=a)}};o(pr,"$Arrangement");let Di=pr;const K=new Di,lr=class lr extends L{constructor(){super(...arguments),this.$branch=void 0,this.$file=void 0}get on(){return this.$branch?.open===!0&&this.$branch.openFile===this.$file}$Leaf(...e){this.$Writing(...e),this.containers.replace(this,"span","a")}container(e){return super.container({href:this.$branch?.meant?.mention?.identifier,"aria-current":this.on,onClick:o(()=>this.press(),"onClick"),...e})}write(){return this.$file===void 0?"":he(this.$file)}press(){this.$branch?.press(this.$file)}$Define(){super.$Define(),this.classes.add(this,"pd-leaf")}};o(lr,"$Leaf");let Vn=lr;const hr=class hr extends Vn{get on(){return!1}write(){return"☐"}$Define(){super.$Define(),this.classes.remove(this,"pd-leaf"),this.classes.add(this,"pd-canonical-interactive")}};o(hr,"$PageLeaf");let Pi=hr;const ur=class ur extends le{constructor(){super(...arguments),this.$shut=void 0}get standing(){return!1}get editor(){return this.book?.annotations.expressed(pe)}get meant(){const e=this.parent;if(!(e instanceof we)||e.is(fa))return;const[n]=[e,...e.text.find(L)].filter(a=>a.annotations.expressed(je)!==void 0),t=n?.annotations.expressed(je)?.identifier;if(!(t===void 0||t===""))return this.book?.text.find(G).find(a=>a.mention?.identifier===t)}get files(){return this.meant?.text.find(te)[0]?.files??[]}get open(){const e=this.meant;return e!==void 0&&this.book?.bookmark===e}get openFile(){const e=this.files,n=this.editor?.$openFile;return n!==void 0&&e.includes(n)?n:e[0]}$Branch(...e){this.$Format(...e);const n=l(Yp),t=l(Zp),a=l(qo);this.style=({className:s,children:r})=>{const c=this.files;return this.meant===void 0?i("div",{className:s,children:r}):c.length<2?d("div",{className:s,children:[i(t,{branch:this,file:c[0]}),r]}):d("div",{className:`${s??""} pd-folder`,children:[i(a,{folder:this}),r,i("span",{className:"pd-files",children:c.map(h=>d("span",{className:"pd-file",children:[i(t,{branch:this,file:h}),i(n,{branch:this,file:h})]},`${h.$identifier}${h.$type}`))})]})}}press(e){const n=this.editor;n!==void 0&&e!==void 0&&(n.$openFile=e)}defines(e){super.defines(e),e.classes.add(this,"pa-branch");const n=this.book;if(n===void 0)return;const t=this.open,a=[...e.classes].includes("pa-open");t&&!a&&e.classes.add(n,"pa-open"),!t&&a&&e.classes.revert(n)}erase(e){super.erase(e),e.classes.revert(this)}};o(ur,"$Branch");let un=ur;const gr=class gr extends L{constructor(){super(...arguments),this.$chapter=void 0}$Turn(...e){this.$Writing(...e),this.containers.replace(this,"span","a")}container(e){return super.container({href:this.$chapter?.mention?.identifier,...e})}$Define(){super.$Define(),this.classes.add(this,"pd-turn")}};o(gr,"$Turn");let Ni=gr;const mr=class mr extends P{get covers(){return this.book?.text.find(G).filter(e=>e.annotations.expressed(Wn)!==void 0)??[]}get chapters(){return this.book?.text.find(G).filter(e=>e.numbered)??[]}get gathered(){return this.covers.length>0&&this.chapters.every(e=>e.annotations.expressed(Ae)!==void 0)}get places(){return this.gathered?this.covers:this.chapters}get at(){if(!this.gathered){const n=this.book?.bookmark;return this.chapters.findIndex(t=>t===n)}const e=this.chapter?.annotations.expressed(Je)?.name??"";return e===""?-1:this.covers.findIndex(n=>n.annotations.expressed(Ae)?.name===e)}get navigator(){return this.chapter?.annotations.expressed(Je)}write(){const e=this.places,n=this.at,t=K.swapped,a=l(xn),s=l(Xp),r=l(Zo);return d(D,{children:[i(a,{children:"contents"}),e.length===0?null:d("span",{className:"pd-turns",children:[i(s,{chapter:n<1?void 0:e[n-1],children:"◁"}),i(s,{chapter:e[n+1],children:"▷"})]}),i(r,{label:t?"Move the contents up":"Move the contents down",state:t?"up":"down",press:o(()=>this.navigator?.swap(),"press")})]})}$Define(){super.$Define(),this.classes.add(this,"pd-parts")}};o(mr,"$PartNavigation");let Un=mr;const fr=class fr extends le{constructor(){super(...arguments),this.specification=new Gn,this.style=ve.div.withConfig({componentId:"content-catalogue-style"})`
        & > .pd-parts, & > .pd-annotation-catalogue, & > .pd-divider, .pd-section-catalogue, .pd-files, a.pd-canonical-interactive, .pd-toggle { display: none; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) { display: grid; grid-template-rows: auto minmax(0, 1fr) 9px fit-content(30%); grid-template-areas: 'head' 'tree' 'divider' 'annotations'; height: 100%; }
        .pd-book.pa-editing &[data-split]:has(> .pd-annotation-catalogue:not(:empty)) { grid-template-rows: auto minmax(0, 1fr) 9px minmax(0, calc((1 - var(--split)) * 100% - 9px)); }
        .pd-book.pa-editing &[data-swapped]:has(> .pd-annotation-catalogue:not(:empty)) { grid-template-rows: minmax(0, calc(var(--split, .5) * 100%)) 9px auto minmax(0, 1fr); grid-template-areas: 'annotations' 'divider' 'head' 'tree'; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-parts { grid-area: head; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-places { grid-area: tree; min-height: 0; overflow-y: auto; scrollbar-width: none; overscroll-behavior: contain; }
        .pd-book.pa-editing & > .pd-annotation-catalogue:not(:empty) { display: block; grid-area: annotations; min-height: 0; margin: 0; padding: 0 0 10px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, ${({theme:e})=>e.ink} 18%, ${({theme:e})=>e.paper}) transparent; overscroll-behavior: contain; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-divider { display: block; grid-area: divider; position: relative; cursor: row-resize; touch-action: none; outline: 0; }
        .pd-book.pa-editing & > .pd-divider::before { content: ''; position: absolute; inset-inline: 0; inset-block-start: 4px; block-size: 1px; background: color-mix(in srgb, ${({theme:e})=>e.ink} 9%, ${({theme:e})=>e.paper}); transition: background .15s ease; }
        .pd-book.pa-editing & > .pd-divider::after { content: ''; position: absolute; inset-block-start: 3px; inset-inline-start: 50%; inline-size: 28px; block-size: 3px; margin-inline-start: -14px; border-radius: 2px; background: color-mix(in srgb, ${({theme:e})=>e.ink} 32%, ${({theme:e})=>e.paper}); opacity: 0; transition: opacity .15s ease; }
        .pd-book.pa-editing & > .pd-divider:is(:hover, :focus-visible, :active)::before { background: color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 65%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & > .pd-divider:is(:hover, :focus-visible, :active)::after { opacity: 1; }
        .pd-book.pa-editing & .pd-swap-interactive { position: relative; display: grid; place-items: center; order: 4; flex: none; width: 16px; height: 22px; margin-inline: 6px -4px; padding: 0; border: 0; background: none; color: color-mix(in srgb, ${({theme:e})=>e.ink} 50%, ${({theme:e})=>e.paper}); cursor: pointer; }
        .pd-book.pa-editing & .pd-swap-interactive:is(:hover, :focus-visible) { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-swap-interactive > .pd-tip, .pd-book.pa-editing & .pd-catalogue-head .pd-turns .pd-tip { inset-inline: auto -4px; transform: none; }
        .pd-book.pa-editing &:not(:has(> .pd-annotation-catalogue:not(:empty))) .pd-swap-interactive { display: none; }
        .pd-book.pa-editing & .pd-catalogue-head + * { margin-block-start: 6px; }
        .pd-book.pa-editing & .pd-annotation-catalogue .pd-interactive { position: relative; padding: 0; border: 0; background: none; font: inherit; letter-spacing: inherit; color: inherit; text-align: start; cursor: pointer; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns { display: flex; gap: 2px; letter-spacing: 0; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive { display: grid; place-items: center; width: 13px; height: 22px; color: color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive:is(:hover, :focus-visible) { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group { display: block; height: 22px; padding: 0 12px 0 1.5rem; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive { display: block; box-sizing: border-box; width: 100%; height: 22px; padding-inline-start: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive::before { content: ''; position: absolute; inset-block-start: 6px; inset-inline-start: 5px; box-sizing: border-box; width: 6px; height: 6px; border: solid color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive[data-state='closed']::before { inset-block-start: 8px; inset-inline-start: 3px; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive:is(:hover, :focus-visible) { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive:is(:hover, :focus-visible)::before { border-color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry { position: relative; display: flex; align-items: center; height: 22px; padding: 0 12px 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; white-space: nowrap; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-remove-interactive { display: grid; place-items: center start; flex: none; box-sizing: border-box; width: 16px; height: 22px; padding-inline-start: 2px; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:nth-child(2) { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-remove-interactive > .pd-shape { grid-area: 1 / 1; transition: opacity .12s ease; }
        .pd-book.pa-editing & .pd-remove-interactive:not(:hover, :focus-visible) > .pd-shape + .pd-shape, .pd-book.pa-editing & .pd-remove-interactive:is(:hover, :focus-visible) > .pd-shape:first-child { opacity: 0; }
        .pd-book.pa-editing & .pd-catalogue-figure { flex: none; margin-inline-start: .6em; font-size: 12px; color: color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry:is(:hover, .pa-here) { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry.pa-here { border-inline-start-color: ${({theme:e})=>e.link}; }
        .pd-book.pa-editing & .pd-section-catalogue:not(:empty) { display: block; margin: 0; padding: 0 0 14px; border-block-start: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 7%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue a { color: inherit; text-decoration: none; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns { color: color-mix(in srgb, ${({theme:e})=>e.ink} 25%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns > a { color: color-mix(in srgb, ${({theme:e})=>e.ink} 60%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns > a:hover { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-group { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a { display: flex; flex: 1; align-items: center; min-width: 0; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a::before { content: ''; flex: none; box-sizing: border-box; width: 8px; height: 8px; margin-inline: 4px; border: 1px solid color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a > * { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & :is(a.pd-canonical-interactive:has(+ a > .pd-paragraph.pa-open), .pd-catalogue-entry.pa-here > a)::before { border-color: oklch(from ${({theme:e})=>e.dougsTiffanyBlue} .58 max(c, .085) h); background: color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 45%, transparent); }
        .pd-book.pa-editing & { font: 400 13px/22px ${({theme:e})=>e.font}; color: color-mix(in srgb, ${({theme:e})=>e.ink} 78%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty), .pd-book.pa-editing & .pd-catalogue-head { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: nowrap; align-items: center; min-height: 33px; margin: 0; padding: 0 10px 0 1.5rem; background: ${({theme:e})=>e.tint}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({theme:e})=>e.ink} 7%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing.pa-paper & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-paper & .pd-catalogue-head { background: ${({theme:e})=>e.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({theme:e})=>e.ink} 8%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing.pa-band & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-band & .pd-catalogue-head { box-shadow: none; }
        .pd-book.pa-editing.pa-rule & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-rule & .pd-catalogue-head { background: ${({theme:e})=>e.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 70%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing.pa-wash & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-wash & .pd-catalogue-head { background: ${({theme:e})=>e.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({theme:e})=>e.ink} 6%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & > .pd-places > :not(.pd-section-catalogue) { padding: 10px 12px 14px 1.5rem; }
        .pd-book.pa-editing & > .pd-parts > .pd-navigator-interactives { order: 1; flex: none; margin-inline: auto .3em; }
        .pd-book.pa-editing & > .pd-parts > .pd-navigator-interactives > * { opacity: 1; visibility: visible; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-navigator-interactives) .pd-turns { margin-inline-start: 0; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-note) { flex-wrap: wrap; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-note) > :not(.pd-note) { min-block-size: 33px; align-content: center; }
        .pd-book.pa-editing & > .pd-parts > .pd-note { flex: 0 0 calc(100% + 10px + 1.5rem); order: 5; box-sizing: border-box; width: auto; margin: 0 -10px 0 -1.5rem; }
        .pd-book.pa-editing & > .pd-parts .pd-label, .pd-book.pa-editing & .pd-catalogue-head .pd-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: normal; letter-spacing: .04em; opacity: 1; color: color-mix(in srgb, ${({theme:e})=>e.ink} 70%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turns, .pd-book.pa-editing & .pd-catalogue-head .pd-turns { order: 2; margin-inline-start: auto; font-size: 11px; white-space: nowrap; letter-spacing: .3em; }
        .pd-book.pa-editing & > .pd-parts .pd-turn { color: color-mix(in srgb, ${({theme:e})=>e.ink} 25%, ${({theme:e})=>e.paper}); text-decoration: none; }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href] { color: color-mix(in srgb, ${({theme:e})=>e.ink} 60%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href]:hover { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-section { margin: 0; }
        .pd-book.pa-editing & .pd-section .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph { display: block; margin: 0; padding: 0; font: inherit; color: color-mix(in srgb, ${({theme:e})=>e.ink} 78%, ${({theme:e})=>e.paper}); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section .pd-paragraph:has(> a + a) { display: flex; gap: .3em; }
        .pd-book.pa-editing & .pd-section .pd-paragraph:has(> a + a) > a:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section > :first-child { display: block; }
        .pd-book.pa-editing & .pd-toggle { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 22px; vertical-align: top; cursor: pointer; color: color-mix(in srgb, ${({theme:e})=>e.ink} 55%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-toggle::before { content: ''; box-sizing: border-box; width: 6px; height: 6px; margin: 0 0 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-toggle[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-toggle:hover { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-chapter:has(> .pd-section > :first-child > .pd-heading:not(.pd-fold)) > .pd-section > :first-child:has(> .pd-fold) { margin-inline-start: -16px; }
        .pd-book.pa-editing & .pd-section > :not(:first-child) { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; margin: 0 0 0 -1.5rem; padding: 0 0 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; }
        .pd-book.pa-editing & .pd-section > :not(:first-child):has(.pd-paragraph.pa-open) { border-inline-start-color: ${({theme:e})=>e.link}; }
        .pd-book.pa-editing.pa-wash & .pd-section > :not(:first-child):has(.pd-paragraph.pa-open) { background: color-mix(in srgb, ${({theme:e})=>e.dougsTiffanyBlue} 10%, ${({theme:e})=>e.paper}); }
        .pd-book.pa-editing & .pd-section > .pd-section { display: block; margin: 0; padding: 0 0 0 8px; border: 0; }
        .pd-book.pa-editing & .pd-section > .pd-section > :not(:first-child) { margin: 0 0 0 calc(-1.5rem - 8px); padding: 0 0 0 calc(1.5rem + 16px); }
        .pd-book.pa-editing & .pd-section > :first-child:has(.pd-toggle[aria-expanded='false']) ~ * { display: none; }
        .pd-book.pa-editing & .pd-section.pa-open > :first-child .pd-heading, .pd-book.pa-editing & .pd-section:has(> .pd-section.pa-open) > :first-child .pd-heading, .pd-book.pa-editing & .pd-section:not(:has(.pd-fold)) .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph.pa-open, .pd-book.pa-editing & .pd-leaf[aria-current='true'] { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & a.pd-canonical-interactive { display: flex; align-items: center; justify-content: center; width: 16px; height: 22px; font-size: 0; color: color-mix(in srgb, ${({theme:e})=>e.ink} 45%, ${({theme:e})=>e.paper}); text-decoration: none; }
        .pd-book.pa-editing & a.pd-canonical-interactive::before { content: ''; box-sizing: border-box; width: 8px; height: 8px; border: 1px solid currentColor; }
        .pd-book.pa-editing & a.pd-canonical-interactive:hover { color: ${({theme:e})=>e.ink}; }
        .pd-book.pa-editing & .pd-folder > .pd-files { display: block; grid-column: 1 / -1; }
        .pd-book.pa-editing & .pd-folder > .pd-toggle[aria-expanded='false'] ~ .pd-files { display: none; }
        .pd-book.pa-editing & .pd-file { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; padding: 0 0 0 8px; }
        .pd-book.pa-editing & .pd-leaf { display: block; color: inherit; text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    `,this._dragging=!1}get closed(){return K.closed}get swapped(){return K.swapped}get share(){const e=this._element,n=e?.querySelector(":scope > .pd-divider");return e===void 0||n===null||n===void 0||e.clientHeight===0?K.split:(n.getBoundingClientRect().top-e.getBoundingClientRect().top)/e.clientHeight}get parts(){return(this.chapter?.text.find(A)??[]).flatMap(n=>[n,...n.text.find(A)]).filter(n=>n.text.find(Oe).length>0)}get name(){const e=this.chapter?.book?.bookmark?.annotations.expressed(Ae)?.name??"";return e===""?this.parts[0]?.text.find(Oe)[0]?.name??"":e}get section(){return this.name===""?void 0:this.parts.find(e=>e.text.find(Oe)[0]?.name===this.name)}get layer(){if(this._layer!==void 0)return this._layer;const e=this.style,[n,t,a]=[...this.text],s=l(n),r=l(t),c=l(a);return this._layer=({className:h,children:u})=>d(e,{className:h,ref:o(m=>this.hold(m),"ref"),children:[i(s,{}),d("div",{className:"pd-places",children:[u,i(r,{})]}),i("span",{className:"pd-divider",role:"separator","aria-orientation":"horizontal","aria-label":"Share the Navigator between the contents and the annotations",tabIndex:0,onPointerDown:o(m=>this.grab(m),"onPointerDown"),onPointerMove:o(m=>this.drag(m),"onPointerMove"),onPointerUp:o(m=>this.drop(m),"onPointerUp"),onKeyDown:o(m=>this.nudge(m),"onKeyDown")}),i(c,{})]})}hold(e){e!==null&&(this._element=e,this.arrange(K.split))}arrange(e){const n=this._element;n!==void 0&&(n.toggleAttribute("data-swapped",K.swapped),n.toggleAttribute("data-split",e>0),e>0?n.style.setProperty("--split",String(e)):n.style.removeProperty("--split"),n.querySelector(":scope > .pd-divider")?.setAttribute("aria-valuenow",String(Math.round(this.share*100))))}swap(){K.split=this.share,K.swapped=!K.swapped,this.arrange(K.split)}fold(e,n){K.fold(e,n)}locate(){this.text.find(Jn)[0]?.locate(),this.text.find(hn)[0]?.locate()}release(){this.text.find(hn)[0]?.release()}grab(e){e.button===0&&(e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),this._dragging=!0)}drag(e){this._dragging&&this.arrange(this.shareAt(e.clientY))}drop(e){this._dragging&&(this._dragging=!1,K.split=this.shareAt(e.clientY),this.arrange(K.split))}nudge(e){const n=e.key==="ArrowUp"?-22:e.key==="ArrowDown"?22:0,t=this._element;if(n===0||t===void 0)return;e.preventDefault();const a=t.getBoundingClientRect();K.split=this.shareAt(a.top+this.share*a.height+4+n),this.arrange(K.split)}shareAt(e){const n=this._element;if(n===void 0||n.clientHeight===0)return K.split;const t=n.getBoundingClientRect(),a=77;return Math.min(Math.max(e-4-t.top,a),t.height-9-a)/t.height}defines(e){e.classes.add(this,"pa-content-catalogue"),e.containers.add(this,this.layer);const n=this.section,t=this.parts.find(a=>[...a.classes].includes("pa-open"));t!==n&&(t?.classes.revert(e),n?.classes.add(e,"pa-open"))}erase(e){e.containers.revert(this),e.classes.revert(this)}$Define(){super.$Define();const e=l(Qp),n=l(Lp),t=l(Ep);this.text.add(this,i(e,{}),i(n,{}),i(t,{}))}};o(fr,"$ContentCatalogue");let Je=fr;const ht=class ht extends ae{defines(e){for(const n of e.annotations.after(this))n instanceof ht&&e.annotations.express(n,!1)}};o(ht,"$NavigatorLook");let Se=ht;const br=class br extends Se{defines(e){super.defines(e),e.classes.add(this,"pa-whisper")}};o(br,"$Whisper");let Bi=br;const kr=class kr extends Se{defines(e){super.defines(e),e.classes.add(this,"pa-paper")}};o(kr,"$Paper");let Ri=kr;const vr=class vr extends Se{defines(e){super.defines(e),e.classes.add(this,"pa-band")}};o(vr,"$Band");let Mi=vr;const wr=class wr extends Se{defines(e){super.defines(e),e.classes.add(this,"pa-rule")}};o(wr,"$Rule");let Wi=wr;const $r=class $r extends Se{defines(e){super.defines(e),e.classes.add(this,"pa-wash")}};o($r,"$Wash");let Fi=$r;const yr=class yr extends P{write(){const e=l(Jo),n=[Li,$o,yo,xo,Oo];return d(D,{children:[i(e,{annotation:Li,family:n,children:"A Whisper"}),i(e,{annotation:$o,family:n,children:"B Paper"}),i(e,{annotation:yo,family:n,children:"C Band"}),i(e,{annotation:xo,family:n,children:"D Rule"}),i(e,{annotation:Oo,family:n,children:"E Wash"})]})}$Define(){super.$Define(),this.classes.add(this,"pd-looks")}};o(yr,"$Looks");let Ei=yr;const xr=class xr extends H{$isOnATableOfContents(e){T(e instanceof G&&e.is($n),"a content catalogue is an annotation on a table of contents, and this is not one")}};o(xr,"ContentCatalogueSpecification");let Gn=xr;qp([S("a content catalogue is an annotation on a table of contents")],Gn.prototype,"$isOnATableOfContents");const zp=l(Vn),Hp=l(Pi),Kp=l(un),Jp=l(Ni),Vp=l(Un),Up=l(Je),Li=l(Bi),$o=l(Ri),yo=l(Mi),xo=l(Wi),Oo=l(Fi),Gp=l(Ei),Yp=zp,Zp=Hp,Xp=Jp,Qp=Vp;var el=Object.defineProperty,nl=Object.getOwnPropertyDescriptor,Ye=o((p,e,n,t)=>{for(var a=nl(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&el(e,n,a),a},"__decorateClass$2");const Co=o(p=>p.reduce((e,n)=>e+[...n.text].length,0),"width"),nn=class nn{constructor(e,n=()=>{}){this.glosses=new Map;const t=new Map;for(const a of e){const s=nn.words(a.name).toLowerCase();t.set(s,[...t.get(s)??[],a])}for(const[a,s]of t){const r=s.find(u=>u.where==="manual")??s.find(u=>u.where==="planned")??s[0],c=s.every(u=>u.where!=="package")&&s.some(u=>u.where==="manual"),h=s.map(u=>u.says).find(u=>u!=="")??"";this.glosses.set(a,{name:nn.words(r.name),tone:c?"tm":s.some(u=>u.typed)?"ty":"tw",planned:s.every(u=>u.planned),says:h===""?"":`${h[0].toUpperCase()}${h.slice(1)}.`,address:n(r)})}}static words(e){return e.replace(/^\$/u,"").replace(new RegExp("([\\p{Ll}\\p{N}])(\\p{Lu})","gu"),"$1 $2")}get empty(){return this.glosses.size===0}find(e){const n=e.toLowerCase(),t=this.glosses.get(n);if(t!==void 0)return t;const a=[...this.glosses.entries()].filter(([s])=>s.endsWith(` ${n}`));return a.length===1?a[0][1]:void 0}};o(nn,"Glossary");let Yn=nn;const gn=o(p=>{const e=[];for(const n of p.replace(/\r\n/gu,`
`).split(`
`)){const t=/^\[ (.+?) \]\s*$/u.exec(n);if(t!==null){e.push({name:t[1].trim(),characters:""});continue}e.length===0&&e.push({name:"",characters:""}),e[e.length-1].characters+=`${n}
`}return e.filter(n=>n.characters.trim()!=="")},"parsePlates"),mn=o(p=>p===void 0?[]:me(p).filter(e=>e instanceof De),"chapterDiagrams"),tn=class tn{constructor(e,n){this.rows=[],this.width=0,this.glossary=n;const t=e.replace(/^(?:[ \t]*\n)+/u,"").replace(/\s+$/u,"").split(`
`),a=Math.max(0,...t.map(s=>[...s].length));this.width=a,this.cells=t.map(s=>{const r=[...s];for(;r.length<a;)r.push(" ");return r.map(c=>({ch:c,mark:tn.line(c)||c==="·"?"pd-l":c===" "?"":"pd-c"}))}),this.box(),this.cells.forEach((s,r)=>this.read(s,r)),this.cells.forEach((s,r)=>s.forEach((c,h)=>this.relate(c,h,r))),this.rows=this.cells.map(s=>{const r=[];for(const c of s){const h=c.inside===!0?tn.inside(r):void 0;h!==void 0&&(h.text+=c.ch);const u=h?.parts??r,m=u[u.length-1];m!==void 0&&m.mark===c.mark&&m.name===c.name&&m.end===c.end?m.text+=c.ch:u.push({text:c.ch,mark:c.mark,name:c.name,end:c.end})}return r})}static inside(e){const n=e[e.length-1];if(n?.parts!==void 0)return n;const t={text:"",mark:"pd-in",parts:[]};return e.push(t),t}static line(e){return/[─-╿]/u.test(e)}tone(e,n){return this.glossary.find(e)?.tone??(n?"ty":"tw")}named(e,n){return this.glossary.find(e)!==void 0||this.glossary.empty&&n}box(){const e=this.cells;for(let n=0;n<e.length;n+=1)for(let t=0;t<e[n].length;t+=1){const a=e[n][t].ch;if(!"╭┏┌".includes(a))continue;let s=t+1;for(;s<e[n].length&&"─━┬┯┴┷".includes(e[n][s].ch);)s+=1;if(!"╮┓┐".includes(e[n][s]?.ch??" "))continue;let r=n+1;for(;r<e.length&&"│┃├┤".includes(e[r][t].ch);)r+=1;if(!"╰┗└".includes(e[r]?.[t]?.ch??" "))continue;const c=[];for(let k=n+1;k<r;k+=1)c.push(e[k].slice(t+1,s).map(y=>y.ch).join("").trim());const h=c.join(" ").trim(),u=this.named(h,!0)?h:void 0,m=this.tone(h,!1),b=a==="┏";for(let k=n;k<=r;k+=1)for(let y=t;y<=s;y+=1){const N=e[k][y];N.box=!0,N.name=u,N.end=s+1,k===n||k===r||y===t||y===s?N.mark=`pd-f pd-${m}${b?" pd-o":""}`:N.inside=!0}}}read(e,n){const t=e.map(s=>s.ch).join(""),a=o(s=>[...t.slice(0,s)].length,"at");for(const s of t.matchAll(/‹([^›]+)›(¹?)/gu)){const r=a(s.index??0),c=s[1],h=this.glossary.find(c),u=h?.tone==="tm"?"tm":"ty",m=[...s[0]].length;for(let b=0;b<m;b+=1)Object.assign(e[r+b],{mark:`pd-b pd-${u} pd-chip`,name:h===void 0&&!this.glossary.empty?void 0:c,end:r+m});for(let b=1;b<=[...c].length;b+=1)e[r+b].mark=`pd-t pd-${u} pd-chip${h?.planned?" pd-p":""}`}for(const s of t.matchAll(new RegExp("\\p{Lu}\\p{L}*(?: \\p{Lu}\\p{L}*)*","gu"))){const r=a(s.index??0);if(e[r].mark.includes("pd-chip"))continue;const c=s[0].split(" ");for(let h=0;h<c.length;){let u=c.length;for(;u>h&&!this.named(c.slice(h,u).join(" "),e[r].box===!0);)u-=1;if(u===h){h+=1;continue}const m=c.slice(h,u).join(" "),b=r+c.slice(0,h).join(" ").length+(h>0?1:0),k=this.glossary.find(m);for(let y=0;y<m.length;y+=1)Object.assign(e[b+y],{mark:`pd-n pd-${this.tone(m,!1)}${k?.planned?" pd-p":""}`,name:e[b+y].name??m});h=u}}for(const s of t.matchAll(/\b(?:has many|has one|is a type of|is a|is in it)\b/gu)){const r=a(s.index??0);if(e[r].name!==void 0)continue;const c=this.near(n,r);for(let h=0;h<[...s[0]].length;h+=1)e[r+h].ch!==" "&&(e[r+h].mark=`pd-r pd-${c}`);for(let h=r+[...s[0]].length+1;e[h]?.ch==="─";h+=1)e[h].mark=`pd-${c}`}}relate(e,n,t){const a=this.cells[t];if(e.ch==="◆"||e.ch==="△"){const s=e.ch==="◆"?"d":"k";e.mark=`pd-x pd-${s}`;for(let c=n+1;a[c]?.ch==="─";c+=1)a[c].mark=`pd-${s}`;const r=[0,-1,-2,-3].map(c=>n+c).find(c=>this.among(a[c],"│┃")&&a[c].box!==!0);r!==void 0?this.flood(r,t,s):(this.among(this.cells[t-1]?.[n],"│┃┯┬")||this.among(this.cells[t+1]?.[n],"│┃├"))&&this.flood(n,t,s)}if(e.ch==="▶"){const s=this.near(t,n);e.mark=`pd-x pd-${s}`;for(let r=n-1;a[r]?.ch==="─";r-=1)a[r].mark=`pd-${s}`}}among(e,n){return e!==void 0&&e.ch!==""&&n.includes(e.ch)}near(e,n){for(let t=0;t<=1;t+=1){let a,s=1/0;for(const r of[this.cells[e-t],this.cells[e+t]])r?.forEach((c,h)=>{(c.ch==="◆"||c.ch==="△")&&Math.abs(h-n)<s&&(s=Math.abs(h-n),a=c.ch==="◆"?"d":"k")});if(a!==void 0)return a}return"d"}flood(e,n,t){const a=this.cells;this.among(a[n][e],"│┃")&&(a[n][e].mark=`pd-${t}`);for(const s of[-1,1])for(let r=n+s;a[r]?.[e]!==void 0;r+=s){const c=a[r][e];if("│┃┼".includes(c.ch)){c.mark=`pd-${t}`;continue}if("┬┴┯┷".includes(c.ch)){c.mark=`pd-${t}`;break}if("├╰└".includes(c.ch)){c.mark=`pd-${t}`;for(let h=e+1;a[r][h]?.ch==="─";h+=1)a[r][h].mark=`pd-${t}`;if(c.ch==="├")continue}break}}};o(tn,"PlateGrid");let Ve=tn;const tl=new Yn([]),ji={name:"",plate:-1,row:0,column:0,over:!1},Or=class Or extends te{constructor(){super(...arguments),this.$identifier="abstraction",this.diagrams=[".txt"],this.$lit=ji}get component(){return Oa}get files(){return super.files.filter(e=>this.diagrams.includes(e.$type))}get glossary(){return tl}get plates(){const e=this.openFile;return e===void 0?[]:gn(J.copy(e.text))}get chapterDiagrams(){return this._chapterDiagrams??=mn(this.chapter)}get principals(){const e=this.openFile;return this.chapterDiagrams.filter(n=>n.append===e&&n.annotations.contains(Zn))}write(){if(this.openFile===void 0||this.hidden)return null;const n=l(id),t=this.plates,a=this.$illustrator===void 0?[]:this.principals;return d(D,{children:[this.$illustrator===void 0?i(n,{listing:this}):this.options(),i("div",{className:"pd-plates",children:t.map((s,r)=>a.length===0||a.some(c=>c.$name===s.name)?this.plate(s,r):null)})]})}options(){return null}plateDiagram(e){const n=this.openFile;return e.name===""?void 0:this.chapterDiagrams.find(t=>t.$name===e.name&&t.append===n)}address(e){return`#${this.plateDiagram(e)?.address??an.slug(this.chapter?.title?.name??"")}`}lit(e,n){return n.plate===e?n.name:""}plate(e,n){const t=e.name===""?"this abstraction":e.name,a=this.place(...e.name===""?[]:[`[ ${e.name} ]`]),s=this.lit(n,this.$lit),r=this.plateDiagram(e),c=new Ve(e.characters,this.glossary);return d("section",{className:"pd-plate","data-diagram":e.name,style:this.columns(c),onClick:o(h=>this.pressed(e,h),"onClick"),children:[i("span",{className:"pd-plate-note",children:this.square(a,t)}),e.name===""?null:this.heading(this.title(e)),this.art(c,n),r===void 0?null:this.foot(e,r),this.noting.includes(a)?this.writing(a,t):null,s!==""&&this.noting.includes(this.place(s))?this.writing(this.place(s),s):null]},n)}figure(e,n){const t=gn(n.contents).findIndex(s=>s.name===e.name),a=new Ve(e.characters,this.glossary);return d("section",{ref:o(s=>n.listen(s),"ref"),className:"pd-plate","data-diagram":e.name,style:this.columns(a),children:[this.heading(this.bracketed(e)),this.art(a,t,n),this.caption(n)]})}columns(e){return{"--columns":Math.max(e.width,62)}}art(e,n,t){const a=t??this,s=a.$lit,r=this.lit(n,s);return d("pre",{className:"pd-art",children:[e.rows.map((c,h)=>d(Ie,{children:[c.map((u,m)=>this.piece(u,m,{plate:n,row:h,column:Co(c.slice(0,m))},t)),`
`]},h)),r===""?null:this.spot(a,s)]})}heading(e){return i("p",{className:"pd-head",children:e})}bracketed(e){return i("span",{className:"pd-on",children:`[ ${e.name} ]`})}caption(e){return d("p",{className:"pd-caption",children:[i("span",{className:"pd-label",children:`Figure ${e.number}`}),e.caption]})}foot(e,n){return d(D,{children:[i("button",{type:"button",className:"pd-to-figure","aria-label":`Figure ${n.number} in the chapter`,onClick:o(()=>this.turn(e),"onClick")}),this.caption(n)]})}title(e){return i("a",{className:"pd-on",href:this.address(e),children:`[ ${e.name} ]`})}piece(e,n,t,a){const s=e.parts;if(s!==void 0)return i("span",{className:e.mark,children:s.map((y,N)=>this.piece(y,N,{...t,column:t.column+Co(s.slice(0,N))},a))},n);const r=e.name;if(r===void 0)return e.mark===""?e.text:i("span",{className:e.mark,children:e.text},n);const c=a??this,h=this.glossary.find(r),u=x.shown&&x.of(c.place(r))!=="",m=c.$lit,b=[e.mark,r===m.name?"pa-lit":"",m.over&&r===m.name?"pa-over":"",u?"pa-noted":""].filter(Boolean).join(" "),k={...t,column:e.end??t.column+[...e.text].length};return h?.address===void 0?i("span",{className:b,title:h?.says||void 0,onMouseEnter:o(()=>this.light(c,r,k),"onMouseEnter"),onMouseLeave:o(()=>this.dim(c,r),"onMouseLeave"),...this.attributes(r,a,t),children:e.text},n):i("a",{className:b,href:h.address,title:h.says||void 0,onMouseEnter:o(()=>this.light(c,r,k),"onMouseEnter"),onMouseLeave:o(()=>this.dim(c,r),"onMouseLeave"),...this.attributes(r,a,t),children:e.text},n)}attributes(e,n,t){return{}}declared(e,n){}spot(e,n){return i("span",{className:"pd-class-note",style:{left:`calc(${n.column} * 1ch)`,top:`calc(${n.row} * 1lh)`},children:this.square(e.place(n.name),n.name)},"spot")}light(e,n,t){e.$lit={...t,name:n,over:!0}}dim(e,n){const t=e.$lit;n===void 0?e.$lit=ji:t.over&&t.name===n&&(e.$lit={...t,over:!1})}pressed(e,n){n.target instanceof Element&&n.target.closest("a, button, textarea")!==null||this.go(this.address(e))}turn(e){const n=this.book,t=this.address(e),a=n===void 0?[]:[n.$is].flat();n!==void 0&&a.includes(Ht)&&(n.$is=a.filter(s=>s!==Ht)),this.goOnceStill(t,60)}goOnceStill(e,n){const t=document.getElementById(e.slice(1));t!==null&&t.getClientRects().length>0&&!this.moving(t)||n===0?this.go(e):requestAnimationFrame(()=>this.goOnceStill(e,n-1))}moving(e){return document.getAnimations().some(n=>n.effect instanceof KeyframeEffect&&n.effect.target?.contains(e)===!0&&!(n instanceof CSSTransition&&n.transitionProperty==="opacity"))}go(e){this.book?.go(e)}$Define(){super.$Define(),this.classes.add(this,"pd-abstraction","pd-illustration")}};o(Or,"$Abstraction");let fn=Or;const _i=new Set,Sn=new Set,il=o(p=>[..._i].some(e=>e.declaredAt(p)!==void 0),"opensDiagram"),al=o(()=>{for(const p of[...Sn])p.rest()},"restDiagrams"),Cr=class Cr extends Y{constructor(){super(...arguments),this.specification=new Pe,this.$identifier="abstraction",this.$type=".txt",this.$name="",this.$lit=ji,this.sequence=[],this.showing={},this._place=""}get append(){return this._file??=super.append??Ge(this.chapter,this.$identifier,this.$type)}get opened(){return this.sequence}get drawn(){return gn(this.contents).find(e=>e.name===this.$name)}get abstraction(){const e=this.append;if(e!==void 0)return this._abstraction??=this.chapter?.text.find(fn).find(n=>n.files.includes(e))}get number(){return this._number??=mn(this.chapter).indexOf(this)+1}get address(){return this._address??=`${an.slug(this.chapter?.title?.name??"")}--${an.slug(this.$name)}`}get caption(){return J.copy(this.text).trim()}$Diagram(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.drawn,n=this.abstraction;return e===void 0||n===void 0?null:n.figure(e,this)}listen(e){this._listening?.abort(),this._listening=e===null?void 0:new AbortController;const n=this._listening?.signal;if(n===void 0){_i.delete(this);return}_i.add(this),document.addEventListener("click",t=>this.openAt(t),{capture:!0,signal:n}),document.addEventListener("keydown",t=>this.closeAt(t),{signal:n})}declaredAt(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const n=e.target instanceof Element?e.target.closest(".pd-paragraph a[href]"):null,t=document.getElementById(this.address)?.closest(".pd-section");if(!(n===null||t===void 0||t===null||n.closest(".pd-section")!==t))return this.abstraction?.declared(n.textContent??"",this)}openAt(e){const n=this.declaredAt(e);n!==void 0&&(e.preventDefault(),e.stopPropagation(),this.open(n))}closeAt(e){if(e.key!=="Escape"||e.defaultPrevented||this.opened.length===0||e.target instanceof Element&&e.target.closest("input, textarea, select, [contenteditable]")!==null)return;const n=document.getElementById(this.address),t=n?.getBoundingClientRect();t===void 0||n?.checkVisibility({visibilityProperty:!0})!==!0||t.bottom<=0||t.top>=innerHeight||(e.preventDefault(),this.back())}open(e){const n=this.opened,t=n.indexOf(e);this.sequence=t===-1?[...n,e]:n.slice(0,t+1),this.showing={},Sn.add(this)}back(){const e=this.opened.slice(0,-1);this.sequence=e,this.showing={},e.length===0&&Sn.delete(this)}rest(){this.sequence=[],this.showing={},Sn.delete(this)}show(e){this.showing={...this.showing,[e]:(this.showing[e]??0)+1}}shown(e){return this.showing[e]??0}place(...e){return[this._place,...e].join(" / ")}$Bound(){const e=this.append;this._place=[bt(this.chapter),e===void 0?"":he(e)].join(" / ");const n=l(Id),t=l(qi);this.annotations.add(this,i(n,{children:this.address}),i(t,{})),this.annotations.define(),super.$Bound()}$Define(){super.$Define(),this.classes.add(this,"pd-diagram","pd-abstraction")}};o(Cr,"$Diagram");let De=Cr;const Ar=class Ar extends Td{$namesAnAbstractionInItsFile(e){T(e.drawn!==void 0,`a diagram names an abstraction in its file, and "${e.$name}" is not one of ${e.$identifier}${e.$type}`)}$besideItsAbstraction(e){T(e.abstraction!==void 0,`a diagram is beside the abstraction that shows its file, and no abstraction of this chapter shows ${e.$identifier}${e.$type}`)}$isOnce(e){T(mn(e.chapter).filter(n=>n.$name===e.$name).length===1,`a diagram is once in its chapter, and "${e.$name}" is there more than once`)}$inTheirOrder(e){const n=mn(e.chapter).filter(a=>a.append===e.append).map(a=>a.$name),t=gn(e.contents).map(a=>a.name).filter(a=>n.includes(a));T(n.join(`
`)===t.join(`
`),`the diagrams of a chapter are in the order of their file, and this chapter shows ${n.join(", ")} where the file has ${t.join(", ")}`)}};o(Ar,"DiagramSpecification");let Pe=Ar;Ye([S("a diagram names an abstraction in its file")],Pe.prototype,"$namesAnAbstractionInItsFile");Ye([S("a diagram is beside the abstraction that shows its file")],Pe.prototype,"$besideItsAbstraction");Ye([S("a diagram is once in its chapter")],Pe.prototype,"$isOnce");Ye([S("the diagrams of a chapter are in the order of their file")],Pe.prototype,"$inTheirOrder");const Ir=class Ir extends j{constructor(){super(...arguments),this.specification=new Xn}defines(e){e.classes.add(this,"pa-principal")}erase(e){e.classes.revert(this)}};o(Ir,"$Principal");let Zn=Ir;const Tr=class Tr extends H{$isOnADiagram(e){T(e instanceof De,"a principal is an annotation on a diagram, and this is not one")}};o(Tr,"PrincipalSpecification");let Xn=Tr;Ye([S("a principal is an annotation on a diagram")],Xn.prototype,"$isOnADiagram");const Sr=class Sr extends j{constructor(){super(...arguments),this.specification=new Qn}defines(e){e instanceof De&&e.opened.length>0&&e.classes.add(this,"pa-opened")}erase(e){e.classes.revert(this)}};o(Sr,"$Openable");let qi=Sr;const Dr=class Dr extends H{$isOnADiagram(e){T(e instanceof De,"an openable is an annotation on a diagram, and this is not one")}};o(Dr,"OpenableSpecification");let Qn=Dr;Ye([S("an openable is an annotation on a diagram")],Qn.prototype,"$isOnADiagram");const Oa=l(fn),M=l(De),ue=l(Zn),sl=o(p=>"element"in p&&"step"in p,"isSeries"),dd=o(p=>[...[p,...p.annotations].filter(sl),...[...p.text].filter(e=>e instanceof A||e instanceof Y).flatMap(dd)],"seriesIn"),rl=o(p=>{const{top:e,bottom:n}=p.getBoundingClientRect();return p.checkVisibility()&&e<innerHeight&&n>0},"onScreen"),ol=o((p,e,n)=>{const{top:t,bottom:a}=p.getBoundingClientRect();return p.contains(e)?-1:Math.max(t-n,n-a,0)},"distance"),cd=o(p=>{if(p.defaultPrevented||p.button!==0||p.metaKey||p.ctrlKey||p.shiftKey||p.altKey)return;const e=p.target instanceof Element?p.target.closest("a[href]"):null;if(!(e instanceof HTMLAnchorElement)||e.target!=="")return;const n=new URL(e.href);return n.origin===location.origin&&n.pathname===location.pathname&&n.hash!==""?n.hash:void 0},"linkAt"),Ca=o(p=>p.parent instanceof we&&p.parent!==p?[p.parent,...Ca(p.parent)]:[],"around"),pd=o(p=>Ca(p).find(e=>(e instanceof A||e instanceof z)&&e.mention!==void 0)?.mention?.identifier,"enclosingPlace"),zi=o((p,e)=>p.annotations.expressed(ba)?.identifier===e||[...p.text].some(n=>n instanceof we&&zi(n,e)),"holds"),Pr=class Pr extends va{constructor(){super(...arguments),this._quiet=!1,this._fromWindowMargin=!1,this._touched=!1,this._mounted=[],this._openedEarly=[]}get start(){const e=[this.cover,this.synopsis,this.table];return this.text.find(z).find(n=>!e.includes(n))??this.table}get editing(){return this.annotations.expressed(pe)?.editing===!0}get appendix(){return yn(this)}get index(){return this.table?.annotations.expressed(sn)?.index??new Map}get placed(){return`${this.title?.name??""} / `}get margins(){return this.marginsIn(this.text.find(G))}get presentations(){return hl(this.text.find(z))}get at(){return this._at===void 0?this.spot===""?null:document.getElementById(this.spot):this._at instanceof Element?this._at:document.elementFromPoint(...this._at)}get tabs(){return{element:document.querySelector(".pd-illustrator")??void 0,step:o(e=>this.moveTab(e),"step")}}get series(){const e=this.at,n=this.tabs;if(this._poppedOut!==void 0||e!==null&&n.element?.contains(e)===!0)return[n];const t=this._at===void 0?innerHeight/2:this._at instanceof Element?this._at.getBoundingClientRect().top:this._at[1],a=this.bookmark??this.cover,s=(a===void 0?[]:dd(a)).flatMap(r=>r.element!==void 0&&rl(r.element)?[{series:r,element:r.element,far:ol(r.element,e,t)}]:[]);return s.sort((r,c)=>r.far-c.far||(r.element.contains(c.element)?1:-1)),[...s.map(({series:r})=>r),n]}get catalogue(){return this.table?.annotations.expressed(Je)}get sections(){return(this.table?.text.find(A)??[]).flatMap(n=>[n,...n.text.find(A)])}get spot(){return cn.spot}get $bookmark(){return super.$bookmark}set $bookmark(e){const[n,t]=this.chapterAt(e??""),a=n?.mention?.identifier??e;n!==void 0&&t!==""&&history.replaceState(null,"",a),n!==void 0&&n!==this.cover&&!this._mounted.includes(n)&&(this._openedEarly=[...this._openedEarly,n]);const s=super.$bookmark===void 0&&t===""&&Le.spot!=="";this.openAt(a,s&&n!==void 0&&zi(n,Le.spot)?Le.spot:t)}$Book(...e){super.$Book(...e),this[Tn]("mount").then(()=>{for(const n of this.text.find(G))n[Tn]("mount").then(()=>{this._mounted=[...this._mounted,n],this.restore([n])});this.listen(),requestAnimationFrame(()=>this.catalogue?.locate())})}write(){const e=l(cc),n=l(wc),t=l(Op);return d(D,{children:[i(e,{chapter:this.cover,start:this.start}),i(n,{chapter:this.cover,start:this.start}),this.pages(),this.chip(),i(t,{chapter:this.cover,popOut:o(a=>this.popOut(a),"popOut")})]})}pages(){const e=this.editing,n=this.bookmark??this.cover,t=this.table;return[...this.text].map((a,s)=>{if(e&&a instanceof G&&a!==n&&a!==t&&!this._mounted.includes(a))return null;const r=l(a);return!(a instanceof G)||a===this.cover||a===t?i(r,{},s):i(Md,{children:i(r,{})},this._openedEarly.includes(a)?`${s} early`:s)})}chip(){const e=xe.followed;if(e===void 0)return null;const n=l(Go),t=l(Yo);return d("span",{className:"pd-trace-chip",children:[i(t,{state:"left",label:"The paragraph before",press:o(()=>this.walk(-1),"press")}),i("b",{className:"pd-trace-name",children:e.phrase}),i("span",{className:"pd-trace-count",children:`${e.at+1} of ${e.places.length}`}),i(t,{state:"right",label:"The next paragraph",press:o(()=>this.walk(1),"press")}),i(n,{label:"Stop tracing",press:o(()=>this.follow(),"press"),children:"×"})]})}traced(){const e=this.bookmark??this.cover,n=e?.mention?.identifier??"";if(this._traced?.[0]===n)return this._traced[1];const t=e?.annotations.expressed(zn)?.phrases??[],a=(e===void 0?[]:me(e)).filter(b=>b instanceof P).flatMap(b=>b.annotations.find(de)),s=new Map(a.map(b=>[b.$place,document.getElementById(String(b.writing?.id.value??""))])),r=new Map([...s].map(([b,k])=>[b,k===null?"":ze(k).map(y=>y.data).join("")])),c=o(b=>new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&")}`,"iu"),"pattern"),h=new Map(t.map(b=>[b,a.filter(k=>c(b).test(r.get(k.$place)??"")).map(k=>k.$place)]).filter(([,b])=>b.length>1)),u=new Map;for(const b of a){const k=s.get(b.$place),y=r.get(b.$place)??"",N=[];for(const[E]of[...h].filter(([,_])=>_.includes(b.$place)).sort((_,V)=>_[1].length-V[1].length)){if(N.length===2||k===null||k===void 0)break;const _=c(E).exec(y);if(_===null)continue;const V=ge(k,_.index,_.index+E.length);V===void 0||V.startContainer.parentElement?.closest("a")||V.endContainer.parentElement?.closest("a")||N.push([E,_.index,_.index+E.length])}u.set(b.$place,N)}const m={trails:h,marks:u};return[...s.values()].includes(null)||(this._traced=[n,m]),m}traceAt(e){const n=e instanceof Element?e.closest(".pa-page .pd-paragraph.pa-margin"):null,t=n===null||C.plain?void 0:n.id;t!==this._over&&(this._over=t,this.mark())}mark(){const{marks:e}=this.traced(),n=new Set(xe.places??[]),t=this.margins.find(s=>this._over!==void 0&&String(s.writing?.id.value??"")===this._over);t!==void 0&&n.add(t.$place);const a=[];for(const s of this.margins.filter(({$place:r})=>n.has(r))){const r=document.getElementById(String(s.writing?.id.value??""));if(r!==null)for(const[,c,h]of e.get(s.$place)??[]){const u=ge(r,c,h);u!==void 0&&a.push(u)}}a.length===0?CSS.highlights.delete("pa-trace"):CSS.highlights.set("pa-trace",new Highlight(...a))}followAt(e){if(C.plain)return!1;const n=this.marginOf(e.target),t=document.getElementById(String(n?.writing?.id.value??"")),a=document.caretRangeFromPoint(e.clientX,e.clientY);if(n===void 0||t===null||a===null||!(n.writing instanceof P)||!this.within(e,n))return!1;const s=Xe(t,a.startContainer,a.startOffset),r=this.traced().marks.get(n.$place)?.find(([,c,h])=>s>=c&&s<=h);return r===void 0?!1:(this.follow(r[0],n.$place),!0)}follow(e,n){if(CSS.highlights.delete("pa-trace-figure"),e===void 0){xe.following="",this.mark();return}const t=this.traced().trails.get(e)??[];xe.following=JSON.stringify({phrase:e,places:t,at:Math.max(0,n===void 0?0:t.indexOf(n))});const a=o(r=>r.toLowerCase().replace(/[^a-z ]/gu,"").trim().replace(/s$/u,""),"key"),s=[...document.querySelectorAll(".pd-diagram :is(a, span), .pd-wireframe :is(.pd-region-name, .pd-region-name :is(a, span))")].filter(r=>r.childElementCount===0&&a(r.textContent??"")===a(e)).map(r=>{const c=new Range;return c.selectNodeContents(r),c});CSS.highlights.set("pa-trace-figure",new Highlight(...s)),this.mark()}walk(e){const n=xe.followed;if(n===void 0||n.places.length===0)return;const t=(n.at+e+n.places.length)%n.places.length;xe.following=JSON.stringify({...n,at:t});const a=this.margins.find(({$place:s})=>s===n.places[t]);a!==void 0&&this.visit(a,"paragraph")}back(){this.go(Ee.back())}forward(){this.go(Ee.forward())}press(e){e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||getSelection()?.isCollapsed!==!1&&(!this._fromWindowMargin||!this.inWindowMargin(e.target)||(e.clientX<innerWidth/2?this.back():this.forward()))}key(e){if(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||this.typing(e))return;if(e.key==="Escape"&&this._poppedOut!==void 0){this.popIn();return}if(e.key==="ArrowUp"||e.key==="ArrowDown"){this.focusPage();return}const n=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;n!==0&&(this.series.some(t=>t.step(n))?e.preventDefault():n<0?this.back():this.forward())}enter(e){e instanceof Element&&!e.classList.contains("pa-page")&&(this._at=e)}moveTab(e){const n=this.editing?td(this.bookmark??this.cover):[],t=this.annotations.expressed(pe);if(n.length===0||t===void 0)return!1;const a=Math.max(0,t.$openFile===void 0?0:n.indexOf(t.$openFile)),s=document.activeElement?.classList.contains("pd-file-tab")===!0;return t.$openFile=n[(a+e+n.length)%n.length],s&&requestAnimationFrame(()=>requestAnimationFrame(()=>this.focusOpenTab())),!0}popIn(){this._poppedOut=void 0,this.$is=[this.$is].flat().filter(e=>e!==vo)}inWindowMargin(e){return e instanceof Element&&e.closest('.pd-chapter, .pd-paragraph, a, button, [role="button"], textarea')===null}pointAt({clientX:e,clientY:n}){this._point!==void 0&&Math.hypot(e-this._point[0],n-this._point[1])<=4||(this._point=[e,n],this._at=this._point,document.activeElement?.tagName==="IFRAME"&&document.activeElement.blur())}focusPage(){if(this._at instanceof Element||this._poppedOut!==void 0)return;const e=document.querySelector(".pa-page.pa-open");e===null||e.contains(document.activeElement)||(e.tabIndex=-1,e.focus({preventScroll:!0}))}focusOpenTab(){document.querySelector('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]')?.focus()}popOut(e,...n){this.$bookmark!==void 0&&(Ee.opening=[this.$bookmark,e,...n].join(`
`),open(this.$bookmark,"_blank"))}down(e){if(this._point=void 0,this.pointAt(e),clearTimeout(this._hold),this._quiet=!1,this._fromWindowMargin=this.inWindowMargin(e.target),this._touched=e.pointerType==="touch",this._touched||C.plain||e.button!==0||!e.isPrimary||!(e.target instanceof Element)||e.target.closest("button, textarea")!==null)return;const n=this.marginOf(e.target);n===void 0||!n.summarizes||!this.within(e,n)||(this._from=[e.clientX,e.clientY],this._hold=setTimeout(()=>{getSelection()?.isCollapsed!==!1&&(this._holding=n,n.hold(!0))},260))}move(e){this.focusAt(e),this.pointAt(e),!(this._from===void 0||Math.hypot(e.clientX-this._from[0],e.clientY-this._from[1])<=4)&&(clearTimeout(this._hold),this._from=void 0)}focusAt(e){C.plain||e.pointerType==="touch"||Jc.point(e.buttons===0?this.sentenceAt(e):void 0)}sentenceAt(e){const n=this.marginOf(e.target),t=n?.writing,a=t instanceof P?document.getElementById(String(t.id.value??"")):null,s=a===null?null:document.caretRangeFromPoint(e.clientX,e.clientY);if(a===null||n===void 0||s===null||!this.within(e,n))return;const r=Xe(a,s.startContainer,s.startOffset),c=ze(a).map(({data:k})=>k).join(""),h=[0,...[...c.matchAll(/[.!?](?=\s+[A-Z\u201c"(])/gu)].map(k=>(k.index??0)+1),c.length],u=h.findIndex((k,y)=>y>0&&r<k),m=h[u===-1?h.length-1:u],b=h[(u===-1?h.length-1:u)-1];return{place:`${a.id} ${b}`,element:a,start:b,end:m,length:c.length}}light(e){const n=e instanceof Element?e:null,t=n?.closest(".pd-bookmark-interactive, .pd-catalogue-bookmark")?"Bookmark":n?.closest(".pd-fold-interactive, .pd-figures-fold-interactive")?"Fold":n?.closest(".pd-catalogue-highlight")?"Highlight":n?.closest(".pd-summary-interactive, .pa-summarized")?"Summary":n?.closest(".pd-canonical-interactive, .pd-catalogue-note")?"Note":void 0,a=C.plain&&n?.closest(".pa-page .pd-paragraph")?null:n?.closest(".pa-page .pd-paragraph a, .pd-diagram .pd-n, .pd-diagram .pd-t, .pd-wireframe .pd-region-name"),s=t??a?.textContent?.trim(),r=s===void 0?void 0:`${t===void 0?"word":"doing"} ${s}`;if(r===this._lit)return;this._lit=r,CSS.highlights.delete("pa-lit-figure"),CSS.highlights.delete("pa-lit-word");for(const u of document.querySelectorAll(".pd-wireframe [data-lit]"))u.removeAttribute("data-lit");if(s===void 0)return;const c=o(u=>u.toLowerCase().replace(/[^a-z ]/gu,"").trim().replace(/s$/u,""),"key"),h=o((u,m)=>[...document.querySelectorAll(u)].filter(b=>(!m||b.childElementCount===0)&&c(b.textContent??"")===c(s)).map(b=>{const k=new Range;return k.selectNodeContents(b),k}),"ranges");if(CSS.highlights.set("pa-lit-figure",new Highlight(...h(".pd-diagram :is(a, span)",!0))),t===void 0&&(CSS.highlights.set("pa-lit-word",new Highlight(...h(".pa-page.pa-open .pd-paragraph a",!1))),n?.closest(".pd-wireframe")===null))for(const u of document.querySelectorAll(".pd-wireframe :is([data-region], [data-part])"))u.toggleAttribute("data-lit",c(u.dataset.region??u.dataset.part??"")===c(s))}pass(e){const n=e instanceof Element?e.closest(".pa-page .pa-margin"):null;n===null||n===this._pointing||(this._pointing?.setAttribute("data-passed",""),n.removeAttribute("data-passed"),this._pointing=n)}up(){this._touched&&this.light(null),clearTimeout(this._hold),this._from=void 0,this._holding!==void 0&&(this._holding.hold(!1),this._holding=void 0,this._quiet=!0)}select(){const e=getSelection();if(this._touched||C.plain||e===null||e.isCollapsed||e.rangeCount===0)return;const n=e.getRangeAt(0),t=this.marginOf(n.startContainer),a=t?.writing;if(t===void 0||t!==this.marginOf(n.endContainer)||!(a instanceof P))return;const s=document.getElementById(String(a.id.value??""));if(s===null)return;const r=Xe(s,n.startContainer,n.startOffset),c=Xe(s,n.endContainer,n.endOffset),h=t.highlighted;h!==void 0&&h[0]===r&&h[1]===c?t.highlight():t.highlight(r,c),this.relocate(),e.removeAllRanges(),this._quiet=!0}guard(e){if(this._quiet){this._quiet=!1,e.preventDefault(),e.stopPropagation();return}const n=e.target instanceof Element?e.target:null;if(n?.closest("button, textarea")!==null&&n!==null)return;if(this.followAt(e)){e.preventDefault(),e.stopPropagation();return}if(n?.closest("a.pa-self-reference")?.querySelector(":scope > .pd-heading:not(.pd-fold)")){e.preventDefault(),e.stopPropagation();return}const t=this.marginOf(e.target),a=t?.highlighted,s=document.getElementById(String(t?.writing?.id.value??"")),r=document.caretRangeFromPoint(e.clientX,e.clientY);if(t===void 0||a===void 0||s===null||r===null||!this.within(e,t))return;const c=Xe(s,r.startContainer,r.startOffset);c<a[0]||c>a[1]||(e.preventDefault(),e.stopPropagation(),t.highlight(),this.relocate())}fold(e){const n=C.content(e.$place,"fold")!==void 0,t=[e.$place,...this.boundTo(e).map(({$place:a})=>a)];this.applyAt(C.change(t.map(a=>[a,"fold",n?void 0:a===e.$place?"":e.$place])))}foldFigures(e){const n=this.margins.filter(({$place:s})=>e.$beneath.includes(s)),t=!n.every(s=>s.folded),a=[];for(const s of n){a.push([s.$place,"fold",t?"":void 0]);for(const{$place:r}of this.boundTo(s))a.push([r,"fold",t?s.$place:void 0])}this.applyAt(C.change(a))}bookmarkAt(e){const n=C.content(e.$place,"bookmark")!==void 0;this.applyAt(C.change([[e.$place,"bookmark",n?void 0:""]]))}reset(e){const n=this.boundTo(e).map(({$place:t})=>t);this.applyAt(C.reset((t,a,s)=>t===e.$place||n.includes(t)&&a==="fold"&&s===e.$place,this.placed))}undo(){this.applyAt(C.undo())}redo(){this.applyAt(C.redo())}read(){C.plain=!C.plain,C.plain&&this.follow()}applyAt(e){for(const n of this.margins)e.includes(n.$place)&&n.apply();this.relocate()}relocate(){requestAnimationFrame(()=>{this.catalogue?.locate(),requestAnimationFrame(()=>this.place())})}boundTo(e){const n=e.writing,t=n?.chapter;if(!(n instanceof Y)||t===void 0)return[];const a=me(t),s=[];for(const r of a.slice(a.indexOf(n)+1)){if(!(r instanceof P))break;s.push(...r.annotations.find(de))}return s}visit(e,n=""){const t=C.content(e.$place,"fold");if(t!==void 0&&t!==""){const a=this.margins.find(({$place:s})=>s===t);a!==void 0&&this.fold(a)}for(let a=e.writing;a!==void 0&&a.parent instanceof we&&a.parent!==a&&!(a instanceof G);a=a.parent){if(!(a.parent instanceof A))continue;const s=a.parent.text.find(Me)[0]?.annotations.find(de)[0];s!==void 0&&s.writing!==e.writing&&C.content(s.$place,"fold")!==void 0&&this.fold(s)}n==="note"&&(x.shown=!0,x.expand(e.$place,!0)),requestAnimationFrame(()=>requestAnimationFrame(()=>this.arrive(e,n)))}arrive(e,n){const t=document.getElementById(String(e.writing?.id.value??""));if(t?.checkVisibility({visibilityProperty:!0})!==!0&&this.approach(e.writing,()=>this.arrive(e,n))||t===null)return;const a=n==="highlight"?e.highlighted:void 0,s=a===void 0?void 0:ge(t,a[0],a[1]);if(s!==void 0){const c=document.createRange();c.setStart(s.startContainer,s.startOffset),c.setEnd(s.endContainer,s.endOffset);const h=c.getBoundingClientRect();scrollBy({top:h.top+h.height/2-innerHeight/2,behavior:"smooth"});return}((n==="note"?t.querySelector(":scope > textarea.pd-note"):null)??t).scrollIntoView({block:n==="bookmark"?"start":"center",behavior:"smooth"})}approach(e,n){const t=e===void 0?void 0:pd(e);if(t===void 0)return!1;const[a,s]=this.chapterAt(t);return a===this.bookmark&&s===this.spot?!1:(this._approaching=n,this.go(t),!0)}go(e){if(e===void 0)return;const[n,t]=this.chapterAt(e);n===void 0?location.assign(e):n!==this.bookmark?(history.pushState(null,"",e),this.$bookmark=e):t===this.spot?this.turn():this.openAt(this.$bookmark,t)}openLink(e){const n=cd(e);n===void 0||this.chapterAt(n)[0]!==this.bookmark||(e.preventDefault(),this.go(n))}chapterAt(e){const n=this.cover?.mention?.identifier??"",[t,a=""]=decodeURIComponent(e).split("#");if(t!==""&&t!==n)return[void 0,""];const s=this.text.find(z),r=a===""?n:`${n}#${a}`,c=s.find(h=>h.mention?.identifier===r);return c===void 0?[s.find(h=>zi(h,a)),a]:[c,""]}marginsIn(e){return e.flatMap(n=>me(n)).flatMap(n=>n.annotations.find(de))}restore(e=this._mounted){for(const n of this.marginsIn(e))n.apply()}place(){for(const e of this.margins)e.arrange(document.getElementById(String(e.writing?.id.value??"")))}within(e,n){const t=document.getElementById(String(n.writing?.id.value??""))?.getBoundingClientRect();return t!==void 0&&e.clientX>=t.left&&e.clientX<=t.right}marginOf(e){const t=(e instanceof Element?e:e instanceof Node?e.parentElement:null)?.closest(".pa-margin");if(!(t==null||t.id===""))return this.margins.find(a=>String(a.writing?.id.value??"")===t.id)}typing(e){const n=e.target;return n?.nodeType===Node.ELEMENT_NODE&&n.closest("input, textarea, select, [contenteditable]")!==null}openAt(e,n){const t=e!==this.$bookmark;!cn.move(n)&&!t||(al(),this._at=void 0,t?super.$bookmark=e:requestAnimationFrame(()=>this.turn()))}listen(){Le.enter(location.search)&&(Le.spot=this.spot,history.replaceState(history.state,"",`${location.pathname}${location.hash}`));const e=o(O=>this.openLink(O),"link"),n=o(O=>this.press(O),"press"),t=o(O=>this.key(O),"key"),a=o(O=>this.down(O),"down"),s=o(O=>this.enter(O.target),"enter"),r=o(O=>{il(O)||this.presentations.forEach(An=>An.turnAt(O))},"turn"),c=o(O=>this.move(O),"move"),h=o(()=>this.up(),"up"),u=o(()=>this.select(),"select"),m=o(O=>this.guard(O),"guard"),b=o(()=>this.place(),"place"),k=o(()=>this.restore(),"restore"),y=matchMedia(li);let N=0;const E=o(()=>{cancelAnimationFrame(N),N=requestAnimationFrame(()=>this.catalogue?.locate())},"scrolled"),_=o(O=>{this.light(O.target),this.traceAt(O.target),this.pass(O.target)},"over"),V=o(O=>{(!(O.target instanceof Element)||O.target.closest(".pd-annotation-catalogue")===null)&&this.catalogue?.release()},"moved"),ie=new ResizeObserver(b);for(const O of document.querySelectorAll(".pa-page"))ie.observe(O);document.fonts.addEventListener("loadingdone",b),y.addEventListener("change",k),addEventListener("scroll",E,{passive:!0}),addEventListener("pointerover",_);for(const O of["wheel","touchmove","keydown"])addEventListener(O,V,{passive:!0});addEventListener("click",n),addEventListener("click",e),addEventListener("keydown",t),addEventListener("pointerdown",a,!0),addEventListener("focusin",s),addEventListener("pointermove",c),addEventListener("pointerup",h,!0),addEventListener("pointercancel",h,!0),addEventListener("mouseup",u),addEventListener("click",r,!0),addEventListener("click",m,!0),this[Tn]("unmount").then(()=>{ie.disconnect(),document.fonts.removeEventListener("loadingdone",b),y.removeEventListener("change",k),removeEventListener("scroll",E),removeEventListener("pointerover",_);for(const O of["wheel","touchmove","keydown"])removeEventListener(O,V);removeEventListener("click",n),removeEventListener("click",e),removeEventListener("keydown",t),removeEventListener("pointerdown",a,!0),removeEventListener("focusin",s),removeEventListener("pointermove",c),removeEventListener("pointerup",h,!0),removeEventListener("pointercancel",h,!0),removeEventListener("mouseup",u),removeEventListener("click",r,!0),removeEventListener("click",m,!0)})}reopen(e){this._poppedOut=this.bookmark,this.$is=[vo,...[this.$is].flat()];const n=[...this.bookmark?.annotations.find(ka)??[],...Ho(this.bookmark)].find(a=>he(a)===e[0]),t=this.annotations.expressed(pe);n!==void 0&&t!==void 0&&(t.$openFile=n)}turn(){scrollTo(0,0),this.spot!==""&&document.getElementById(this.spot)?.scrollIntoView();const e=this._approaching;this._approaching=void 0,e?.(),this.relocate(),this.$bookmark!==void 0&&Ee.arrive(this.$bookmark);const[n,...t]=Ee.opening.split(`
`);n!==""&&n===this.$bookmark?(Ee.opening="",this.reopen(t)):this._poppedOut!==void 0&&this.bookmark!==this._poppedOut&&this.popIn();const a=this.bookmark?.annotations.expressed(Ae)?.name??"";if(a!==this._part){this._part=a;for(const s of this.sections){for(const r of s.text.find(Oe))r.$shut=void 0;for(const r of s.text.find(P)){const c=r.annotations.expressed(un);c!==void 0&&(c.$shut=void 0)}}}}$Define(){super.$Define();const e=l(Pc),n=l(Sd),t=l(Vo);this.annotations.add(this,i(e,{}),i(n,{}),i(t,{}))}$Bound(){const e=this.table;if(e!==void 0&&this.catalogue===void 0&&(this.is(pn)||this.appendix.length>0)){const a=l(Up);e.annotations.add(this,i(a,{})),e.annotations.define()}const n=l(Kp);for(const a of this.sections)for(const s of a.text.find(P))s.annotations.expressed(un)===void 0&&s.annotations.append(this,i(n,{}));for(const a of this.text.find(G))!a.is(mt)&&!a.is($n)&&ap(a,this);super.$Bound();const t=this.catalogue?.text.find(Un)[0];t!==void 0&&ed(t,`${this.title?.name??""} / Navigator`,this,pp)}};o(Pr,"$Book");let et=Pr;const dl=l(et);l(dl,Fo)(Wd);var cl=Object.defineProperty,pl=Object.getOwnPropertyDescriptor,ye=o((p,e,n,t)=>{for(var a=pl(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&cl(e,n,a),a},"__decorateClass$1");const oe=o(p=>p.text.find(A),"inside"),Hi=o(p=>[...[p.annotations.expressed(ba)?.identifier].filter(e=>e!==void 0),...[...p.text].flatMap(e=>e instanceof we?Hi(e):[])],"referents"),ld=o(p=>oe(p).flatMap(e=>[e,...ld(e)]),"within"),Dn=o(p=>oe(p).length===0?[p]:oe(p).flatMap(Dn),"slidesUnder"),Qe=o(p=>new URL(p.mention?.identifier??"",location.href).hash,"sectionAddress"),ll="(prefers-reduced-motion: reduce)",hl=o(p=>p.flatMap(e=>e.annotations.expressed(ce)?.shownPresentation??[]),"shownPresentations"),Ki=o((p,e,n)=>{if(p.length===0)return[];const t=p.find(n)??p[0];return[t,...Ki(e(t),e,n)]},"opened"),Nr=class Nr extends Re{constructor(){super(...arguments),this.hash=""}};o(Nr,"$Turning");let Ji=Nr;const re=new Ji;re[Bo]=!1;const Br=class Br extends le{constructor(){super(...arguments),this.specification=new kn,this._presentations=[]}get presentations(){return this._presentations}get shownPresentation(){const e=this.presentations;return e.find(n=>n.here)??e[0]}defines(e){super.defines(e),e.classes.add(this,"pa-presented")}erase(e){super.erase(e),e.classes.revert(this)}$Bound(){this._presentations=this.chapter?.text.find(A).flatMap(e=>e.annotations.find(bn))??[],super.$Bound()}};o(Br,"$Presented");let ce=Br;const Rr=class Rr extends le{constructor(){super(...arguments),this.specification=new Ne,this._sections=[],this._slides=[],this._groups=[],this._chains=new Map,this._rest=[],this._marks=new Map}get presented(){return this.parent instanceof A?this.parent:void 0}get sections(){return this._sections}get slides(){return this._slides}get groups(){return this._groups}get marks(){return this._marks}get open(){return this._chains.get(cn.spot)??this._rest}get here(){return this._chains.has(cn.spot)}get shown(){return this.chapter?.annotations.expressed(ce)?.shownPresentation===this}get marked(){return this.sections.filter(e=>re.hash!==""&&Qe(e)===re.hash).flatMap(Dn)[0]??this.open.at(-1)}get element(){return(this.presented===void 0?null:document.getElementById(decodeURIComponent(Qe(this.presented).slice(1))))?.closest(".pa-presentation")??void 0}get head(){const e=this.element?.querySelector(":scope > .pd-presentation-bar");return e?.checkVisibility({visibilityProperty:!0})===!0?e:void 0}turnAt(e){const n=cd(e);if(n===void 0||!this.shown||this.element?.checkVisibility()!==!0)return;const t=this.sections.find(a=>Qe(a)===n);t===void 0||this.open.includes(t)||(e.preventDefault(),this.turnTo(t))}step(e){if(this.head===void 0)return!1;const n=this.marked===void 0?-1:this.slides.indexOf(this.marked),t=n===-1?void 0:this.slides[n+e];return t!==void 0&&this.turnTo(t),!0}turnTo(e){const n=Qe(e);re.hash!==""||this.fades(e)?this.fadeTo(n):this.go(n)}go(e){this.book?.go(e)}fades(e){const n=document.getElementById(decodeURIComponent(Qe(Dn(e)[0]).slice(1)));return n!==null&&getComputedStyle(n).visibility==="hidden"&&!matchMedia(ll).matches}fadeTo(e){const n=re.hash!=="";if(re.hash=e,n)return;const t=o(()=>{clearTimeout(a),re.hash!==""&&(this.go(re.hash),re.hash="")},"move"),a=setTimeout(t,100);requestAnimationFrame(()=>requestAnimationFrame(t))}turn(e,n){const t=l(F),a=l(Ce),s=e?.mention?.identifier;return s===void 0?i(t,{children:n}):d(t,{children:[i(a,{children:s}),n]})}note(){if(!this.shown)return null;const e=l(Vi),n=this.chapter?.annotations.expressed(ce)?.presentations??[];return d(D,{children:[i("span",{className:"pd-presentations",children:n.map(t=>i("span",{className:t===this?"pa-here":void 0,children:this.turn(t.presented,t.presented?.canonical?.name)},t.presented?.mention?.identifier))}),i(e,{presentation:this})]})}defines(e){super.defines(e),e.classes.add(this,"pa-presentation",...this.shown?["pa-shown"]:[])}erase(e){super.erase(e),e.classes.revert(this)}$Bound(){const e=this.chapter;if(e!==void 0&&e.annotations.find(ce).length===0){const t=l(ce);e.annotations.add(this,i(t,{})),e.annotations.define()}const n=this.presented;if(n!==void 0){this._sections=ld(n),this._slides=this._sections.filter(s=>oe(s).length===0),this._groups=oe(n).map(s=>Dn(s)),this._marks=new Map(this._slides.map(s=>[s,s.annotations.expressed(Ue)?.mark??""]));const t=new Map(this._sections.map(s=>[s,new Set(Hi(s))]));this._rest=Ki(oe(n),oe,()=>!1),this._chains=new Map(Hi(n).map(s=>[s,Ki(oe(n),oe,r=>t.get(r)?.has(s)===!0)]));const a=l(nt);for(const s of this._sections)s.annotations.add(this,i(a,{presentation:this})),s.annotations.define()}for(const t of this.slides)t.classes.add(this,"pa-slide");super.$Bound()}};o(Rr,"$Presentation");let bn=Rr;const Mr=class Mr extends le{constructor(){super(...arguments),this.specification=new tt,this.$presentation=void 0}defines(e){super.defines(e),e instanceof A&&this.$presentation?.open.includes(e)===!0&&e.classes.add(this,"pa-open")}erase(e){super.erase(e),e.classes.revert(this)}};o(Mr,"$Slide");let nt=Mr;const Wr=class Wr extends j{constructor(){super(...arguments),this.specification=new it,this.mark=""}};o(Wr,"$SlideMark");let Ue=Wr;const Fr=class Fr extends $d{view(){const e=this.$presentation,n=e.slides,t=e.open.at(-1),a=t===void 0?-1:n.indexOf(t),s=e.marked;return d(D,{children:[i("span",{className:s===t?"pd-veil":"pd-veil pa-turning"}),d("span",{className:"pd-presentation-bar",children:[i(Ie,{children:e.turn(n[a-1],"◁")},`before ${a}`),e.groups.map(r=>i("span",{className:"pd-marks",children:r.map(c=>d("span",{className:["pd-mark",...[e.marks.get(c)??""].filter(h=>h!=="").map(h=>`pd-mark-${h}`),...c===s?["pa-here"]:[]].join(" "),children:[e.turn(c,c.canonical?.name),i("span",{className:"pd-tip","aria-hidden":"true",children:c.canonical?.name})]},c.mention?.identifier))},r[0]?.mention?.identifier)),i(Ie,{children:e.turn(n[a+1],"▷")},`after ${a}`)]})]})}};o(Fr,"$PresentationBar");let Vi=Fr;const Er=class Er extends H{$isOnAChapter(e){T(e instanceof z,"presented is an annotation on a chapter, and this is not one")}$isOnce(e){T(e.annotations.containsOne(ce),"a chapter is presented once, and this one is presented more than once")}};o(Er,"PresentedSpecification");let kn=Er;ye([S("presented is an annotation on a chapter")],kn.prototype,"$isOnAChapter");ye([S("a chapter is presented once")],kn.prototype,"$isOnce");const Lr=class Lr extends H{$isOnASection(e){T(e instanceof A,"a presentation is an annotation on a section, and this is not one")}$isOnASectionOfItsChapter(e){T(e.chapter?.text.find(A).some(n=>n===e)===!0,"a presentation is on a section of its chapter, and this section is inside another")}$isNotInsideAPresentation(e){T(Ca(e).every(n=>!n.annotations.contains(bn)),"a presentation is not inside a presentation, and this one is")}$hasSections(e){T(e.text.find(A).length>0,"a presentation has sections, and this section has none inside it")}};o(Lr,"PresentationSpecification");let Ne=Lr;ye([S("a presentation is an annotation on a section")],Ne.prototype,"$isOnASection");ye([S("a presentation is on a section of its chapter")],Ne.prototype,"$isOnASectionOfItsChapter");ye([S("a presentation is not inside a presentation")],Ne.prototype,"$isNotInsideAPresentation");ye([S("a presentation has sections")],Ne.prototype,"$hasSections");const jr=class jr extends H{$isOnASection(e){T(e instanceof A,"a slide is an annotation on a section, and this is not one")}};o(jr,"SlideSpecification");let tt=jr;ye([S("a slide is an annotation on a section")],tt.prototype,"$isOnASection");const _r=class _r extends H{$isOnASection(e){T(e instanceof A,"a slide mark is an annotation on a section, and this is not one")}};o(_r,"SlideMarkSpecification");let it=_r;ye([S("a slide mark is an annotation on a section")],it.prototype,"$isOnASection");l(ce);const Ao=l(bn);l(nt);const qr=class qr extends et{get devices(){return[ud,gd,md]}get device(){return this.devices.findIndex(e=>this.annotations.expressed(e)!==void 0)}key(e){if(!(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey)&&!this.typing(e)){switch(e.key){case"1":case"2":case"3":this.show(this.devices[Number(e.key)-1]);break;case"f":case"F":this.toggle($t);break;case"Escape":if(![this.$is].flat().includes($t))return super.key(e);this.$is=[this.$is].flat().filter(n=>n!==$t);break;default:return super.key(e)}e.preventDefault()}}show(e){const n=[this.$is].flat().filter(t=>!this.devices.includes(t));this.$is=n,this.$is=[e,...n]}toggle(e){const n=[this.$is].flat();this.$is=n.includes(e)?n.filter(t=>t!==e):[e,...n]}popOut(e,n=String(this.device)){super.popOut(e,n)}reopen(e){super.reopen(e);const n=this.devices[Number(e[1])];n!==void 0&&this.show(n)}$Define(){super.$Define(),this.classes.add(this,"pd-design");const e=l(ta),n=l(Li),t=l(Vo);this.annotations.add(this,i(t,{}),i(e,{}),i(n,{}))}};o(qr,"$Design");let vn=qr;const ut=class ut extends j{constructor(){super(...arguments),this.specification=new Te}defines(e){for(const n of e.annotations.after(this))n instanceof ut&&e.annotations.express(n,!1)}erase(e){e.classes.revert(this)}};o(ut,"$Device");let wn=ut;const zr=class zr extends wn{defines(e){super.defines(e),e.classes.add(this,"pa-phone-device")}};o(zr,"$PhoneDevice");let Ui=zr;const Hr=class Hr extends wn{defines(e){super.defines(e),e.classes.add(this,"pa-tablet-device")}};o(Hr,"$TabletDevice");let Gi=Hr;const Kr=class Kr extends wn{defines(e){super.defines(e),e.classes.add(this,"pa-desktop-device")}};o(Kr,"$DesktopDevice");let Yi=Kr;const Jr=class Jr extends Ue{constructor(){super(...arguments),this.mark="phone"}};o(Jr,"$PhoneMark");let Zi=Jr;const Vr=class Vr extends Ue{constructor(){super(...arguments),this.mark="tablet"}};o(Vr,"$TabletMark");let Xi=Vr;const Ur=class Ur extends Ue{constructor(){super(...arguments),this.mark="desktop"}};o(Ur,"$DesktopMark");let Qi=Ur;const Gr=class Gr extends ae{defines(e){e.classes.add(this,"pa-design-alone")}};o(Gr,"$DesignAlone");let at=Gr;const en=o(p=>J.copy(p.text).trim(),"designAddress"),ea=o((p,e)=>{open(`${en(p)}?device=${e}`,`${p.$identifier}-${e}`)},"openDesign"),hd=o((p,e)=>d("div",{className:"pd-device",children:[d("div",{className:"pd-body",children:[d("div",{className:"pd-screen",children:[p,e===void 0?null:i("button",{type:"button",className:"pd-open","aria-label":"open this design in a browser tab of its own",onClick:e})]}),i("span",{className:"pd-island"}),i("span",{className:"pd-lens"})]}),i("div",{className:"pd-base"})]}),"deviceFrame"),Yr=class Yr extends Y{constructor(){super(...arguments),this.$type=".html",this.$device="desktop"}get append(){return this._file??=super.append??Ge(this.chapter,this.$identifier,this.$type)}get caption(){return J.copy(this.text).trim()}$Preview(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.append,n=this.$device;if(e===void 0)return null;const t=i("iframe",{src:`${en(e)}?device=${n}`,title:he(e),loading:"lazy",tabIndex:-1});return d(D,{children:[i("div",{className:`pd-preview pd-${n}`,children:i("div",{className:"pd-frame",children:hd(t,()=>ea(e,n))})}),i("span",{className:"pd-caption",children:this.caption})]})}$Define(){super.$Define(),this.classes.add(this,"pd-viewer","pd-preview-figure")}};o(Yr,"$Preview");let st=Yr;const Zr=class Zr extends te{constructor(){super(...arguments),this.designs=[".html",".png",".jpg"]}get component(){return Cn}get files(){return super.files.filter(e=>this.designs.includes(e.$type)).slice(0,1)}get figures(){return super.figures.filter(e=>!(e instanceof st))}get screens(){return super.files.filter(e=>this.designs.includes(e.$type)).slice(1)}get designBook(){const e=this.book;return e instanceof vn?e:void 0}get alone(){const e=this.book?.annotations;return e?.expressed(Hn)!==void 0||e?.expressed(at)!==void 0}write(){const e=this.openFile;if(e===void 0||this.hidden)return null;if(this.alone)return d(D,{children:[this.options(),i("div",{className:"pd-stage",children:this.device(e,"")})]});const n=["phone","tablet","desktop"];return d("div",{className:"pd-previews",children:[[2,1,0].map(t=>d("div",{className:`pd-preview pd-${n[t]}`,children:[d("span",{className:"pd-caption",children:[n[t],this.square(this.place(n[t]),`the ${n[t]}`)]}),i("div",{className:"pd-frame",children:this.device(e,n[t],()=>ea(e,n[t]))}),this.noting.includes(this.place(n[t]))?this.writing(this.place(n[t]),`the ${n[t]}`):null]},n[t])),this.screens.length===0?null:i("div",{className:"pd-screens",children:this.screens.map(t=>this.screen(t))})]})}screen(e){const n=e.$identifier,t=this.place(n);return d("div",{className:"pd-preview pd-screen-preview",children:[d("span",{className:"pd-caption",children:[n,this.square(t,`the ${n}`)]}),i("div",{className:"pd-frame",children:this.device(e,"screen",()=>ea(e,"desktop"))}),this.noting.includes(t)?this.writing(t,`the ${n}`):null]},n)}device(e,n,t){return hd(this.draw(e,n),t)}options(){const e=l(Jo),n=[Io,To,ta];return d("span",{className:"pd-options",children:[i("span",{className:"pd-phone",children:i(e,{annotation:Io,family:n,children:"phone"})}),i("span",{className:"pd-tablet",children:i(e,{annotation:To,family:n,children:"tablet"})}),i("span",{className:"pd-desktop",children:i(e,{annotation:ta,family:n,children:"desktop"})})]})}draw(e,n){return e.$type!==".html"?i("img",{src:en(e),alt:""}):i("iframe",{src:n===""?en(e):`${en(e)}?device=${n}`,title:he(e),loading:"lazy",onLoad:this.loaded})}loaded(e){const n=this.designBook;e.currentTarget.contentWindow?.addEventListener("keydown",t=>{t.key.startsWith("Arrow")||n?.key(t)})}$Define(){super.$Define(),this.classes.add(this,"pd-viewer","pd-illustration")}};o(Zr,"$Viewer");let na=Zr;const ul=l(vn),ud=l(Ui),gd=l(Gi),md=l(Yi),gl=l(Zi),ml=l(Xi),fl=l(Qi),$t=l(at),In=l(st),Cn=l(na);l(ul,Fo)(Fd);const Io=ud,To=gd,ta=md,bl=o(()=>d(ne,{children:[i(uc,{}),d(ee,{children:["[.Public Design](/inexplicable-phenomena/public-design/)",i(fo,{children:".Public"}),i(fo,{children:"Design"})]}),i(Dd,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),i(Pd,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),i(gc,{children:"The designs of the library, one chapter each."})]}),"chapter$b"),Xr=class Xr extends Nd{constructor(){super(...arguments),this.style=ve.div.withConfig({componentId:"synopsis-style"})`
        .pa-synopsis .pd-title::after { content: 'Synopsis'; display: block; order: 1; flex-basis: 100%; font-size: ${({theme:e})=>e.size}; font-style: italic; line-height: 1.4; margin-block-start: calc(${({theme:e})=>e.space} / 3); color: color-mix(in srgb, ${({theme:e})=>e.slate} 82%, ${({theme:e})=>e.paper}); }
    `}};o(Xr,"$Synopsis");let ia=Xr;const kl=l(ia),vl=o(()=>d(ne,{children:[i(kl,{}),i(I,{}),d(ee,{children:[i(I,{}),"[Synopsis](/inexplicable-phenomena/public-design/)"]}),i(g,{children:"This book contains the designs of the library. Each chapter designs one type of book, and Books designs the Book abstraction that every type shares. A design starts from a snapshot of a book as it is, and each version of the design changes one feature."})]}),"chapter$a"),wl=o(()=>d(ne,{children:[i(_d,{}),i(ee,{children:"[Table of Contents](/inexplicable-phenomena/public-design/#table-of-contents)"}),d(v,{children:[i(w,{children:i(B,{children:"[Cover](/inexplicable-phenomena/public-design/)"})}),d(g,{children:[i(I,{}),i(F,{children:i(B,{children:"[Synopsis](/inexplicable-phenomena/public-design/#synopsis)"})}),i(F,{children:i(B,{children:"[Contents](/inexplicable-phenomena/public-design/#table-of-contents)"})})]})]}),d(v,{children:[i(w,{children:i(B,{children:"[Chapters](/inexplicable-phenomena/public-design/#books)"})}),i(g,{children:i(B,{children:"[Books](/inexplicable-phenomena/public-design/#books)"})}),i(g,{children:i(B,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#designs)"})})]}),i(g,{children:i(B,{children:"[Manuals](/inexplicable-phenomena/public-design/#manuals)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#manuals)"})}),i(F,{children:i(B,{children:"[design.html](/inexplicable-phenomena/public-design/#manuals)"})})]}),i(g,{children:i(B,{children:"[Libraries](/inexplicable-phenomena/public-design/#libraries)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#libraries)"})})]}),i(g,{children:i(B,{children:"[Biographies](/inexplicable-phenomena/public-design/#biographies)"})})]}),d(v,{children:[i(dc,{}),i(Xd,{children:"[Appendix](/inexplicable-phenomena/public-design/#appendix)"}),i(g,{children:i(B,{children:"[Files](/inexplicable-phenomena/public-design/#files)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[books-abstraction.txt](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[books-design.html](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[books-interactives.html](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[books-regions.json](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[content.html](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[design.ts](/inexplicable-phenomena/public-design/#files)"})}),i(F,{children:i(B,{children:"[model.json](/inexplicable-phenomena/public-design/#files)"})})]}),i(g,{children:i(B,{children:"[Tests](/inexplicable-phenomena/public-design/#tests)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[promises-tests.mjs](/inexplicable-phenomena/public-design/#tests)"})})]}),i(g,{children:i(B,{children:"[Templates](/inexplicable-phenomena/public-design/#templates)"})}),d(g,{children:[i(Fe,{}),i(F,{children:i(B,{children:"[template.html](/inexplicable-phenomena/public-design/#templates)"})})]})]})]}),"chapter$9"),Qr=class Qr extends Wo{note(){return i("span",{className:"pd-summary",children:i("span",{className:"pd-summary-words",children:J.copy(this.text).trim()})})}};o(Qr,"$Summary");let aa=Qr;const $=l(aa),fd=o((p,e)=>e===""?void 0:p.regions.find(n=>n.name===e||(n.parts??[]).some(t=>t.name===e)),"planRegion"),bd=o((p,e,n)=>{const t=Object.keys(p.devices);if(t.length===0)return"";if(!t.includes(e))return bd(p,t[0],n);const a=fd(p,n),s=o(r=>a===void 0||a.boxes[r]!==void 0,"fits");return s(e)?e:t.find(s)??e},"planDevice"),$l=o((p,e)=>p.regions.some(n=>n.boxes[`${e} slid`]!==void 0),"sliding"),yl=o(p=>p===void 0?[]:me(p).filter(e=>e instanceof rt),"chapterWireframes"),eo=class eo extends Y{constructor(){super(...arguments),this.$device="",this.chosen="",this.$lit="",this.$slid=!1,this.places={}}get append(){return this._file??=super.append??Ge(this.chapter,this.$identifier,this.$type)}get plan(){try{return JSON.parse(this.contents)}catch{return{title:"",devices:{},regions:[]}}}get name(){return this.plan.title}$Wireframe(...e){this.$Writing(...e),this.containers.replace(this,"span","div"),this[Tn]("mount").then(()=>{const n=Object.entries(this.plan.devices).find(([,t])=>t.media!==void 0&&matchMedia(t.media).matches);this.$device===""&&n!==void 0&&(this.$device=n[0])})}write(){const e=this.plan,n=Object.keys(e.devices),t=bd(e,this.$device,this.$lit),a=e.regions.find(h=>h.name===this.chosen),s=a??fd(e,this.$lit),r={"--ratio":e.devices[t]?.ratio??1},c=[...n.map(h=>({says:e.devices[h].caption,said:s===void 0&&h===t})),...e.regions.flatMap(h=>[{says:h.says,said:h===s&&h.captions?.[t]===void 0},...Object.entries(h.captions??{}).map(([u,m])=>({says:m,said:h===s&&u===t}))])];return d(D,{children:[i("span",{className:"pd-wireframe-head",children:i("span",{className:"pd-wireframe-title",children:e.title})}),i("span",{className:"pd-frame","data-device":t,style:r,children:e.regions.map(h=>this.region(h,t,a))}),i("span",{className:"pd-caption",children:c.map(({says:h,said:u},m)=>i("span",{"aria-hidden":!u,children:h},m))})]})}region(e,n,t){const a=this.$slid&&$l(this.plan,n),s=(a?e.boxes[`${n} slid`]:void 0)??e.boxes[n];if(s===void 0)return null;const[r,c,h,u]=s,m=a&&e.covered===!0,b=this.address(e.name);return d("span",{className:["pd-region",`pd-region-${e.kind}`,m?"pd-covered":"",e.name===this.$lit?"pd-lit":"",e===t?"pd-chosen":""].filter(Boolean).join(" "),"data-region":e.name,style:{left:`${r}%`,top:`${c}%`,width:`${h}%`,height:`${u}%`},onKeyDown:o(k=>this.key(k,e,n),"onKeyDown"),children:[b===void 0?i("span",{className:"pd-region-name",role:"button",tabIndex:0,"aria-pressed":e===t,onClick:o(k=>{k.preventDefault(),this.press(e,n)},"onClick"),children:e.name}):i("span",{className:"pd-region-name",children:this.sectionReference(b,e.name)}),e.parts===void 0?this.fill(e):e.parts.map(k=>d("span",{className:["pd-part",`pd-part-${k.kind}`,k.name===this.$lit?"pd-lit":""].filter(Boolean).join(" "),"data-part":k.name,children:[this.fill(k),this.sectionReference(this.address(k.name),k.name)]},k.name))]},e.name)}sectionReference(e,n){if(e===void 0)return null;const t=l(F),a=l(Ce);return d(t,{children:[i(a,{children:e}),n]})}fill(e){return d(D,{children:[e.plates===void 0?this.lines(e.lines??0):e.plates.map((n,t)=>i("span",{className:"pd-plate",children:this.lines(n)},t)),Array.from({length:e.marks??0},(n,t)=>i("span",{className:"pd-part-mark"},t))]})}lines(e){return Array.from({length:e},(n,t)=>i("span",{className:"pd-line"},t))}press(e,n){const t=e.boxes[`${n} slid`]!==void 0;this.$slid=t?!this.$slid:!1,this.chosen=this.chosen===e.name&&!t?"":e.name}key(e,n,t){if(e.key!=="Enter"&&e.key!==" ")return;const a=e.target;a instanceof HTMLAnchorElement?e.key===" "&&(e.preventDefault(),a.click()):(e.preventDefault(),this.press(n,t))}address(e){return this.places[e]}$Bound(){const e=this.append,n=yl(this.chapter).filter(s=>s!==this&&s.append===e),t=this.plan.regions.flatMap(s=>[s.name,...(s.parts??[]).map(r=>r.name)]),a={};for(const s of t){const r=s===this.$lit?void 0:n.find(h=>h.$lit===s),c=r===void 0?void 0:pd(r);c!==void 0&&(a[s]=c)}this.places=a,super.$Bound()}$Define(){super.$Define(),this.classes.add(this,"pd-wireframe")}};o(eo,"$Wireframe");let rt=eo;const X=l(rt),So=["$Book","$Chapter","$Section","$Paragraph","$Sentence","$Word","$Letter"],no=class no{constructor(e,n=[]){this.named=new Map,this.classes=e,this.identified=new Map([...e].reverse().map(t=>[t.id,t]));for(const t of e){const a=this.key(t.name);this.named.set(a,[...this.named.get(a)??[],t])}for(const t of this.named.values())t.sort((a,s)=>n.indexOf(a.where)-n.indexOf(s.where))}find(e,n){const t=this.named.get(this.key(e))??[];return t.find(a=>n!==void 0&&a.chapter===n)??t[0]}name(e){return e.name.slice(1).replace(/([a-z])([A-Z])/gu,"$1 $2").replace(/ Of /gu," of ")}declarations(e){const n=this.identified.get(e.baseId);return n===void 0||n.name!==e.name?[e]:[e,...this.declarations(n)]}base(e){const n=this.declarations(e);return this.identified.get(n[n.length-1].baseId)}relations(e){const n=this.declarations(e),t=new Set(n),a=this.base(e),s=n.map(b=>this.on(b)).find(Boolean),r=s===void 0?void 0:this.find(s),c=this.name(e).toLowerCase(),h=this.classes.filter(b=>b.name!==e.name&&b.standing!=="struck"),u=h.filter(b=>this.on(b)===c),m=h.filter(b=>t.has(this.base(b))||b.plannedBase===e.name);return[...this.relate("is a",a===void 0?[]:[a]),...this.relate("on",r===void 0?[]:[r]),...this.relate("type",this.distinct(u)),...this.composition(e,n),...this.relate("subclass",this.distinct(m))]}key(e){return e.replace(/[^A-Za-z]/gu,"").toLowerCase()}relate(e,n){return n.map(t=>({term:e,object:t,members:[]}))}distinct(e){return[...new Set(e.map(n=>n.name))].flatMap(n=>this.find(n)??[])}on(e){return e.says.map(n=>/is an annotation on (?:a|an|the) (.+)$/u.exec(n)?.[1]).find(Boolean)}composition(e,n){const t=new Map;for(const r of n.flatMap(c=>c.members)){const c=this.type(r),h=c===void 0||c.name===e.name?void 0:this.find(c.name);if(c===void 0||h===void 0)continue;const u=c.many?"has many":"has one",m=t.get(`${u} ${h.name}`)??{term:u,object:h,members:[]},b=r.name.replace(/^[$_]+/u,"");m.members.includes(b)||m.members.push(b),t.set(`${u} ${h.name}`,m)}const a=So.indexOf(e.name),s=a===-1?void 0:this.find(So[a+1]??"");return s!==void 0&&!t.has(`has many ${s.name}`)&&t.set(`has many ${s.name}`,{term:"has many",object:s,members:[]}),[...t.values()].sort((r,c)=>+(r.members.length>0)-+(c.members.length>0)||+(c.term==="has many")-+(r.term==="has many"))}type(e){if(e.kind!=="getter"&&e.kind!=="field")return;const n=e.kind==="getter"?e.signature.lastIndexOf("):"):e.signature.indexOf(":");if(n===-1)return;const t=e.signature.slice(n+1),[,a]=/\$([A-Za-z]+)/u.exec(t)??[];return a===void 0?void 0:{name:`$${a}`,many:t.includes("[]")}}};o(no,"Model");let ot=no;const to=class to extends ae{defines(e){e.classes.add(this,"pa-detailed")}};o(to,"$Detailed");let sa=to;const io=class io extends Y{constructor(){super(...arguments),this.$identifier="model",this.$type=".json",this.$root="",this.$depth=0,this.$margin=!1,this.$folded="",this.$shown="",this.drafts={}}get append(){return this._file??=super.append??Ge(this.chapter,this.$identifier,this.$type)}get model(){try{return JSON.parse(this.contents).classes??[]}catch{return[]}}get folded(){return this.$folded===""?[]:this.$folded.split(`
`)}get shown(){return this.$shown===""?[]:this.$shown.split(`
`)}get noting(){return x.shown?x.open:[]}$Hierarchy(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}under(e){return e.plannedBaseId??e.baseId}roots(e){if(this.$root!=="")return this.$root.split(/\s+/u).filter(Boolean).flatMap(t=>{const a=e.find(s=>s.id===t);return a===void 0?e.filter(s=>s.name===t).slice(0,1):[a]});const n=new Set(e.map(t=>t.id));return e.filter(t=>!n.has(this.under(t)))}children(e,n){return n.filter(t=>this.under(t)===e.id).sort((t,a)=>t.name.localeCompare(a.name))}write(){const e=this.model;return this.roots(e).map(n=>this.card(n,0,e))}card(e,n,t){const a=this.$depth>0&&n>=this.$depth?[]:this.children(e,t),s=this.folded.includes(e.id),r=this.shown.includes(e.id),c=x.shown?x.of(e.id):"",h=["pd-card",`pd-${e.standing}`,s?"pd-folded":"",r?"pd-shown":"",c!==""?"pd-noted":""].filter(Boolean).join(" ");return d("div",{className:h,"data-class":e.id,children:[d("div",{className:"pd-card-head",children:[i("button",{type:"button",className:"pd-fold","aria-expanded":!s,"aria-label":`the classes under ${e.name}`,disabled:a.length===0,onClick:o(()=>this.fold(e.id),"onClick")}),i("button",{type:"button",className:"pd-class","aria-pressed":r,onClick:o(()=>this.show(e.id),"onClick"),children:e.name}),n===0&&e.base!==""?this.base(e):null,n>0&&e.name===e.base?this.place(e):null,this.standing(e),this.$margin?this.square(e):null]}),d("div",{className:"pd-members",children:[e.says.map(u=>i("span",{className:"pd-says",children:u},u)),e.members.map(u=>i("span",{className:["pd-member",`pd-${u.kind}`,`pd-${u.scope}`,u.planned?"pd-planned":"",u.override?"pd-override":""].filter(Boolean).join(" "),children:u.signature},`${u.kind} ${u.name}`))]}),this.noting.includes(e.id)?this.writing(e,c):null,a.length>0?i("div",{className:"pd-children",children:a.map(u=>this.card(u,n+1,t))}):null]},e.id)}base(e){const t=this.under(e).split("/")[0];return i("span",{className:"pd-base",children:`extends ${e.plannedBase??e.base}${t===e.where?"":` (${t})`}`})}place(e){return i("span",{className:"pd-base",children:`(${e.where})`})}standing(e){const n=e.standing==="planned"?"planned":e.standing==="struck"?"goes":e.was===void 0?"":`was ${e.was}`,t=e.plannedBase===void 0?"":`extends ${e.base} today`,a=[n,t].filter(Boolean).join(", ");return a===""?null:i("span",{className:"pd-remark",children:a})}square(e){if(!x.shown)return null;const n=l(xa);return i(n,{pressed:this.noting.includes(e.id),label:`a note on ${e.name}`,press:o(()=>this.note(e.id),"press")})}writing(e,n){return i("textarea",{className:"pd-note","aria-label":`the note on ${e.name}`,defaultValue:n,autoFocus:!0,onChange:o(t=>{this.drafts[e.id]=t.currentTarget.value},"onChange"),onBlur:o(t=>this.wrote(e.id,t.currentTarget.value),"onBlur"),onKeyDown:o(t=>this.key(t,e.id),"onKeyDown")})}fold(e){const n=this.folded;this.$folded=(n.includes(e)?n.filter(t=>t!==e):[...n,e]).join(`
`)}show(e){const n=this.shown;this.$shown=(n.includes(e)?n.filter(t=>t!==e):[...n,e]).join(`
`)}note(e){const n=this.noting;n.includes(e)&&this.drafts[e]!==void 0&&this.wrote(e,this.drafts[e]),x.expand(e,!n.includes(e))}wrote(e,n){x.write(e,n),delete this.drafts[e]}key(e,n){e.key==="Escape"&&(e.currentTarget.blur(),x.expand(n,!1))}$Define(){super.$Define(),this.classes.add(this,"pd-hierarchy")}};o(io,"$Hierarchy");let ra=io;const ao=class ao extends te{constructor(){super(...arguments),this.$identifier="model",this.$type=".json"}get component(){return Al}write(){if(this.openFile===void 0||this.hidden)return null;const n=l(Cl);return d(D,{children:[this.options(),i("div",{className:"pd-pane",children:i(n,{margin:!0})})]})}options(){const e=l(Sc);return i("span",{className:"pd-options",children:i(e,{annotation:Ol,children:"members"})})}$Define(){super.$Define(),this.classes.add(this,"pd-object-model","pd-illustration")}};o(ao,"$ObjectModel");let oa=ao;const xl=l(sa),fe=l(ra),Ze=l(oa),Ol=xl,Cl=fe,Al=Ze,Il=[{name:"$Annotation",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Archive",where:"package",chapter:"",typed:!0,planned:!1,says:"an archive contains a direction its writing took that the work no longer follows",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Blank",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Comment",where:"package",chapter:"",typed:!0,planned:!1,says:"a comment contains what a person said about its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Correction",where:"package",chapter:"",typed:!0,planned:!1,says:"a correction contains what was wrong before its writing and what is right",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Description",where:"package",chapter:"",typed:!0,planned:!1,says:"a description contains what its writing is",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Formalism",where:"package",chapter:"",typed:!0,planned:!1,says:"a formalism contains the definition, notation or construction introduced in its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Idea",where:"package",chapter:"",typed:!0,planned:!1,says:"an idea contains what might be made of its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Importance",where:"package",chapter:"",typed:!0,planned:!1,says:"an importance contains why its writing matters to its author",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Matter",where:"package",chapter:"",typed:!0,planned:!1,says:"a matter contains what its writing is about",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Narrative",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Note",where:"package",chapter:"",typed:!0,planned:!1,says:"a note contains what a person noted about its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Parenthetical",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Question",where:"package",chapter:"",typed:!0,planned:!1,says:"a question contains what is still open in its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Reaction",where:"package",chapter:"",typed:!0,planned:!1,says:"a reaction contains how its writing struck its reader",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Remark",where:"package",chapter:"",typed:!0,planned:!1,says:"a remark contains an assertion about its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Reminder",where:"package",chapter:"",typed:!0,planned:!1,says:"a reminder contains what to carry forward from its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Result",where:"package",chapter:"",typed:!0,planned:!1,says:"a result contains what is stated, reached or circled in its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Revision",where:"package",chapter:"",typed:!0,planned:!1,says:"a revision contains what its writing replaces or changes, and where the earlier form is",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Summary",where:"package",chapter:"",typed:!0,planned:!1,says:"a summary contains what its writing comes to",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Thought",where:"package",chapter:"",typed:!0,planned:!1,says:"a thought contains what its writing prompted",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Turn",where:"package",chapter:"",typed:!0,planned:!1,says:"a turn contains what the subject turns to at its writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Code",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Document",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Figure",where:"package",chapter:"",typed:!1,planned:!1,says:"a figure names an append of its chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Image",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Svg",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Biography",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Autobiography",where:"package",chapter:"",typed:!0,planned:!1,says:"an autobiography is by what it is about",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Book",where:"package",chapter:"",typed:!1,planned:!1,says:"a book has one cover",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Chapter",where:"package",chapter:"",typed:!1,planned:!1,says:"a chapter has one title",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Cover",where:"package",chapter:"",typed:!0,planned:!1,says:"a cover is an annotation on a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Author",where:"package",chapter:"",typed:!0,planned:!1,says:"an author is an annotation on a cover",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Subject",where:"package",chapter:"",typed:!0,planned:!1,says:"a subject is an annotation on a cover",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Topic",where:"package",chapter:"",typed:!0,planned:!1,says:"a topic is an annotation on a cover",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$About",where:"package",chapter:"",typed:!0,planned:!1,says:"about is an annotation on a cover",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Next",where:"package",chapter:"",typed:!1,planned:!1,says:"a next is in a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Paginated",where:"package",chapter:"",typed:!0,planned:!1,says:"paginated is an annotation on a book",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Part",where:"package",chapter:"",typed:!0,planned:!1,says:"a part is an annotation on a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Previous",where:"package",chapter:"",typed:!1,planned:!1,says:"a previous is in a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Synopsis",where:"package",chapter:"",typed:!0,planned:!1,says:"a synopsis is an annotation on a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$TableOfContents",where:"package",chapter:"",typed:!0,planned:!1,says:"a table of contents is an annotation on a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Content",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Title",where:"package",chapter:"",typed:!1,planned:!1,says:"a title is in a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Append",where:"package",chapter:"",typed:!0,planned:!1,says:"an append is an annotation on a chapter",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Bold",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Break",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Composition",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Level",where:"package",chapter:"",typed:!0,planned:!1,says:"a level is an annotation on a composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Strict",where:"package",chapter:"",typed:!0,planned:!1,says:"a strict composition contains parts at its level or one below",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Permissive",where:"package",chapter:"",typed:!0,planned:!1,says:"a permissive composition contains parts at or below its level",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Open",where:"package",chapter:"",typed:!0,planned:!1,says:"open is an annotation on a composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Closed",where:"package",chapter:"",typed:!0,planned:!1,says:"a closed composition contains only writing",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Inline",where:"package",chapter:"",typed:!0,planned:!1,says:"inline is an annotation on a composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Block",where:"package",chapter:"",typed:!0,planned:!1,says:"block is an annotation on a composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Date",where:"package",chapter:"",typed:!1,planned:!1,says:"a date names a day the machine can read",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Emphasis",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Equation",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Format",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Provider",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Heading",where:"package",chapter:"",typed:!1,planned:!1,says:"a heading is in a section",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Letter",where:"package",chapter:"",typed:!1,planned:!1,says:"a letter contains no composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Line",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$List",where:"package",chapter:"",typed:!0,planned:!1,says:"a list is an annotation on a composition with parts",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Math",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Means",where:"package",chapter:"",typed:!1,planned:!1,says:"a means has the url it means",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Mention",where:"package",chapter:"",typed:!1,planned:!1,says:"a mention has the identifier it mentions",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Paragraph",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Reference",where:"package",chapter:"",typed:!0,planned:!1,says:"a reference has the address its writing means",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$SelfReference",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Referent",where:"package",chapter:"",typed:!0,planned:!1,says:"a referent has the id its writing is mentioned by",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Section",where:"package",chapter:"",typed:!1,planned:!1,says:"a section has a heading",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Sentence",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Space",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Table",where:"package",chapter:"",typed:!0,planned:!1,says:"a table is an annotation on a composition",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Theme",where:"package",chapter:"",typed:!0,planned:!1,says:"a theme is an annotation on a book",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Underline",where:"package",chapter:"",typed:!0,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Word",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Writing",where:"package",chapter:"",typed:!1,planned:!1,says:"",reference:"[On Public](/inexplicable-phenomena/public-reference-manual/#on-public)"},{name:"$Chapter",where:"manual",chapter:"On Chapters",typed:!1,planned:!1,says:"a chapter has one title",reference:"[On Chapters](/inexplicable-phenomena/public-reference-manual/#on-chapters)"},{name:"$Subtitle",where:"manual",chapter:"On Chapters",typed:!0,planned:!1,says:"a subtitle is an annotation on a title",reference:"[On Chapters](/inexplicable-phenomena/public-reference-manual/#on-chapters)"},{name:"$TableOfContents",where:"manual",chapter:"On Contents",typed:!0,planned:!1,says:"a table of contents is an annotation on a chapter",reference:"[On Contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"},{name:"$Turning",where:"manual",chapter:"On Presentations",typed:!1,planned:!1,says:"",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$Presented",where:"manual",chapter:"On Presentations",typed:!0,planned:!1,says:"presented is an annotation on a chapter",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$Presentation",where:"manual",chapter:"On Presentations",typed:!0,planned:!1,says:"a presentation is an annotation on a section",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$Slide",where:"manual",chapter:"On Presentations",typed:!0,planned:!1,says:"a slide is an annotation on a section",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$SlideMark",where:"manual",chapter:"On Presentations",typed:!0,planned:!1,says:"a slide mark is an annotation on a section",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$PresentationBar",where:"manual",chapter:"On Presentations",typed:!1,planned:!1,says:"",reference:"[On Presentations](/inexplicable-phenomena/public-reference-manual/#on-presentations)"},{name:"$Cover",where:"manual",chapter:"On Covers",typed:!0,planned:!1,says:"a cover is an annotation on a chapter",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$Tagline",where:"manual",chapter:"On Covers",typed:!0,planned:!1,says:"a tagline is an annotation on a cover",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$TitleLine",where:"manual",chapter:"On Covers",typed:!0,planned:!1,says:"a title line is an annotation on a title",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$FrontName",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$FrontLine",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$FrontAuthor",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$FrontTagline",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$FrontImprint",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$Front",where:"manual",chapter:"On Covers",typed:!1,planned:!1,says:"",reference:"[On Covers](/inexplicable-phenomena/public-reference-manual/#on-covers)"},{name:"$Navigation",where:"manual",chapter:"On Navigations",typed:!1,planned:!1,says:"",reference:"[On Navigations](/inexplicable-phenomena/public-reference-manual/#on-navigations)"},{name:"$Navigated",where:"manual",chapter:"On Navigations",typed:!0,planned:!1,says:"navigated is an annotation on a chapter",reference:"[On Navigations](/inexplicable-phenomena/public-reference-manual/#on-navigations)"},{name:"$Anonymous",where:"manual",chapter:"On Parts",typed:!0,planned:!1,says:"",reference:"[On Parts](/inexplicable-phenomena/public-reference-manual/#on-parts)"},{name:"$Toggle",where:"manual",chapter:"On Parts",typed:!1,planned:!1,says:"",reference:"[On Parts](/inexplicable-phenomena/public-reference-manual/#on-parts)"},{name:"$Fold",where:"manual",chapter:"On Parts",typed:!1,planned:!1,says:"",reference:"[On Parts](/inexplicable-phenomena/public-reference-manual/#on-parts)"},{name:"$PartCover",where:"manual",chapter:"On Parts",typed:!0,planned:!1,says:"a part cover is an annotation on a chapter",reference:"[On Parts](/inexplicable-phenomena/public-reference-manual/#on-parts)"},{name:"$RunningHead",where:"manual",chapter:"On Running Heads",typed:!1,planned:!1,says:"",reference:"[On Running Heads](/inexplicable-phenomena/public-reference-manual/#on-running-heads)"},{name:"$Label",where:"manual",chapter:"On Running Heads",typed:!1,planned:!1,says:"",reference:"[On Running Heads](/inexplicable-phenomena/public-reference-manual/#on-running-heads)"},{name:"$Synopsis",where:"manual",chapter:"On Synopses",typed:!0,planned:!1,says:"a synopsis is an annotation on a chapter",reference:"[On Synopses](/inexplicable-phenomena/public-reference-manual/#on-synopses)"},{name:"$Notes",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$Margin",where:"manual",chapter:"On Margins",typed:!0,planned:!1,says:"a margin is an annotation on a title, a heading, a paragraph or a figure",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$Interactives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$WritingInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$ParagraphInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$FigureInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$HeadingInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$TitleInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$NavigatorInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$IllustratorInteractives",where:"manual",chapter:"On Margins",typed:!1,planned:!1,says:"",reference:"[On Margins](/inexplicable-phenomena/public-reference-manual/#on-margins)"},{name:"$Interactions",where:"manual",chapter:"On Interactions",typed:!1,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$HighlightInteraction",where:"manual",chapter:"On Interactions",typed:!0,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$FoldInteraction",where:"manual",chapter:"On Interactions",typed:!0,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$BookmarkInteraction",where:"manual",chapter:"On Interactions",typed:!0,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$SummaryInteraction",where:"manual",chapter:"On Interactions",typed:!0,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$Trace",where:"manual",chapter:"On Interactions",typed:!0,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$Trail",where:"manual",chapter:"On Interactions",typed:!1,planned:!1,says:"",reference:"[On Interactions](/inexplicable-phenomena/public-reference-manual/#on-interactions)"},{name:"$Summary",where:"manual",chapter:"On Summaries",typed:!0,planned:!1,says:"a summary contains what its writing comes to",reference:"[On Summaries](/inexplicable-phenomena/public-reference-manual/#on-summaries)"},{name:"$Book",where:"manual",chapter:"On Books",typed:!1,planned:!1,says:"a book has one cover",reference:"[On Books](/inexplicable-phenomena/public-reference-manual/#on-books)"},{name:"$Design",where:"manual",chapter:"On Designs",typed:!1,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$Device",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"this is an annotation on a book",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$PhoneDevice",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$TabletDevice",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$DesktopDevice",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$PhoneMark",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$TabletMark",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$DesktopMark",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$DesignAlone",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$Preview",where:"manual",chapter:"On Designs",typed:!1,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$Viewer",where:"manual",chapter:"On Designs",typed:!1,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$DesignTheme",where:"manual",chapter:"On Designs",typed:!0,planned:!1,says:"",reference:"[On Designs](/inexplicable-phenomena/public-reference-manual/#on-designs)"},{name:"$Detailed",where:"manual",chapter:"On Object Models",typed:!0,planned:!1,says:"",reference:"[On Object Models](/inexplicable-phenomena/public-reference-manual/#on-object-models)"},{name:"$Hierarchy",where:"manual",chapter:"On Object Models",typed:!1,planned:!1,says:"",reference:"[On Object Models](/inexplicable-phenomena/public-reference-manual/#on-object-models)"},{name:"$ObjectModel",where:"manual",chapter:"On Object Models",typed:!1,planned:!1,says:"",reference:"[On Object Models](/inexplicable-phenomena/public-reference-manual/#on-object-models)"},{name:"$Wireframe",where:"manual",chapter:"On Wireframes",typed:!1,planned:!1,says:"",reference:"[On Wireframes](/inexplicable-phenomena/public-reference-manual/#on-wireframes)"},{name:"$Abstraction",where:"manual",chapter:"On Abstractions",typed:!1,planned:!1,says:"",reference:"[On Abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"},{name:"$Diagram",where:"manual",chapter:"On Abstractions",typed:!1,planned:!1,says:"a diagram names an abstraction in its file",reference:"[On Abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"},{name:"$Principal",where:"manual",chapter:"On Abstractions",typed:!0,planned:!1,says:"a principal is an annotation on a diagram",reference:"[On Abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"},{name:"$Openable",where:"manual",chapter:"On Abstractions",typed:!0,planned:!1,says:"an openable is an annotation on a diagram",reference:"[On Abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"},{name:"$CodeAbstraction",where:"manual",chapter:"On Code Abstractions",typed:!1,planned:!1,says:"",reference:"[On Code Abstractions](/inexplicable-phenomena/public-reference-manual/#on-code-abstractions)"},{name:"$Definition",where:"manual",chapter:"On Code Abstractions",typed:!1,planned:!1,says:"",reference:"[On Code Abstractions](/inexplicable-phenomena/public-reference-manual/#on-code-abstractions)"},{name:"$ReferenceManual",where:"manual",chapter:"On Manuals",typed:!1,planned:!1,says:"every chapter of a reference manual is in a part",reference:"[On Manuals](/inexplicable-phenomena/public-reference-manual/#on-manuals)"},{name:"$Appendix",where:"manual",chapter:"On Appendices",typed:!0,planned:!1,says:"an appendix is an annotation on a part of a table of contents",reference:"[On Appendices](/inexplicable-phenomena/public-reference-manual/#on-appendices)"},{name:"$Index",where:"manual",chapter:"On Indexes",typed:!0,planned:!1,says:"each word of an index is a link to the chapter that defines it",reference:"[On Indexes](/inexplicable-phenomena/public-reference-manual/#on-indexes)"},{name:"$Arrangement",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Leaf",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$PageLeaf",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Branch",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Turn",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"a turn contains what the subject turns to at its writing",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$PartNavigation",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$ContentCatalogue",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"a content catalogue is an annotation on a table of contents",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$NavigatorLook",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Whisper",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Paper",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Band",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Rule",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Wash",where:"manual",chapter:"On Content Catalogues",typed:!0,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Looks",where:"manual",chapter:"On Content Catalogues",typed:!1,planned:!1,says:"",reference:"[On Content Catalogues](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"},{name:"$Mode",where:"manual",chapter:"On Editors",typed:!0,planned:!1,says:"this is an annotation on a book",reference:"[On Editors](/inexplicable-phenomena/public-reference-manual/#on-editors)"},{name:"$EditorMode",where:"manual",chapter:"On Editors",typed:!0,planned:!1,says:"",reference:"[On Editors](/inexplicable-phenomena/public-reference-manual/#on-editors)"},{name:"$WordsAway",where:"manual",chapter:"On Editors",typed:!0,planned:!1,says:"",reference:"[On Editors](/inexplicable-phenomena/public-reference-manual/#on-editors)"},{name:"$WordsAwaySwitch",where:"manual",chapter:"On Editors",typed:!1,planned:!1,says:"",reference:"[On Editors](/inexplicable-phenomena/public-reference-manual/#on-editors)"},{name:"$Editor",where:"manual",chapter:"On Editors",typed:!0,planned:!1,says:"this is an annotation on a book",reference:"[On Editors](/inexplicable-phenomena/public-reference-manual/#on-editors)"},{name:"$LightCode",where:"manual",chapter:"On Listings",typed:!0,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$LightSwitch",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$WrappedCode",where:"manual",chapter:"On Listings",typed:!0,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$WrapSwitch",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$UnnumberedCode",where:"manual",chapter:"On Listings",typed:!0,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$NumbersSwitch",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$PoppedOut",where:"manual",chapter:"On Listings",typed:!0,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$Listing",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$ListingBar",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$FileTab",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$Illustrator",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$IllustratorBar",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$TabCount",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$PopOut",where:"manual",chapter:"On Listings",typed:!1,planned:!1,says:"",reference:"[On Listings](/inexplicable-phenomena/public-reference-manual/#on-listings)"},{name:"$Option",where:"manual",chapter:"On Switches",typed:!0,planned:!1,says:"this is an annotation on a book",reference:"[On Switches](/inexplicable-phenomena/public-reference-manual/#on-switches)"},{name:"$Switch",where:"manual",chapter:"On Switches",typed:!1,planned:!1,says:"",reference:"[On Switches](/inexplicable-phenomena/public-reference-manual/#on-switches)"},{name:"$Tab",where:"manual",chapter:"On Switches",typed:!1,planned:!1,says:"",reference:"[On Switches](/inexplicable-phenomena/public-reference-manual/#on-switches)"},{name:"$AnnotationCatalogue",where:"manual",chapter:"On Annotation Catalogues",typed:!1,planned:!1,says:"",reference:"[On Annotation Catalogues](/inexplicable-phenomena/public-reference-manual/#on-annotation-catalogues)"},{name:"$SectionCatalogue",where:"manual",chapter:"On Section Catalogues",typed:!1,planned:!1,says:"",reference:"[On Section Catalogues](/inexplicable-phenomena/public-reference-manual/#on-section-catalogues)"},{name:"$Journey",where:"manual",chapter:"On Journeys",typed:!1,planned:!1,says:"",reference:"[On Journeys](/inexplicable-phenomena/public-reference-manual/#on-journeys)"},{name:"$Whereabouts",where:"manual",chapter:"On Journeys",typed:!1,planned:!1,says:"",reference:"[On Journeys](/inexplicable-phenomena/public-reference-manual/#on-journeys)"},{name:"$Theme",where:"manual",chapter:"On Themes",typed:!0,planned:!1,says:"a theme is an annotation on a book",reference:"[On Themes](/inexplicable-phenomena/public-reference-manual/#on-themes)"},{name:"$Interactive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$ShapedInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$CanonicalInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$NotesInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$ReadingInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$SummaryInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$FoldInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$FiguresFoldInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$BookmarkInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$RemoveInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$ResetInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$ArrowInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$UndoInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$RedoInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$SwapInteractive",where:"manual",chapter:"On Interactives",typed:!1,planned:!1,says:"",reference:"[On Interactives](/inexplicable-phenomena/public-reference-manual/#on-interactives)"},{name:"$Salience",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"a salience is an annotation on a reference",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Silent",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Quiet",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Glossed",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Marked",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Cited",where:"manual",chapter:"On References",typed:!0,planned:!1,says:"",reference:"[On References](/inexplicable-phenomena/public-reference-manual/#on-references)"},{name:"$Signature",where:"identity",chapter:"My Signature",typed:!1,planned:!1,says:"",reference:"[My Signature](/inexplicable-phenomena/public-identity/#my-signature)"},{name:"$Navigator",where:"planned",chapter:"Files",typed:!1,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$Illustration",where:"planned",chapter:"Files",typed:!1,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$Picture",where:"planned",chapter:"Files",typed:!1,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$Reviewing",where:"planned",chapter:"Files",typed:!0,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$Kept",where:"planned",chapter:"Files",typed:!0,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$ChapterTheme",where:"planned",chapter:"Files",typed:!0,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$LibraryTheme",where:"planned",chapter:"Files",typed:!0,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"},{name:"$IdentityTheme",where:"planned",chapter:"Files",typed:!0,planned:!0,says:"",reference:"[Files](/inexplicable-phenomena/public-design/#files)"}],Tl=o(p=>p.reference===""?void 0:Mo.reference(p.reference)?.identifier,"entryAddress"),Sl=new Yn(Il,Tl),Do=["manual","package","identity","planned"],Po=new WeakMap,kd=o((p,e)=>p>0?`… ${p} more`:`… first ${e}`,"countText"),No=o(p=>p.replace(/[^A-Za-z]/gu,"").toLowerCase().replace(/s$/u,""),"wordKey"),Dl=o(p=>p.rows.map(e=>`${e.map(n=>n.text).join("")}
`).join(""),"plainText"),so=class so{constructor(e,n,t,a={},s=53){this.rows=[],this.width=0,this.declaration=e,this.model=n,this.glossary=t,this.shown=a,this.characters=s;const r=this.columns(this.lists(n.relations(e)));this.rows=[...this.box(r.length>0),...r],this.width=Math.max(0,...this.rows.map(c=>this.length(c)))}get name(){return this.model.name(this.declaration)}get stem(){return Math.floor((this.name.length+2)/2)+1}box(e){const n=this.name,t=this.model.base(this.declaration),a=n.length+2,s=this.stem,r=[this.edge(`┌${"─".repeat(a)}┐`,n)],c=[this.edge("│",n),this.inside(n,"pa-subject"),this.edge("│",n)],h=[this.edge(e?`└${"─".repeat(s-1)}┬${"─".repeat(a-s)}┘`:`└${"─".repeat(a)}┘`,n)];if(t===void 0)return[r,c,h];const u=this.model.name(t),m=Math.max(22,a+12)-(a+2),b=Math.floor((m-4)/2);return r.push(this.plain(" ".repeat(b)),this.marked("is a","pd-r pd-k"),this.plain(" ".repeat(m-4-b)),this.edge(`┌${"─".repeat(u.length+2)}┐`,u)),c.push(this.plain(" "),this.marked("─".repeat(m-3),"pd-k"),this.marked("▷","pd-x pd-k"),this.plain(" "),this.edge("│",u),this.inside(u),this.edge("│",u)),h.push(this.plain(" ".repeat(m)),this.edge(`└${"─".repeat(u.length+2)}┘`,u)),[r,c,h]}lists(e){const n=e.filter(a=>a.term==="has many"||a.term==="has one");return[{term:"on",head:[this.marked("on","pd-r")],classes:e.filter(a=>a.term==="on").map(a=>this.listed(a.object)),slots:1},{term:"type",head:[this.marked("types","pd-r")],classes:e.filter(a=>a.term==="type").map(a=>this.type(a.object)),slots:1},{term:"has",head:[this.marked("◆","pd-x pd-d"),this.plain(" "),this.marked("has","pd-r pd-d")],classes:n.map(a=>this.listed(a.object,[this.marked(a.term==="has many"?"many":"one ","pd-r pd-d"),this.plain("  ")])),slots:1},{term:"subclass",head:[this.marked("△","pd-x pd-k"),this.plain(" "),this.marked("subclasses","pd-r pd-k")],classes:e.filter(a=>a.term==="subclass").map(a=>this.listed(a.object,[],a.object.plannedBase===this.declaration.name)),slots:1}].filter(a=>a.classes.length>0)}columns(e){if(e.length===0)return[];let n=this.arrange(e);for(let r=3-e.length;r>0;r-=1){const c=e.reduce((u,m)=>m.classes.length-3*m.slots>(u===void 0?0:u.classes.length-3*u.slots)?m:u,void 0);if(c===void 0)break;c.slots+=1;const h=this.arrange(e);if(h.across>this.characters){c.slots-=1;break}n=h}const{columns:t}=n,a=Math.max(this.characters,n.across);t.forEach((r,c)=>{r.room=c===t.length-1?a-r.offset:t[c+1].offset-r.offset-2});const s=Math.max(n.across,...e.map(r=>this.fill(r,t.filter(c=>c.list===r))));return[...this.rail(t),...this.lines(t,s)]}arrange(e){const n=[];for(const s of e){const r=s.classes.slice(0,3*s.slots);for(let c=0;c<s.slots;c+=1){const h=[c===0?s.head:[],...r.slice(3*c,3*c+3).map(u=>this.whole(u))];if(c>0&&h.length===1)break;c===0&&s.classes.length>r.length&&h.push(this.count(s,s.classes.length-r.length,r.length)),n.push({list:s,first:c===0,broad:Math.max(...h.map(u=>this.length(u))),offset:0,room:0,rows:[]})}}const t=n.length>2?14:18;let a=0;for(const s of n)s.offset=a,a+=Math.max(t,s.broad)+4;return{columns:n,across:Math.max(this.stem+1,...n.map(s=>s.offset+s.broad))}}fill(e,n){const t=[];let a=0;for(;a<e.classes.length;){const h=a,u=n.map(()=>[]);n.forEach((m,b)=>{for(;a<e.classes.length;){const k=e.classes[a],y=this.length(this.whole(k))<=m.room?[this.whole(k)]:this.halved(k);if(u[b].length+y.length>3)break;u[b].push(...y),a+=1}}),t.push({rows:u,classes:a-h})}const s=(this.shown[e.term]??0)%t.length,r=t[s],c=t.slice(s+1).reduce((h,u)=>h+u.classes,0);return n.forEach((h,u)=>{for(h.rows=[h.first?e.head:[],...r.rows[u]];h.first&&t.length>1&&h.rows.length<4;)h.rows.push([]);h.first&&t.length>1&&h.rows.push(this.count(e,c,t[0].classes))}),Math.max(0,...n.flatMap((h,u)=>t.flatMap(m=>m.rows[u].map(b=>h.offset+this.length(b)))))}rail(e){const n=e.filter(r=>r.first).map(r=>r.offset),t=n[n.length-1],a=this.stem,s=Array.from({length:Math.max(t,a)+1},()=>"─");return n.forEach((r,c)=>{s[r]=c===0?"┌":r===t?"┐":"┬"}),s[a]=a>t?"┘":n.includes(a)?"┼":"┴",[[this.plain(" ".repeat(a)),this.marked("│","pd-l")],[this.marked(s.join(""),"pd-l")]]}lines(e,n){const t=[],a=Math.max(...e.map(s=>s.rows.length));for(let s=0;s<a;s+=1){const r=[];let c=0;for(const h of e){const u=h.rows[s]??[];u.length!==0&&(h.offset>c&&r.push(this.plain(" ".repeat(h.offset-c))),r.push(...u),c=h.offset+this.length(u))}s===0&&n>c&&r.push(this.plain(" ".repeat(n-c))),t.push(r)}return t}listed(e,n=[],t=!1){const a=this.model.name(e),s=this.glossary.find(a);return{name:a,mark:["pd-n",`pd-${s?.tone??"tw"}`,t||s?.planned?"pd-p":""].filter(Boolean).join(" "),before:n,after:[]}}type(e){const n=this.model.name(e),t=this.glossary.find(n)?.tone==="tm"?"tm":"ty";return{name:n,mark:`pd-t pd-${t} pd-chip`,before:[this.marked("‹",`pd-b pd-${t} pd-chip`)],after:[this.marked("›",`pd-b pd-${t} pd-chip`)]}}whole(e){return[...e.before,{text:e.name,mark:e.mark,name:e.name},...e.after]}halved(e){const n=this.length(e.before),t=Math.max(2,n),a=o(c=>Math.max(n+c,t+e.name.length-c-1+this.length(e.after)),"longer"),s=[...e.name.matchAll(/ /gu)].map(c=>c.index);if(s.length===0)return[this.whole(e)];const r=s.reduce((c,h)=>a(h)<a(c)?h:c);return[[...e.before,{text:e.name.slice(0,r),mark:e.mark,name:e.name}],[this.plain(" ".repeat(t)),{text:e.name.slice(r+1),mark:e.mark,name:e.name},...e.after]]}count(e,n,t){return[{text:kd(n,t),mark:"pd-c",term:e.term}]}edge(e,n){return{text:e,mark:`pd-f pd-${this.glossary.find(n)?.tone??"tw"}`}}inside(e,n=""){const t=this.glossary.find(e),a=["pd-n",`pd-${t?.tone??"tw"}`,t?.planned?"pd-p":"",n].filter(Boolean).join(" ");return{text:` ${e} `,mark:"pd-in",parts:[this.plain(" "),{text:e,mark:a,name:e},this.plain(" ")]}}marked(e,n){return{text:e,mark:n}}plain(e){return{text:e,mark:""}}length(e){return e.reduce((n,t)=>n+[...t.text].length,0)}};o(so,"ClassGrid");let da=so;const ro=class ro extends fn{get component(){return vt}get glossary(){return Sl}get model(){const e=this._modelFile??=this.appends.find(t=>t.$identifier==="model"&&t.$type===".json")??Ge(this.chapter,"model",".json");if(e===void 0)return;const n=Po.get(e)??this.read(e);return Po.set(e,n),n}figure(e,n){const t=this.model;if(t===void 0)return super.figure(e,n);const[a]=n.opened.slice(-1),s=a===void 0?void 0:t.find(a),r=gn(n.contents).findIndex(m=>m.name===e.name),c=new Ve(e.characters,this.glossary);if(s===void 0)return d("section",{ref:o(m=>n.listen(m),"ref"),className:"pd-plate","data-diagram":e.name,style:this.columns(c),children:[this.heading(this.bracketed(e)),this.art(c,r,n),this.caption(n)]});const h=l(Nl),u=new da(s,t,this.glossary,Object.fromEntries(["on","type","has","subclass"].map(m=>[m,n.shown(m)])));return d(D,{children:[d("section",{ref:o(m=>n.listen(m),"ref"),className:"pd-plate","data-diagram":e.name,"data-class":t.name(s),style:this.columns(u.width>c.width?u:c),onKeyDown:o(m=>this.key(m,n),"onKeyDown"),children:[this.heading(this.opened(e,n)),d("div",{className:"pd-frame",children:[i("div",{className:"pd-rest","aria-hidden":"true",children:i("pre",{className:"pd-art",children:Dl(c)})}),this.art(u,r,n)]}),this.caption(n)]}),i(h,{abstraction:this,diagram:n,declaration:s})]})}opened(e,n){const t=["",...n.opened];return d("span",{className:"pd-on pd-opened",children:["[ ",t.map((a,s)=>d(Ie,{children:[s===0?null:" › ",s===t.length-1?a:i("span",{role:"button",tabIndex:0,onClick:o(r=>this.press(r,a,n),"onClick"),onKeyDown:o(r=>this.key(r,n,a),"onKeyDown"),children:a===""?e.name:a})]},s))," ]"]})}piece(e,n,t,a){const s=e.term;return s===void 0||a===void 0?super.piece(e,n,t,a):i("span",{className:`${e.mark} pd-count`,role:"button",tabIndex:0,onClick:o(()=>a.show(s),"onClick"),onKeyDown:o(r=>r.key==="Enter"||r.key===" "?a.show(s):void 0,"onKeyDown"),children:e.text},n)}attributes(e,n,t){return this.model===void 0?{}:n===void 0?t===void 0?{}:{onClick:o(s=>this.openOnPage(s,e,this.plates[t.plate]),"onClick")}:{...this.glossary.find(e)?.address!==void 0?{}:{role:"button",tabIndex:0},onClick:o(s=>this.press(s,e,n),"onClick"),onKeyDown:o(s=>this.key(s,n,e),"onKeyDown")}}declared(e,n){const t=n.drawn;if(t===void 0)return;const s=new Ve(t.characters,this.glossary).rows.flat().flatMap(r=>r.parts??[r]).find(r=>r.name!==void 0&&No(r.name)===No(e));return s?.name===void 0?void 0:this.singular(s.name)}singular(e){return[e,e.replace(/s$/u,"")].find(n=>this.model?.find(n)!==void 0)}native(e){const n=e.nativeEvent;return n instanceof MouseEvent&&(n.ctrlKey||n.metaKey||n.shiftKey||n.button!==0)}openOnPage(e,n,t){const a=this.plateDiagram(t),s=this.singular(n);a===void 0||s===void 0||this.native(e)||(e.preventDefault(),e.stopPropagation(),this.go(this.address(t)),a.rest(),a.open(s))}press(e,n,t){const a=n===""?"":this.singular(n);a===void 0||this.native(e)||(e.preventDefault(),a===""?t.rest():t.open(a),this.dim(t))}key(e,n,t){t!==void 0&&(e.key==="Enter"||e.key===" ")&&this.press(e,t,n),!(t!==void 0||e.key!=="Escape"||n.opened.length===0)&&(e.stopPropagation(),n.back(),this.dim(n))}read(e){try{return new ot(JSON.parse(J.copy(e.text)).classes??[],Do)}catch{return new ot([],Do)}}};o(ro,"$CodeAbstraction");let ca=ro;const oo=class oo extends Bd{constructor(){super(...arguments),this.$abstraction=void 0,this.$diagram=void 0,this.$declaration=void 0}$Definition(...e){this.$Writing(...e),this.containers.replace(this,"span","div")}write(){const e=this.$abstraction,n=this.$declaration,t=e?.model;if(e===void 0||n===void 0||t===void 0)return null;const a=t.name(n),s=e.glossary.find(a),r=t.relations(n);return d(D,{children:[d("p",{children:[i("span",{className:"pd-definition-name",children:a}),n.standing==="planned"?i("span",{className:"pd-definition-standing",children:"planned"}):null,s?.says??""]}),this.relations(r.filter(c=>c.term==="is a"||c.term==="on"),r.filter(c=>c.term==="type"),t),this.members(r.filter(c=>c.term==="has many"||c.term==="has one"),t),this.subclasses(r.filter(c=>c.term==="subclass"),t),this.references(a,s?.address)]})}relations(e,n,t){if(e.length+n.length===0)return null;const a=this.shown(n,"types");return d("p",{className:"pd-relations",children:[[...e,...a].map(s=>d("span",{className:s.term==="type"?"pd-relation pa-type":"pd-relation",...this.attributes(t.name(s.object)),children:[s.term==="type"?null:i("span",{className:"pd-term",children:s.term}),s.term==="type"?`‹${t.name(s.object)}›`:i("span",{children:t.name(s.object)})]},`${s.term} ${s.object.id}`)),this.count(n,"types","pd-relation pd-relation-count")]})}members(e,n){if(e.length===0)return null;const t=this.shown(e,"members");return d("div",{className:"pd-composition",children:[i("span",{className:"pd-term",children:"has"}),d("div",{className:"pd-composition-rows",children:[t.map(a=>d("span",{className:"pd-composition-row",...this.attributes(n.name(a.object)),children:[i("span",{className:"pd-composition-term",children:a.term==="has many"?"many":"one"}),i("span",{className:"pd-composition-object",children:n.name(a.object)}),i("span",{className:"pd-composition-member",children:a.members[0]??""})]},`${a.term} ${a.object.id}`)),this.count(e,"members","pd-composition-count")]})]})}subclasses(e,n){if(e.length===0)return null;const t=this.shown(e,"subclasses");return d("div",{className:"pd-composition pd-subclasses",children:[i("span",{className:"pd-term",children:"subclasses"}),d("div",{className:"pd-subclass-names",children:[t.map((a,s)=>d(Ie,{children:[s===0?null:i("span",{className:"pd-subclass-separator",children:"·"}),i("span",{className:"pd-subclass",...this.attributes(n.name(a.object)),children:n.name(a.object)})]},a.object.id)),this.count(e,"subclasses","pd-composition-count pd-subclass-count")]})]})}references(e,n){const t=this.$diagram,a=mn(t?.chapter).find(s=>s!==t&&s.$name===e);return a===void 0&&n===void 0?null:d("p",{className:"pd-definition-references",children:[a===void 0?null:d("a",{className:"pd-definition-reference",href:`#${a.address}`,children:[`Figure ${a.number}`,i("span",{className:"pd-term",children:e})]}),n===void 0?null:d("a",{className:"pd-definition-reference",href:n,children:[e,i("span",{className:"pd-term",children:"Reference Manual"})]})]})}shown(e,n){const t=this.$abstraction,a=this.$diagram;if(t===void 0||a===void 0||e.length<=4)return e;const s=3*(a.shown(n)%Math.ceil(e.length/3));return e.slice(s,s+3)}count(e,n,t){const a=this.$diagram,s=this.shown(e,n);if(s.length===e.length||a===void 0)return null;const r=e.length-e.indexOf(s[0])-s.length;return i("span",{className:t,role:"button",tabIndex:0,onClick:o(()=>a.show(n),"onClick"),onKeyDown:o(c=>c.key==="Enter"||c.key===" "?a.show(n):void 0,"onKeyDown"),children:kd(r,3)})}attributes(e){const n=this.$abstraction,t=this.$diagram;return n===void 0||t===void 0?{}:{role:"button",tabIndex:0,onClick:o(a=>n.press(a,e,t),"onClick"),onKeyDown:o(a=>n.key(a,t,e),"onKeyDown")}}$Define(){super.$Define(),this.classes.add(this,"pd-definition")}};o(oo,"$Definition");let pa=oo;const vt=l(ca),Pl=l(pa),Nl=Pl;var Bl=Object.defineProperty,Rl=Object.getOwnPropertyDescriptor,Ml=o((p,e,n,t)=>{for(var a=Rl(e,n),s=p.length-1,r;s>=0;s--)(r=p[s])&&(a=r(e,n,a)||a);return a&&Bl(e,n,a),a},"__decorateClass");const gt=class gt extends j{constructor(){super(...arguments),this.specification=new dt,this.salience=""}defines(e){for(const n of e.annotations.after(this))n instanceof gt&&e.annotations.express(n,!1);e.classes.add(this,`pa-${this.salience}`)}erase(e){e.classes.revert(this)}};o(gt,"$Salience");let Be=gt;const co=class co extends Be{constructor(){super(...arguments),this.salience="silent"}};o(co,"$Silent");let la=co;const po=class po extends Be{constructor(){super(...arguments),this.salience="quiet"}};o(po,"$Quiet");let ha=po;const lo=class lo extends Be{constructor(){super(...arguments),this.salience="glossed"}};o(lo,"$Glossed");let ua=lo;const ho=class ho extends Be{constructor(){super(...arguments),this.salience="marked"}};o(ho,"$Marked");let ga=ho;const uo=class uo extends Be{constructor(){super(...arguments),this.salience="cited"}};o(uo,"$Cited");let ma=uo;const go=class go extends H{$isOnAReference(e){T(e.annotations.expressed(Ro)!==void 0,"a salience is an annotation on a reference, and this writing refers to nothing")}};o(go,"SalienceSpecification");let dt=go;Ml([S("a salience is an annotation on a reference")],dt.prototype,"$isOnAReference");l(la);const W=l(ha);l(ua);const R=l(ga);l(ma);const Wl=o(()=>d(ne,{children:[i(Vc,{phrases:"three regions; parallel hierarchy; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin"}),d(ee,{children:["[Books](/inexplicable-phenomena/public-design/#books)",i($e,{children:"One Design for Every Book"})]}),d(g,{children:[i(I,{}),"On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide."]}),d(g,{children:[i(I,{}),"The Page has a white background, and every illustration has a dark background."]}),d(g,{children:[i(I,{}),"The title, the figure The Three Regions and the first paragraph fit on the first screen, starting at the top of the Page."]}),d(g,{children:[i(I,{}),"In The Three Regions, clicking a region shows the caption of that region."]}),d(g,{children:[i(I,{}),"The frames Desktop, Tablet and Phone show the design of this chapter on that device, the frame Interactives shows the interactives, and a design loads when its frame opens and not before."]}),d(g,{children:[i(I,{}),"On a desktop, a tablet and a phone, clicking a region changes neither the size of The Three Regions nor the length of the page."]}),d(g,{children:[i(I,{}),"In a frame of Design, pointing at the name of a region or a part lights that one in the figure and nothing else, pointing at a name in the figure lights that name in the words, nothing on the page moves, and the figure is as it was once the pointer leaves."]}),d(g,{children:[i(I,{}),"Above a frame of Design, the marks of the frames Desktop, Tablet and Phone have the shape of their device, every other mark is a square, each mark takes the same room, and the mark of the open frame is filled, the whole icon."]}),d(v,{children:[i(Ao,{}),i(w,{children:"Design"}),d(v,{children:[i(w,{children:"The Three Regions"}),i(X,{identifier:"regions",type:".json"}),d(g,{children:["Every other chapter of this book is the design of one type of book, and this one is the design of the ",d(f,{children:[i(R,{}),"[Book](/inexplicable-phenomena/public-reference-manual/#on-books)"]})," abstraction that all of those types share, so it applies to every book in the library.",i($,{children:"This chapter is the design of the Book abstraction that every type of book shares."})]}),d(g,{children:["Every book has the three regions above. You navigate a book with the ",i(f,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"}),". You read the chapter on the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," and look at the illustrations of the chapter in the ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"}),".",i($,{children:"A book has three regions: the Navigator, the Page and the Illustrator."})]}),d(g,{children:["The table of contents moves from the front of the book to the side, where you find it in the first of three panes, with ",i(f,{children:"[Sections](/inexplicable-phenomena/public-design/#sections)"})," and ",i(f,{children:"[Annotations](/inexplicable-phenomena/public-design/#annotations)"})," beneath it. The Illustrator gives you a second way to navigate, by illustration rather than by name. On a laptop the two frame a single Page, and you are reading a chapter of a book in a library.",i($,{children:"The table of contents moves to the side as three panes, the Illustrator is a second way to navigate, and on a laptop the two frame a single Page."})]})]}),d(v,{children:[i(w,{children:"Interactives"}),i(In,{identifier:"interactives",children:"Every interactive of the library, with its shape and its colors"}),d(g,{children:["Every mark a person presses in this library is a square, a triangle or a line, drawn at one size, so a reader learns the three shapes once and meets them everywhere. The shapes share the colors of the library. This page shows all of them at once.",i($,{children:"Every interactive is a square, a triangle or a line at one size."})]})]}),d(v,{children:[i(w,{children:"The Navigator"}),d(v,{children:[i(w,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"}),i(X,{identifier:"regions",type:".json",lit:"Navigator"}),d(g,{children:["In a printed book ",d(f,{children:[i(R,{}),"[the table of contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"]})," is at the front, and finding another chapter means turning back to it. Here it stays at the side, in view from every chapter.",i($,{children:"The table of contents stays at the side, in view from every chapter."})]})]}),d(v,{children:[i(w,{children:"[Contents](/inexplicable-phenomena/public-design/#contents)"}),i(X,{identifier:"regions",type:".json",lit:"Contents"}),d(g,{children:["Contents is the table of contents itself, still a chapter of the book, and the ",i(f,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," shows it as a tree with the open chapter marked. The tree expands only the part that contains the current chapter.",i($,{children:"Contents is the table of contents of the book, shown at the side as a tree."})]})]}),d(v,{children:[i(w,{children:"[Sections](/inexplicable-phenomena/public-design/#sections)"}),i(X,{identifier:"regions",type:".json",lit:"Sections"}),d(g,{children:[d(f,{children:[i(R,{}),"[Sections](/inexplicable-phenomena/public-reference-manual/#on-section-catalogues)"]})," lists the sections of the open chapter, in two levels, directly below ",i(f,{children:"[Contents](/inexplicable-phenomena/public-design/#contents)"}),". A long chapter needs contents of its own, so the second pane gives the chapter what the first gives the book. At its end, under the name this, you open the files that the chapter itself is made of.",i($,{children:"Sections lists the sections of the open chapter, as Contents lists the chapters of the book."})]})]}),d(v,{children:[i(w,{children:"[Annotations](/inexplicable-phenomena/public-design/#annotations)"}),i(X,{identifier:"regions",type:".json",lit:"Annotations"}),d(g,{children:["You mark the pages of a printed book and write in its margins, and you find those marks again only by leafing through it. ",d(f,{children:[i(R,{}),"[Annotations](/inexplicable-phenomena/public-reference-manual/#on-annotation-catalogues)"]})," lists the marks you leave here: the notes, the highlights and the bookmarks of the book, each one a place to return to.",i($,{children:"Annotations lists the notes, the highlights and the bookmarks of the book as places to return to."})]})]})]}),d(v,{children:[i(w,{children:"The Page"}),d(v,{children:[i(w,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),i(X,{identifier:"regions",type:".json",lit:"Page"}),d(g,{children:["Only the Page represents the page of a book, because ",d(f,{children:[i(R,{}),"[a chapter](/inexplicable-phenomena/public-reference-manual/#on-chapters)"]})," is written on pages. It shows one chapter at a time, and on a laptop its text keeps one width, as the text of a printed page does.",i($,{children:"Only the Page represents the page of a book, because a chapter is written on pages."})]})]}),d(v,{children:[i(w,{children:"Figure"}),i(X,{identifier:"regions",type:".json",lit:"Figure"}),d(g,{children:["A figure stands in the text, next to the paragraphs about it, as it does in a printed book. The ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," shows the same illustration beside the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),", so it is still in view after you scroll past the figure.",i($,{children:"A figure stands in the text next to the paragraphs about it, and the Illustrator shows the same illustration beside the Page."})]})]}),d(v,{children:[i(w,{children:"Margin"}),i(X,{identifier:"regions",type:".json",lit:"Margin"}),d(g,{children:["A note goes in the ",d(f,{children:[i(R,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]}),", beside the writing it is about, and the author's notes stand there alongside yours. The place is what makes it a note on that writing rather than an entry in a list.",i($,{children:"A note goes in the Margin, beside the writing it is about."})]})]})]}),d(v,{children:[i(w,{children:"The Illustrator"}),d(v,{children:[i(w,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"}),i(X,{identifier:"regions",type:".json",lit:"Illustrator"}),d(g,{children:["The Illustrator shows the illustrations of a chapter, in the sense in which a speaker illustrates a point. It is one of three regions and the layout is built around it, rather than fitted around a layout that was finished without it. Scrolling the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," does not scroll the Illustrator.",i($,{children:"The Illustrator is one of three regions, with the layout built around it, and it does not follow the Page."})]})]}),d(v,{children:[i(w,{children:"Tabs"}),i(X,{identifier:"regions",type:".json",lit:"Tabs"}),d(g,{children:["The tabs are the two sides a book is designed on, the interface and the code that makes it, and both are on this page. A tab changes the ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," alone, so the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," stays where it is.",i($,{children:"The tabs are the two sides a book is designed on, and a tab changes the Illustrator alone."})]})]}),d(v,{children:[i(w,{children:"Illustrations"}),i(X,{identifier:"regions",type:".json",lit:"Illustrations"}),d(g,{children:["Under the design tab the illustrations are the chapter on each device, in one column: a desktop, a tablet, a phone and then any other design. Under the abstraction tab they are ",d(f,{children:[i(R,{}),"[the abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," of the chapter, and clicking one scrolls the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," to its figure, so the illustrations are a table of contents of their own.",i($,{children:"The illustrations are a table of contents of their own, the designs under one tab and the abstractions under the other."})]})]}),d(v,{children:[i(w,{children:"Over the Page"}),i(X,{identifier:"regions",type:".json",lit:"Illustrator",slid:!0}),d(g,{children:["Clicking the ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," slides it over the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),", and clicking it again slides it back. An illustration that needs the room takes the whole width, and the chapter is where you left it when the Illustrator slides back.",i($,{children:"The Illustrator slides over the Page for an illustration that needs the room."})]})]})]}),d(v,{children:[i(w,{children:"The Devices"}),d(v,{children:[i(fl,{}),i(w,{children:"Desktop"}),i(In,{identifier:"design",device:"desktop",children:"The page at the width of a desktop"}),d(g,{children:["The text of the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," keeps one measure, 656 pixels, with a margin of 56 on either side where a note stands. The ",i(f,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," takes 240 at the left and the ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," 496 at the right, so the two frame the column you read without narrowing it.",i($,{children:"The text of the Page keeps one measure, and the Navigator and the Illustrator frame it without narrowing it."})]})]}),d(v,{children:[i(ml,{}),i(w,{children:"Tablet"}),i(In,{identifier:"design",device:"tablet",children:"The page at the width of a tablet"}),d(g,{children:["The screen is too narrow for three columns, so the ",i(f,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," goes below the ",i(f,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),". Finding a chapter by name stays beside the text and looking at an illustration moves under it, because reading is continuous and looking is occasional.",i($,{children:"The Illustrator goes below the Page, and finding a chapter by name stays beside the text."})]})]}),d(v,{children:[i(gl,{}),i(w,{children:"Phone"}),i(In,{identifier:"design",device:"phone",children:"The page at the width of a phone"}),d(g,{children:["A phone has no room to frame anything, so the ",i(f,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," is not shown and the contents become a page of their own, which you reach from the square between the previous and next links. You scroll a chapter, and every frame is down the page, each with its heading, its figure and its words.",i($,{children:"A phone has no Navigator, the contents are a page of their own, and a chapter is scrolled."})]})]})]})]}),d(v,{children:[i(Ao,{}),i(w,{children:"Abstraction"}),d(v,{children:[i(w,{children:"Regions"}),d(M,{name:"Regions",children:[i(ue,{}),"The three regions of a Book"]}),d(g,{children:[i(I,{}),"The rendered view is approved as it is, and a change to the names or the structure of the code must not change it."]}),d(g,{children:[i(I,{}),"The icons are approved as they are: every icon has the same size and a line one pixel wide, and no arrow is filled."]}),d(g,{children:[i(I,{}),"When a bookmark is set, its fill and its outline are Tiffany Blue."]}),d(g,{children:[i(I,{}),"The fold is the only icon in the corner of its figure, and it lines up with the bookmark. A folded figure is a band as wide as the figure, the fold does not move when the figure folds, and the band shows only text that the figure already had."]}),d(g,{children:[i(I,{}),"When an interactive is on, its whole icon changes color: one part is filled with the color of the interactive, and the rest is filled with the same color, partly transparent."]}),d(g,{children:[i(I,{}),"Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator shows its figure without scrolling the Page."]}),d(g,{children:["The library is ",d(f,{children:[i(R,{}),"[dedicated to Douglas Hofstadter](/inexplicable-phenomena/public-identity/#my-dedication)"]}),". Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.",i($,{children:"The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized."})]}),d(g,{children:["No region is a class. The layout comes from a type on the Book: ",d(f,{children:[i(W,{}),"[Editor](/inexplicable-phenomena/public-reference-manual/#on-editors)"]})," is a Format on a Book, and its grid has one column for each region. The classes are in what a column holds. The ",d(f,{children:[i(R,{}),"[Content Catalogue](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"]})," is a Format on the table of contents, the Section Catalogue and the Annotation Catalogue are each a Paragraph, and the ",d(f,{children:[i(W,{}),"[Illustrator](/inexplicable-phenomena/public-reference-manual/#on-listings)"]})," is the Paragraph in the third column, named for the region it fills. A page is no class at all: it is a Chapter that Paginated marks.",i($,{children:"No region is a class: the Editor's grid gives one column to each region, and the classes are in what a column holds."})]})]}),d(v,{children:[i(w,{children:"The Book"}),d(g,{children:[i(I,{}),"Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents."]}),d(v,{children:[i(w,{children:"[Book](/inexplicable-phenomena/public-design/#book)"}),d(M,{name:"Book",children:[i(ue,{}),"The composition of a Book, the types it requires and the position of its Appendix"]}),d(g,{children:["A Book is a composition of ",d(f,{children:[i(W,{}),"[Chapters](/inexplicable-phenomena/public-reference-manual/#on-chapters)"]}),", in the same way that a Library is a composition of Books. A Chapter can have a type, and every type can be extended. Every Book requires three types of Chapter: a ",d(f,{children:[i(W,{}),"[Cover](/inexplicable-phenomena/public-reference-manual/#on-covers)"]}),", a ",d(f,{children:[i(W,{}),"[Synopsis](/inexplicable-phenomena/public-reference-manual/#on-synopses)"]})," and a ",d(f,{children:[i(W,{}),"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"]}),". A Book that lacks one of the three is visibly incomplete. Code that only one book uses is in the ",d(f,{children:[i(W,{}),"[Appendix](/inexplicable-phenomena/public-design/#appendix)"]})," of that book.",i($,{children:"A Book is a composition of Chapters of various types, and every Book requires a Cover, a Synopsis and a Table of Contents."})]})]}),d(v,{children:[i(w,{children:"Manual"}),i(M,{name:"Manual",children:"The Reference Manual, a subclass of Book"}),d(g,{children:["A ",d(f,{children:[i(W,{}),"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"]})," is a ",d(f,{children:[i(W,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]})," whose Chapters are grouped into Parts. The library ",d(f,{children:[i(R,{}),"[subclasses Book once, at the base](/inexplicable-phenomena/public/#subclass-once-at-the-base)"]}),", and a textbook, a project or a blog ",d(f,{children:[i(R,{}),"[adds one subclass of Book and one subclass of Chapter](/inexplicable-phenomena/public/#three-subjects-worked)"]}),". The design book is designed in ",i(f,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"}),", and ",i(f,{children:"[Libraries](/inexplicable-phenomena/public-design/#libraries)"})," and ",i(f,{children:"[Biographies](/inexplicable-phenomena/public-design/#biographies)"})," use Book without a subclass. The next section describes the Chapter.",i($,{children:"The library subclasses Book once, and every type of book extends that subclass."})]})]})]}),d(v,{children:[i(w,{children:"The Chapter"}),d(v,{children:[i(w,{children:"[Writing](/inexplicable-phenomena/public-design/#writing)"}),d(M,{name:"Writing",children:[i(ue,{}),"The classes of Writing, each composed of the next"]}),d(g,{children:["Every class in this hierarchy extends Writing, and each class is composed of the next: a ",d(f,{children:[i(W,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]})," of Chapters, a ",d(f,{children:[i(W,{}),"[Chapter](/inexplicable-phenomena/public-design/#chapter)"]})," of Sections, a Section of Paragraphs, and so on down to the Letter. A feature that differs between books is an Annotation on a Writing, and it never becomes another class of Writing.",i($,{children:"Book, Chapter, Section and the classes below them extend Writing, and each is composed of the next. A feature that differs between books is an Annotation on a Writing."})]})]}),d(v,{children:[i(w,{children:"[Chapter](/inexplicable-phenomena/public-design/#chapter)"}),i(M,{name:"Chapter",children:"A Chapter, its Title, and the types on it"}),d(g,{children:["A Chapter has one Title and is composed of Sections, Paragraphs and Figures. Its types are annotations on it: a ",d(f,{children:[i(W,{}),"[Cover](/inexplicable-phenomena/public-design/#cover)"]}),", a Synopsis and a Table of Contents, each ",d(f,{children:[i(R,{}),"[a type on one Chapter](/inexplicable-phenomena/public-reference-manual/#a-type-on-one-chapter)"]}),", then a ",d(f,{children:[i(W,{}),"[Part](/inexplicable-phenomena/public-reference-manual/#on-parts)"]}),", an Append, a Part Cover and ",d(f,{children:[i(W,{}),"[Navigated](/inexplicable-phenomena/public-reference-manual/#on-navigations)"]}),".",i($,{children:"A chapter has one title and is composed of sections, paragraphs and figures. A cover or a synopsis is a type on a chapter."})]}),d(g,{children:["If each type were a subclass of Chapter, every library that subclasses Chapter would have to subclass each type again. That duplication is a parallel hierarchy. Because a type is an ",i(f,{children:"[Annotation](/inexplicable-phenomena/public-design/#annotation)"}),", the library ",d(f,{children:[i(R,{}),"[subclasses Chapter once](/inexplicable-phenomena/public/#subclassing-and-composition)"]}),", and every type applies to the subclass without further code.",i($,{children:"Because a type is an Annotation on a Chapter, a library subclasses Chapter once and every type applies to the subclass."})]})]}),d(v,{children:[i(w,{children:"[Cover](/inexplicable-phenomena/public-design/#cover)"}),i(M,{name:"Cover",children:"The Cover type, and the Front that the Book renders for it"}),d(g,{children:["The layout of a Book reads the types on each ",i(f,{children:"[Writing](/inexplicable-phenomena/public-design/#writing)"})," and renders the Writing according to them: ",d(f,{children:[i(R,{}),"[the layout reads types](/inexplicable-phenomena/public/#the-layout-reads-types)"]}),". A type can wrap its Writing and add a mark or a note to it, but a type cannot replace what its Writing renders. For that reason the Book, and not the Cover type, renders a Front ",d(f,{children:[i(R,{}),"[in place of what the cover renders](/inexplicable-phenomena/public-reference-manual/#in-place-of-what-the-cover-renders)"]}),".",i($,{children:"The layout of a Book reads the types on each Writing. A type cannot replace what its Writing renders, so the Book renders the Front of a Cover."})]})]})]}),d(v,{children:[i(w,{children:"[Annotation](/inexplicable-phenomena/public-design/#annotation)"}),d(M,{name:"Annotation",children:[i(ue,{}),"The Annotation classes, grouped by function"]}),d(g,{children:["An Annotation is a type on a Writing. It adds one property to the Writing, and the class of the Annotation is named for that property. A Format wraps its Writing in a layer and styles it; ",d(f,{children:[i(W,{}),"[Theme](/inexplicable-phenomena/public-design/#theme)"]})," and ",d(f,{children:[i(W,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]})," are Formats. A Note contains the text that a person wrote about its Writing. A Subtitle or a Summary has its own line of text and renders it. Note is planned as the base class of Thought, Subtitle, Tagline and Summary.",i($,{children:"An Annotation adds one property to a Writing and is named for that property. A Format styles its Writing, and a Note contains the text that a person wrote about its Writing."})]}),d(g,{children:["An Annotation has four capabilities: it can validate its Writing at bind time, modify the Writing on each render, undo its previous modification, and ",d(f,{children:[i(R,{}),"[render through a layer or a note](/inexplicable-phenomena/public/#a-type-draws-through-a-layer-or-its-note)"]}),". It cannot render in place of its Writing.",i($,{children:"An Annotation has four capabilities: it can validate its Writing at bind time, modify it on each render, undo its previous modification, and render through a layer or a note."})]})]}),d(v,{children:[i(w,{children:"The Content Catalogue"}),d(g,{children:[i(I,{}),"In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey."]}),d(v,{children:[i(w,{children:"[Content Catalogue](/inexplicable-phenomena/public-design/#content-catalogue)"}),d(M,{name:"Content Catalogue",children:[i(ue,{}),"The structure of the Content Catalogue"]}),d(g,{children:["The table of contents is a Chapter, and the ",d(f,{children:[i(W,{}),"[Content Catalogue](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"]})," is a Format on it, so the tree is that chapter and the library keeps no second list.",i($,{children:"A Format on the table of contents renders it as a tree, so the library keeps no second list of chapters."})]})]}),d(v,{children:[i(w,{children:"Catalogues"}),d(M,{name:"Catalogues",children:[i(ue,{}),"The parts of the Content Catalogue, and the Navigator planned for its region"]}),d(g,{children:["The Section Catalogue and the Annotation Catalogue are Paragraphs and not Formats, because neither restyles a writing that the book already has.",i($,{children:"Neither the Section Catalogue nor the Annotation Catalogue restyles an existing writing, so both are Paragraphs."})]}),i(Gp,{}),d(g,{children:["The look of the Navigator is an Option on the Book. There are five looks, and a Book has ",d(f,{children:[i(R,{}),"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"]}),". A subject adds one by extending Navigator Look, with a rule in its Editor.",i($,{children:"The look of the Navigator is an Option on the Book, and a Book has one of five at a time."})]})]})]}),d(v,{children:[i(w,{children:"The Listing"}),d(g,{children:[i(I,{}),"The Illustrator shows the devices in one column, in the order desktop, tablet, phone and then any other design, each centered below the previous one."]}),d(g,{children:[i(I,{}),"Each device shows the page on a white background, without the panel of the design page."]}),d(g,{children:[i(I,{}),"Clicking a section of Books, or the name of the other Presentation, changes neither the tab of the Illustrator, nor its scroll, nor a mark in it."]}),d(g,{children:[i(I,{}),"In interactives.html, the pixel grid under each icon keeps its size when other elements are made smaller."]}),d(g,{children:[i(I,{}),"In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red."]}),d(g,{children:[i(I,{}),"In interactives.html, every icon keeps its shape."]}),d(g,{children:[i(I,{}),"In design.html, the page is centered in its device on a dark background, and the panel is beside the device and never covers it."]}),d(g,{children:[i(I,{}),"In design.html, clicking a link leaves the design in its device with its features working, and a link to a place outside the chapter opens in a new tab."]}),d(g,{children:[i(I,{}),"Clicking a class in a Figure in the Page changes nothing in the Illustrator, where a class is a link."]}),d(v,{children:[i(w,{children:"Listing"}),d(M,{name:"Listing",children:[i(ue,{}),"The Illustrator and the types of illustration"]}),d(g,{children:["A ",d(f,{children:[i(W,{}),"[Listing](/inexplicable-phenomena/public-reference-manual/#on-listings)"]})," shows a file that its chapter appends. An ",d(f,{children:[i(W,{}),"[Abstraction](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," shows a diagram of text characters, a Viewer shows the design of a page, and an ",d(f,{children:[i(W,{}),"[Object Model](/inexplicable-phenomena/public-reference-manual/#on-object-models)"]})," shows the classes of a codebase, and each one extends the Listing. A new type of book adds a type of illustration by extending it.",i($,{children:"A Listing shows a file that its chapter appends, and every type of illustration extends it."})]})]}),d(v,{children:[i(w,{children:"Files and Switches"}),d(M,{name:"Files and Switches",children:[i(ue,{}),"The File Tabs of the Illustrator and the Switch that sets an Option on its Book"]}),d(g,{children:["A figure in the text and the illustration beside it are two writings of one file the chapter appends, so neither can fall out of step with the other. Clicking an illustration in the Illustrator scrolls the Page to its figure.",i($,{children:"A figure and the illustration beside it are two writings of one file, and clicking the illustration scrolls the Page to its figure."})]})]})]}),d(v,{children:[i(w,{children:"Test"}),d(g,{children:[i(I,{}),"In a Figure in the Page, clicking a class shows the diagram of that class in place of the Abstraction, and changes neither the place of the Figure nor the length of the page."]}),d(g,{children:[i(I,{}),"The head of a Figure has the name of each class that a person has clicked, and clicking an earlier name shows that class again, clicking the name of the Figure shows the Abstraction again, and Escape shows the class before."]}),d(g,{children:[i(I,{}),"A person who leaves a slide and returns to it finds its Figure showing the Abstraction."]}),i(M,{name:"Test",children:"The test, applied to the types and classes of this chapter"}),d(g,{children:["Every abstraction in this chapter is checked with ",d(f,{children:[i(R,{}),"[the same test](/inexplicable-phenomena/public/#the-test)"]}),": three questions, asked in order, and the first yes decides. Can the abstraction be on more than one class of Writing? Can a Writing be it and another abstraction of the same rank at the same time? Is it added after the Writing is created? If an answer is yes, the abstraction is a type. An abstraction becomes a class only when it needs a capability that only a class provides.",i($,{children:"Every abstraction is checked with the same three questions in the same order. An abstraction becomes a class only when it needs a capability that only a class provides."})]}),d(g,{children:["The Diagram is a class. A Figure renders its whole file, and a Diagram renders one abstraction from that file. A type could wrap or mark that output, but a type can ",d(f,{children:[i(R,{}),"[never render](/inexplicable-phenomena/public/#a-type-cannot-change-what-its-writing-writes)"]})," it. The subclass relation also holds: a Diagram is a Figure.",i($,{children:"A Diagram is a class: it renders one abstraction from the file of a Figure, which a type cannot do, and a Diagram is a Figure."})]})]}),d(v,{children:[i(w,{children:"[Theme](/inexplicable-phenomena/public-design/#theme)"}),i(M,{name:"Theme",children:"The Theme class, its subclasses and the planned Chapter Theme"}),d(g,{children:["A Theme sets one background color, one text color and one typeface, and a Book can change only the accent colors. Every color is named for a real object: a 9B pencil, Hofstadter's black, Tiffany's blue. A Theme is ",d(f,{children:[i(R,{}),"[registered once](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"]})," on a type of book, and every style rule ",d(f,{children:[i(R,{}),"[reads its values from the Theme that provides them](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"]}),".",i($,{children:"A Theme sets one background color, one text color and one typeface. A Book can change only the accent colors, and every color is named for a real object."})]}),d(g,{children:["The library has one Theme and no separate light and dark modes. The one Theme combines them: the Page has the white background of a blank page, and an illustration has the dark background of a code editor.",i($,{children:"One Theme combines what are usually the light and dark modes of a theme."})]})]}),d(v,{children:[i(w,{children:"Kept"}),d(g,{children:[i(I,{}),"The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves."]}),i(M,{name:"Kept",children:"The state that survives a refresh"}),d(g,{children:["The library stores four kinds of state between visits: the last open chapter of each book, the path that a person took through the library, the options that are on, and the notes that a person wrote. It models the state and not the person, and it already has a name for each kind: a bookmark, a journey, an option and a note.",i($,{children:"The library stores four kinds of state between visits: a bookmark, a journey, the options that are on, and notes."})]}),d(g,{children:["Kept is the type planned for all four. With Kept on a ",d(f,{children:[i(W,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]}),", the bookmark of the Book survives a refresh, and with Kept on a Note, the Note survives. Kept needs no new mechanism: ",d(f,{children:[i(R,{}),"[the fields of an atom survive a refresh](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"]})," already, and each of the four is ",d(f,{children:[i(R,{}),"[a value that an atom can store](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"]}),".",i($,{children:"Kept is the type planned for this state. With Kept on it, a Book, a Note or an Option survives a refresh."})]})]}),d(v,{children:[i(w,{children:"The Names"}),d(v,{children:[i(w,{children:"Names"}),i(M,{name:"Names",children:"Original names and their replacements"}),d(g,{children:["An abstraction is named for what it is, with a word in common use. Most of the first names in this design described the screen instead. A viewer was renamed the Illustrator and a sidebar the ",d(f,{children:[i(W,{}),"[Content Catalogue](/inexplicable-phenomena/public-design/#content-catalogue)"]}),". The name reader was replaced by Kept, the type planned for the state that a person adds.",i($,{children:"An abstraction is named for what it is, with a word in common use. Most of the first names described the screen and were replaced."})]}),d(g,{children:["The names in the illustrations are checked against the code. A utility of the ",d(f,{children:[i(R,{}),"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-object-models)"]})," captures every class from the code. An illustration then sets a planned name in italics and a name that the code does not contain in plain text, which shows the parts of a design that still need a name.",i($,{children:"The names in the illustrations are checked against the code. A planned name is in italics, and a name that the code does not contain is in plain text."})]})]}),d(v,{children:[i(w,{children:"Names to Come"}),i(M,{name:"Names to Come",children:"Names that still need a replacement"}),d(g,{children:["A few names are still wrong, for one of two reasons. Some describe the screen: an editor, a viewer, a tab, a page, where a word from the language of books would explain itself. The others are accurate words used for the wrong abstraction: a book has parts and sections, not the branches and leaves of a tree. Each of these names will be replaced by a term the library already uses.",i($,{children:"Some names describe the screen, and some are accurate words used for the wrong abstraction. Each will be replaced by a term the library already uses."})]})]})]})]}),i(Cn,{}),i(vt,{})]}),"chapter$8"),Fl=o(()=>d(ne,{children:[d(ee,{children:["[Designs](/inexplicable-phenomena/public-design/#designs)",i($e,{children:"A Book Seen on Every Device"})]}),i(fe,{root:"manual/$Design manual/$Device"}),d(g,{children:["A Design is a Book that adds one feature: the device that shows the Book. A Device is an Annotation on the Book. The default Device is a desktop, and a Book has one Device at a time. The keys 1, 2 and 3 select the phone, the tablet and the desktop. The F key shows the design of a chapter without the chapter, and Escape shows the chapter again.",i(Z,{children:"A chapter that documents a design is one chapter divided into sections. A design has two sides, Design and Abstraction, named like the two tabs of the Illustrator, and the selected tab is planned to control which side the chapter documents. The order of such a chapter is not decided. Books was once written as two parts in sequence, and that version was reverted because its first part had two figures for about twenty paragraphs."}),i(Z,{children:"Every section has the same structure: text, with a summary for each paragraph; an interactive figure that shows the interface; and an abstraction that shows the code. A figure is next to the text that discusses it."}),i(Z,{children:"A design book is a technical book about the reasons for a design. It is a little stylish, because its subject is design, and it is never written as a story. Questions that come up while a part is planned are not printed in the chapter as a list of questions."})]}),i(fe,{root:"manual/$Listing"}),d(g,{children:["A chapter of a design book has three types of illustration, and each is a ",i(f,{children:"[Listing](/inexplicable-phenomena/public-reference-manual/#on-listings)"})," in the Illustrator. The Viewer shows the design of the chapter, which is one HTML file beside the chapter, on a desktop, a tablet and a phone. Clicking a device opens the design in a new tab at the size of that device. The ",i(f,{children:"[Object Model](/inexplicable-phenomena/public-reference-manual/#on-object-models)"})," shows the classes of a codebase as a hierarchy. Clicking a class expands it to show its members and its specification, and each class has a square in its margin for a note. The ",i(f,{children:"[Code Abstraction](/inexplicable-phenomena/public-reference-manual/#on-code-abstractions)"})," shows the same classes as a diagram made of text characters, with every name checked against the code.",i(Z,{children:"Every illustration in the Illustrator is also a figure in the text, in the section that discusses it, so the Illustrator lists the illustrations of a chapter in the order of the chapter."}),i(Z,{children:"The set of interactives is a separate design beside Books, and it is the figure of the section on interactive reading."}),i(Z,{children:"An abstraction shows the structure of the code: its classes and types, and what each is, has, contains and annotates. An arrangement of words set as an abstraction is writing, and it stands in the words."}),i(Z,{children:"A page that designs the content of one chapter was tried for Books, outside the book, and abandoned. The content of a chapter is judged in the chapter itself, read in the page. A design the chapter documents is general, and is in the chapter's figures."}),i(Z,{children:"Each change to a chapter is small, and the author checks the rendered page before reporting the change. A look counts as unchanged only when its photograph matches the approved photograph and every promise still passes. The author counts the words of a chapter before and after a change, and rejects a change that adds words without a figure."}),i(Z,{children:"The name of an abstraction is in Title Case when the abstraction is meant, and a relation between abstractions is stated in plain English: extends, is composed of, is a type on. A heading names its subject. A heading is never a question, and it never directly follows a title or another heading."})]}),i(fe,{root:"package/$Figure"}),i(g,{children:"Figure is the base class of every illustration that appears in the text. The same illustration often appears in the Illustrator too, which is the more immersive space. This chapter uses the Hierarchy figure, which shows the classes of a codebase in the text, starting from one class or from every root class. A utility generates the Hierarchy from the code."}),d(v,{children:[i(w,{children:"How a Design Is Ordered"}),i(M,{name:"Order",children:"The parts of a design file, in order"}),d(g,{children:["A design is one HTML file beside the chapter that it designs. The file is ordered so that one feature can be finished, merged into the design or removed without a change to any other feature. The page is first: it is captured from the library and is never edited. The core and the notes follow, then one block for each feature in the order in which the features were added, and finally the stage with its devices, its panel and its preview. The ",i(f,{children:"[design of Books](/inexplicable-phenomena/public-design/#books)"})," has this structure and is the model for other designs. A design for a part of the library that does not exist yet has no page to capture, so it starts from ",i(f,{children:"[the template](/inexplicable-phenomena/public-design/#templates)"})," in the appendix, which includes a page."]}),i(M,{name:"Feature",children:"A feature, one block that can be withheld or deleted as a unit"}),d(g,{children:["A feature is applied to the page in the way that ",i(f,{children:"[an Annotation is applied to its Writing](/inexplicable-phenomena/public/#a-type-draws-through-a-layer-or-its-note)"}),", and its code is never written into the page. A feature adds every attribute, class, element and listener through the core, and the core records each addition. When a feature is ",i(f,{children:"[withheld](/inexplicable-phenomena/public/#a-family-regulates-by-expression)"}),", the core removes everything that the feature added, and a deleted feature leaves no trace in the page. The style rules of a feature depend on a value that the feature sets on the page, and never on an off state, because a rule that hides content only in an off state shows the content again once the element that sets the off state is removed. A feature listens for events at the document or below it, and the stage listens at the window, so a feature always receives a key press before the stage does."]}),i(M,{name:"Life",children:"The states of a feature, from trial to deletion"}),i(g,{children:"A feature has a state. In the trial state, the panel beside the page lists the feature with its choices below it. The first choice is always the page as it is today, and clicking a choice scrolls to the relevant place and shows the choice working. Discussion of the feature goes in a note below its choices, and both the author and the reviewer can write there. When a choice is agreed, the state of the feature becomes in: the panel removes the choices and the page always shows the agreed choice. No other part of the design changes. After the feature is built in the library, the next capture of the page includes it, and the block of the feature is deleted from the design. A design is never retired. Its features are removed one at a time as they are built, and a small amount of dormant code is acceptable where a feature cannot be removed cleanly."}),d(g,{children:["Features compose. Any set of features can be on at the same time, so a choice changes only its own feature. A feature that conflicts with the others is resolved before a new feature is added. Each feature has a note that describes how the abstractions of the library would implement it, so implementation starts from a plan. Features are implemented and tested one at a time, each against the same pages, before the next feature is started.",i(Z,{children:"A promise is a test. The sentence of a promise is on the page that shows the code of its test, in the appendix of the book, and a section links to that page."}),i(Z,{children:"Every part of a design is reviewed with three questions. Is the interface right? Is the abstraction right? Is the part documented well? The third question comes first, because the answers to the other two are read from the chapter."}),i(Z,{children:"An appendix contains only code that its own book uses. A utility that any book can use is in the Reference Manual, beside the chapter that it supports."})]})]}),i(vt,{}),i(Ze,{}),i(U,{identifier:"abstraction",type:".txt",children:`[ Order ]
  design.html, one file beside the chapter it designs

  the page       captured from the library, never edited
  the core       applies a feature to the page, and removes it
  the features   one block each, in the order they came
  the stage      the devices, the questions, the notes, the preview
     in that order, top to bottom; the stage runs last

[ Feature ]
  a feature      state: trial or in
    ├── its style      gated on what it sets on the page, never on an off
    ├── its words      its state, its question, its choices, its data,
    │                  and how the library's abstractions would build it
    ├── its template   the markup it adds, if any
    └── its script     adds attributes, classes, elements, listeners
     withheld, all it added is removed; deleted, it is gone whole

[ Life ]
  trial ───▶ in ───▶ built ───▶ captured ───▶ deleted
  asks a     always   in the     the page       its block
  question   on       library    brings it      goes
     one feature at a time, each driven before the next
`})]}),"chapter$7"),El=o(()=>d(ne,{children:[d(ee,{children:["[Manuals](/inexplicable-phenomena/public-design/#manuals)",i($e,{children:"Parts, Specifications and Code"})]}),i(fe,{root:"manual/$ReferenceManual"}),d(g,{children:["A ",i(f,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"})," is a ",i(f,{children:"[Book](/inexplicable-phenomena/public-design/#books)"})," whose Chapters are grouped into Parts. It opens at its first Part, as every Book opens at its first Chapter. Every numbered Chapter is in a Part, each Chapter starts with a ",i(f,{children:"[Specification](/inexplicable-phenomena/public-reference-manual/#on-specifications)"}),", and the Illustrations of a Chapter are Listings, one for each text file beside the Chapter. This design does not change the content of the manual. It changes only the presentation of the content."]}),i(fe,{root:"manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing"}),i(g,{children:"Parts can be nested, but the model has no nesting. A Part has only a name. The cover of a Part has the Part Annotation of the Part that contains it, and the Title of that cover is the name of the Part that it covers. The Navigator shows the nesting. Every Book can have an Appendix, and this chapter designs it because the Manual has one. Whether the index of a chapter belongs in the model is an open question."}),d(v,{children:[i(w,{children:"The Manual's Parts"}),i(g,{children:"The position of every part and chapter of the Reference Manual"})]}),d(v,{children:[i(w,{children:"The Patterns in What Was Said"}),i(g,{children:"The Reference Manual is organized like the type system of a component library. Each part documents one type, such as Chapter or Book, and each chapter of the part documents a specific type of it. The manual has two levels and many parts."}),i(g,{children:"The chapter for a general type contains the chapters for its specific types. A type that has specific types of its own becomes a part inside its part. An Autobiography is a type of Biography, so On Autobiographies is in On Biographies. Nesting is limited: every leaf is a chapter, and a part inside a part is the deepest level."}),i(g,{children:"In a book that has parts, every chapter is in a part except the three required chapters: the Cover, the Synopsis and the Table of Contents. A part has the layout of a chapter, with a catalogue of the parts and chapters that it contains. The cover of a part combines a cover and a synopsis, and it has an example piece of code."}),i(g,{children:"The title of every part and every chapter is On followed by a plural noun. The author sets the order of the parts, and the chapters of a part are in alphabetical order. On Chapters is the first part, and On Books is the second."}),i(g,{children:"The Reference Manual contains the code that more than one book of the library uses. The code of each type is in the chapter for that type: the code of the design book is in On Designs, a chapter of the part On Books. The manual does not copy code that is already in the package. The organization of the manual must work for a large amount of code."}),i(g,{children:"A Subject is a type of book that catalogues books. The Library is the first Subject, so On Libraries is in On Subjects. The table of contents of a Subject is a catalogue of cards, and each card links to a book and its synopsis, so On Cards is also in On Subjects."})]}),d(v,{children:[i(w,{children:"Where the Code Goes"}),i(g,{children:"The file name of a chapter is its number followed by its title. The cover of a part has a number such as 2, a chapter of that part 2.5, and a chapter of a part inside it 2.5.1, and the binder orders the files by these numbers. Code that the library defines is in a code file beside its chapter. A type that the package defines has its code in the package, and its chapter has its specification. A class that renders only a piece of another class is in the chapter of that other class. For example, the classes that render the text of the Front are in On Covers. Where a chapter has more than one code file, the Content Catalogue lists each file. The manual contains only what the library has, and the utilities are named for what they do to a book, so On Organization contains On Bindings, On Moves and On Proofs."})]}),d(v,{children:[i(w,{children:"Where the Illustrations Go"}),i(g,{children:"Any book can use an Abstraction. The manual documents its illustrations in two places: Listings in On Manuals, and the other types in On Designs. The two figures below show two options. In the first, On Abstractions and On Code Abstractions are in On Designs, and no other chapter moves. In the second, a new part, On Illustrations, contains every type of illustration that a book shows beside its Page. The choice between the two is open."}),i(M,{name:"On Designs",children:"On Abstractions and On Code Abstractions under On Designs"}),i(M,{name:"On Illustrations",children:"A new part for every type of illustration beside the Page"})]}),d(v,{children:[i(w,{children:"The Manual's Questions"}),d(g,{children:[i(Rd,{}),i(We,{children:"Are the parts in alphabetical order too, or only the chapters in each?"}),i(We,{children:"On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it catalogues. Are they one chapter?"}),i(We,{children:"Two classes are named $Turn: the Annotation in the package, and the Word in a Content Catalogue that expands and collapses a part."}),i(We,{children:"Specification names two things: the figure a chapter opens with, and the clauses of a type. On Specifying is the second."}),i(We,{children:"The package's collection, identifier, reflection and html are not used by an author, and have no chapter here."}),i(We,{children:"What the sign between two types means on a Type line, and what the comma means."})]})]}),i(Ze,{}),i(Cn,{}),i(Oa,{}),i(U,{identifier:"design",type:".html",children:"/inexplicable-phenomena/design/1.3-manuals~design.html"}),i(U,{identifier:"abstraction",type:".txt",children:`[ On Designs ]
  On Books
  ├── On Designs
  │     ├── On Object Models
  │     ├── On Wireframes
  │     ├── On Abstractions        text diagrams, any book    
  │     └── On Code Abstractions   of code, in a design book
  └── On Manuals
        └── On Listings            code, beside the Page

  no other chapter moves

[ On Illustrations ]
  On Illustrations                 every illustration beside the Page
  ├── On Listings                  code
  ├── On Abstractions              text diagrams, any book    
  │     └── On Code Abstractions   of code, in a design book
  ├── On Object Models
  ├── On Wireframes
  └── On Figures                   an illustration on the Page

  On Designs has the design of an interface, its versions and devices
`})]}),"chapter$6"),Ll=o(()=>d(ne,{children:[d(ee,{children:["[Libraries](/inexplicable-phenomena/public-design/#libraries)",i($e,{children:"The Library Catalogue"})]}),i(M,{name:"Levels",children:"From a Letter to a Library"}),d(g,{children:[i(f,{children:"[The canonical forms run from letters to libraries](/inexplicable-phenomena/public-identity/#my-lexicon)"}),", and there is a step in the middle. Up to the Book, each writing contains the one before it. Past the Book nothing is contained: a Subject refers to its Books and a Library to its Subjects, because a catalogue refers to its books and does not contain them."]}),i(M,{name:"Library",children:"The annotations on its Cover make a Book a Subject"}),d(g,{children:["So a Library is ",i(f,{children:"[closed under books](/inexplicable-phenomena/public-identity/#my-sense-of-organization)"})," without a class of its own. Every Cover has an Author and a Subject. A Book whose Cover also has an About is a Subject, and a Subject that catalogues itself is the Library. No level had to be added above the Book, because the annotations on its Cover are enough."]}),i(M,{name:"Reference",children:"A Word that refers, and a Word that can be referred to"}),d(g,{children:["The catalogue depends on one relation, between a reference and its referent. A ",i(f,{children:"[Means](/inexplicable-phenomena/public-reference-manual/#on-references)"})," is text that refers, a Mention is text that can be referred to, and the library checks that every reference resolves to a place that exists."]}),i(fe,{root:"planned/$LibraryTheme"}),d(g,{children:[i(f,{children:"[The library's own book](/inexplicable-phenomena/public-library/)"})," is a ",i(f,{children:"[Subject](/inexplicable-phenomena/public-reference-manual/#on-subjects)"}),": a Book that catalogues the other Books, with one chapter for each Book that contains the synopsis of that Book. It uses ",i(f,{children:"[the Book](/inexplicable-phenomena/public-design/#books)"})," without a subclass. For each Book, its Illustrator shows the board from the cover of that Book with the title over it, so the catalogue looks like a shelf, and clicking a front opens the Book. The accent colors are not decided."]}),i(vt,{}),i(Ze,{}),i(U,{identifier:"abstraction",type:".txt",children:`[ Levels ]
  a Writing contains the one before it

  Letter ◆ Word ◆ Sentence ◆ Paragraph ◆ Section ◆ Chapter ◆ Book

  past the Book nothing is contained, only referred to

  Book ───▶ Subject ───▶ Library

[ Library ]
  the Annotations on its Cover give a Book its type

  Book      ‹Author›  ‹Subject›            catalogued in its Subject
  Subject   ‹Author›  ‹Subject›  ‹About›   about itself, so it catalogues
  Library   ‹Author›  ‹Subject›  ‹About›   and it catalogues itself

     the Author of a Book is an Autobiography,
     and an Autobiography is its own Author

[ Reference ]
  ┌──────┐
  │ Word │
  └──┬───┘
     △ is a
     ├── Means     ‹Reference›  words that refer
     └── Mention   ‹Referent›   words that can be referred to

     a reference must resolve to a place that exists,
     and a referent is mentioned once
`})]}),"chapter$5"),jl=o(()=>d(ne,{children:[d(ee,{children:["[Biographies](/inexplicable-phenomena/public-design/#biographies)",i($e,{children:"A Book About One Person"})]}),i(fe,{root:"planned/$Picture planned/$IdentityTheme identity/$Signature"}),d(g,{children:[i(f,{children:"[The identity book](/inexplicable-phenomena/public-identity/)"})," is an ",i(f,{children:"[Autobiography](/inexplicable-phenomena/public-reference-manual/#on-autobiographies)"}),", and it uses ",i(f,{children:"[the Book](/inexplicable-phenomena/public-design/#books)"})," without a subclass. Its Illustrator shows Pictures. A Picture is a photograph or a painting that accompanies a chapter. A chapter without one gets a piece of art selected for it, and selecting the art is part of the work. The Illustrator scrolls to the Picture of the nearest figure as the Page scrolls. That behavior suits a book of pictures and does not suit a book of code. The theme uses the opalescent colors of the signature in the chapter My Signature. The source of the art is not decided."]}),i(Ze,{})]}),"chapter$4"),_l=o(()=>d(ne,{children:[i(Qd,{}),i(ft,{children:"Appendix"}),i(ee,{children:"[Appendix](/inexplicable-phenomena/public-design/#appendix)"}),d(g,{children:["The Appendix contains what only this book uses: the ",i(f,{children:"[Files](/inexplicable-phenomena/public-design/#files)"})," that its illustrations are drawn from, the ",i(f,{children:"[Tests](/inexplicable-phenomena/public-design/#tests)"})," of the promises in its chapters, and its ",i(f,{children:"[Templates](/inexplicable-phenomena/public-design/#templates)"}),". The Appendix comes after the Chapters and is not one of them."]})]}),"chapter$3"),ql=o(()=>d(ne,{children:[i(ft,{children:"Appendix"}),d(ee,{children:["[Files](/inexplicable-phenomena/public-design/#files)",i($e,{children:"The Files the Illustrations Are Drawn From"})]}),d(g,{children:["This chapter holds the files that the illustrations of this book are drawn from: the regions that the wireframes draw, the text of the abstractions of each chapter, and every class of the library, captured from the code by a utility of the ",i(f,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-object-models)"})," together with the classes that are planned and not yet built. A file that one chapter uses begins with the name of that chapter, and a file that the whole book shares does not. The sketch of ",i(f,{children:"[Books](/inexplicable-phenomena/public-design/#books)"})," is here as well, the page from which that chapter was written, which is the design of that page and not of every book."]}),i(Cn,{}),i(Oa,{}),i(Ze,{}),i(Kn,{identifier:"books-regions",type:".json"}),i(Kn,{identifier:"design",type:".ts"}),i(U,{identifier:"books-design",type:".html",children:"/inexplicable-phenomena/design/o1.1-files~books-design.html"}),i(U,{identifier:"books-interactives",type:".html",children:"/inexplicable-phenomena/design/o1.1-files~books-interactives.html"}),i(U,{identifier:"content",type:".html",children:"/inexplicable-phenomena/design/o1.1-files~content.html"}),i(U,{identifier:"books-abstraction",type:".txt",children:`[ Regions ]
  ┌──────┐
  │ Book │  ‹Editor›  three regions, side by side on a laptop
  └──┬───┘
     ├── Navigator                  shows the Table of Contents
     ├── Page                       shows the open Chapter
     └── ◆ has one ── Illustrator   shows what that chapter illustrates
     the Navigator and the Page are regions, each showing a Writing;
     a Cover, the Table of Contents and the Book's Synopsis stand alone

[ Book ]
  ┌──────────┐
  │ Book     │  ‹Theme›¹
  └────┬─────┘
       │ ◆ has many
  ┌────┴─────┐
  │ Chapter  │  ‹Cover›¹  ‹Synopsis›¹  ‹Table of Contents›¹
  └──────────┘
     ¹ one of each in a book
     clicking the cover opens the first chapter, and the
     Navigator shows the table of contents

  the front   Cover, Synopsis, Table of Contents
  Chapters    1, 2, 3 …
  Appendix    o1 …        ‹Appendix›, after the Chapters

[ Manual ]
  ┌──────────────────┐  is a △   ┌──────┐
  │ Reference Manual │ ────────▶ │ Book │
  └────────┬─────────┘           └──────┘
           │ ◆ has many
  ┌────────┴─────────┐
  │ Chapter          │  ‹Part Cover›  ‹Part›
  └──────────────────┘
     every chapter is in a part,
     and every part has a cover

[ Writing ]
  ┌─────────────┐
  │ Book        │  ‹Theme›  ‹Paginated›  ‹Editor›
  └──────┬──────┘
         │ ◆ has many
  ┌──────┴──────┐
  │ Chapter     │  ‹Cover›  ‹Synopsis›  ‹Table of Contents›
  └──────┬──────┘  ‹Part›  ‹Append›
         │ ◆ has many
  ┌──────┴──────┐
  │ Section     │ ◆ has one ── Heading
  └──────┬──────┘
         │ ◆
     Paragraph ◆ Sentence ◆ Word ◆ Letter
     a Writing may skip a level, and a Figure is a Letter,
     so a Chapter or a Section can have one

[ Chapter ]
  ┌─────────────┐   ◆ has one   ┌───────┐
  │ Chapter     │ ────────────▶ │ Title │  ‹Subtitle›
  └──────┬──────┘               └───────┘
         │  ‹Cover›¹  ‹Synopsis›¹  ‹Table of Contents›¹
         │  ‹Part›  ‹Part Cover›  ‹Append›
         │  ‹Navigated›   the previous and next links
         │  ‹Trace›       the phrases it repeats
         │ ◆ has many
  ┌──────┴──────┐
  │ Section     │ ◆ has one ── Heading
  └──────┬──────┘
         │ ◆ has many
     Paragraph  ‹Margin›  ‹Summary›     Figure

[ Cover ]
  ┌─────────────┐
  │ Chapter     │  ‹Cover›¹  ‹Author›  ‹Subject›  ‹Tagline›
  └──────┬──────┘
         │ ◆ has one
  ┌──────┴──────┐
  │ Title       │  ‹Title Line›  ‹Subtitle›
  └─────────────┘

  ┌─────────────┐
  │ Front       │ ─── the Book renders its cover as a front,
  └─────────────┘     and clicking it opens the first chapter

[ Annotation ]
  ┌────────────┐
  │ Annotation │  a type on a Writing
  └──┬─────────┘
     △
     ├── Format       wraps its Writing in a layer and styles it
     │     △── Cover · Synopsis · Table of Contents · Theme
     │         Paginated · Margin · Editor · Content Catalogue
     ├── Option       on a book, when a Switch is on
     ├── Mode         on a book  △── Editor Mode
     ├── Note         a person's note on its Writing
     │     planned above Thought · Subtitle · Tagline · Summary
     ├── Biography  △── Autobiography
     ├── Part         on a chapter
     └── Append       on a chapter

[ Content Catalogue ]
  ┌──────────────┐
  │ Chapter      │  ‹Table of Contents›  ‹Content Catalogue›
  └──────┬───────┘  the file tree of a code editor, with the library in it
         │ ◆ has many
  ┌──────┴───────┐
  │ Section      │  one for each part; opening a part collapses
  └──────┬───────┘  the others; parts inside keep their state
         │ ◆ has many
  ┌──────┴───────┐
  │ Paragraph    │  ‹Content›  ‹Branch›  one for each chapter,
  └──────┬───────┘  its files closed until it is clicked
         │ renders
  ┌──────┴───────┐
  │ Leaf         │  one for each ‹Append› of its chapter,
  └──────────────┘  or a Page Leaf alone when there is one

[ Catalogues ]
  ┌───────────────────┐
  │ Content Catalogue │  the Table of Contents as the Navigator
  └──┬────────────────┘
     ├── ◆ has one ── Part Navigation        the previous and
     │                                       next links, above
     ├── ◆ has one ── Section Catalogue      the sections of
     │                                       the chapter, below
     └── ◆ has one ── Annotation Catalogue   the annotations
                                             in the book, below
     planned: a Navigator, one class for the region

[ Listing ]
  ┌─────────────┐
  │ Illustrator │  beside the Page, or slid over it
  └──────┬──────┘
         │ shows, one tab at a time, the current Chapter's
  ┌──────┴──────┐
  │ Listing     │  the files of a chapter, as code
  └──┬──────────┘
     △
     ├── Abstraction    a diagram made of text characters
     │     △── Code Abstraction   its names checked against the code
     ├── Viewer         the design of a page, on its devices
     └── Object Model   the classes of a codebase
     planned: an Illustration above them all, and a Picture

[ Files and Switches ]
  ┌─────────────┐   ◆ has many   ┌──────────┐
  │ Illustrator │ ─────────────▶ │ File Tab │  one for each file of
  └─────────────┘                └──────────┘  the chapter; ← and → cycle

  ┌─────────────┐       when clicked     ┌─────────┐
  │ Abstraction │ ─────────────────────▶ │ Diagram │  scrolls to it
  └─────────────┘                        └─────────┘
     scrolling the Page does not scroll the Illustrator

  ┌────────┐
  │ Switch │  sets an annotation on its Book, an ‹Option›
  └────────┘  when the person reading makes the choice

[ Test ]
  asked in order; the first yes decides

  Margin             any   a title, a heading, a figure       a type
  Part Cover         many  covers a part and is in one        a type
  Content Catalogue  late  added by the Book at bind          a type
  Option             late  added when a Switch is on          a type
  Part Navigation    is    renders the links of the Navigator a class
  Listing            is    renders the files of its chapter   a class
  Diagram            is    renders one abstraction, captioned a class
  Kept               any   planned: a book, a note, an option a type

[ Theme ]
  ┌───────┐
  │ Theme │  on a Book: one paper, one ink, one type
  └──┬────┘
     △
     ├── Design Theme     the design book's
     ├── Library Theme    planned
     └── Identity Theme   planned

  ┌───────────────┐   ◆ has one   ┌───────┐
  │ Chapter Theme │ ────────────▶ │ Theme │  extends its Book's
  └───────────────┘               └───────┘
     planned: a Format on a Chapter, one level down

[ Kept ]
  ┌──────┐  planned: a type on a Writing, for state that survives a refresh
  │ Kept │  Book ‹Kept›     its bookmark, the last open chapter
  └──────┘  Note ‹Kept›     by its place
            Option ‹Kept›   whether it is on

  annotations a person adds, each stored by its place
  a highlight  on a paragraph             the selected words
  a bookmark   on a figure                any number, set manually
  a fold       on a figure or a heading   with what follows it

  ┌───────┐  ┌──────────────┐  ┌─────────┐  ┌────────────┐
  │ Notes │  │ Interactions │  │ Journey │  │ Navigation │  today, atoms
  └───────┘  └──────────────┘  └─────────┘  └────────────┘
  what was   highlights, folds  the path     how the Navigator
  written    and bookmarks      taken        is shared

[ Names ]
  named for what it is, with a word in common use

  viewer         Illustrator        anything that illustrates a point
  sidebar        Content Catalogue  table of contents, not a position
  folder · file  Part · Chapter · Append
                                    the file tree is only its look
  diagram        Abstraction        a file of diagrams, not one of them
  reader         Kept               planned: state a person adds
  page · editor  three regions      planned: one way to read, no mode

[ Names to Come ]
  current names, each to be replaced by a term for what it is

  Editor · Viewer      describe the screen
  File Tab · Page      describe the screen
  Mode                 how a book is read, an annotation on the book
  Branch · Leaf        terms of a tree, not of a library
  Page Leaf            both at once
  Words Away           names a movement on the screen
  Popped Out           and Design Alone, two names for one view
  Part Navigation      named for what it does
  Navigation           one word for two classes
  Fold                 one word for a heading and an interactive
  Interactives         one word for each interactive and their list
  Switch               an interactive written as a word, and the
                       switch, an interactive drawn as a shape
`}),i(U,{identifier:"model",type:".json",children:`{
 "captured": "2027-01-02",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Annotation",
     "signature": "$Annotation(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "view",
     "signature": "view(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "specifies",
     "signature": "specifies(writing: $Writing, code?: string): string[]",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Archive",
   "name": "$Archive",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Archive.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an archive contains a direction its writing took that the work no longer follows"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Blank",
   "name": "$Blank",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Blank.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Comment",
   "name": "$Comment",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Comment.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a comment contains what a person said about its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Correction",
   "name": "$Correction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Correction.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a correction contains what was wrong before its writing and what is right"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Description",
   "name": "$Description",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Description.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a description contains what its writing is"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Formalism",
   "name": "$Formalism",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Formalism.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a formalism contains the definition, notation or construction introduced in its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Idea",
   "name": "$Idea",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Idea.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an idea contains what might be made of its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Importance",
   "name": "$Importance",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Importance.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an importance contains why its writing matters to its author"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Matter",
   "name": "$Matter",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Matter.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a matter contains what its writing is about"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Narrative",
   "name": "$Narrative",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Narrative.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Note",
   "name": "$Note",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Note.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a note contains what a person noted about its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Parenthetical",
   "name": "$Parenthetical",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Parenthetical.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "_element",
     "signature": "_element: ElementType",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_unwritten",
     "signature": "_unwritten: ElementType",
     "scope": "protected"
    },
    {
     "kind": "constructor",
     "name": "$Parenthetical",
     "signature": "$Parenthetical(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Question",
   "name": "$Question",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Question.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a question contains what is still open in its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Reaction",
   "name": "$Reaction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Reaction.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a reaction contains how its writing struck its reader"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Remark",
   "name": "$Remark",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Remark.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a remark contains an assertion about its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Reminder",
   "name": "$Reminder",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Reminder.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a reminder contains what to carry forward from its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Result",
   "name": "$Result",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Result.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a result contains what is stated, reached or circled in its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Revision",
   "name": "$Revision",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Revision.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a revision contains what its writing replaces or changes, and where the earlier form is"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Summary",
   "name": "$Summary",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Summary.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a summary contains what its writing comes to"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Thought",
   "name": "$Thought",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Thought.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a thought contains what its writing prompted"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ],
   "plannedBase": "$Note",
   "plannedBaseId": "package/$Note"
  },
  {
   "id": "package/$Turn",
   "name": "$Turn",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/annotations/Turn.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a turn contains what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Code",
   "name": "$Code",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "package",
   "file": ".public/package/src/figures/Code.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$language",
     "signature": "$language = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$numbered",
     "signature": "$numbered = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$highlighter",
     "signature": "$highlighter: Highlighter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "language",
     "signature": "get language(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "listing",
     "signature": "get listing(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Code",
     "signature": "$Code(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Document",
   "name": "$Document",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "package",
   "file": ".public/package/src/figures/Document.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Figure",
   "name": "$Figure",
   "base": "$Letter",
   "baseId": "package/$Letter",
   "where": "package",
   "file": ".public/package/src/figures/Figure.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a figure names an append of its chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_append",
     "signature": "_append: $Append",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "names",
     "signature": "get names(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "append",
     "signature": "get append(): $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "contents",
     "signature": "get contents(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "isNamed",
     "signature": "isNamed(append: $Append): boolean",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Image",
   "name": "$Image",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "package",
   "file": ".public/package/src/figures/Image.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Svg",
   "name": "$Svg",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "package",
   "file": ".public/package/src/figures/Svg.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Biography",
   "name": "$Biography",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Biography.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Autobiography",
   "name": "$Autobiography",
   "base": "$Biography",
   "baseId": "package/$Biography",
   "where": "package",
   "file": ".public/package/src/libraries/Biography.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an autobiography is by what it is about"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Book",
   "name": "$Book",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/libraries/Book.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_bookmark",
     "signature": "_bookmark: string",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "$bookmark",
     "signature": "get $bookmark(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "cover",
     "signature": "get cover(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "table",
     "signature": "get table(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "title",
     "signature": "get title(): $Title | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "author",
     "signature": "get author(): $Author | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "subject",
     "signature": "get subject(): $Subject | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "about",
     "signature": "get about(): $About | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "synopsis",
     "signature": "get synopsis(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "theme",
     "signature": "get theme(): $Theme",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "book",
     "signature": "get book(): $Book",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "canonical",
     "signature": "get canonical(): $Chapter | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "setter",
     "name": "$bookmark",
     "signature": "set $bookmark(value: string | undefined)",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Book",
     "signature": "$Book(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(): void",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "package/$Chapter",
   "name": "$Chapter",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/libraries/Chapter.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a chapter has one title"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "title",
     "signature": "get title(): $Title | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "mention",
     "signature": "get mention(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "part",
     "signature": "get part(): $Part | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "next",
     "signature": "get next(): $Chapter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "previous",
     "signature": "get previous(): $Chapter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "chapter",
     "signature": "get chapter(): $Chapter",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "book",
     "signature": "get book(): $Book | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "canonical",
     "signature": "get canonical(): $Title | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Cover",
   "name": "$Cover",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/libraries/Cover.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a cover is an annotation on a chapter",
    "a cover carries its author",
    "a cover carries its subject"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.header\`\`",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Author",
   "name": "$Author",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Cover.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an author is an annotation on a cover"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Subject",
   "name": "$Subject",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Cover.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a subject is an annotation on a cover"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Topic",
   "name": "$Topic",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Cover.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a topic is an annotation on a cover"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$About",
   "name": "$About",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Cover.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "about is an annotation on a cover",
    "about names its own book"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Next",
   "name": "$Next",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/libraries/Next.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a next is in a chapter",
    "a next means the chapter after its own"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Paginated",
   "name": "$Paginated",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/libraries/Paginated.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "paginated is an annotation on a book"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` .pa-page:not(.pa-open) {…",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "pages",
     "signature": "get pages(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Part",
   "name": "$Part",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/libraries/Part.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a part is an annotation on a chapter",
    "a part has a name"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "chapters",
     "signature": "get chapters(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Previous",
   "name": "$Previous",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/libraries/Previous.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a previous is in a chapter",
    "a previous means the chapter before its own"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Synopsis",
   "name": "$Synopsis",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/libraries/Synopsis.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a synopsis is an annotation on a chapter",
    "a synopsis means the book it is a synopsis of"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_synopsis",
     "signature": "_synopsis: $Chapter",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Synopsis",
     "signature": "$Synopsis(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$TableOfContents",
   "name": "$TableOfContents",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/libraries/TableOfContents.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a table of contents is an annotation on a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\`\`",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "contents",
     "signature": "get contents(): $Reference[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "parts",
     "signature": "get parts(): $Part[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Content",
   "name": "$Content",
   "base": "$Reference",
   "baseId": "package/$Reference",
   "where": "package",
   "file": ".public/package/src/libraries/TableOfContents.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "span",
     "signature": "span = selection.span.attrs({ className: 'pa-c…",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "identifier",
     "signature": "get identifier(): string",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Title",
   "name": "$Title",
   "base": "$Sentence",
   "baseId": "package/$Sentence",
   "where": "package",
   "file": ".public/package/src/libraries/Title.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a title is in a chapter",
    "a title has the link the compiler gives it"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Append",
   "name": "$Append",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Append.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "an append is an annotation on a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = ''",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Bold",
   "name": "$Bold",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/Bold.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Break",
   "name": "$Break",
   "base": "$Letter",
   "baseId": "package/$Letter",
   "where": "package",
   "file": ".public/package/src/writing/Break.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Composition",
   "name": "$Composition",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "composition",
     "signature": "get composition(): $Composition | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "depth",
     "signature": "get depth(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "canonical",
     "signature": "get canonical(): $Composition | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "parts",
     "signature": "get parts(): $Composition[]",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Level",
   "name": "$Level",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a level is an annotation on a composition",
    "a level is a number"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Strict",
   "name": "$Strict",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a strict composition contains parts at its level or one below"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Permissive",
   "name": "$Permissive",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a permissive composition contains parts at or below its level"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Open",
   "name": "$Open",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "open is an annotation on a composition"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Closed",
   "name": "$Closed",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a closed composition contains only writing"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Inline",
   "name": "$Inline",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "inline is an annotation on a composition"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Block",
   "name": "$Block",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Composition.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "block is an annotation on a composition"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Date",
   "name": "$Date",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/writing/Date.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a date names a day the machine can read"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "date",
     "signature": "get date(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Date",
     "signature": "$Date(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Emphasis",
   "name": "$Emphasis",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/Emphasis.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Equation",
   "name": "$Equation",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "package",
   "file": ".public/package/src/writing/Equation.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$typesetter",
     "signature": "$typesetter: Typesetter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "tex",
     "signature": "get tex(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Format",
   "name": "$Format",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Format.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "themeProvider",
     "signature": "themeProvider = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_provider",
     "signature": "_provider: ElementType",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "theme",
     "signature": "get theme(): $Theme",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Format",
     "signature": "$Format(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Provider",
   "name": "$Provider",
   "base": "$Chemical",
   "baseId": "chemistry/$Chemical",
   "where": "package",
   "file": ".public/package/src/writing/Format.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$format",
     "signature": "$format: $Format",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$className",
     "signature": "$className: string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "[theme]",
     "signature": "get [theme](): $Theme",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "view",
     "signature": "view(): ReactNode",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Heading",
   "name": "$Heading",
   "base": "$Sentence",
   "baseId": "package/$Sentence",
   "where": "package",
   "file": ".public/package/src/writing/Heading.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a heading is in a section"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "section",
     "signature": "get section(): $Section | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Letter",
   "name": "$Letter",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/writing/Letter.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a letter contains no composition"
   ],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Line",
   "name": "$Line",
   "base": "$Sentence",
   "baseId": "package/$Sentence",
   "where": "package",
   "file": ".public/package/src/writing/Line.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$List",
   "name": "$List",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/List.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a list is an annotation on a composition with parts"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$ordered",
     "signature": "$ordered = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` .pa-list { counter-reset…",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "composition",
     "signature": "get composition(): $Composition | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "items",
     "signature": "get items(): $Composition[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Math",
   "name": "$Math",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/writing/Math.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$typesetter",
     "signature": "$typesetter: Typesetter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "tex",
     "signature": "get tex(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Means",
   "name": "$Means",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/writing/Means.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a means has the url it means"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "means",
     "signature": "get means(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Mention",
   "name": "$Mention",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "package",
   "file": ".public/package/src/writing/Mention.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a mention has the identifier it mentions"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Paragraph",
   "name": "$Paragraph",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/writing/Paragraph.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Reference",
   "name": "$Reference",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Reference.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a reference has the address its writing means"
   ],
   "members": [
    {
     "kind": "field",
     "name": "anchor",
     "signature": "anchor: ElementType",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_anchor",
     "signature": "_anchor: ElementType",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "identifier",
     "signature": "get identifier(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Reference",
     "signature": "$Reference(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$SelfReference",
   "name": "$SelfReference",
   "base": "$Reference",
   "baseId": "package/$Reference",
   "where": "package",
   "file": ".public/package/src/writing/Reference.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "anchor",
     "signature": "anchor: ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Referent",
   "name": "$Referent",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "package",
   "file": ".public/package/src/writing/Referent.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a referent has the id its writing is mentioned by",
    "a writing is mentioned once"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "identifier",
     "signature": "get identifier(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Section",
   "name": "$Section",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/writing/Section.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a section has a heading"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "mention",
     "signature": "get mention(): $Reference | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "canonical",
     "signature": "get canonical(): $Heading | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Sentence",
   "name": "$Sentence",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/writing/Sentence.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Space",
   "name": "$Space",
   "base": "$Letter",
   "baseId": "package/$Letter",
   "where": "package",
   "file": ".public/package/src/writing/Space.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$length",
     "signature": "$length = 1",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Table",
   "name": "$Table",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/Table.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a table is an annotation on a composition",
    "a table has the rows declared for it",
    "a table has the columns declared for it"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$start",
     "signature": "$start: number",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$rows",
     "signature": "$rows: number",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$columns",
     "signature": "$columns: number",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` .pa-table { display: gri…",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "composition",
     "signature": "get composition(): $Composition | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "rows",
     "signature": "get rows(): $Composition[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "columns",
     "signature": "get columns(): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Theme",
   "name": "$Theme",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/Theme.tsx",
   "chapter": "",
   "standing": "built",
   "says": [
    "a theme is an annotation on a book"
   ],
   "members": [
    {
     "kind": "field",
     "name": "themeProvider",
     "signature": "themeProvider = true",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "theme",
     "signature": "get theme(): $Theme",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Underline",
   "name": "$Underline",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "package",
   "file": ".public/package/src/writing/Underline.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public"
    }
   ]
  },
  {
   "id": "package/$Word",
   "name": "$Word",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "package",
   "file": ".public/package/src/writing/Word.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "package/$Writing",
   "name": "$Writing",
   "base": "$Chemical",
   "baseId": "chemistry/$Chemical",
   "where": "package",
   "file": ".public/package/src/writing/Writing.tsx",
   "chapter": "",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "_text",
     "signature": "_text: Text",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_annotations",
     "signature": "_annotations: Annotations",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "id",
     "signature": "id: Compilation<string>",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "classes",
     "signature": "classes: Collection<string>",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "containers",
     "signature": "containers: Collection<ElementType>",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$chapter",
     "signature": "$chapter: $Chapter",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "$is",
     "signature": "get $is(): Given<$Annotation> | Given<$Annotation>[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "chapter",
     "signature": "get chapter(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "book",
     "signature": "get book(): $Book | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "text",
     "signature": "get text(): Text",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "annotations",
     "signature": "get annotations(): Annotations",
     "scope": "public"
    },
    {
     "kind": "setter",
     "name": "$is",
     "signature": "set $is(given: Given<$Annotation> | Given<$Annotation>[])",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Writing",
     "signature": "$Writing(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "view",
     "signature": "view(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "specify",
     "signature": "specify(code = this.specification.code(this)): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "is",
     "signature": "is(given: Given<$Annotation>): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "annotate",
     "signature": "annotate(annotations: $Annotation[]): ReactNode",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected"
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "place",
     "signature": "get place(): string",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$Chapter",
   "name": "$Chapter",
   "base": "$Chapter",
   "baseId": "package/$Chapter",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "built",
   "says": [
    "a chapter has one title"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "numbered",
     "signature": "get numbered(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "index",
     "signature": "get index(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "next",
     "signature": "get next(): $PublicChapter",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "previous",
     "signature": "get previous(): $PublicChapter",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(by: 1 | -1): $PublicChapter",
     "scope": "protected"
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "built",
   "says": [
    "a subtitle is an annotation on a title",
    "a subtitle has its line"
   ],
   "members": [
    {
     "kind": "field",
     "name": "span",
     "signature": "span = selection.span.attrs({ className: 'pa-s…",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "line",
     "signature": "get line(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ],
   "plannedBase": "$Note",
   "plannedBaseId": "package/$Note"
  },
  {
   "id": "manual/$TableOfContents",
   "name": "$TableOfContents",
   "base": "$TableOfContents",
   "baseId": "package/$TableOfContents",
   "where": "manual",
   "file": "reference/1.1-on-contents~code.tsx",
   "chapter": "On Contents",
   "standing": "built",
   "says": [
    "a table of contents is an annotation on a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "_chapters",
     "signature": "_chapters: $Chapter[]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "chapters",
     "signature": "get chapters(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "index",
     "signature": "get index(): Map<string, $Chapter>",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Turning",
   "name": "$Turning",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "hash",
     "signature": "hash = ''",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Presented",
   "name": "$Presented",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [
    "presented is an annotation on a chapter",
    "a chapter is presented once"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_presentations",
     "signature": "_presentations: $Presentation[]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "presentations",
     "signature": "get presentations(): $Presentation[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "shownPresentation",
     "signature": "get shownPresentation(): $Presentation | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Presentation",
   "name": "$Presentation",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [
    "a presentation is an annotation on a section",
    "a presentation is on a section of its chapter",
    "a presentation is not inside a presentation",
    "a presentation has sections"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_sections",
     "signature": "_sections: $Section[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_slides",
     "signature": "_slides: $Section[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_groups",
     "signature": "_groups: $Section[][]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_chains",
     "signature": "_chains = new Map<string, $Section[]>()",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_rest",
     "signature": "_rest: $Section[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_marks",
     "signature": "_marks = new Map<$Section, string>()",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "presented",
     "signature": "get presented(): $Section | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "slides",
     "signature": "get slides(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "groups",
     "signature": "get groups(): $Section[][]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "marks",
     "signature": "get marks(): Map<$Section, string>",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "here",
     "signature": "get here(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "shown",
     "signature": "get shown(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "marked",
     "signature": "get marked(): $Section | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "element",
     "signature": "get element(): Element | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "head",
     "signature": "get head(): Element | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turnAt",
     "signature": "turnAt(event: MouseEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "step",
     "signature": "step(by: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turnTo",
     "signature": "turnTo(section: $Section): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "go",
     "signature": "go(address: string): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "fades",
     "signature": "fades(section: $Section): boolean",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "fadeTo",
     "signature": "fadeTo(address: string): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(section: $Section | undefined, words: ReactNode): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [
    "a slide is an annotation on a section"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$presentation",
     "signature": "$presentation: $Presentation | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$SlideMark",
   "name": "$SlideMark",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [
    "a slide mark is an annotation on a section"
   ],
   "members": [
    {
     "kind": "field",
     "name": "mark",
     "signature": "mark = ''",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$PresentationBar",
   "name": "$PresentationBar",
   "base": "$Chemical",
   "baseId": "chemistry/$Chemical",
   "where": "manual",
   "file": "reference/1.10-on-presentations~code.tsx",
   "chapter": "On Presentations",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$presentation",
     "signature": "$presentation: $Presentation",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "view",
     "signature": "view(): ReactNode",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Cover",
   "name": "$Cover",
   "base": "$Cover",
   "baseId": "package/$Cover",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [
    "a cover is an annotation on a chapter",
    "a cover carries its author",
    "a cover carries its subject"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.header\` .pd-chapter.pa-cover …",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Tagline",
   "name": "$Tagline",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [
    "a tagline is an annotation on a cover"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "line",
     "signature": "get line(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ],
   "plannedBase": "$Note",
   "plannedBaseId": "package/$Note"
  },
  {
   "id": "manual/$TitleLine",
   "name": "$TitleLine",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [
    "a title line is an annotation on a title",
    "the lines of a title are the title\\\\'s own name"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "line",
     "signature": "get line(): string",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$FrontName",
   "name": "$FrontName",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FrontLine",
   "name": "$FrontLine",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FrontAuthor",
   "name": "$FrontAuthor",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FrontTagline",
   "name": "$FrontTagline",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FrontImprint",
   "name": "$FrontImprint",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Front",
   "name": "$Front",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/1.2-on-covers~code.tsx",
   "chapter": "On Covers",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$start",
     "signature": "$start: $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "lines",
     "signature": "get lines(): $TitleLine[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Navigation",
   "name": "$Navigation",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/1.3-on-navigations~code.tsx",
   "chapter": "On Navigations",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Navigated",
   "name": "$Navigated",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.3-on-navigations~code.tsx",
   "chapter": "On Navigations",
   "standing": "built",
   "says": [
    "navigated is an annotation on a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` &:not(:has(.pa-page.pa-o…",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "_layer",
     "signature": "_layer: ElementType",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "layer",
     "signature": "get layer(): ElementType",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Anonymous",
   "name": "$Anonymous",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.4-on-parts~code.tsx",
   "chapter": "On Parts",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Toggle",
   "name": "$Toggle",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.4-on-parts~code.tsx",
   "chapter": "On Parts",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$folder",
     "signature": "$folder: Folder | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: SyntheticEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Fold",
   "name": "$Fold",
   "base": "$Heading",
   "baseId": "package/$Heading",
   "where": "manual",
   "file": "reference/1.4-on-parts~code.tsx",
   "chapter": "On Parts",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$shut",
     "signature": "$shut: boolean | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_toggle",
     "signature": "_toggle: ElementType",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "standing",
     "signature": "get standing(): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: SyntheticEvent): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PartCover",
   "name": "$PartCover",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.4-on-parts~code.tsx",
   "chapter": "On Parts",
   "standing": "built",
   "says": [
    "a part cover is an annotation on a chapter",
    "a part cover names the part it covers",
    "a part cover is titled as its part is named"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$RunningHead",
   "name": "$RunningHead",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/1.5-on-running-heads~code.tsx",
   "chapter": "On Running Heads",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$start",
     "signature": "$start: $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Label",
   "name": "$Label",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.5-on-running-heads~code.tsx",
   "chapter": "On Running Heads",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Synopsis",
   "name": "$Synopsis",
   "base": "$Synopsis",
   "baseId": "package/$Synopsis",
   "where": "manual",
   "file": "reference/1.6-on-synopses~code.tsx",
   "chapter": "On Synopses",
   "standing": "built",
   "says": [
    "a synopsis is an annotation on a chapter",
    "a synopsis means the book it is a synopsis of"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` .pa-synopsis .pd-title::…",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Notes",
   "name": "$Notes",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "struck",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "notes",
     "signature": "notes = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "shown",
     "signature": "shown = true",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "expanded",
     "signature": "expanded = ''",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "all",
     "signature": "get all(): Record<string, string>",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "of",
     "signature": "of(place: string): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(place: string, text: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "expands",
     "signature": "expands(place: string): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "expand",
     "signature": "expand(place: string, expanded: boolean): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Margin",
   "name": "$Margin",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [
    "a margin is an annotation on a title, a heading, a paragraph or a figure",
    "a margin has its place"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$place",
     "signature": "$place = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$interactives",
     "signature": "$interactives: ElementType | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$beneath",
     "signature": "$beneath: string[]",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "bands",
     "signature": "bands = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "holding",
     "signature": "holding = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "interactive",
     "signature": "interactive = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "draft",
     "signature": "draft: string",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "noted",
     "signature": "get noted(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "noting",
     "signature": "get noting(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "writing",
     "signature": "get writing(): $Writing | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "aside",
     "signature": "get aside(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "summarizes",
     "signature": "get summarizes(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "folded",
     "signature": "get folded(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmarked",
     "signature": "get bookmarked(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "inUse",
     "signature": "get inUse(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "highlighted",
     "signature": "get highlighted(): [number, number] | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "interactives",
     "signature": "get interactives(): ElementType",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "book",
     "signature": "get book(): $Book | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "canonical",
     "signature": "canonical(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "arrange",
     "signature": "arrange(element: HTMLElement | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "measure",
     "signature": "measure(element: Element): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "band",
     "signature": "band(element: Element, first: number, box: DOMRect, line: number): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "room",
     "signature": "room(note: HTMLTextAreaElement): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "change",
     "signature": "change(note: HTMLTextAreaElement): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "wrote",
     "signature": "wrote(text: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent<HTMLTextAreaElemen…): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "apply",
     "signature": "apply(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "hold",
     "signature": "hold(held: boolean): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "highlight",
     "signature": "highlight(start?: number, end?: number): void",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$Interactives",
   "name": "$Interactives",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$margin",
     "signature": "$margin: $Margin | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "cells",
     "signature": "cells(margin: $Margin): ReactNode[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "notes",
     "signature": "notes(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reading",
     "signature": "reading(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "summary",
     "signature": "summary(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "bookmark",
     "signature": "bookmark(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fold",
     "signature": "fold(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "figuresFold",
     "signature": "figuresFold(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turns",
     "signature": "turns(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reset",
     "signature": "reset(margin: $Margin): ReactNode",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$WritingInteractives",
   "name": "$WritingInteractives",
   "base": "$Interactives",
   "baseId": "manual/$Interactives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ParagraphInteractives",
   "name": "$ParagraphInteractives",
   "base": "$WritingInteractives",
   "baseId": "manual/$WritingInteractives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "cells",
     "signature": "cells(margin: $Margin): ReactNode[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FigureInteractives",
   "name": "$FigureInteractives",
   "base": "$WritingInteractives",
   "baseId": "manual/$WritingInteractives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "cells",
     "signature": "cells(margin: $Margin): ReactNode[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$HeadingInteractives",
   "name": "$HeadingInteractives",
   "base": "$WritingInteractives",
   "baseId": "manual/$WritingInteractives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "cells",
     "signature": "cells(margin: $Margin): ReactNode[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$TitleInteractives",
   "name": "$TitleInteractives",
   "base": "$WritingInteractives",
   "baseId": "manual/$WritingInteractives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "cells",
     "signature": "cells(margin: $Margin): ReactNode[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$NavigatorInteractives",
   "name": "$NavigatorInteractives",
   "base": "$Interactives",
   "baseId": "manual/$Interactives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$IllustratorInteractives",
   "name": "$IllustratorInteractives",
   "base": "$Interactives",
   "baseId": "manual/$Interactives",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Interactions",
   "name": "$Interactions",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "kept",
     "signature": "kept = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "history",
     "signature": "history = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "resetting",
     "signature": "resetting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "plain",
     "signature": "plain = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "all",
     "signature": "get all(): Record<string, string[][]>",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "steps",
     "signature": "get steps(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "at",
     "signature": "get at(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "stage",
     "signature": "get stage(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "wraps",
     "signature": "get wraps(): { back: boolean; next: boolean }",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "of",
     "signature": "of(place: string): string[][]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "content",
     "signature": "content(place: string, kind: string): string | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "say",
     "signature": "say(place: string, kind: string, content = ''): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "unsay",
     "signature": "unsay(place: string, kind: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "change",
     "signature": "change(changes: [string, string, string | unde…): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reset",
     "signature": "reset(own: (place: string, kind: string, cont…, book: string): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "undo",
     "signature": "undo(): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "redo",
     "signature": "redo(): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "keep",
     "signature": "keep(all: Record<string, string[][]>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "step",
     "signature": "step(by: number): string[]",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$HighlightInteraction",
   "name": "$HighlightInteraction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "_range",
     "signature": "_range: StaticRange",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "end",
     "signature": "get end(): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "paint",
     "signature": "paint(writing: $Writing): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "unpaint",
     "signature": "unpaint(): void",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$FoldInteraction",
   "name": "$FoldInteraction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$BookmarkInteraction",
   "name": "$BookmarkInteraction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$SummaryInteraction",
   "name": "$SummaryInteraction",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "fit",
     "signature": "fit(writing: $Writing): void",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$Trace",
   "name": "$Trace",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$phrases",
     "signature": "$phrases = ''",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "phrases",
     "signature": "get phrases(): string[]",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Trail",
   "name": "$Trail",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/1.8-on-interactions~code.tsx",
   "chapter": "On Interactions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "following",
     "signature": "following = ''",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "followed",
     "signature": "get followed(): { phrase: string; places: string[]; at: number } | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "places",
     "signature": "get places(): string[] | undefined",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Summary",
   "name": "$Summary",
   "base": "$Summary",
   "baseId": "package/$Summary",
   "where": "manual",
   "file": "reference/1.9-on-summaries~code.tsx",
   "chapter": "On Summaries",
   "standing": "built",
   "says": [
    "a summary contains what its writing comes to"
   ],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    }
   ],
   "plannedBase": "$Note",
   "plannedBaseId": "package/$Note"
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "built",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_hold",
     "signature": "_hold: ReturnType<typeof setTimeout>",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_holding",
     "signature": "_holding: $Margin",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_from",
     "signature": "_from: [number, number]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_quiet",
     "signature": "_quiet = false",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_fromWindowMargin",
     "signature": "_fromWindowMargin = false",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_touched",
     "signature": "_touched = false",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_lit",
     "signature": "_lit: string",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_over",
     "signature": "_over: string",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_pointing",
     "signature": "_pointing: Element",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_part",
     "signature": "_part: string",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_poppedOut",
     "signature": "_poppedOut: $PublicChapter",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_mounted",
     "signature": "_mounted: $PublicChapter[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_openedEarly",
     "signature": "_openedEarly: $PublicChapter[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_at",
     "signature": "_at: Element | [number, number]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_point",
     "signature": "_point: [number, number]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_approaching",
     "signature": "_approaching: () => void",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_traced",
     "signature": "_traced: [string, { trails: Map<string, string[]>; marks: Map<string…",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): $PublicChapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "editing",
     "signature": "get editing(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "appendix",
     "signature": "get appendix(): ",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "index",
     "signature": "get index(): Map<string, $PublicChapter>",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "placed",
     "signature": "get placed(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "margins",
     "signature": "get margins(): $Margin[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "presentations",
     "signature": "get presentations(): $Presentation[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "at",
     "signature": "get at(): Element | null",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "tabs",
     "signature": "get tabs(): Series",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "series",
     "signature": "get series(): Series[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "catalogue",
     "signature": "get catalogue(): $ContentCatalogue | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "$bookmark",
     "signature": "get $bookmark(): string | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "setter",
     "name": "$bookmark",
     "signature": "set $bookmark(value: string | undefined)",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Book",
     "signature": "$Book(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "pages",
     "signature": "pages(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "chip",
     "signature": "chip(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "traced",
     "signature": "traced(): { trails: Map<string, string[]>; marks:…",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "traceAt",
     "signature": "traceAt(target: EventTarget | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "mark",
     "signature": "mark(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "followAt",
     "signature": "followAt(event: MouseEvent): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "follow",
     "signature": "follow(phrase?: string, from?: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(by: number): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "back",
     "signature": "back(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "forward",
     "signature": "forward(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "enter",
     "signature": "enter(target: EventTarget | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popIn",
     "signature": "popIn(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "inWindowMargin",
     "signature": "inWindowMargin(target: EventTarget | null): boolean",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "pointAt",
     "signature": "pointAt({ clientX, clientY }: Point): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "focusPage",
     "signature": "focusPage(): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "focusOpenTab",
     "signature": "focusOpenTab(): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "down",
     "signature": "down(event: PointerEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "move",
     "signature": "move(event: PointerEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "focusAt",
     "signature": "focusAt(event: PointerEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "sentenceAt",
     "signature": "sentenceAt(event: Point): Sentence | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(target: EventTarget | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "pass",
     "signature": "pass(target: EventTarget | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "up",
     "signature": "up(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "select",
     "signature": "select(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "guard",
     "signature": "guard(event: MouseEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fold",
     "signature": "fold(margin: $Margin): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "foldFigures",
     "signature": "foldFigures(margin: $Margin): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "bookmarkAt",
     "signature": "bookmarkAt(margin: $Margin): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reset",
     "signature": "reset(margin: $Margin): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "undo",
     "signature": "undo(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "redo",
     "signature": "redo(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "read",
     "signature": "read(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "applyAt",
     "signature": "applyAt(places: string[]): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "relocate",
     "signature": "relocate(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "boundTo",
     "signature": "boundTo(margin: $Margin): $Margin[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "visit",
     "signature": "visit(margin: $Margin, kind = ''): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "arrive",
     "signature": "arrive(margin: $Margin, kind: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "approach",
     "signature": "approach(writing: $Writing | undefined, arrive?: () => void): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "go",
     "signature": "go(address: string | undefined): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "openLink",
     "signature": "openLink(event: MouseEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "chapterAt",
     "signature": "chapterAt(address: string): [$PublicChapter | undefined, string]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "marginsIn",
     "signature": "marginsIn(chapters: $PublicChapter[]): $Margin[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "restore",
     "signature": "restore(chapters: $PublicChapter[] = this._moun…): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "place",
     "signature": "place(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "within",
     "signature": "within(event: Point, margin: $Margin): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "marginOf",
     "signature": "marginOf(target: EventTarget | Node | null): $Margin | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "typing",
     "signature": "typing(event: KeyboardEvent): boolean",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "openAt",
     "signature": "openAt(address: string | undefined, spot: string): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "listen",
     "signature": "listen(): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "reopen",
     "signature": "reopen(kept: string[]): void",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Design",
   "name": "$Design",
   "base": "$Book",
   "baseId": "manual/$Book",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "devices",
     "signature": "get devices(): Given<$Annotation>[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "device",
     "signature": "get device(): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: Given<$Annotation>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "toggle",
     "signature": "toggle(option: Given<$Annotation>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, device = String(this.device)): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "reopen",
     "signature": "reopen(kept: string[]): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [
    "this is an annotation on a book"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PhoneDevice",
   "name": "$PhoneDevice",
   "base": "$Device",
   "baseId": "manual/$Device",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$TabletDevice",
   "name": "$TabletDevice",
   "base": "$Device",
   "baseId": "manual/$Device",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$DesktopDevice",
   "name": "$DesktopDevice",
   "base": "$Device",
   "baseId": "manual/$Device",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PhoneMark",
   "name": "$PhoneMark",
   "base": "$SlideMark",
   "baseId": "manual/$SlideMark",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "mark",
     "signature": "mark = 'phone'",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$TabletMark",
   "name": "$TabletMark",
   "base": "$SlideMark",
   "baseId": "manual/$SlideMark",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "mark",
     "signature": "mark = 'tablet'",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$DesktopMark",
   "name": "$DesktopMark",
   "base": "$SlideMark",
   "baseId": "manual/$SlideMark",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "mark",
     "signature": "mark = 'desktop'",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$DesignAlone",
   "name": "$DesignAlone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Preview",
   "name": "$Preview",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = '.html'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$device",
     "signature": "$device = 'desktop'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_file",
     "signature": "_file: $Append",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "append",
     "signature": "get append(): $Append | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "caption",
     "signature": "get caption(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Preview",
     "signature": "$Preview(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Viewer",
   "name": "$Viewer",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "component",
     "signature": "get component(): ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "files",
     "signature": "get files(): $Append[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "figures",
     "signature": "get figures(): $Figure[]",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "screens",
     "signature": "get screens(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $Design | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "alone",
     "signature": "get alone(): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "screen",
     "signature": "screen(file: $Append): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "options",
     "signature": "options(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "draw",
     "signature": "draw(file: $Append, device: string): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "loaded",
     "signature": "loaded(event: SyntheticEvent<HTMLIFrameElement>): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "parts",
     "signature": "parts(): RuleSet[]",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "method",
     "name": "viewer",
     "signature": "viewer(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "hierarchy",
     "signature": "hierarchy(): RuleSet",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$Detailed",
   "name": "$Detailed",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3.1-on-object-models~code.tsx",
   "chapter": "On Object Models",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Hierarchy",
   "name": "$Hierarchy",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.1-on-object-models~code.tsx",
   "chapter": "On Object Models",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = 'model'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = '.json'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$root",
     "signature": "$root = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$depth",
     "signature": "$depth = 0",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$margin",
     "signature": "$margin = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$folded",
     "signature": "$folded = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$shown",
     "signature": "$shown = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_file",
     "signature": "_file: $Append",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "append",
     "signature": "get append(): $Append | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "model",
     "signature": "get model(): Class[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "folded",
     "signature": "get folded(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "shown",
     "signature": "get shown(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "noting",
     "signature": "get noting(): string[]",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Hierarchy",
     "signature": "$Hierarchy(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "under",
     "signature": "under(of: Class): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "roots",
     "signature": "roots(model: Class[]): Class[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "children",
     "signature": "children(of: Class, model: Class[]): Class[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "card",
     "signature": "card(of: Class, level: number, model: Class[]): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "base",
     "signature": "base(of: Class): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "place",
     "signature": "place(of: Class): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "standing",
     "signature": "standing(of: Class): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "square",
     "signature": "square(of: Class): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "writing",
     "signature": "writing(of: Class, note: string): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fold",
     "signature": "fold(id: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(id: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(id: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "wrote",
     "signature": "wrote(id: string, text: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent<HTMLTextAreaElemen…, id: string): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ObjectModel",
   "name": "$ObjectModel",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.1-on-object-models~code.tsx",
   "chapter": "On Object Models",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = 'model'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = '.json'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "component",
     "signature": "get component(): ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "options",
     "signature": "options(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ],
   "plannedBase": "$Illustration",
   "plannedBaseId": "planned/$Illustration"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$device",
     "signature": "$device = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "chosen",
     "signature": "chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "places",
     "signature": "places: Record<string, string>",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_file",
     "signature": "_file: $Append",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "append",
     "signature": "get append(): $Append | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Wireframe",
     "signature": "$Wireframe(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "region",
     "signature": "region(region: Region, device: string, chosen: Region | undefined): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "sectionReference",
     "signature": "sectionReference(address: string | undefined, name: string): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fill",
     "signature": "fill(part: Part): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent, region: Region, device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "address",
     "signature": "address(name: string): string | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = 'abstraction'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "diagrams",
     "signature": "diagrams = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_chapterDiagrams",
     "signature": "_chapterDiagrams: $Diagram[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit: LitName",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "component",
     "signature": "get component(): ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "files",
     "signature": "get files(): ",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "glossary",
     "signature": "get glossary(): Glossary",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plates",
     "signature": "get plates(): Plate[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "chapterDiagrams",
     "signature": "get chapterDiagrams(): $Diagram[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "principals",
     "signature": "get principals(): $Diagram[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "options",
     "signature": "options(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "plateDiagram",
     "signature": "plateDiagram(plate: Plate): $Diagram | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "address",
     "signature": "address(plate: Plate): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "lit",
     "signature": "lit(index: number, lit: LitName): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "plate",
     "signature": "plate(plate: Plate, index: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "figure",
     "signature": "figure(plate: Plate, diagram: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Grid): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Grid, index: number, diagram?: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "heading",
     "signature": "heading(name: ReactNode): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "bracketed",
     "signature": "bracketed(plate: Plate): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "caption",
     "signature": "caption(diagram: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "foot",
     "signature": "foot(plate: Plate, diagram: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "title",
     "signature": "title(plate: Plate): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "piece",
     "signature": "piece(piece: Piece, key: number, at: Position, diagram?: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "attributes",
     "signature": "attributes(_name: string, _diagram?: $Diagram, _at?: Position): HTMLAttributes<HTMLElement>",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "declared",
     "signature": "declared(_text: string, _diagram: $Diagram): string | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(illustration: Illustration, lit: LitName): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(illustration: Illustration, name: string, at: Position): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(illustration: Illustration, name?: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "pressed",
     "signature": "pressed(plate: Plate, event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(plate: Plate): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "goOnceStill",
     "signature": "goOnceStill(address: string, frames: number): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "moving",
     "signature": "moving(place: Element): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "go",
     "signature": "go(address: string): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Diagram",
   "name": "$Diagram",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "built",
   "says": [
    "a diagram names an abstraction in its file",
    "a diagram is beside the abstraction that shows its file",
    "a diagram is once in its chapter",
    "the diagrams of a chapter are in the order of their file"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = 'abstraction'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = '.txt'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$name",
     "signature": "$name = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit: LitName",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "sequence",
     "signature": "sequence: string[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "showing",
     "signature": "showing: Record<string, number>",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_place",
     "signature": "_place = ''",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_abstraction",
     "signature": "_abstraction: $Abstraction",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_number",
     "signature": "_number: number",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_address",
     "signature": "_address: string",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_file",
     "signature": "_file: $Append",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_listening",
     "signature": "_listening: AbortController",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "append",
     "signature": "get append(): $Append | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "opened",
     "signature": "get opened(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "drawn",
     "signature": "get drawn(): Plate | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "abstraction",
     "signature": "get abstraction(): $Abstraction | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "number",
     "signature": "get number(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "address",
     "signature": "get address(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "caption",
     "signature": "get caption(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Diagram",
     "signature": "$Diagram(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "listen",
     "signature": "listen(element: HTMLElement | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "declaredAt",
     "signature": "declaredAt(event: globalThis.MouseEvent): string | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "openAt",
     "signature": "openAt(event: globalThis.MouseEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "closeAt",
     "signature": "closeAt(event: globalThis.KeyboardEvent): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "open",
     "signature": "open(name: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "back",
     "signature": "back(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "rest",
     "signature": "rest(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(list: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "shown",
     "signature": "shown(list: string): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "place",
     "signature": "place(...names: string[]): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Bound",
     "signature": "$Bound(): void",
     "scope": "protected",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Principal",
   "name": "$Principal",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "built",
   "says": [
    "a principal is an annotation on a diagram"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Openable",
   "name": "$Openable",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "built",
   "says": [
    "an openable is an annotation on a diagram"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "_modelFile",
     "signature": "_modelFile: $Append",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "component",
     "signature": "get component(): ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "glossary",
     "signature": "get glossary(): Glossary",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "model",
     "signature": "get model(): Model | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "figure",
     "signature": "figure(plate: Plate, diagram: $Diagram): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "opened",
     "signature": "opened(plate: Plate, diagram: $Diagram): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "piece",
     "signature": "piece(piece: Piece & Partial<Count>, key: number, at: Position, diagram?: $Diagram): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "attributes",
     "signature": "attributes(name: string, diagram?: $Diagram, at?: Position): HTMLAttributes<HTMLElement>",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "declared",
     "signature": "declared(text: string, diagram: $Diagram): string | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "singular",
     "signature": "singular(name: string): string | undefined",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "native",
     "signature": "native(event: SyntheticEvent): boolean",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "openOnPage",
     "signature": "openOnPage(event: SyntheticEvent, name: string, plate: Plate): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: SyntheticEvent, name: string, diagram: $Diagram): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "key",
     "signature": "key(event: KeyboardEvent, diagram: $Diagram, name?: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "read",
     "signature": "read(file: $Append): Model",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$Definition",
   "name": "$Definition",
   "base": "$Composition",
   "baseId": "package/$Composition",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$abstraction",
     "signature": "$abstraction: $CodeAbstraction | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$diagram",
     "signature": "$diagram: $Diagram | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$declaration",
     "signature": "$declaration: Class | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Definition",
     "signature": "$Definition(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "relations",
     "signature": "relations(relations: Relation[], types: Relation[], model: Model): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "members",
     "signature": "members(relations: Relation[], model: Model): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "subclasses",
     "signature": "subclasses(relations: Relation[], model: Model): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "references",
     "signature": "references(name: string, address: string | undefined): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "shown",
     "signature": "shown(relations: Relation[], list: string): Relation[]",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "count",
     "signature": "count(relations: Relation[], list: string, name: string): ReactNode",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "attributes",
     "signature": "attributes(name: string): HTMLAttributes<HTMLElement>",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ReferenceManual",
   "name": "$ReferenceManual",
   "base": "$Book",
   "baseId": "manual/$Book",
   "where": "manual",
   "file": "reference/2.4-on-manuals~code.tsx",
   "chapter": "On Manuals",
   "standing": "built",
   "says": [
    "every chapter of a reference manual is in a part"
   ],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "built",
   "says": [
    "an appendix is an annotation on a part of a table of contents"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "chapters",
     "signature": "get chapters(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Index",
   "name": "$Index",
   "base": "$Parenthetical",
   "baseId": "package/$Parenthetical",
   "where": "manual",
   "file": "reference/2.4.10-on-indexes~code.tsx",
   "chapter": "On Indexes",
   "standing": "built",
   "says": [
    "each word of an index is a link to the chapter that defines it"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "entries",
     "signature": "get entries(): $Content[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "names",
     "signature": "get names(): $Content[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "resources",
     "signature": "get resources(): $Content[]",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Arrangement",
   "name": "$Arrangement",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "split",
     "signature": "split = 0",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "swapped",
     "signature": "swapped = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "folded",
     "signature": "folded = ''",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "closed",
     "signature": "get closed(): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fold",
     "signature": "fold(group: string, closed = !this.closed.includes(group)): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$branch",
     "signature": "$branch: $Branch | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$file",
     "signature": "$file: $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "on",
     "signature": "get on(): boolean",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Leaf",
     "signature": "$Leaf(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PageLeaf",
   "name": "$PageLeaf",
   "base": "$Leaf",
   "baseId": "manual/$Leaf",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "on",
     "signature": "get on(): boolean",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Branch",
   "name": "$Branch",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$shut",
     "signature": "$shut: boolean | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "standing",
     "signature": "get standing(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "editor",
     "signature": "get editor(): $Editor | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "meant",
     "signature": "get meant(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "files",
     "signature": "get files(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "openFile",
     "signature": "get openFile(): $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Branch",
     "signature": "$Branch(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(file: $Append | undefined): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Turn",
   "name": "$Turn",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [
    "a turn contains what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$chapter",
     "signature": "$chapter: $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Turn",
     "signature": "$Turn(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PartNavigation",
   "name": "$PartNavigation",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "covers",
     "signature": "get covers(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "chapters",
     "signature": "get chapters(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "gathered",
     "signature": "get gathered(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "places",
     "signature": "get places(): $Chapter[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "at",
     "signature": "get at(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "navigator",
     "signature": "get navigator(): $ContentCatalogue | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ContentCatalogue",
   "name": "$ContentCatalogue",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [
    "a content catalogue is an annotation on a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, & > .pd-a…",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "_layer",
     "signature": "_layer: ElementType",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_element",
     "signature": "_element: HTMLElement",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_dragging",
     "signature": "_dragging = false",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "closed",
     "signature": "get closed(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "swapped",
     "signature": "get swapped(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "share",
     "signature": "get share(): number",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "parts",
     "signature": "get parts(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "section",
     "signature": "get section(): $Section | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "layer",
     "signature": "get layer(): ElementType",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "hold",
     "signature": "hold(element: HTMLElement | null): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "arrange",
     "signature": "arrange(split: number): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "swap",
     "signature": "swap(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "fold",
     "signature": "fold(group: string, closed?: boolean): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "locate",
     "signature": "locate(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "release",
     "signature": "release(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "grab",
     "signature": "grab(event: PointerEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "drag",
     "signature": "drag(event: PointerEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "drop",
     "signature": "drop(event: PointerEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "nudge",
     "signature": "nudge(event: KeyboardEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "shareAt",
     "signature": "shareAt(y: number): number",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$NavigatorLook",
   "name": "$NavigatorLook",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Whisper",
   "name": "$Whisper",
   "base": "$NavigatorLook",
   "baseId": "manual/$NavigatorLook",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Paper",
   "name": "$Paper",
   "base": "$NavigatorLook",
   "baseId": "manual/$NavigatorLook",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Band",
   "name": "$Band",
   "base": "$NavigatorLook",
   "baseId": "manual/$NavigatorLook",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Rule",
   "name": "$Rule",
   "base": "$NavigatorLook",
   "baseId": "manual/$NavigatorLook",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Wash",
   "name": "$Wash",
   "base": "$NavigatorLook",
   "baseId": "manual/$NavigatorLook",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Looks",
   "name": "$Looks",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.2-on-content-catalogues~code.tsx",
   "chapter": "On Content Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Mode",
   "name": "$Mode",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "struck",
   "says": [
    "this is an annotation on a book"
   ],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$EditorMode",
   "name": "$EditorMode",
   "base": "$Mode",
   "baseId": "manual/$Mode",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "struck",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$WordsAway",
   "name": "$WordsAway",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$WordsAwaySwitch",
   "name": "$WordsAwaySwitch",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$annotation",
     "signature": "$annotation: Given<$Annotation> | undefined",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Editor",
   "name": "$Editor",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "built",
   "says": [
    "this is an annotation on a book"
   ],
   "members": [
    {
     "kind": "field",
     "name": "stylesheet",
     "signature": "stylesheet = 'https://fonts.googleapis.com/css2?fami…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$openFile",
     "signature": "$openFile: $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "editing",
     "signature": "get editing(): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$LightCode",
   "name": "$LightCode",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$LightSwitch",
   "name": "$LightSwitch",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$annotation",
     "signature": "$annotation = LightCode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$WrappedCode",
   "name": "$WrappedCode",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$WrapSwitch",
   "name": "$WrapSwitch",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$annotation",
     "signature": "$annotation = WrappedCode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$UnnumberedCode",
   "name": "$UnnumberedCode",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$NumbersSwitch",
   "name": "$NumbersSwitch",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$annotation",
     "signature": "$annotation = UnnumberedCode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "field",
     "name": "$inverse",
     "signature": "$inverse = true",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PoppedOut",
   "name": "$PoppedOut",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "struck",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Listing",
   "name": "$Listing",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$identifier",
     "signature": "$identifier = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$type",
     "signature": "$type = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$illustrator",
     "signature": "$illustrator: $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_drafts",
     "signature": "_drafts: Record<string, string>",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_editor",
     "signature": "_editor: $Editor",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_chapterPlace",
     "signature": "_chapterPlace: string",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_appends",
     "signature": "_appends: $Append[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_figures",
     "signature": "_figures: $Figure[]",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "_shared",
     "signature": "_shared: $Append",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "languages",
     "signature": "languages: Record<string, string>",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "editor",
     "signature": "get editor(): $Editor | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "appends",
     "signature": "get appends(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "files",
     "signature": "get files(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "figures",
     "signature": "get figures(): $Figure[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "openFile",
     "signature": "get openFile(): $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "language",
     "signature": "get language(): string",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "component",
     "signature": "get component(): ElementType",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "hidden",
     "signature": "get hidden(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "noting",
     "signature": "get noting(): string[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "drafts",
     "signature": "get drafts(): Record<string, string>",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Listing",
     "signature": "$Listing(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "options",
     "signature": "options(): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "place",
     "signature": "place(...names: string[]): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "square",
     "signature": "square(place: string, what: string): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "writing",
     "signature": "writing(place: string, what: string): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "note",
     "signature": "note(place: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "wrote",
     "signature": "wrote(place: string, text: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "closing",
     "signature": "closing(event: KeyboardEvent<HTMLTextAreaElemen…, place: string): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ],
   "plannedBase": "$Illustration",
   "plannedBaseId": "planned/$Illustration"
  },
  {
   "id": "manual/$ListingBar",
   "name": "$ListingBar",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$listing",
     "signature": "$listing: $Listing | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$ListingBar",
     "signature": "$ListingBar(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FileTab",
   "name": "$FileTab",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$listing",
     "signature": "$listing: $Listing | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$illustrator",
     "signature": "$illustrator: $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$file",
     "signature": "$file: $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "holder",
     "signature": "get holder(): $Listing | $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "on",
     "signature": "get on(): boolean",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$FileTab",
     "signature": "$FileTab(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Illustrator",
   "name": "$Illustrator",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$popOut",
     "signature": "$popOut: ((name: string) => void) | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$expanded",
     "signature": "$expanded = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "shown",
     "signature": "shown = 3",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_drawn",
     "signature": "_drawn: $Listing[]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "editor",
     "signature": "get editor(): $Editor | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "illustrations",
     "signature": "get illustrations(): $Listing[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "tabs",
     "signature": "get tabs(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "openFile",
     "signature": "get openFile(): $Append | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "rest",
     "signature": "get rest(): $Append[]",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Illustrator",
     "signature": "$Illustrator(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "place",
     "signature": "place(illustration: $Listing): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "kept",
     "signature": "kept(shown: $Listing[]): $Listing[]",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "isLoaded",
     "signature": "isLoaded(place: string): boolean",
     "scope": "protected"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$IllustratorBar",
   "name": "$IllustratorBar",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$illustrator",
     "signature": "$illustrator: $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$IllustratorBar",
     "signature": "$IllustratorBar(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$TabCount",
   "name": "$TabCount",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$illustrator",
     "signature": "$illustrator: $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "count",
     "signature": "get count(): number",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$TabCount",
     "signature": "$TabCount(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$PopOut",
   "name": "$PopOut",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.4-on-listings~code.tsx",
   "chapter": "On Listings",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$illustrator",
     "signature": "$illustrator: $Illustrator | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$PopOut",
     "signature": "$PopOut(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Option",
   "name": "$Option",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.6-on-switches~code.tsx",
   "chapter": "On Switches",
   "standing": "built",
   "says": [
    "this is an annotation on a book"
   ],
   "members": [
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Switch",
   "name": "$Switch",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.6-on-switches~code.tsx",
   "chapter": "On Switches",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$annotation",
     "signature": "$annotation: Given<$Annotation> | undefined",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$inverse",
     "signature": "$inverse = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "on",
     "signature": "get on(): boolean",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Switch",
     "signature": "$Switch(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Tab",
   "name": "$Tab",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.6-on-switches~code.tsx",
   "chapter": "On Switches",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$family",
     "signature": "$family: Given<$Annotation>[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "on",
     "signature": "get on(): boolean",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "follow",
     "signature": "follow(): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$AnnotationCatalogue",
   "name": "$AnnotationCatalogue",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.7-on-annotation-catalogues~code.tsx",
   "chapter": "On Annotation Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "here",
     "signature": "here = -1",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held = false",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "navigator",
     "signature": "get navigator(): $ContentCatalogue | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "entries",
     "signature": "get entries(): Entry[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "visit",
     "signature": "visit(at: number): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "step",
     "signature": "step(by: number): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(by: number): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "locate",
     "signature": "locate(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "release",
     "signature": "release(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "remove",
     "signature": "remove(entry: Entry): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$SectionCatalogue",
   "name": "$SectionCatalogue",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "manual",
   "file": "reference/2.4.9-on-section-catalogues~code.tsx",
   "chapter": "On Section Catalogues",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "here",
     "signature": "here = -1",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "open",
     "signature": "get open(): $Chapter | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "groups",
     "signature": "groups(section: $Section): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "locate",
     "signature": "locate(): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "turn",
     "signature": "turn(identifier: string | undefined, words: ReactNode): ReactNode",
     "scope": "protected"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "path",
     "signature": "path = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "at",
     "signature": "at = 0",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "day",
     "signature": "day = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "opening",
     "signature": "opening = ''",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "places",
     "signature": "get places(): string[]",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "arrive",
     "signature": "arrive(place: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "back",
     "signature": "back(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "forward",
     "signature": "forward(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "step",
     "signature": "step(by: number): string | undefined",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$Whereabouts",
   "name": "$Whereabouts",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "spot",
     "signature": "spot = ''",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "move",
     "signature": "move(spot: string): boolean",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "built",
   "says": [
    "a theme is an annotation on a book"
   ],
   "members": [
    {
     "kind": "field",
     "name": "font",
     "signature": "font = \\"Georgia, 'Times New Roman', serif\\"",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "codeFont",
     "signature": "codeFont = \\"'JetBrains Mono', ui-monospace, monosp…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "size",
     "signature": "size = '0.9375rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "label",
     "signature": "label = '0.8125rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "leading",
     "signature": "leading = '1.5'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "measure",
     "signature": "measure = '40rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "depth",
     "signature": "depth = '382px'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "mediumWidth",
     "signature": "mediumWidth = '75rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "space",
     "signature": "space = '1.25rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "band",
     "signature": "band = '2rem'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "linger",
     "signature": "linger = '0.4s'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "pencilGrey",
     "signature": "pencilGrey = '#303030'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "hofstadtersBlack",
     "signature": "hofstadtersBlack = '#060709'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsTiffanyBlue",
     "signature": "dougsTiffanyBlue = '#81d8d0'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentTurquoise",
     "signature": "dougsOpalescentTurquoise = '#64d2d2'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentIce",
     "signature": "dougsOpalescentIce = '#c8f4fb'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentSeafoam",
     "signature": "dougsOpalescentSeafoam = '#b8eee8'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentMint",
     "signature": "dougsOpalescentMint = '#c1f5e8'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentMist",
     "signature": "dougsOpalescentMist = '#d0f0f0'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentSky",
     "signature": "dougsOpalescentSky = '#d4eef8'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentLilac",
     "signature": "dougsOpalescentLilac = '#e2d7fd'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentRose",
     "signature": "dougsOpalescentRose = '#f2d4f0'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsOpalescentHoney",
     "signature": "dougsOpalescentHoney = '#feefc9'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "tinge",
     "signature": "tinge = '7%'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "ink",
     "signature": "ink = \`color-mix(in oklch, \${this.pencilGrey}…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "slate",
     "signature": "slate = '#3b4a55'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "paper",
     "signature": "paper = '#ffffff'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "tint",
     "signature": "tint = \`color-mix(in oklch, \${this.paper}, \${t…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "paleTint",
     "signature": "paleTint = \`color-mix(in oklch, \${this.paper}, \${t…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "hairline",
     "signature": "hairline = \`color-mix(in srgb, \${this.ink} 30%, \${…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "link",
     "signature": "link = '#1f4e79'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "night",
     "signature": "night = 'oklch(0.294 0.028 222.6)'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsAnnotationBlue",
     "signature": "dougsAnnotationBlue = \`color-mix(in oklch, \${this.night} 72%,…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsAnnotationLightBlue",
     "signature": "dougsAnnotationLightBlue = \`oklch(from \${this.dougsTiffanyBlue} ca…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "dougsHighlighterBlue",
     "signature": "dougsHighlighterBlue = \`oklch(from \${this.dougsTiffanyBlue} ca…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "highlightedFontBlue",
     "signature": "highlightedFontBlue = \`rgb(from \${this.ink} calc(r * 196 / 25…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "visualStudioCodeRed",
     "signature": "visualStudioCodeRed = '#f75c66'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "visualStudioCodeRedLight",
     "signature": "visualStudioCodeRedLight = \`oklch(from \${this.visualStudioCodeRed}…",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "lamplightBrass",
     "signature": "lamplightBrass = '#d8c48e'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "writingInk",
     "signature": "writingInk = '#23407a'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "typeInk",
     "signature": "typeInk = '#8a5a0b'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "manualInk",
     "signature": "manualInk = '#8e3f7f'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "holdingInk",
     "signature": "holdingInk = '#1f8a80'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "kindInk",
     "signature": "kindInk = '#5a4fa8'",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "style",
     "signature": "style: ElementType",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "parts",
     "signature": "parts(): RuleSet[]",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "squares",
     "signature": "squares(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "abstractions",
     "signature": "abstractions(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "looks",
     "signature": "looks(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "wireframes",
     "signature": "wireframes(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "margins",
     "signature": "margins(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "listing",
     "signature": "listing(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "navigation",
     "signature": "navigation(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "front",
     "signature": "front(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "page",
     "signature": "page(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "levels",
     "signature": "levels(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "labels",
     "signature": "labels(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "links",
     "signature": "links(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "apparatus",
     "signature": "apparatus(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "figures",
     "signature": "figures(): RuleSet",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "insets",
     "signature": "insets(): RuleSet",
     "scope": "protected"
    }
   ]
  },
  {
   "id": "manual/$Interactive",
   "name": "$Interactive",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$disabled",
     "signature": "$disabled = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$state",
     "signature": "$state = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$tip",
     "signature": "$tip = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$press",
     "signature": "$press: ((event: MouseEvent<HTMLElement>) => void) | undefined",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Interactive",
     "signature": "$Interactive(...chemicals: $Chemical[])",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ShapedInteractive",
   "name": "$ShapedInteractive",
   "base": "$Interactive",
   "baseId": "manual/$Interactive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "draw",
     "signature": "draw(shape: (size: number) => Shape): ReactNode",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$CanonicalInteractive",
   "name": "$CanonicalInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$NotesInteractive",
   "name": "$NotesInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ReadingInteractive",
   "name": "$ReadingInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$SummaryInteractive",
   "name": "$SummaryInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$hold",
     "signature": "$hold: ((held: boolean) => void) | undefined",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "down",
     "signature": "down(event: PointerEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FoldInteractive",
   "name": "$FoldInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$FiguresFoldInteractive",
   "name": "$FiguresFoldInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$BookmarkInteractive",
   "name": "$BookmarkInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$RemoveInteractive",
   "name": "$RemoveInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "kept",
     "signature": "kept(size: number): Shape",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ResetInteractive",
   "name": "$ResetInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$ArrowInteractive",
   "name": "$ArrowInteractive",
   "base": "$ShapedInteractive",
   "baseId": "manual/$ShapedInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$state",
     "signature": "$state = 'left'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "getter",
     "name": "level",
     "signature": "get level(): number",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "shape",
     "signature": "shape(size: number): Shape",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$UndoInteractive",
   "name": "$UndoInteractive",
   "base": "$ArrowInteractive",
   "baseId": "manual/$ArrowInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$RedoInteractive",
   "name": "$RedoInteractive",
   "base": "$ArrowInteractive",
   "baseId": "manual/$ArrowInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$state",
     "signature": "$state = 'right'",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$SwapInteractive",
   "name": "$SwapInteractive",
   "base": "$ArrowInteractive",
   "baseId": "manual/$ArrowInteractive",
   "where": "manual",
   "file": "reference/3.3-on-interactives~code.tsx",
   "chapter": "On Interactives",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [
    "a salience is an annotation on a reference"
   ],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = ''",
     "scope": "protected"
    },
    {
     "kind": "method",
     "name": "defines",
     "signature": "defines(writing: $Writing): void",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "erase",
     "signature": "erase(writing: $Writing): void",
     "scope": "public",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Silent",
   "name": "$Silent",
   "base": "$Salience",
   "baseId": "manual/$Salience",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = 'silent'",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Quiet",
   "name": "$Quiet",
   "base": "$Salience",
   "baseId": "manual/$Salience",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = 'quiet'",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Glossed",
   "name": "$Glossed",
   "base": "$Salience",
   "baseId": "manual/$Salience",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = 'glossed'",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Marked",
   "name": "$Marked",
   "base": "$Salience",
   "baseId": "manual/$Salience",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = 'marked'",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "manual/$Cited",
   "name": "$Cited",
   "base": "$Salience",
   "baseId": "manual/$Salience",
   "where": "manual",
   "file": "reference/3.4-on-references~code.tsx",
   "chapter": "On References",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "salience",
     "signature": "salience = 'cited'",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "identity/$Signature",
   "name": "$Signature",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "identity",
   "file": "identity/.subject/1-my-signature~code.tsx",
   "chapter": "My Signature",
   "standing": "built",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "name",
     "signature": "get name(): string",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "write",
     "signature": "write(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "constructor",
     "name": "$Define",
     "signature": "$Define(): void",
     "scope": "protected",
     "override": true
    }
   ]
  },
  {
   "id": "planned/$Navigator",
   "name": "$Navigator",
   "base": "$Paragraph",
   "baseId": "package/$Paragraph",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentCatalogue | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "getter",
     "name": "chapters",
     "signature": "get chapters(): $Chapter[]",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "planned/$Illustration",
   "name": "$Illustration",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "follows",
     "signature": "get follows(): boolean",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "getter",
     "name": "switches",
     "signature": "get switches(): Given<$Annotation>[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "planned/$Picture",
   "name": "$Picture",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "follows",
     "signature": "get follows(): true",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "getter",
     "name": "nearest",
     "signature": "get nearest(): $Figure | undefined",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "planned/$Reviewing",
   "name": "$Reviewing",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": []
  },
  {
   "id": "planned/$Kept",
   "name": "$Kept",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": []
  },
  {
   "id": "planned/$ChapterTheme",
   "name": "$ChapterTheme",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "theme",
     "signature": "get theme(): $Theme",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "planned/$LibraryTheme",
   "name": "$LibraryTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": []
  },
  {
   "id": "planned/$IdentityTheme",
   "name": "$IdentityTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "planned",
   "file": "design/o1.1-files~design.ts",
   "chapter": "Files",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`}),i(U,{identifier:"books-regions",type:".json",children:`{
    "title": "The Three Regions",
    "devices": {
        "desktop": {
            "caption": "On a desktop, the Book arranges the regions in three columns.",
            "ratio": 1.75
        },
        "tablet": {
            "caption": "On a tablet, the Book keeps the Navigator and shows the Page above the Illustrator.",
            "ratio": 0.7,
            "media": "(40rem < width <= 75rem)"
        },
        "phone": {
            "caption": "On a phone, the Book shows the Page above the Illustrator and hides the Navigator.",
            "ratio": 0.5,
            "media": "(max-width: 40rem)"
        }
    },
    "regions": [
        {
            "name": "Navigator",
            "kind": "navigator",
            "says": "The Navigator lists the parts and chapters of the book and marks the current chapter.",
            "parts": [
                {
                    "name": "Contents",
                    "kind": "contents",
                    "lines": 5
                },
                {
                    "name": "Sections",
                    "kind": "sections",
                    "lines": 3
                },
                {
                    "name": "Annotations",
                    "kind": "annotations",
                    "lines": 3
                }
            ],
            "boxes": {
                "desktop": [
                    3,
                    5,
                    17,
                    90
                ],
                "tablet": [
                    4,
                    3,
                    24,
                    94
                ]
            }
        },
        {
            "name": "Page",
            "kind": "page",
            "covered": true,
            "says": "The Page shows the open chapter.",
            "parts": [
                {
                    "name": "Title",
                    "kind": "title",
                    "lines": 1
                },
                {
                    "name": "Figure",
                    "kind": "figure"
                },
                {
                    "name": "Words",
                    "kind": "words",
                    "lines": 7
                },
                {
                    "name": "Margin",
                    "kind": "margin",
                    "marks": 3
                }
            ],
            "boxes": {
                "desktop": [
                    22,
                    5,
                    44,
                    90
                ],
                "tablet": [
                    30,
                    3,
                    66,
                    58
                ],
                "phone": [
                    5,
                    4,
                    90,
                    60
                ]
            }
        },
        {
            "name": "Illustrator",
            "kind": "illustrator",
            "says": "The Illustrator shows the illustrations of the open chapter.",
            "captions": {
                "phone": "On a phone, the Illustrator is below the Page and shows the illustrations of the chapter."
            },
            "parts": [
                {
                    "name": "Tabs",
                    "kind": "tabs",
                    "marks": 2
                },
                {
                    "name": "Illustrations",
                    "kind": "illustrations",
                    "plates": [
                        4,
                        3,
                        3
                    ]
                }
            ],
            "boxes": {
                "desktop": [
                    68,
                    5,
                    29,
                    90
                ],
                "tablet": [
                    30,
                    63,
                    66,
                    34
                ],
                "phone": [
                    5,
                    68,
                    90,
                    28
                ],
                "desktop slid": [
                    22,
                    5,
                    75,
                    90
                ]
            }
        }
    ]
}
`}),i(U,{identifier:"design",type:".ts",children:`declare class $Navigator extends $Paragraph {
    get tree(): $ContentCatalogue | undefined;
    get chapters(): $Chapter[];
    walk(step: number): void;
}

declare class $Illustration extends $Figure {
    get follows(): boolean;
    get switches(): Given<$Annotation>[];
}

declare class $Listing extends $Illustration {}

declare class $ObjectModel extends $Illustration {}

declare class $Picture extends $Illustration {
    get follows(): true;
    get nearest(): $Figure | undefined;
}

declare class $Reviewing extends $Option {}

declare class $Kept extends $Annotation {}

declare class $Writing extends $Chemical {
    get place(): string;
}

declare class $Margin extends $Format {
    get notes(): $Note[];
}

declare class $Subtitle extends $Note {}

declare class $Tagline extends $Note {}

declare class $Thought extends $Note {}

declare class $Summary extends $Note {}

declare class $ChapterTheme extends $Format {
    get theme(): $Theme;
}

declare class $LibraryTheme extends $Theme {}

declare class $IdentityTheme extends $Theme {}
`})]}),"chapter$2"),zl=o(()=>d(ne,{children:[i(ft,{children:"Appendix"}),d(ee,{children:["[Tests](/inexplicable-phenomena/public-design/#tests)",i($e,{children:"Tests of the Promises in This Book"})]}),d(g,{children:["A promise is a sentence that states what the rendered page shows, and its test reports what was measured. The promises of this book are in its chapters, each next to the content that it protects, in a paragraph marked ",i(f,{children:"[Parenthetical](/inexplicable-phenomena/public-reference-manual/#on-public)"}),", which the binder reads and the page does not show. The Promises test reads the promises from the chapters and checks each one. It fails when a promise has no check and when a check has no promise, so the two cannot drift apart. A promise that starts with the file name of a design is verified by eye and reported as such, because a design is a trial of a look and only a book is tested."]}),d(g,{children:["This page tests only the promises of this book. The Navigator, the Interactives, the Annotation Catalogue and every other abstraction that this book shows are tested beside the chapters of the ",i(f,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-tests)"})," that define them, and the views of the whole library are approved there."]}),i(Kn,{}),i(U,{identifier:"promises-tests",type:".mjs",children:`import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { approved, develop, judged, views } from '../reference/2.4.8-on-tests~photographs.mjs';
import { arrive, followLink, library, photograph, promises, read, settle, show } from '../reference/2.4.8-on-tests~reader.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const promised = readdirSync(here)
    .filter(name => /^[\\do][^~]*\\.tsx$/u.test(name))
    .flatMap(name => [...readFileSync(join(here, name), 'utf8').matchAll(/<Paragraph>\\s*<Parenthetical \\/>([^<]+)<\\/Paragraph>/gu)].map(([, text]) => text.replace(/\\s+/gu, ' ').trim()));
const byEye = [
    'In interactives.html, the pixel grid under each icon keeps its size when other elements are made smaller.',
    'In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.',
    'In interactives.html, every icon keeps its shape.',
    'In design.html, the page is centered in its device on a dark background, and the panel is beside the device and never covers it.',
];

const words = process.argv.slice(2);
const width = 1536;
const height = 864;
const { browser, page } = await read('public-design/#books', { width, height });
const { check, report } = promises('the promises');

const helpers = () => {
    const dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const seen = colour => {
        dot.clearRect(0, 0, 1, 1);
        dot.fillStyle = colour;
        dot.fillRect(0, 0, 1, 1);
        return [...dot.getImageData(0, 0, 1, 1).data];
    };
    window.groundOf = element => {
        for (let one = element; one !== null; one = one.parentElement) {
            const [red, green, blue, depth] = seen(getComputedStyle(one).backgroundColor);
            if (depth > 250) return [red, green, blue];
        }
        return [255, 255, 255];
    };
    window.seen = seen;
    window.light = ([red, green, blue]) => (red * .2126 + green * .7152 + blue * .0722) / 255;
    window.whole = one => { const { left, top, right, bottom, width } = one.getBoundingClientRect(); return { left, top, right, bottom, width, middle: (left + right) / 2 }; };
    window.drawn = selector => [...document.querySelectorAll(\`.pa-page.pa-open \${selector}\`)].filter(one => one.getClientRects().length > 0);
    window.schematic = () => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true }));
};
await page.evaluateOnNewDocument(helpers);
await page.evaluate(helpers);
const tab = name => page.evaluate(name => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes(name)).click(), name);
const top = () => page.evaluate(() => scrollTo(0, 0));
const turn = async address => {
    await page.evaluate(address => { location.hash = address; }, address);
    await settle(2600);
};
const start = async () => {
    await followLink(page, '#books');
    await settle(2600);
};
const figure = name => page.evaluate(name => {
    const plate = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(one => one.dataset.diagram === name && one.checkVisibility({ visibilityProperty: true }));
    const art = plate?.querySelector('.pd-frame > .pd-art') ?? plate?.querySelector('.pd-art');
    const box = plate?.parentElement.getBoundingClientRect();
    return {
        opened: plate?.dataset.class ?? null,
        head: plate?.querySelector('.pd-head')?.textContent ?? null,
        art: art?.textContent ?? null,
        classes: art === undefined ? [] : [...art.querySelectorAll('.pd-n, .pd-t')].map(one => one.textContent),
        top: box === undefined ? null : Math.round(box.top + scrollY),
        length: document.documentElement.scrollHeight,
    };
}, name);
const press = async (name, within, said) => {
    await page.evaluate((name, within, said) => {
        const plate = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(one => one.dataset.diagram === name && one.checkVisibility({ visibilityProperty: true }));
        [...plate.querySelectorAll(\`\${within} *\`)].find(one => one.closest('.pd-rest') === null && one.childElementCount === 0 && one.textContent === said)?.click();
    }, name, within, said);
    await settle(500);
    return figure(name);
};

const checks = {
    'On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide.': async () => {
        const seen = await page.evaluate(() => {
            const navigator = whole(document.querySelector('nav.pd-container'));
            const words = whole(drawn('.pd-paragraph.pa-margin')[0]);
            const illustrator = whole(document.querySelector('.pd-illustrator-bar'));
            return [navigator.right, words.left - navigator.right, words.width, illustrator.left - words.right, illustrator.width].map(Math.round);
        });
        return [seen.join(' ') === '240 56 656 56 496', seen];
    },
    'The Page has a white background, and every illustration has a dark background.': async () => {
        const seen = await page.evaluate(() => ({
            page: groundOf(drawn('.pd-paragraph.pa-margin')[0]),
            illustrations: [...document.querySelectorAll('.pa-page.pa-open :is(.pd-wireframe, .pd-diagram .pd-plate)'), document.querySelector('.pd-illustrator .pd-drawn.pa-shown :is(.pd-previews, .pd-plates)')].map(one => Math.round(light(groundOf(one)) * 100) / 100),
        }));
        return [seen.page.join() === '255,255,255' && seen.illustrations.length > 10 && seen.illustrations.every(one => one < .25), seen];
    },
    'The title, the figure The Three Regions and the first paragraph fit on the first screen, starting at the top of the Page.': async () => {
        await top();
        const seen = await page.evaluate(() => ({ title: whole(drawn('.pd-title')[0]).top, figure: whole(drawn('.pd-wireframe')[0]).top, words: whole(drawn('.pd-paragraph.pa-margin')[0]).bottom }));
        return [seen.title < 90 && seen.figure < 170 && seen.words < 710, seen];
    },
    'In The Three Regions, clicking a region shows the caption of that region.': async () => {
        await top();
        const figure = () => page.evaluate(() => ({ says: [...schematic().querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent).join(' | '), places: [...schematic().querySelectorAll('.pd-region')].map(one => Math.round(whole(one).left)).join() }));
        const press = selector => page.evaluate(selector => [...schematic().querySelectorAll(selector)].at(-1).click(), selector);
        const rest = await figure();
        await press('.pd-region-name > a, .pd-region-name[role="button"]');
        await settle(3200);
        const region = await figure();
        await arrive(page, \`\${library}public-design/#books\`);
        await settle(1200);
        return [region.says !== rest.says, { rest, region }];
    },
    'The frames Desktop, Tablet and Phone show the design of this chapter on that device, the frame Interactives shows the interactives, and a design loads when its frame opens and not before.': async () => {
        await arrive(page, \`\${library}public-design/#books\`);
        await settle(1200);
        const designs = () => page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-preview-figure iframe')].map(one => ({ design: one.contentWindow.location.href.split('~').at(-1), open: one.checkVisibility({ visibilityProperty: true }) })));
        const before = await designs();
        const shown = {};
        for (const name of ['interactives', 'desktop', 'tablet', 'phone']) {
            await turn(\`#\${name}\`);
            shown[name] = (await designs()).filter(one => one.open).map(one => one.design).join();
        }
        await arrive(page, \`\${library}public-design/#books\`);
        await settle(1200);
        return [before.length === 4 && before.every(one => one.design === 'about:blank') && shown.interactives === 'books-interactives.html?device=desktop' && ['desktop', 'tablet', 'phone'].every(name => shown[name] === \`books-design.html?device=\${name}\`), { before, shown }];
    },
    'On a desktop, a tablet and a phone, clicking a region changes neither the size of The Three Regions nor the length of the page.': async () => {
        const seen = {};
        const pressing = await browser.newPage();
        for (const [device, size] of Object.entries({ desktop: [width, height], tablet: [820, 1180], phone: [390, 844] })) {
            await pressing.setViewport({ width: size[0], height: size[1] });
            await arrive(pressing, \`\${library}public-design/#books\`);
            const facts = () => pressing.evaluate(() => {
                const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true }));
                return { figure: Math.round(figure.getBoundingClientRect().height * 10) / 10, page: document.documentElement.scrollHeight, says: [...figure.querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent).join(' | ') };
            });
            const count = () => pressing.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true })).querySelectorAll(':is(.pd-region-name > a, .pd-region-name[role="button"])').length);
            const pressed = [await facts()];
            let at = 0;
            let moves = 0;
            for (; at < await count(); at += 1) {
                const moved = await pressing.evaluate(at => {
                    const slide = () => document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim();
                    const before = slide();
                    [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true })).querySelectorAll(':is(.pd-region-name > a, .pd-region-name[role="button"])')[at].click();
                    return new Promise(resolve => setTimeout(() => resolve(slide() !== before), 400));
                }, at);
                await settle(moved ? 2800 : 700);
                pressed.push(await facts());
                if (moved) {
                    moves += 1;
                    await arrive(pressing, \`\${library}public-design/#books\`);
                    await settle(1200);
                }
            }
            seen[device] = { presses: at, moves, figure: [...new Set(pressed.map(one => one.figure))], page: [...new Set(pressed.map(one => one.page))], said: new Set(pressed.map(one => one.says)).size };
        }
        await pressing.close();
        await page.bringToFront();
        return [Object.values(seen).every(one => one.presses >= 2 && one.figure.length === 1 && one.page.length === 1 && (one.said >= 3 || one.moves === one.presses)), seen];
    },
    'In a frame of Design, pointing at the name of a region or a part lights that one in the figure and nothing else, pointing at a name in the figure lights that name in the words, nothing on the page moves, and the figure is as it was once the pointer leaves.': async () => {
        await arrive(page, \`\${library}public-design/#books\`);
        await settle(1200);
        await top();
        const light = () => page.evaluate(() => {
            const visible = element => element.checkVisibility({ visibilityProperty: true });
            const named = one => one.dataset.region ?? one.dataset.part;
            const look = one => { const style = getComputedStyle(one); return \`\${style.boxShadow} | \${style.outlineStyle} \${style.outlineWidth}\`; };
            const lit = name => [...(CSS.highlights.get(name) ?? [])].map(range => range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement).filter(visible);
            const { top, height } = schematic().getBoundingClientRect();
            return {
                marked: [...schematic().querySelectorAll('[data-lit]')].map(named),
                looks: Object.fromEntries([...schematic().querySelectorAll('[data-region], [data-part]')].map(one => [named(one), look(one)])),
                words: lit('pa-lit-word').map(one => one.textContent.trim()),
                place: \`the figure at \${Math.round(top + scrollY)}, \${Math.round(height * 10) / 10} high, the page \${document.documentElement.scrollHeight} long, scrolled \${Math.round(scrollY)}\`,
            };
        });
        const point = async at => {
            await page.mouse.move(at.x, at.y);
            await settle(700);
            return light();
        };
        const names = await page.evaluate(() => {
            const visible = element => element.checkVisibility({ visibilityProperty: true });
            const centre = one => { const { x, y, width, height } = one.getBoundingClientRect(); return { x: x + width / 2, y: y + height / 2, name: one.textContent.trim() }; };
            const links = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a')].filter(visible);
            const first = attribute => {
                const drawn = [...schematic().querySelectorAll(\`[\${attribute}]\`)].map(one => one.getAttribute(attribute));
                const link = links.find(one => drawn.includes(one.textContent.trim()));
                return link === undefined ? null : centre(link);
            };
            const drawn = schematic().querySelector('.pd-region-name > a');
            return { region: first('data-region'), part: first('data-part'), drawn: drawn === null ? null : centre(drawn) };
        });
        if (names.region === null || names.part === null || names.drawn === null) return [false, names];
        const dark = await point({ x: 5, y: 5 });
        const region = await point(names.region);
        const part = await point(names.part);
        const drawn = await point(names.drawn);
        const left = await point({ x: 5, y: 5 });
        const alone = (now, name) => now.marked.join() === name && now.looks[name] !== dark.looks[name] && Object.keys(dark.looks).filter(other => other !== name).every(other => now.looks[other] === dark.looks[other]);
        return [dark.marked.length === 0 && alone(region, names.region.name) && alone(part, names.part.name) && drawn.words.includes(names.drawn.name)
            && [region, part, drawn, left].every(now => now.place === dark.place) && left.marked.length === 0 && JSON.stringify(left.looks) === JSON.stringify(dark.looks),
            { region: \`\${names.region.name} lights \${region.marked.join(' ') || 'nothing'}\`, part: \`\${names.part.name} lights \${part.marked.join(' ') || 'nothing'}\`, drawn: \`\${names.drawn.name} in the figure lights \${drawn.words.join(' ') || 'nothing'} in the words\`, place: dark.place, moved: [region, part, drawn, left].filter(now => now.place !== dark.place).map(now => now.place), left: left.marked }];
    },
    'Above a frame of Design, the marks of the frames Desktop, Tablet and Phone have the shape of their device, every other mark is a square, each mark takes the same room, and the mark of the open frame is filled, the whole icon.': async () => {
        const devices = ['Desktop', 'Tablet', 'Phone'];
        const drawn = () => page.evaluate(() => [...document.querySelectorAll('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark')].filter(mark => mark.checkVisibility({ visibilityProperty: true })).map(mark => {
            const link = mark.querySelector('a');
            const shape = getComputedStyle(link, '::before');
            const room = link.getBoundingClientRect();
            return { name: link.textContent.trim(), width: Math.round(parseFloat(shape.width)), height: Math.round(parseFloat(shape.height)), room: \`\${Math.round(room.width)} by \${Math.round(room.height)}\`, filled: seen(shape.backgroundColor)[3] > 250 };
        }));
        const filled = marks => marks.filter(mark => mark.filled).map(mark => mark.name).join();
        const rest = await drawn();
        const open = await page.evaluate(() => document.querySelector('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim());
        const opened = {};
        for (const name of devices) {
            await turn(\`#\${name.toLowerCase()}\`);
            opened[name] = filled(await drawn());
        }
        await start();
        await top();
        const [desktop, tablet, phone] = devices.map(name => rest.find(mark => mark.name === name));
        const squares = rest.filter(mark => !devices.includes(mark.name));
        return [desktop !== undefined && tablet !== undefined && phone !== undefined
            && desktop.width > desktop.height && tablet.height > tablet.width && phone.height > phone.width && phone.width < tablet.width
            && squares.length > 0 && squares.every(mark => mark.width === mark.height) && new Set(rest.map(mark => mark.room)).size === 1
            && open !== undefined && filled(rest) === open && devices.every(name => opened[name] === name),
            { marks: rest.map(mark => \`\${mark.name}: \${mark.width} by \${mark.height} in \${mark.room}\`), filled: { [\`at \${open}\`]: filled(rest), ...opened } }];
    },
    'Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents.': async () => {
        const reading = await browser.newPage();
        await reading.setViewport({ width, height });
        const opened = async address => {
            await arrive(reading, address);
            await reading.evaluate(() => document.querySelector('.pd-front > .pd-board').click());
            await reading.waitForSelector('.pd-book.pa-editing', { timeout: 20000 }).catch(() => undefined);
            await settle(700);
            return reading.evaluate(() => {
                const navigator = document.querySelector('nav.pd-container');
                const links = navigator === null ? [] : [...navigator.querySelectorAll('.pd-section a[href]')].filter(one => one.getClientRects().length > 0 && !one.contains(document.getElementById(one.hash.slice(1))));
                const chapters = links.filter(one => one.pathname === location.pathname && !['', '#synopsis', '#table-of-contents'].includes(one.hash));
                return { at: location.hash, first: chapters[0]?.hash, navigator: Math.round(navigator?.getBoundingClientRect().width ?? 0), books: [...new Set(links.filter(one => one.hash === '').map(one => one.href))] };
            });
        };
        const shelf = await opened(\`\${library}public-library/\`);
        const seen = { library: shelf };
        for (const address of shelf.books) seen[address.slice(library.length, -1)] = await opened(address);
        await reading.close();
        const all = Object.values(seen);
        return [all.length >= 7 && all.every(one => one.at !== '' && one.at === one.first && one.navigator > 200), Object.fromEntries(Object.entries(seen).map(([name, { at, first, navigator }]) => [name, [at, first, navigator]]))];
    },
    'The rendered view is approved as it is, and a change to the names or the structure of the code must not change it.': async () => {
        const view = 'a chapter of figures';
        const waiting = Object.keys(views).filter(name => approved()[name] === undefined);
        const [same, seen] = judged(view, (await develop([view], 1))[view]);
        await page.bringToFront();
        return [waiting.length === 0 && same, waiting.length === 0 ? seen : { waiting }];
    },
    'The icons are approved as they are: every icon has the same size and a line one pixel wide, and no arrow is filled.': async () => {
        const narrow = await browser.newPage();
        await narrow.setViewport({ width: 600, height });
        await arrive(narrow, \`\${library}public-design/#books\`);
        await settle(1200);
        const seen = await narrow.evaluate(() => {
            const icons = [...document.querySelectorAll('button[aria-label]')].flatMap(button => [...button.querySelectorAll('svg')].map(svg => ({ says: button.getAttribute('aria-label'), svg })));
            const arrows = icons.filter(({ says }) => /^(Undo|Redo|The annotation before|The next annotation|Move the )/u.test(says));
            const widths = icons.map(({ svg }) => Number(svg.getAttribute('width')));
            const lines = icons.map(({ svg }) => Math.round(Number(svg.getAttribute('width')) / svg.viewBox.baseVal.width * devicePixelRatio * 100) / 100);
            return { icons: icons.length, sizes: [...new Set(widths)], lines: [...new Set(lines)], arrows: arrows.length, filled: arrows.filter(({ svg }) => [...svg.querySelectorAll('path')].some(path => getComputedStyle(path).fill !== 'none')).length };
        });
        await narrow.close();
        await page.bringToFront();
        return [seen.icons > 100 && seen.sizes.length === 1 && seen.lines.join() === '1' && seen.arrows > 50 && seen.filled === 0, seen];
    },
    "When a bookmark is set, its fill and its outline are Tiffany Blue.": async () => {
        const press = () => page.evaluate(() => drawn('button[aria-label="Bookmark"]')[0].click());
        await press();
        await settle(500);
        const seen = await page.evaluate(() => [...new Set([...drawn('button[aria-label="Bookmark"][aria-pressed="true"] svg')].flatMap(svg => [...svg.querySelectorAll('path')].flatMap(path => { const { fill, stroke } = getComputedStyle(path); return [fill, stroke].filter(colour => colour !== 'none'); })))]);
        await press();
        await settle(500);
        return [seen.length > 0 && seen.every(colour => colour === 'rgb(129, 216, 208)' || /^color\\(srgb 0\\.50\\d* 0\\.84\\d* 0\\.81\\d* \\/ 0\\.6\\)$/u.test(colour)), seen];
    },
    'The fold is the only icon in the corner of its figure, and it lines up with the bookmark. A folded figure is a band as wide as the figure, the fold does not move when the figure folds, and the band shows only text that the figure already had.': async () => {
        const seen = {};
        const folding = await browser.newPage();
        await folding.setViewport({ width, height });
        for (const place of ['public-design/#books', 'public-design/#designs', 'public-reference-manual/#on-books']) {
            await arrive(folding, \`\${library}\${place}\`);
            const figures = await folding.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].map(one => one.id));
            seen[place] = [figures.length, 0];
            for (const id of figures) {
                await show(folding, id);
                const facts = () => folding.evaluate(id => {
                    const figure = document.getElementById(id);
                    const [box, fold, mark] = [figure, figure.querySelector('.pd-fold-interactive'), figure.querySelector('.pd-bookmark-interactive')].map(one => { const { left, top, right, bottom, height } = one.getBoundingClientRect(); return { left, top, right, bottom, height }; });
                    const walker = document.createTreeWalker(figure, NodeFilter.SHOW_TEXT);
                    const words = [];
                    while (walker.nextNode()) if (walker.currentNode.parentElement.closest('.pd-interactives') === null && walker.currentNode.parentElement.checkVisibility()) words.push(...walker.currentNode.data.trim().split(/\\s+/u).filter(Boolean));
                    return { box, fold, mark, words };
                }, id);
                const press = async () => {
                    await folding.evaluate(id => document.getElementById(id).querySelector('.pd-fold-interactive').click(), id);
                    await settle(150);
                };
                const open = await facts();
                await press();
                const shut = await facts();
                await press();
                const corner = open.fold.right <= open.box.right + 1 && open.fold.right > open.box.right - 4 && open.fold.top - open.box.top < 4 && Math.abs(open.fold.top - open.mark.top) < 1 && open.mark.left > open.box.right;
                const still = Math.abs(shut.fold.top - shut.box.top - open.fold.top + open.box.top) < 1 && Math.abs(shut.fold.left - open.fold.left) < 1;
                const band = shut.box.height < 40 && Math.abs(shut.box.left - open.box.left) < 1 && Math.abs(shut.box.right - open.box.right) < 1;
                if (corner && still && band && shut.words.length > 0 && shut.words.every(one => open.words.includes(one))) seen[place][1] += 1;
                else seen[id] = { corner, still, band, words: shut.words };
            }
        }
        await folding.close();
        await page.bringToFront();
        return [Object.keys(seen).length === 3 && Object.values(seen).every(([of, kept]) => of > 0 && kept === of), seen];
    },
    'When an interactive is on, its whole icon changes color: one part is filled with the color of the interactive, and the rest is filled with the same color, partly transparent.': async () => {
        const pressed = await page.evaluate(() => ['notes'].filter(name => { const one = document.querySelector(\`.pa-page.pa-open .pd-title .pd-\${name}-interactive\`); if (one.getAttribute('aria-pressed') === 'true') return false; one.click(); return true; }));
        await settle(600);
        const seen = await page.evaluate(() => Object.fromEntries(['reading', 'notes'].map(name => {
            const shape = [...document.querySelectorAll(\`.pa-page.pa-open .pd-\${name}-interactive .pd-shape\`)].find(one => one.getClientRects().length > 0);
            const depth = fill => fill === 'none' ? 0 : Number(/[/,] ?([\\d.]+)\\)$/u.exec(fill.startsWith('rgb(') ? 'rgba(0, 0, 0, 1)' : fill)?.[1] ?? 1);
            return [name, { on: shape.classList.contains('pa-on'), area: depth(getComputedStyle(shape.querySelector('.pd-shape-area')).fill), rest: depth(getComputedStyle(shape.querySelector('.pd-shape-rest')).fill) }];
        })));
        await page.evaluate(pressed => { for (const name of pressed) document.querySelector(\`.pa-page.pa-open .pd-title .pd-\${name}-interactive\`).click(); }, pressed);
        await settle(400);
        return [Object.values(seen).every(one => one.on && one.area === 1 && one.rest > .4 && one.rest < .8), seen];
    },
    'Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator shows its figure without scrolling the Page.': async () => {
        await tab('abstraction');
        await settle(700);
        const seen = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator .pd-plate, .pa-page.pa-open .pd-diagram .pd-plate')].map(plate => {
            const ground = groundOf(plate);
            return { ground: light(ground), border: light(seen(getComputedStyle(plate).borderTopColor)), words: light(seen(getComputedStyle(plate.querySelector('.pd-art')).color)), mono: getComputedStyle(plate.querySelector('.pd-art')).fontFamily.includes('Mono') };
        }));
        const clicked = await page.evaluate(() => {
            const plate = [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate')].at(-1);
            plate.click();
            return plate.dataset.diagram;
        });
        await settle(2600);
        const turned = await page.evaluate(clicked => { const { top, bottom } = whole(document.querySelector(\`.pa-page.pa-open .pd-diagram:has(> .pd-plate[data-diagram="\${clicked}"])\`)); return { top, bottom, window: innerHeight, scrolled: Math.round(scrollY) }; }, clicked);
        await start();
        await top();
        await tab('design');
        await settle(1500);
        return [seen.length > 10 && seen.every(one => one.ground < .25 && one.border > one.ground + .25 && one.words > .6 && one.mono) && turned.top < turned.window && turned.bottom > 0 && turned.scrolled === 0, { diagrams: seen.length, first: seen[0], turned }];
    },
    'In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey.': async () => {
        await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-figure .pd-bookmark-interactive').click());
        await settle(700);
        const seen = await page.evaluate(() => {
            const navigator = document.querySelector('nav.pd-container');
            const last = [...navigator.querySelectorAll('.pd-section')].filter(one => one.getClientRects().length > 0).at(-1);
            const sections = navigator.querySelector('.pd-section-catalogue > .pd-catalogue-head');
            const row = navigator.querySelector('.pd-places');
            const annotations = document.querySelector('.pd-annotation-catalogue > .pd-catalogue-head');
            const beneath = (lower, upper) => lower === null || upper === undefined || upper === null ? null : Math.round(whole(lower).top - whole(upper).bottom);
            return { sections: beneath(sections, last), annotations: beneath(annotations, row), rows: document.querySelectorAll('.pd-annotation-catalogue .pd-annotation-row, .pd-annotation-catalogue .pd-catalogue-group').length, around: getComputedStyle(navigator).borderRightColor, under: getComputedStyle(document.querySelector('.pd-running-head')).borderBottomColor };
        });
        const right = gap => gap !== null && gap >= 0 && gap < 40;
        return [right(seen.sections) && right(seen.annotations) && seen.rows > 0 && seen.around === seen.under, seen];
    },
    'The Illustrator shows the devices in one column, in the order desktop, tablet, phone and then any other design, each centered below the previous one.': async () => {
        const seen = await page.evaluate(() => ({ illustrator: whole(document.querySelector('.pd-illustrator-bar')), devices: [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-viewer .pd-preview')].map(one => ({ name: [...one.querySelector('.pd-caption').childNodes].filter(node => !(node instanceof Element && node.matches('.pd-interactive, .pd-interactives'))).map(node => node.textContent).join('').trim(), ...whole(one.querySelector('.pd-frame')) })) }));
        const down = seen.devices.every((one, at) => at === 0 || (one.top > seen.devices[at - 1].bottom && Math.abs(one.middle - seen.devices[0].middle) < 1));
        const inside = seen.devices.every(one => one.left >= seen.illustrator.left && one.right <= seen.illustrator.right);
        return [down && inside && Math.abs(seen.devices[0].middle - seen.illustrator.middle) < 2 && seen.devices.slice(0, 3).map(one => one.name).join() === 'desktop,tablet,phone' && seen.devices.slice(3).every(one => one.name !== ''), seen.devices.map(({ name, top, middle }) => [name, Math.round(top), Math.round(middle)])];
    },
    'In design.html, clicking a link leaves the design in its device with its features working, and a link to a place outside the chapter opens in a new tab.': async () => {
        const address = page.frames().find(one => one.url().includes('design.html?device=desktop')).url();
        const before = await browser.pages();
        const design = await browser.newPage();
        await design.setViewport({ width, height });
        await design.goto(address, { waitUntil: 'load' });
        await settle(2500);
        const device = () => design.evaluate(() => {
            const frame = document.querySelector('iframe');
            const view = frame.contentWindow;
            const { x, y, width } = frame.getBoundingClientRect();
            return { x, y, scale: width / frame.offsetWidth, at: \`\${view.location.pathname.split('/').pop()}\${view.location.search}\`, design: typeof view.designPage, chapter: view.document.getElementById(view.design?.chapter)?.closest('.pd-chapter').innerHTML.length ?? 0 };
        });
        const cover = await design.frames().find(one => one.parentFrame() === design.mainFrame()).evaluate(() => {
            const link = [...document.querySelectorAll('a[href]')].find(one => one.textContent.trim() === 'Cover' && one.getClientRects().length > 0);
            const { x, y, width, height } = link.getBoundingClientRect();
            return { x: x + width / 2, y: y + height / 2 };
        });
        const stood = await device();
        await design.mouse.click(stood.x + cover.x * stood.scale, stood.y + cover.y * stood.scale);
        await settle(2500);
        const opened = (await browser.pages()).filter(one => one !== design && !before.includes(one));
        const tabs = opened.map(one => one.url().slice(library.length));
        const pressed = await device();
        await design.evaluate(() => [...document.querySelectorAll('.pd-choice')].find(one => one.textContent.startsWith('Below it, all at once')).click());
        await settle(900);
        const answered = await device();
        await design.evaluate(() => document.querySelector('.pd-back-to-today').click());
        await settle(300);
        for (const one of [...opened, design]) await one.close();
        await page.bringToFront();
        const seen = { before: [stood.at, stood.design], after: [pressed.at, pressed.design], tabs, chapter: [pressed.chapter, answered.chapter] };
        return [stood.design === 'object' && pressed.design === 'object' && pressed.at === stood.at && tabs.join() === 'public-design/' && answered.chapter !== pressed.chapter, seen];
    },
    'Clicking a section of Books, or the name of the other Presentation, changes neither the tab of the Illustrator, nor its scroll, nor a mark in it.': async () => {
        await tab('abstraction');
        await settle(700);
        const illustrator = () => page.evaluate(() => {
            const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
            return { address: location.hash, slide: document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim(), tab: [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.getAttribute('aria-pressed') === 'true')?.textContent.replace(/[^\\w.]/gu, '') ?? null, scrolled: Math.round(pane.scrollTop), plates: pane.querySelectorAll(':scope > .pd-plate').length, drawn: pane.innerHTML };
        });
        const click = async selector => {
            await page.evaluate(selector => [...document.querySelectorAll(selector)].find(one => one.checkVisibility({ visibilityProperty: true })).click(), selector);
            await settle(2600);
            return illustrator();
        };
        await page.evaluate(() => { document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 240; });
        await settle(300);
        const rest = await illustrator();
        const section = await click('nav .pd-section-catalogue .pd-catalogue-entry:not(.pa-here) a');
        const side = await click('.pd-presentations > :not(.pa-here) a');
        await page.evaluate(() => { document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 0; });
        await start();
        await top();
        await tab('design');
        await settle(1500);
        const same = one => one.tab === rest.tab && one.scrolled === rest.scrolled && one.drawn === rest.drawn;
        return [rest.scrolled > 0 && section.slide !== rest.slide && side.slide !== section.slide && [rest, section, side].every(one => one.address === '#books') && same(section) && same(side), { tab: [rest.tab, section.tab, side.tab], scrolled: [rest.scrolled, section.scrolled, side.scrolled], plates: rest.plates, slides: [rest.slide, section.slide, side.slide], addresses: [rest.address, section.address, side.address], same: [section.drawn === rest.drawn, side.drawn === rest.drawn] }];
    },
    "Each device shows the page on a white background, without the panel of the design page.": async () => {
        const seen = {};
        for (const [device, wide] of Object.entries({ desktop: 1536, tablet: 820, phone: 390 })) {
            const frame = await (await page.$(\`.pd-illustrator .pd-drawn.pa-shown iframe[src*="design.html?device=\${device}"]\`))?.contentFrame();
            await frame?.waitForSelector('.pa-page.pa-open .pd-title', { timeout: 20000 });
            seen[device] = await frame?.evaluate(wide => ({ wide: innerWidth === wide, panel: document.querySelectorAll('.pd-adjust, .pd-stage-bar').length, title: document.querySelector('.pa-page.pa-open .pd-title').getClientRects().length > 0, grounds: [...new Set([[innerWidth / 2, 6], [innerWidth / 2, innerHeight - 4]].map(([x, y]) => document.elementFromPoint(x, y)).map(one => { for (let each = one; each !== null; each = each.parentElement) { const { backgroundColor } = getComputedStyle(each); if (backgroundColor !== 'rgba(0, 0, 0, 0)') return backgroundColor; } return 'rgb(255, 255, 255)'; }))] }), wide);
        }
        return [Object.values(seen).every(one => one !== undefined && one.wide && one.panel === 0 && one.title && one.grounds[0] === 'rgb(255, 255, 255)'), seen];
    },
    'The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves.': async () => {
        await top();
        const at = await page.evaluate(() => {
            const one = drawn('.pd-paragraph.pa-margin')[0];
            one.scrollIntoView({ block: 'center' });
            const { id } = one;
            const shown = () => Math.max(0, ...[...document.getElementById(id).querySelectorAll(':scope > .pd-interactives > :not(.pd-canonical-interactive)')].map(cell => Number(getComputedStyle(cell).opacity)));
            window.timed = { came: null, gone: null };
            let over = null;
            let left = null;
            addEventListener('pointermove', event => {
                const { top, bottom, right } = one.getBoundingClientRect();
                const inside = event.clientY > top && event.clientY < bottom && event.clientX < right + 30;
                if (inside && over === null) over = performance.now();
                if (!inside && over !== null && left === null) left = performance.now();
            }, true);
            const look = () => {
                const now = performance.now();
                if (over !== null && window.timed.came === null && shown() > .95) window.timed.came = Math.round(now - over);
                if (left !== null && window.timed.gone === null && shown() < .05) window.timed.gone = Math.round(now - left);
                requestAnimationFrame(look);
            };
            look();
            const { right, top } = one.getBoundingClientRect();
            return { x: right + 16, y: top + 30 };
        });
        await page.mouse.move(1524, 4);
        await settle(400);
        await page.mouse.move(at.x, at.y);
        await settle(700);
        await page.mouse.move(1524, 4);
        await settle(1500);
        const seen = await page.evaluate(() => window.timed);
        return [seen.came !== null && seen.came <= 200 && seen.gone !== null && seen.gone >= 400, seen];
    },
    'In a Figure in the Page, clicking a class shows the diagram of that class in place of the Abstraction, and changes neither the place of the Figure nor the length of the page.': async () => {
        await turn('#books--book');
        const rest = await figure('Book');
        const opened = await press('Book', '.pd-art', 'Chapter');
        const back = await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        return [rest.opened === null && opened.opened === 'Chapter' && opened.art.includes('│ Chapter │') && opened.top === rest.top && opened.length === rest.length && back.art === rest.art, { head: opened.head, top: [rest.top, opened.top], length: [rest.length, opened.length] }];
    },
    'The head of a Figure has the name of each class that a person has clicked, and clicking an earlier name shows that class again, clicking the name of the Figure shows the Abstraction again, and Escape shows the class before.': async () => {
        await turn('#books--book');
        const rest = await figure('Book');
        const first = await press('Book', '.pd-art', 'Chapter');
        const [, base] = first.classes;
        const second = await press('Book', '.pd-art', base);
        const earlier = await press('Book', '.pd-head', 'Chapter');
        const again = await press('Book', '.pd-art', base);
        await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate[data-class] .pd-frame > .pd-art .pd-n')].find(one => one.checkVisibility({ visibilityProperty: true }))?.focus());
        await page.keyboard.press('Escape');
        await settle(500);
        const before = await figure('Book');
        const home = await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        return [base !== undefined && second.head === \`[ Book › Chapter › \${base} ]\` && earlier.head === '[ Book › Chapter ]' && again.opened === base && before.opened === 'Chapter' && home.opened === null && home.art === rest.art, { heads: [first.head, second.head, earlier.head, before.head, home.head] }];
    },
    'A person who leaves a slide and returns to it finds its Figure showing the Abstraction.': async () => {
        await turn('#books--book');
        const opened = await press('Book', '.pd-art', 'Chapter');
        await turn('#books--writing');
        await turn('#books--book');
        const returned = await figure('Book');
        await start();
        await top();
        return [opened.opened === 'Chapter' && returned.opened === null && returned.head === '[ Book ]', { opened: opened.head, returned: returned.head }];
    },
    'Clicking a class in a Figure in the Page changes nothing in the Illustrator, where a class is a link.': async () => {
        await tab('abstraction');
        await settle(700);
        await turn('#books--book');
        const illustrated = () => page.evaluate(() => {
            const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
            const classes = [...pane.querySelectorAll(':scope > .pd-plate[data-diagram="Book"] .pd-art .pd-n')];
            return { tab: [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.getAttribute('aria-pressed') === 'true')?.textContent.replace(/[^\\w.]/gu, '') ?? null, scrolled: Math.round(pane.scrollTop), words: pane.textContent.length, pressed: pane.querySelectorAll('.pd-art [role="button"]').length, classes: classes.length, links: classes.filter(one => one.matches('a[href]')).length, manual: classes.filter(one => one.matches('a[href*="reference-manual"]')).length };
        });
        const rest = await illustrated();
        const opened = await press('Book', '.pd-art', 'Chapter');
        const after = await illustrated();
        await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        await tab('design');
        await settle(1500);
        return [opened.opened === 'Chapter' && JSON.stringify(after) === JSON.stringify(rest) && rest.pressed === 0 && rest.classes > 0 && rest.links === rest.classes, { rest, after }];
    },
};

try {
    await tab('design');
    await settle(2500);
    for (const promise of promised.filter(one => !byEye.includes(one) && (words.length === 0 || words.some(word => one.includes(word))))) {
        if (checks[promise] === undefined) {
            check(\`\${promise} Nobody checks this.\`, false, null);
            continue;
        }
        check(promise, ...await checks[promise]().catch(error => [false, error.message]));
    }
    for (const one of [...Object.keys(checks), ...byEye].filter(one => !promised.includes(one))) check(\`\${one} Nobody promises this.\`, false, null);
    for (const one of byEye.filter(one => promised.includes(one))) console.log(\`KEPT BY EYE  \${one}\`);
    await top();
    await photograph(page, 'promises');
} finally {
    report();
    await browser.close();
}
`})]}),"chapter$1"),Hl=o(()=>d(ne,{children:[i(ft,{children:"Appendix"}),d(ee,{children:["[Templates](/inexplicable-phenomena/public-design/#templates)",i($e,{children:"A Template for a New Design"})]}),i(g,{children:"A design for a part of the library that does not exist yet starts from this page. The page already has the Navigator, the Page and the Illustrator of the library, and every title, heading, figure and paragraph in it has a margin with interactives, so a note can be added anywhere. Clicking the page opens it, and its three short chapters describe it."}),d(g,{children:["A new design is a copy of this file, placed beside the chapter that it designs, with its own name, chapters and figures. The interactives of ",i(f,{children:"[Books](/inexplicable-phenomena/public-design/#books)"})," were designed from this template. ",i(f,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"})," describes a design that starts from a captured page instead."]}),i(Cn,{}),i(U,{identifier:"template",type:".html",children:"/inexplicable-phenomena/design/o1.3-templates~template.html"})]}),"chapter"),Kl=l(vn),Ql=o(()=>d(Kl,{children:[bl(),vl(),wl(),Wl(),Fl(),El(),Ll(),jl(),_l(),ql(),zl(),Hl()]}),"book");export{Ql as book};

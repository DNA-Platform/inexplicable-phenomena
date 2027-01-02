var xe=Object.defineProperty;var h=(x,t)=>xe(x,"name",{value:t,configurable:!0});import{jsx as e,jsxs as n,Fragment as be}from"react/jsx-runtime";import{$ as k}from"@dna-platform/chemistry";import{Theme as Ce,$Figure as Ie,html as Q,$Annotation as Ae,Title as $,Author as Te,Subject as Se,Section as r,Heading as s,Content as c,Paragraph as a,Parenthetical as l,Word as m,Append as f,$Summary as De,Means as i,Reminder as v,List as Pe,Line as S,Part as F,Image as Re}from"@dna-platform/public";import{css as Be}from"styled-components";import{$ as Oe,d as We,W as Ne,E as Me,e as X,f as Fe,g as Ee,h as fe,i as Le,j as je,k as _e,O as ze,C as y,a as qe,T as he,b as He,c as Ge,I as C,A as Ke,F as Ye,l as Ue,S as A,m as ue,D as g,n as I,L as Ve,U as Je,o as Qe,P as Xe,p as ke}from"./1.6-on-synopses~code-ChexOVF_.js";import{c as Ze}from"./.synopsis-CiCE6skX.js";import{W as w,M as u,Q as b}from"./3.4-on-references~code-ClVhbwjx.js";import{C as Z,H as T,O as B}from"./2.3.4-on-code-abstractions~code-CWxINLm5.js";import"react";import"highlight.js/lib/core";const ee=class ee extends Oe{parts(){return[...super.parts(),this.viewer()]}viewer(){return Be`
            .pd-viewer { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; --frame: color-mix(in oklch, var(--night) 84%, var(--glow)); --frame-line: color-mix(in oklch, var(--glow) 55%, transparent); }
            .pd-design.pa-tablet-device .pd-viewer, .pd-viewer .pd-preview.pd-tablet { --width: 820; --height: 1180; --bezel: 26; --chin: 26; --radius: 46; --screen-radius: 18; --base: 0; --overhang: 0; }
            .pd-design.pa-phone-device .pd-viewer, .pd-viewer .pd-preview.pd-phone { --width: 390; --height: 844; --bezel: 16; --chin: 16; --radius: 58; --screen-radius: 44; --base: 0; --overhang: 0; }
            .pd-viewer .pd-preview.pd-screen-preview { --width: 398; --height: 224; --bezel: 12; --chin: 12; --radius: 10; --screen-radius: 2; --base: 26; --overhang: 0; }
            .pd-viewer .pd-preview.pd-desktop { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; }
            .pd-viewer .pd-stage, .pd-viewer .pd-preview { --drawn-width: calc(var(--width) + 2 * var(--bezel) + 2 * var(--overhang)); --drawn-height: calc(var(--height) + var(--bezel) + var(--chin) + var(--base)); }
            .pd-viewer .pd-stage { --s: min(tan(atan2(calc(100cqw - 4 * ${({theme:t})=>t.space}), calc(var(--drawn-width) * 1px))), tan(atan2(calc(100cqh - 4 * ${({theme:t})=>t.space}), calc(var(--drawn-height) * 1px)))); container-type: size; position: relative; overflow: hidden; min-height: 0; }
            .pd-book:not(.pa-editing) .pd-viewer .pd-stage { height: 70vh; }
            .pd-viewer:has(> .pd-stage) > .pd-options { position: relative; z-index: 2; box-sizing: border-box; block-size: 0; min-height: 0; padding-block: 0; align-items: flex-start; overflow: visible; }
            .pd-viewer:has(> .pd-stage) > .pd-options > * { translate: 0 8px; }
            .pd-viewer .pd-previews { --k: min(0.42, tan(atan2(calc(100cqw - 64px), 1692px))); --s: var(--k); grid-row: 1 / -1; container-type: inline-size; display: flex; flex-direction: column; align-items: center; gap: 26px; overflow: auto; min-height: 0; padding: 28px 0 40px; }
            .pd-viewer .pd-previews > .pd-screens { display: flex; flex-direction: column; align-items: center; gap: 26px; }
            .pd-viewer .pd-screen-preview .pd-lens { display: none; }
            .pd-viewer .pd-screen-preview .pd-base { border-radius: 0; background: linear-gradient(var(--frame-line), var(--frame-line)) bottom / 150px 5px no-repeat, linear-gradient(var(--frame), var(--frame)) top / 46px 100% no-repeat; outline: 0; }
            .pd-viewer .pd-screen-preview .pd-base::before { content: none; }
            .pd-viewer .pd-preview { display: flex; flex-direction: column; align-items: center; gap: 10px; }
            .pd-viewer .pd-caption { font: 400 11px/1 ${({theme:t})=>t.font}; letter-spacing: .16em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 62%, transparent); }
            .pd-viewer .pd-preview:hover .pd-caption { color: var(--glow); }
            .pd-viewer .pd-caption button.pd-canonical-interactive { margin-inline-start: 10px; vertical-align: -1px; color: ${({theme:t})=>t.dougsTiffanyBlue}; }
            .pd-viewer .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 10px 0 0; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({theme:t})=>t.dougsTiffanyBlue}; background: var(--note); font: 400 ${({theme:t})=>t.size}/1.45 ${({theme:t})=>t.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
            .pd-viewer .pd-frame { position: relative; flex: none; width: calc(var(--drawn-width) * var(--k) * 1px); height: calc(var(--drawn-height) * var(--k) * 1px); }
            .pd-viewer .pd-device { display: flex; flex-direction: column; align-items: center; width: calc(var(--drawn-width) * 1px); height: calc(var(--drawn-height) * 1px); }
            .pd-viewer .pd-preview .pd-device { position: absolute; inset-block-start: 0; inset-inline-start: 0; transform: scale(var(--k)); transform-origin: 0 0; }
            .pd-viewer .pd-stage .pd-device { position: absolute; inset-inline-start: 50cqw; inset-block-start: 50cqh; transform: translate(-50%, -50%) scale(var(--s)); }
            .pd-viewer .pd-body { position: relative; flex: none; width: calc((var(--width) + 2 * var(--bezel)) * 1px); height: calc((var(--height) + var(--bezel) + var(--chin)) * 1px); border-radius: calc(var(--radius) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen { position: absolute; inset-block-start: calc(var(--bezel) * 1px); inset-inline-start: calc(var(--bezel) * 1px); overflow: hidden; width: calc(var(--width) * 1px); height: calc(var(--height) * 1px); border-radius: calc(var(--screen-radius) * 1px); background: #ffffff; outline: calc(1px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen iframe, .pd-viewer .pd-screen img { display: block; width: 100%; height: 100%; border: 0; background: #ffffff; object-fit: cover; }
            .pd-viewer .pd-preview iframe { pointer-events: none; }
            .pd-viewer .pd-open { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
            .pd-viewer .pd-open:hover { background: color-mix(in srgb, ${({theme:t})=>t.night} 7%, transparent); }
            .pd-viewer .pd-open:active { opacity: 1; background: color-mix(in srgb, ${({theme:t})=>t.night} 16%, transparent); }
            .pd-viewer .pd-preview:hover .pd-body { outline-color: ${({theme:t})=>t.dougsTiffanyBlue}; }
            .pd-viewer .pd-island { display: none; position: absolute; inset-block-start: calc((var(--bezel) + 11) * 1px); inset-inline-start: 50%; width: 110px; height: 32px; margin-inline-start: -55px; border-radius: 16px; background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-lens { position: absolute; inset-block-start: calc(var(--bezel) * 0.5px - 4px); inset-inline-start: 50%; width: 8px; height: 8px; margin-inline-start: -4px; border-radius: 50%; outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base { position: relative; flex: none; width: 100%; height: calc(var(--base) * 1px); border-radius: 0 0 calc(var(--base) * 2px) calc(var(--base) * 2px) / 0 0 calc(var(--base) * 1px) calc(var(--base) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 50%; width: 220px; height: 40%; margin-inline-start: -110px; border-radius: 0 0 10px 10px; background: color-mix(in oklch, var(--glow) 20%, transparent); }
            .pd-design.pa-phone-device .pd-stage .pd-island, .pd-viewer .pd-preview.pd-phone .pd-island { display: block; }
            .pd-design.pa-phone-device .pd-stage .pd-lens, .pd-viewer .pd-preview.pd-phone .pd-lens { display: none; }
            .pd-design.pa-phone-device .pd-stage .pd-base, .pd-design.pa-tablet-device .pd-stage .pd-base, .pd-viewer .pd-preview.pd-phone .pd-base, .pd-viewer .pd-preview.pd-tablet .pd-base { display: none; }
            .pd-preview-figure { container-type: inline-size; display: flex; flex-direction: column; align-items: center; margin-block: ${({theme:t})=>t.space}; padding: 4px 18px 14px; background: var(--night); color: var(--glow); }
            .pd-preview-figure > .pd-preview { --k: min(tan(atan2(290px, calc(var(--drawn-height) * 1px))), tan(atan2(calc(100cqw - 20px), calc(var(--drawn-width) * 1px)))); --s: var(--k); }
            .pd-preview-figure > .pd-caption { margin: 12px auto 0; text-align: center; text-transform: none; letter-spacing: normal; font: italic 13px/18px ${({theme:t})=>t.font}; color: color-mix(in oklch, var(--glow) 72%, var(--night)); }
            .pd-figure.pd-preview-figure.pa-folded > .pd-caption { display: block; margin: 0; line-height: 26px; }
            @media not all and (max-width: ${({theme:t})=>t.narrowWidth}) {
                .pa-presentation .pa-slide:not(.pa-open) > .pd-preview-figure iframe { display: none; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure { margin-block-start: -36px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: ${({theme:t})=>t.depth}; padding-block-start: 40px; }
                .pa-presentation .pa-slide > .pd-figure.pd-preview-figure.pa-folded > .pd-caption { visibility: hidden; }
                @container presentation (max-width: 540px) {
                    .pa-presentation .pa-slide > .pd-figure.pd-preview-figure:not(.pa-folded) { min-height: calc(${({theme:t})=>t.depth} + 18px); }
                }
            }
            .pd-design.pa-design-alone .pd-viewer .pd-stage { container-type: normal; }
            .pd-design.pa-design-alone .pd-viewer .pd-device { position: static; transform: none; }
            .pd-design.pa-design-alone .pd-viewer .pd-screen iframe, .pd-design.pa-design-alone .pd-viewer .pd-screen img { position: fixed; inset: 0; z-index: 50; width: 100vw; height: 100vh; }
        `}};h(ee,"$DesignTheme");let j=ee;const en=k(j),ne=class ne extends We{get devices(){return[we,$e,ye]}get device(){return this.devices.findIndex(t=>this.annotations.expressed(t)!==void 0)}key(t){if(!(t.defaultPrevented||t.repeat||t.metaKey||t.ctrlKey||t.altKey)&&!this.typing(t)){switch(t.key){case"1":case"2":case"3":this.show(this.devices[Number(t.key)-1]);break;case"f":case"F":this.toggle(L);break;case"Escape":if(![this.$is].flat().includes(L))return super.key(t);this.$is=[this.$is].flat().filter(o=>o!==L);break;default:return super.key(t)}t.preventDefault()}}show(t){const o=[this.$is].flat().filter(p=>!this.devices.includes(p));this.$is=o,this.$is=[t,...o]}toggle(t){const o=[this.$is].flat();this.$is=o.includes(t)?o.filter(p=>p!==t):[t,...o]}popOut(t,o=String(this.device)){super.popOut(t,o)}reopen(t){super.reopen(t);const o=this.devices[Number(t[1])];o!==void 0&&this.show(o)}$Define(){super.$Define(),this.classes.add(this,"pd-design");const t=k(V),o=k(Ne),p=k(Me);this.annotations.add(this,e(p,{}),e(t,{}),e(o,{}))}};h(ne,"$Design");let P=ne;const M=class M extends Ae{constructor(){super(...arguments),this.specification=new ze}defines(t){for(const o of t.annotations.after(this))o instanceof M&&t.annotations.express(o,!1)}erase(t){t.classes.revert(this)}};h(M,"$Device");let R=M;const te=class te extends R{defines(t){super.defines(t),t.classes.add(this,"pa-phone-device")}};h(te,"$PhoneDevice");let _=te;const ae=class ae extends R{defines(t){super.defines(t),t.classes.add(this,"pa-tablet-device")}};h(ae,"$TabletDevice");let z=ae;const ie=class ie extends R{defines(t){super.defines(t),t.classes.add(this,"pa-desktop-device")}};h(ie,"$DesktopDevice");let q=ie;const re=class re extends X{constructor(){super(...arguments),this.mark="phone"}};h(re,"$PhoneMark");let H=re;const se=class se extends X{constructor(){super(...arguments),this.mark="tablet"}};h(se,"$TabletMark");let G=se;const oe=class oe extends X{constructor(){super(...arguments),this.mark="desktop"}};h(oe,"$DesktopMark");let K=oe;const de=class de extends Fe{defines(t){t.classes.add(this,"pa-design-alone")}};h(de,"$DesignAlone");let W=de;const D=h(x=>Q.copy(x.text).trim(),"designAddress"),Y=h((x,t)=>{open(`${D(x)}?device=${t}`,`${x.$identifier}-${t}`)},"openDesign"),ve=h((x,t)=>n("div",{className:"pd-device",children:[n("div",{className:"pd-body",children:[n("div",{className:"pd-screen",children:[x,t===void 0?null:e("button",{type:"button",className:"pd-open","aria-label":"open this design in a browser tab of its own",onClick:t})]}),e("span",{className:"pd-island"}),e("span",{className:"pd-lens"})]}),e("div",{className:"pd-base"})]}),"deviceFrame"),ce=class ce extends Ie{constructor(){super(...arguments),this.$type=".html",this.$device="desktop"}get append(){return this._file??=super.append??Ee(this.chapter,this.$identifier,this.$type)}get caption(){return Q.copy(this.text).trim()}$Preview(...t){this.$Writing(...t),this.containers.replace(this,"span","div")}write(){const t=this.append,o=this.$device;if(t===void 0)return null;const p=e("iframe",{src:`${D(t)}?device=${o}`,title:fe(t),loading:"lazy",tabIndex:-1});return n(be,{children:[e("div",{className:`pd-preview pd-${o}`,children:e("div",{className:"pd-frame",children:ve(p,()=>Y(t,o))})}),e("span",{className:"pd-caption",children:this.caption})]})}$Define(){super.$Define(),this.classes.add(this,"pd-viewer","pd-preview-figure")}};h(ce,"$Preview");let N=ce;const le=class le extends Le{constructor(){super(...arguments),this.designs=[".html",".png",".jpg"]}get component(){return E}get files(){return super.files.filter(t=>this.designs.includes(t.$type)).slice(0,1)}get figures(){return super.figures.filter(t=>!(t instanceof N))}get screens(){return super.files.filter(t=>this.designs.includes(t.$type)).slice(1)}get designBook(){const t=this.book;return t instanceof P?t:void 0}get alone(){const t=this.book?.annotations;return t?.expressed(je)!==void 0||t?.expressed(W)!==void 0}write(){const t=this.openFile;if(t===void 0||this.hidden)return null;if(this.alone)return n(be,{children:[this.options(),e("div",{className:"pd-stage",children:this.device(t,"")})]});const o=["phone","tablet","desktop"];return n("div",{className:"pd-previews",children:[[2,1,0].map(p=>n("div",{className:`pd-preview pd-${o[p]}`,children:[n("span",{className:"pd-caption",children:[o[p],this.square(this.place(o[p]),`the ${o[p]}`)]}),e("div",{className:"pd-frame",children:this.device(t,o[p],()=>Y(t,o[p]))}),this.noting.includes(this.place(o[p]))?this.writing(this.place(o[p]),`the ${o[p]}`):null]},o[p])),this.screens.length===0?null:e("div",{className:"pd-screens",children:this.screens.map(p=>this.screen(p))})]})}screen(t){const o=t.$identifier,p=this.place(o);return n("div",{className:"pd-preview pd-screen-preview",children:[n("span",{className:"pd-caption",children:[o,this.square(p,`the ${o}`)]}),e("div",{className:"pd-frame",children:this.device(t,"screen",()=>Y(t,"desktop"))}),this.noting.includes(p)?this.writing(p,`the ${o}`):null]},o)}device(t,o,p){return ve(this.draw(t,o),p)}options(){const t=k(_e),o=[ge,me,V];return n("span",{className:"pd-options",children:[e("span",{className:"pd-phone",children:e(t,{annotation:ge,family:o,children:"phone"})}),e("span",{className:"pd-tablet",children:e(t,{annotation:me,family:o,children:"tablet"})}),e("span",{className:"pd-desktop",children:e(t,{annotation:V,family:o,children:"desktop"})})]})}draw(t,o){return t.$type!==".html"?e("img",{src:D(t),alt:""}):e("iframe",{src:o===""?D(t):`${D(t)}?device=${o}`,title:fe(t),loading:"lazy",onLoad:this.loaded})}loaded(t){const o=this.designBook;t.currentTarget.contentWindow?.addEventListener("keydown",p=>{p.key.startsWith("Arrow")||o?.key(p)})}$Define(){super.$Define(),this.classes.add(this,"pd-viewer","pd-illustration")}};h(le,"$Viewer");let U=le;const nn=k(P),we=k(_),$e=k(z),ye=k(q),tn=k(H),an=k(G),rn=k(K),L=k(W),O=k(N),E=k(U);k(nn,Ce)(en);const ge=we,me=$e,V=ye,sn=h(()=>n(y,{children:[e(qe,{}),n($,{children:["[.Public Design](/inexplicable-phenomena/public-design/)",e(he,{children:".Public"}),e(he,{children:"Design"})]}),e(Te,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(Se,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(He,{children:"The designs of the library, one chapter each."})]}),"chapter$a"),on=h(()=>n(y,{children:[e(Ge,{}),e($,{children:"[Table of Contents](/inexplicable-phenomena/public-design/#table-of-contents)"}),n(r,{children:[e(s,{children:e(c,{children:"[Cover](/inexplicable-phenomena/public-design/)"})}),n(a,{children:[e(l,{}),e(m,{children:e(c,{children:"[Synopsis](/inexplicable-phenomena/public-design/#synopsis)"})}),e(m,{children:e(c,{children:"[Contents](/inexplicable-phenomena/public-design/#table-of-contents)"})})]}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[assurances.md](/inexplicable-phenomena/public-design/#table-of-contents)"})}),e(m,{children:e(c,{children:"[unit-tests.ts](/inexplicable-phenomena/public-design/#table-of-contents)"})})]})]}),n(r,{children:[e(s,{children:e(c,{children:"[Chapters](/inexplicable-phenomena/public-design/#books)"})}),e(a,{children:e(c,{children:"[Books](/inexplicable-phenomena/public-design/#books)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#books)"})}),e(m,{children:e(c,{children:"[assurances.md](/inexplicable-phenomena/public-design/#books)"})}),e(m,{children:e(c,{children:"[content.html](/inexplicable-phenomena/public-design/#books)"})}),e(m,{children:e(c,{children:"[design.html](/inexplicable-phenomena/public-design/#books)"})}),e(m,{children:e(c,{children:"[interactives.html](/inexplicable-phenomena/public-design/#books)"})}),e(m,{children:e(c,{children:"[regions.json](/inexplicable-phenomena/public-design/#books)"})})]}),e(a,{children:e(c,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#designs)"})}),e(m,{children:e(c,{children:"[assurances.md](/inexplicable-phenomena/public-design/#designs)"})})]}),e(a,{children:e(c,{children:"[Manuals](/inexplicable-phenomena/public-design/#manuals)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#manuals)"})}),e(m,{children:e(c,{children:"[assurances.md](/inexplicable-phenomena/public-design/#manuals)"})}),e(m,{children:e(c,{children:"[design.html](/inexplicable-phenomena/public-design/#manuals)"})})]}),e(a,{children:e(c,{children:"[Libraries](/inexplicable-phenomena/public-design/#libraries)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[abstraction.txt](/inexplicable-phenomena/public-design/#libraries)"})})]}),e(a,{children:e(c,{children:"[Biographies](/inexplicable-phenomena/public-design/#biographies)"})})]}),n(r,{children:[e(Ke,{}),e(Ye,{children:"[Appendix](/inexplicable-phenomena/public-design/#appendix)"}),e(a,{children:e(c,{children:"[Files](/inexplicable-phenomena/public-design/#files)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[design.ts](/inexplicable-phenomena/public-design/#files)"})}),e(m,{children:e(c,{children:"[model.json](/inexplicable-phenomena/public-design/#files)"})})]}),e(a,{children:e(c,{children:"[Tests](/inexplicable-phenomena/public-design/#tests)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[approved.json](/inexplicable-phenomena/public-design/#tests)"})}),e(m,{children:e(c,{children:"[approved.png](/inexplicable-phenomena/public-design/#tests)"})}),e(m,{children:e(c,{children:"[assurances.md](/inexplicable-phenomena/public-design/#tests)"})}),e(m,{children:e(c,{children:"[view-tests.mjs](/inexplicable-phenomena/public-design/#tests)"})})]}),e(a,{children:e(c,{children:"[Templates](/inexplicable-phenomena/public-design/#templates)"})}),n(a,{children:[e(C,{}),e(m,{children:e(c,{children:"[template.html](/inexplicable-phenomena/public-design/#templates)"})})]})]}),e(f,{identifier:"unit-tests",type:".ts",children:`import { checkFigures } from '../reference/2.3.3-on-abstractions~figures-check.ts';
import { checkContents } from '../reference/2.4.10-on-indexes~contents-check.ts';

checkContents(import.meta.url);
checkFigures(import.meta.url);
`}),e(f,{identifier:"assurances",type:".md",children:`# Assurances of the Contents of the Design Book

**Page.** \`public-design/#designs\`, 1540 by 884.

## Every chapter opens, in the order of the book

1. Click the link to the next chapter, until the last chapter is open. Its link leads to itself.
2. On each chapter, look whether the page can be scrolled sideways.

**Expected.** Each chapter of the book opens once, fits the width of the screen, and the browser reports no error.

**Specification.** Public Reference Manual / On Navigations

**Check.**

\`\`\`js
const opened = [];
const wide = [];
let here = await page.evaluate(() => location.hash);
while (here !== '' && !opened.includes(here)) {
    opened.push(here);
    await find('.pa-open .pd-title');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) wide.push(here);
    const next = await (await find('.pd-navigation a', '▷')).evaluate(link => {
        link.click();
        return link.hash;
    });
    if (next === here) break;
    await page.waitForFunction(place => location.hash !== place, {}, here);
    here = await page.evaluate(() => location.hash);
}
show('chapters', opened.map(place => place.slice(1)).join(' '));
agree('chapters wider than the screen', wide, []);
\`\`\`

[see: Navigation, Book:go, Editor]
`})]}),"chapter$9"),pe=class pe extends De{note(){return e("span",{className:"pd-summary",children:e("span",{className:"pd-summary-words",children:Q.copy(this.text).trim()})})}};h(pe,"$Summary");let J=pe;const d=k(J),dn=h(()=>n(y,{children:[e(Ue,{phrases:"three regions; parallel hierarchy; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin"}),n($,{children:["[Books](/inexplicable-phenomena/public-design/#books)",e(A,{children:"One Design for Every Book"})]}),n(a,{children:[e(l,{}),"On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide."]}),n(a,{children:[e(l,{}),"The Page has a white background, and every illustration has a dark background."]}),n(a,{children:[e(l,{}),"The title, the figure The Three Regions and the first paragraph fit on the first screen, starting at the top of the Page."]}),n(a,{children:[e(l,{}),"In The Three Regions, clicking a region shows the caption of that region."]}),n(a,{children:[e(l,{}),"The frames Desktop, Tablet and Phone show the design of this chapter on that device, the frame Interactives shows the interactives, and a design loads when its frame opens and not before."]}),n(a,{children:[e(l,{}),"On a desktop, a tablet and a phone, clicking a region changes neither the size of The Three Regions nor the length of the page."]}),n(a,{children:[e(l,{}),"In a frame of Design, pointing at the name of a region or a part lights that one in the figure and nothing else, pointing at a name in the figure lights that name in the words, nothing on the page moves, and the figure is as it was once the pointer leaves."]}),n(a,{children:[e(l,{}),"Above a frame of Design, the marks of the frames Desktop, Tablet and Phone have the shape of their device, every other mark is a square, each mark takes the same room, and the mark of the open frame is filled, the whole icon."]}),n(r,{children:[e(ue,{}),e(s,{children:"Design"}),n(r,{children:[e(s,{children:"The Three Regions"}),e(w,{identifier:"regions",type:".json"}),n(a,{children:["Every other chapter of this book is the design of one type of book, and this one is the design of the ",n(i,{children:[e(u,{}),"[Book](/inexplicable-phenomena/public-reference-manual/#on-books)"]})," abstraction that all of those types share, so it applies to every book in the library.",e(d,{children:"This chapter is the design of the Book abstraction that every type of book shares."})]}),n(a,{children:["Every book has the three regions above. You navigate a book with the ",e(i,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"}),". You read the chapter on the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," and look at the illustrations of the chapter in the ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"}),".",e(d,{children:"A book has three regions: the Navigator, the Page and the Illustrator."})]}),n(a,{children:["The table of contents moves from the front of the book to the side, where you find it in the first of three panes, with ",e(i,{children:"[Sections](/inexplicable-phenomena/public-design/#sections)"})," and ",e(i,{children:"[Annotations](/inexplicable-phenomena/public-design/#annotations)"})," beneath it. The Illustrator gives you a second way to navigate, by illustration rather than by name. On a laptop the two frame a single Page, and you are reading a chapter of a book in a library.",e(d,{children:"The table of contents moves to the side as three panes, the Illustrator is a second way to navigate, and on a laptop the two frame a single Page."})]})]}),n(r,{children:[e(s,{children:"Interactives"}),e(O,{identifier:"interactives",children:"Every interactive of the library, with its shape and its colors"}),n(a,{children:["Every mark a person presses in this library is a square, a triangle or a line, drawn at one size, so a reader learns the three shapes once and meets them everywhere. The shapes share the colors of the library. This page shows all of them at once.",e(d,{children:"Every interactive is a square, a triangle or a line at one size."})]})]}),n(r,{children:[e(s,{children:"The Navigator"}),n(r,{children:[e(s,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"}),e(w,{identifier:"regions",type:".json",lit:"Navigator"}),n(a,{children:["In a printed book ",n(i,{children:[e(u,{}),"[the table of contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"]})," is at the front, and finding another chapter means turning back to it. Here it stays at the side, in view from every chapter.",e(d,{children:"The table of contents stays at the side, in view from every chapter."})]})]}),n(r,{children:[e(s,{children:"[Contents](/inexplicable-phenomena/public-design/#contents)"}),e(w,{identifier:"regions",type:".json",lit:"Contents"}),n(a,{children:["Contents is the table of contents itself, still a chapter of the book, and the ",e(i,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," shows it as a tree with the open chapter marked. The tree expands only the part that contains the current chapter.",e(d,{children:"Contents is the table of contents of the book, shown at the side as a tree."})]})]}),n(r,{children:[e(s,{children:"[Sections](/inexplicable-phenomena/public-design/#sections)"}),e(w,{identifier:"regions",type:".json",lit:"Sections"}),n(a,{children:[n(i,{children:[e(u,{}),"[Sections](/inexplicable-phenomena/public-reference-manual/#on-section-catalogues)"]})," lists the sections of the open chapter, in two levels, directly below ",e(i,{children:"[Contents](/inexplicable-phenomena/public-design/#contents)"}),". A long chapter needs contents of its own, so the second pane gives the chapter what the first gives the book. At its end, under the name resources, you open the files that the chapter itself is made of.",e(d,{children:"Sections lists the sections of the open chapter, as Contents lists the chapters of the book."})]})]}),n(r,{children:[e(s,{children:"[Annotations](/inexplicable-phenomena/public-design/#annotations)"}),e(w,{identifier:"regions",type:".json",lit:"Annotations"}),n(a,{children:["You mark the pages of a printed book and write in its margins, and you find those marks again only by leafing through it. ",n(i,{children:[e(u,{}),"[Annotations](/inexplicable-phenomena/public-reference-manual/#on-annotation-catalogues)"]})," lists the marks you leave here: the notes, the highlights and the bookmarks of the book, each one a place to return to.",e(d,{children:"Annotations lists the notes, the highlights and the bookmarks of the book as places to return to."})]})]})]}),n(r,{children:[e(s,{children:"The Page"}),n(r,{children:[e(s,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),e(w,{identifier:"regions",type:".json",lit:"Page"}),n(a,{children:["Only the Page represents the page of a book, because ",n(i,{children:[e(u,{}),"[a chapter](/inexplicable-phenomena/public-reference-manual/#on-chapters)"]})," is written on pages. It shows one chapter at a time, and on a laptop its text keeps one width, as the text of a printed page does.",e(d,{children:"Only the Page represents the page of a book, because a chapter is written on pages."})]})]}),n(r,{children:[e(s,{children:"Figure"}),e(w,{identifier:"regions",type:".json",lit:"Figure"}),n(a,{children:["A figure stands in the text, next to the paragraphs about it, as it does in a printed book. The ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," shows the same illustration beside the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),", so it is still in view after you scroll past the figure.",e(d,{children:"A figure stands in the text next to the paragraphs about it, and the Illustrator shows the same illustration beside the Page."})]})]}),n(r,{children:[e(s,{children:"Margin"}),e(w,{identifier:"regions",type:".json",lit:"Margin"}),n(a,{children:["A note goes in the ",n(i,{children:[e(u,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]}),", beside the writing it is about, and the author's notes stand there alongside yours. The place is what makes it a note on that writing rather than an entry in a list.",e(d,{children:"A note goes in the Margin, beside the writing it is about."})]})]})]}),n(r,{children:[e(s,{children:"The Illustrator"}),n(r,{children:[e(s,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"}),e(w,{identifier:"regions",type:".json",lit:"Illustrator"}),n(a,{children:["The Illustrator shows the illustrations of a chapter, in the sense in which a speaker illustrates a point. It is one of three regions and the layout is built around it, rather than fitted around a layout that was finished without it. Scrolling the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," does not scroll the Illustrator.",e(d,{children:"The Illustrator is one of three regions, with the layout built around it, and it does not follow the Page."})]})]}),n(r,{children:[e(s,{children:"Tabs"}),e(w,{identifier:"regions",type:".json",lit:"Tabs"}),n(a,{children:["The tabs are the two sides a book is designed on, the interface and the code that makes it, and both are on this page. A tab changes the ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," alone, so the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," stays where it is.",e(d,{children:"The tabs are the two sides a book is designed on, and a tab changes the Illustrator alone."})]})]}),n(r,{children:[e(s,{children:"Illustrations"}),e(w,{identifier:"regions",type:".json",lit:"Illustrations"}),n(a,{children:["Under the design tab the illustrations are the chapter on each device, in one column: a desktop, a tablet, a phone and then any other design. Under the abstraction tab they are ",n(i,{children:[e(u,{}),"[the abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," of the chapter, and clicking one scrolls the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," to its figure, so the illustrations are a table of contents of their own.",e(d,{children:"The illustrations are a table of contents of their own, the designs under one tab and the abstractions under the other."})]})]}),n(r,{children:[e(s,{children:"Over the Page"}),e(w,{identifier:"regions",type:".json",lit:"Illustrator",slid:!0}),n(a,{children:["Clicking the ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," slides it over the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),", and clicking it again slides it back. An illustration that needs the room takes the whole width, and the chapter is where you left it when the Illustrator slides back.",e(d,{children:"The Illustrator slides over the Page for an illustration that needs the room."})]})]})]}),n(r,{children:[e(s,{children:"The Devices"}),n(r,{children:[e(rn,{}),e(s,{children:"Desktop"}),e(O,{identifier:"design",device:"desktop",children:"The page at the width of a desktop"}),n(a,{children:["The text of the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"})," keeps one measure, 656 pixels, with a margin of 56 on either side where a note stands. The ",e(i,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," takes 240 at the left and the ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," 496 at the right, so the two frame the column you read without narrowing it.",e(d,{children:"The text of the Page keeps one measure, and the Navigator and the Illustrator frame it without narrowing it."})]})]}),n(r,{children:[e(an,{}),e(s,{children:"Tablet"}),e(O,{identifier:"design",device:"tablet",children:"The page at the width of a tablet"}),n(a,{children:["The screen is too narrow for three columns, so the ",e(i,{children:"[Illustrator](/inexplicable-phenomena/public-design/#illustrator)"})," goes below the ",e(i,{children:"[Page](/inexplicable-phenomena/public-design/#page)"}),". Finding a chapter by name stays beside the text and looking at an illustration moves under it, because reading is continuous and looking is occasional.",e(d,{children:"The Illustrator goes below the Page, and finding a chapter by name stays beside the text."})]})]}),n(r,{children:[e(tn,{}),e(s,{children:"Phone"}),e(O,{identifier:"design",device:"phone",children:"The page at the width of a phone"}),n(a,{children:["A phone has no room to frame anything, so the ",e(i,{children:"[Navigator](/inexplicable-phenomena/public-design/#navigator)"})," is not shown and the contents become a page of their own, which you reach from the square between the previous and next links. You scroll a chapter, and every frame is down the page, each with its heading, its figure and its words.",e(d,{children:"A phone has no Navigator, the contents are a page of their own, and a chapter is scrolled."})]})]})]})]}),n(r,{children:[e(ue,{}),e(s,{children:"Abstraction"}),n(r,{children:[e(s,{children:"Regions"}),n(g,{name:"Regions",children:[e(I,{}),"The three regions of a Book"]}),n(a,{children:[e(l,{}),"The rendered view is approved as it is, and a change to the names or the structure of the code must not change it."]}),n(a,{children:[e(l,{}),"The icons are approved as they are: every icon has the same size and a line one pixel wide, and no arrow is filled."]}),n(a,{children:[e(l,{}),"When a bookmark is set, its fill and its outline are Tiffany Blue."]}),n(a,{children:[e(l,{}),"The fold is the only icon in the corner of its figure, and it lines up with the bookmark. A folded figure is a band as wide as the figure, the fold does not move when the figure folds, and the band shows only text that the figure already had."]}),n(a,{children:[e(l,{}),"When an interactive is on, its whole icon changes color: one part is filled with the color of the interactive, and the rest is filled with the same color, partly transparent."]}),n(a,{children:[e(l,{}),"Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator shows its figure without scrolling the Page."]}),n(a,{children:["The library is ",n(i,{children:[e(u,{}),"[dedicated to Douglas Hofstadter](/inexplicable-phenomena/public-identity/#my-dedication)"]}),". Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.",e(d,{children:"The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized."})]}),n(a,{children:["No region is a class. The layout comes from a type on the Book: ",n(i,{children:[e(b,{}),"[Editor](/inexplicable-phenomena/public-reference-manual/#on-editors)"]})," is a Format on a Book, and its grid has one column for each region. The classes are in what a column holds. The ",n(i,{children:[e(u,{}),"[Content Catalogue](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"]})," is a Format on the table of contents, the Section Catalogue and the Annotation Catalogue are each a Paragraph, and the ",n(i,{children:[e(b,{}),"[Illustrator](/inexplicable-phenomena/public-reference-manual/#on-listings)"]})," is the Paragraph in the third column, named for the region it fills. A page is no class at all: it is a Chapter that Paginated marks.",e(d,{children:"No region is a class: the Editor's grid gives one column to each region, and the classes are in what a column holds."})]})]}),n(r,{children:[e(s,{children:"The Book"}),n(a,{children:[e(l,{}),"Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents."]}),n(r,{children:[e(s,{children:"[Book](/inexplicable-phenomena/public-design/#book)"}),n(g,{name:"Book",children:[e(I,{}),"The composition of a Book, the types it requires and the position of its Appendix"]}),n(a,{children:["A Book is a composition of ",n(i,{children:[e(b,{}),"[Chapters](/inexplicable-phenomena/public-reference-manual/#on-chapters)"]}),", in the same way that a Library is a composition of Books. A Chapter can have a type, and every type can be extended. Every Book requires three types of Chapter: a ",n(i,{children:[e(b,{}),"[Cover](/inexplicable-phenomena/public-reference-manual/#on-covers)"]}),", a ",n(i,{children:[e(b,{}),"[Synopsis](/inexplicable-phenomena/public-reference-manual/#on-synopses)"]})," and a ",n(i,{children:[e(b,{}),"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"]}),". A Book that lacks one of the three is visibly incomplete. Code that only one book uses is in the ",n(i,{children:[e(b,{}),"[Appendix](/inexplicable-phenomena/public-design/#appendix)"]})," of that book.",e(d,{children:"A Book is a composition of Chapters of various types, and every Book requires a Cover, a Synopsis and a Table of Contents."})]})]}),n(r,{children:[e(s,{children:"Manual"}),e(g,{name:"Manual",children:"The Reference Manual, a subclass of Book"}),n(a,{children:["A ",n(i,{children:[e(b,{}),"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"]})," is a ",n(i,{children:[e(b,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]})," whose Chapters are grouped into Parts. The library ",n(i,{children:[e(u,{}),"[subclasses Book once, at the base](/inexplicable-phenomena/public/#subclass-once-at-the-base)"]}),", and a textbook, a project or a blog ",n(i,{children:[e(u,{}),"[adds one subclass of Book and one subclass of Chapter](/inexplicable-phenomena/public/#three-subjects-worked)"]}),". The design book is designed in ",e(i,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"}),", and ",e(i,{children:"[Libraries](/inexplicable-phenomena/public-design/#libraries)"})," and ",e(i,{children:"[Biographies](/inexplicable-phenomena/public-design/#biographies)"})," use Book without a subclass. The next section describes the Chapter.",e(d,{children:"The library subclasses Book once, and every type of book extends that subclass."})]})]})]}),n(r,{children:[e(s,{children:"The Chapter"}),n(r,{children:[e(s,{children:"[Writing](/inexplicable-phenomena/public-design/#writing)"}),n(g,{name:"Writing",children:[e(I,{}),"The classes of Writing, each composed of the next"]}),n(a,{children:["Every class in this hierarchy extends Writing, and each class is composed of the next: a ",n(i,{children:[e(b,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]})," of Chapters, a ",n(i,{children:[e(b,{}),"[Chapter](/inexplicable-phenomena/public-design/#chapter)"]})," of Sections, a Section of Paragraphs, and so on down to the Letter. A feature that differs between books is an Annotation on a Writing, and it never becomes another class of Writing.",e(d,{children:"Book, Chapter, Section and the classes below them extend Writing, and each is composed of the next. A feature that differs between books is an Annotation on a Writing."})]})]}),n(r,{children:[e(s,{children:"[Chapter](/inexplicable-phenomena/public-design/#chapter)"}),e(g,{name:"Chapter",children:"A Chapter, its Title, and the types on it"}),n(a,{children:["A Chapter has one Title and is composed of Sections, Paragraphs and Figures. Its types are annotations on it: a ",n(i,{children:[e(b,{}),"[Cover](/inexplicable-phenomena/public-design/#cover)"]}),", a Synopsis and a Table of Contents, each ",n(i,{children:[e(u,{}),"[a type on one Chapter](/inexplicable-phenomena/public-reference-manual/#a-type-on-one-chapter)"]}),", then a ",n(i,{children:[e(b,{}),"[Part](/inexplicable-phenomena/public-reference-manual/#on-parts)"]}),", an Append, a Part Cover and ",n(i,{children:[e(b,{}),"[Navigated](/inexplicable-phenomena/public-reference-manual/#on-navigations)"]}),".",e(d,{children:"A chapter has one title and is composed of sections, paragraphs and figures. A cover or a synopsis is a type on a chapter."})]}),n(a,{children:["If each type were a subclass of Chapter, every library that subclasses Chapter would have to subclass each type again. That duplication is a parallel hierarchy. Because a type is an ",e(i,{children:"[Annotation](/inexplicable-phenomena/public-design/#annotation)"}),", the library ",n(i,{children:[e(u,{}),"[subclasses Chapter once](/inexplicable-phenomena/public/#subclassing-and-composition)"]}),", and every type applies to the subclass without further code.",e(d,{children:"Because a type is an Annotation on a Chapter, a library subclasses Chapter once and every type applies to the subclass."})]})]}),n(r,{children:[e(s,{children:"[Cover](/inexplicable-phenomena/public-design/#cover)"}),e(g,{name:"Cover",children:"The Cover type, and the Front that the Book renders for it"}),n(a,{children:["The layout of a Book reads the types on each ",e(i,{children:"[Writing](/inexplicable-phenomena/public-design/#writing)"})," and renders the Writing according to them: ",n(i,{children:[e(u,{}),"[the layout reads types](/inexplicable-phenomena/public/#the-layout-reads-types)"]}),". A type can wrap its Writing and add a mark or a note to it, but a type cannot replace what its Writing renders. For that reason the Book, and not the Cover type, renders a Front ",n(i,{children:[e(u,{}),"[in place of what the cover renders](/inexplicable-phenomena/public-reference-manual/#in-place-of-what-the-cover-renders)"]}),".",e(d,{children:"The layout of a Book reads the types on each Writing. A type cannot replace what its Writing renders, so the Book renders the Front of a Cover."})]})]})]}),n(r,{children:[e(s,{children:"[Annotation](/inexplicable-phenomena/public-design/#annotation)"}),n(g,{name:"Annotation",children:[e(I,{}),"The Annotation classes, grouped by function"]}),n(a,{children:["An Annotation is a type on a Writing. It adds one property to the Writing, and the class of the Annotation is named for that property. A Format wraps its Writing in a layer and styles it; ",n(i,{children:[e(b,{}),"[Theme](/inexplicable-phenomena/public-design/#theme)"]})," and ",n(i,{children:[e(b,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]})," are Formats. A Note contains the text that a person wrote about its Writing. A Subtitle or a Summary has its own line of text and renders it. Note is planned as the base class of Thought, Subtitle, Tagline and Summary.",e(d,{children:"An Annotation adds one property to a Writing and is named for that property. A Format styles its Writing, and a Note contains the text that a person wrote about its Writing."})]}),n(a,{children:["An Annotation has four capabilities: it can validate its Writing at bind time, modify the Writing on each render, undo its previous modification, and ",n(i,{children:[e(u,{}),"[render through a layer or a note](/inexplicable-phenomena/public/#a-type-draws-through-a-layer-or-its-note)"]}),". It cannot render in place of its Writing.",e(d,{children:"An Annotation has four capabilities: it can validate its Writing at bind time, modify it on each render, undo its previous modification, and render through a layer or a note."})]})]}),n(r,{children:[e(s,{children:"The Content Catalogue"}),n(a,{children:[e(l,{}),"In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey."]}),n(r,{children:[e(s,{children:"[Content Catalogue](/inexplicable-phenomena/public-design/#content-catalogue)"}),n(g,{name:"Content Catalogue",children:[e(I,{}),"The structure of the Content Catalogue"]}),n(a,{children:["The table of contents is a Chapter, and the ",n(i,{children:[e(b,{}),"[Content Catalogue](/inexplicable-phenomena/public-reference-manual/#on-content-catalogues)"]})," is a Format on it, so the tree is that chapter and the library keeps no second list.",e(d,{children:"A Format on the table of contents renders it as a tree, so the library keeps no second list of chapters."})]})]}),n(r,{children:[e(s,{children:"Catalogues"}),n(g,{name:"Catalogues",children:[e(I,{}),"The parts of the Content Catalogue, and the Navigator planned for its region"]}),n(a,{children:["The Section Catalogue and the Annotation Catalogue are Paragraphs and not Formats, because neither restyles a writing that the book already has.",e(d,{children:"Neither the Section Catalogue nor the Annotation Catalogue restyles an existing writing, so both are Paragraphs."})]}),e(Ve,{}),n(a,{children:["The look of the Navigator is an Option on the Book. There are five looks, and a Book has ",n(i,{children:[e(u,{}),"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"]}),". A subject adds one by extending Navigator Look, with a rule in its Editor.",e(d,{children:"The look of the Navigator is an Option on the Book, and a Book has one of five at a time."})]})]})]}),n(r,{children:[e(s,{children:"The Listing"}),n(a,{children:[e(l,{}),"The Illustrator shows the devices in one column, in the order desktop, tablet, phone and then any other design, each centered below the previous one."]}),n(a,{children:[e(l,{}),"Each device shows the page on a white background, without the panel of the design page."]}),n(a,{children:[e(l,{}),"Clicking a section of Books, or the name of the other Presentation, changes neither the tab of the Illustrator, nor its scroll, nor a mark in it."]}),n(a,{children:[e(l,{}),"In interactives.html, the pixel grid under each icon keeps its size when other elements are made smaller."]}),n(a,{children:[e(l,{}),"In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red."]}),n(a,{children:[e(l,{}),"In interactives.html, every icon keeps its shape."]}),n(a,{children:[e(l,{}),"In design.html, the page is centered in its device on a dark background, and the panel is beside the device and never covers it."]}),n(a,{children:[e(l,{}),"In design.html, clicking a link leaves the design in its device with its features working, and a link to a place outside the chapter opens in a new tab."]}),n(a,{children:[e(l,{}),"Clicking a class in a Figure in the Page changes nothing in the Illustrator, where a class is a link."]}),n(r,{children:[e(s,{children:"Listing"}),n(g,{name:"Listing",children:[e(I,{}),"The Illustrator and the types of illustration"]}),n(a,{children:["A ",n(i,{children:[e(b,{}),"[Listing](/inexplicable-phenomena/public-reference-manual/#on-listings)"]})," shows a file that its chapter appends. An ",n(i,{children:[e(b,{}),"[Abstraction](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," shows a diagram of text characters, a Viewer shows the design of a page, and an ",n(i,{children:[e(b,{}),"[Object Model](/inexplicable-phenomena/public-reference-manual/#on-object-models)"]})," shows the classes of a codebase, and each one extends the Listing. A new type of book adds a type of illustration by extending it.",e(d,{children:"A Listing shows a file that its chapter appends, and every type of illustration extends it."})]})]}),n(r,{children:[e(s,{children:"Files and Switches"}),n(g,{name:"Files and Switches",children:[e(I,{}),"The File Tabs of the Illustrator and the Switch that sets an Option on its Book"]}),n(a,{children:["A figure in the text and the illustration beside it are two writings of one file the chapter appends, so neither can fall out of step with the other. Clicking an illustration in the Illustrator scrolls the Page to its figure.",e(d,{children:"A figure and the illustration beside it are two writings of one file, and clicking the illustration scrolls the Page to its figure."})]})]})]}),n(r,{children:[e(s,{children:"Test"}),n(a,{children:[e(l,{}),"In a Figure in the Page, clicking a class shows the diagram of that class in place of the Abstraction, and changes neither the place of the Figure nor the length of the page."]}),n(a,{children:[e(l,{}),"The head of a Figure has the name of each class that a person has clicked, and clicking an earlier name shows that class again, clicking the name of the Figure shows the Abstraction again, and Escape shows the class before."]}),n(a,{children:[e(l,{}),"A person who leaves a slide and returns to it finds its Figure showing the Abstraction."]}),e(g,{name:"Test",children:"The test, applied to the types and classes of this chapter"}),n(a,{children:["Every abstraction in this chapter is checked with ",n(i,{children:[e(u,{}),"[the same test](/inexplicable-phenomena/public/#the-test)"]}),": three questions, asked in order, and the first yes decides. Can the abstraction be on more than one class of Writing? Can a Writing be it and another abstraction of the same rank at the same time? Is it added after the Writing is created? If an answer is yes, the abstraction is a type. An abstraction becomes a class only when it needs a capability that only a class provides.",e(d,{children:"Every abstraction is checked with the same three questions in the same order. An abstraction becomes a class only when it needs a capability that only a class provides."})]}),n(a,{children:["The Diagram is a class. A Figure renders its whole file, and a Diagram renders one abstraction from that file. A type could wrap or mark that output, but a type can ",n(i,{children:[e(u,{}),"[never render](/inexplicable-phenomena/public/#a-type-cannot-change-what-its-writing-writes)"]})," it. The subclass relation also holds: a Diagram is a Figure.",e(d,{children:"A Diagram is a class: it renders one abstraction from the file of a Figure, which a type cannot do, and a Diagram is a Figure."})]})]}),n(r,{children:[e(s,{children:"[Theme](/inexplicable-phenomena/public-design/#theme)"}),e(g,{name:"Theme",children:"The Theme class, its subclasses and the planned Chapter Theme"}),n(a,{children:["A Theme sets one background color, one text color and one typeface, and a Book can change only the accent colors. Every color is named for a real object: a 9B pencil, Hofstadter's black, Tiffany's blue. A Theme is ",n(i,{children:[e(u,{}),"[registered once](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"]})," on a type of book, and every style rule ",n(i,{children:[e(u,{}),"[reads its values from the Theme that provides them](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"]}),".",e(d,{children:"A Theme sets one background color, one text color and one typeface. A Book can change only the accent colors, and every color is named for a real object."})]}),n(a,{children:["The library has one Theme and no separate light and dark modes. The one Theme combines them: the Page has the white background of a blank page, and an illustration has the dark background of a code editor.",e(d,{children:"One Theme combines what are usually the light and dark modes of a theme."})]})]}),n(r,{children:[e(s,{children:"Kept"}),n(a,{children:[e(l,{}),"The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves."]}),e(g,{name:"Kept",children:"The state that survives a refresh"}),n(a,{children:["The library stores four kinds of state between visits: the last open chapter of each book, the path that a person took through the library, the options that are on, and the notes that a person wrote. It models the state and not the person, and it already has a name for each kind: a bookmark, a journey, an option and a note.",e(d,{children:"The library stores four kinds of state between visits: a bookmark, a journey, the options that are on, and notes."})]}),n(a,{children:["Kept is the type planned for all four. With Kept on a ",n(i,{children:[e(b,{}),"[Book](/inexplicable-phenomena/public-design/#book)"]}),", the bookmark of the Book survives a refresh, and with Kept on a Note, the Note survives. Kept needs no new mechanism: ",n(i,{children:[e(u,{}),"[the fields of an atom survive a refresh](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"]})," already, and each of the four is ",n(i,{children:[e(u,{}),"[a value that an atom can store](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"]}),".",e(d,{children:"Kept is the type planned for this state. With Kept on it, a Book, a Note or an Option survives a refresh."})]})]}),n(r,{children:[e(s,{children:"The Names"}),n(r,{children:[e(s,{children:"Names"}),e(g,{name:"Names",children:"Original names and their replacements"}),n(a,{children:["An abstraction is named for what it is, with a word in common use. Most of the first names in this design described the screen instead. A viewer was renamed the Illustrator and a sidebar the ",n(i,{children:[e(b,{}),"[Content Catalogue](/inexplicable-phenomena/public-design/#content-catalogue)"]}),". The name reader was replaced by Kept, the type planned for the state that a person adds.",e(d,{children:"An abstraction is named for what it is, with a word in common use. Most of the first names described the screen and were replaced."})]}),n(a,{children:["The names in the illustrations are checked against the code. A utility of the ",n(i,{children:[e(u,{}),"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-object-models)"]})," captures every class from the code. An illustration then sets a planned name in italics and a name that the code does not contain in plain text, which shows the parts of a design that still need a name.",e(d,{children:"The names in the illustrations are checked against the code. A planned name is in italics, and a name that the code does not contain is in plain text."})]})]}),n(r,{children:[e(s,{children:"Names to Come"}),e(g,{name:"Names to Come",children:"Names that still need a replacement"}),n(a,{children:["A few names are still wrong, for one of two reasons. Some describe the screen: an editor, a viewer, a tab, a page, where a word from the language of books would explain itself. The others are accurate words used for the wrong abstraction: a book has parts and sections, not the branches and leaves of a tree. Each of these names will be replaced by a term the library already uses.",e(d,{children:"Some names describe the screen, and some are accurate words used for the wrong abstraction. Each will be replaced by a term the library already uses."})]})]})]})]}),e(E,{}),e(Z,{}),e(f,{identifier:"design",type:".html",children:"/inexplicable-phenomena/design/1.1-books~design.html"}),n(f,{identifier:"content",type:".html",children:[e(Je,{}),"/inexplicable-phenomena/design/1.1-books~content.html"]}),e(f,{identifier:"interactives",type:".html",children:"/inexplicable-phenomena/design/1.1-books~interactives.html"}),e(f,{identifier:"regions",type:".json",children:`{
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
`}),e(f,{identifier:"abstraction",type:".txt",children:`[ Regions ]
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
`}),e(f,{identifier:"assurances",type:".md",children:`# Assurances of Books

**Page.** \`public-design/#books\`, 1540 by 884.

## The cover opens the first chapter

**Page.** \`public-design/\`, 1540 by 884, 820 by 1180, touch, and 390 by 844, touch.

1. Open the cover of the design book, and click it.

**Expected.** Books, the first chapter, opens at its title, and the address ends in \`#books\`.

**Specification.** Public Design / Books / The Book

**Check.**

\`\`\`js
await (await find('.pd-front a')).click();
await find('.pa-open .pd-title', 'Books');
await settled();
agree('the address', await page.evaluate(() => location.hash), '#books');
agree('how far the page is scrolled', await page.evaluate(() => scrollY), 0);
\`\`\`

[see: Front:$start, Book:start]

## A chapter is whole on every screen

**Page.** \`public-design/#books\`, 1540 by 884, 820 by 1180, touch, 600 by 864, and 390 by 844, touch.

1. Open Books, and scroll to the end of the chapter.
2. Click the name \`Abstraction\` beside the title, where there is one, and scroll again.

3. Do the same with larger letters: in the settings of the browser, make the font 20 pixels.

**Expected.** Nothing scrolls sideways, every square of a margin is inside the window, and no figure is cut off in its frame, with either size of letters.

**Specification.** Public Reference Manual / On Editors

**Check.**

\`\`\`js
for (const [name, letters] of [['Design', ''], ['Abstraction', ''], ['Abstraction', '20px'], ['Design', '20px']]) {
    await page.evaluate(letters => { document.documentElement.style.fontSize = letters; }, letters);
    await page.$$eval('.pa-open .pd-presentations a', (links, name) => links.find(link => link.checkVisibility() && link.textContent === name)?.click(), name);
    await settled();
    agree(\`figures of \${name} that are cut off \${letters}\`, await page.$$eval('.pa-open .pa-slide', slides => slides.filter(slide => slide.getClientRects().length > 0).filter(slide => {
        const [figure, caption, plate, art] = ['.pd-figure', '.pd-caption', '.pd-diagram > .pd-plate', '.pd-art'].map(part => slide.querySelector(part));
        const range = new Range();
        if (art !== null) range.selectNodeContents(art);
        const top = caption.getBoundingClientRect().top;
        return caption.getBoundingClientRect().bottom > figure.getBoundingClientRect().bottom || art !== null && (range.getBoundingClientRect().bottom > top || art.scrollWidth > art.clientWidth || plate.scrollWidth > plate.clientWidth);
    }).map(slide => slide.querySelector('.pd-heading').id)), []);
}
await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
await settled();
agree('the page scrolls sideways', await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
agree('squares outside the window', await page.$$eval('.pa-open .pd-interactives', all => all.filter(list => list.getBoundingClientRect().right > innerWidth).length), 0);
\`\`\`

[see: Diagram:write, Theme:depth, Editor:padding-inline]

## A narrow screen has every slide down the page

**Page.** \`public-design/#books\`, 600 by 864, and 390 by 844, touch.

1. Open Books on a phone, or in a narrow window.

**Expected.** There is no Navigator, and every slide of both Presentations is on the page, one under another, each with its heading.

**Specification.** Public Design / Books / Phone

**Check.**

\`\`\`js
const shown = selector => page.$$eval(selector, all => [all.length, all.filter(each => each.checkVisibility({ visibilityProperty: true })).length]);
const [slides, seen] = await shown('.pa-open .pa-slide');
agree('slides that are shown', seen, slides);
agree('the Navigator, the names and the bars', (await shown('nav.pd-container, .pa-open .pd-presentations, .pa-open .pd-presentation-bar'))[1], 0);
await photograph();
\`\`\`

[see: Editor:narrowWidth, Presentation:shown]

## A tablet has the Illustrator under the chapter

**Page.** \`public-design/#books\`, 820 by 1180, touch.

1. Open Books on a tablet, and scroll to the end of the chapter.
2. Put a finger on the Navigator or on the Illustrator, and scroll past its end.

**Expected.** The Navigator is at the left of the chapter and the Illustrator is under it. At the end of a pane the page goes on scrolling, as it does in every other application of the tablet.

**Specification.** Public Design / Books / Tablet

**Check.**

\`\`\`js
const panes = await page.evaluate(() => {
    const box = selector => document.querySelector(selector).getBoundingClientRect();
    const ends = [...document.querySelector('.pa-page.pa-open').children].map(child => child.getBoundingClientRect().bottom);
    return { navigator: box('nav.pd-container').width <= 200, under: box('.pd-illustrator').top >= Math.max(...ends) - 1 };
});
agree('the Navigator is narrow and the Illustrator is under the chapter', panes, { navigator: true, under: true });
agree('panes that keep the scroll', await page.$$eval('nav.pd-container, .pd-illustrator .pa-shown :is(.pd-pane, .pd-plates, .pd-previews)', all => all.filter(pane => getComputedStyle(pane).overscrollBehaviorY !== 'auto').length), 0);
\`\`\`

[see: Editor:mediumWidth, Editor:overscroll-behavior]

## The wheel over a pane does not move the page

**Page.** \`public-design/#books\`, 1540 by 620.

1. Put the pointer on the Navigator and turn the wheel past the end of its list. Do the same on the Illustrator.
2. Put the pointer on the chapter and turn the wheel.

**Expected.** The page moves only for the wheel over the chapter.

**Specification.** Public Reference Manual / On Editors

**Check.**

\`\`\`js
const moved = {};
for (const pane of ['nav.pd-container', '.pd-illustrator', '.pa-open .pd-figure']) {
    await (await find(pane)).hover();
    for (let turn = 0; turn < 5; turn += 1) await page.mouse.wheel({ deltaY: 900 });
    await settled();
    moved[pane] = await page.evaluate(() => scrollY > 0);
}
agree('what moves the page', moved, { 'nav.pd-container': false, '.pd-illustrator': false, '.pa-open .pd-figure': true });
\`\`\`

[see: Editor:overscroll-behavior]

## The page keeps its size while a person clicks

1. Click some marks in the head of the figure, one after another, and then the name \`Abstraction\` and some of its marks.
2. Click a class in a figure.
3. Return to the first slide, and click the name of each region.

**Expected.** The figure starts at the same place and the page has the same length after every click.

**Specification.** Public Reference Manual / On Presentations

**Check.**

\`\`\`js
const size = () => page.evaluate(() => {
    const figure = [...document.querySelectorAll('.pa-open .pd-figure')].find(each => each.checkVisibility({ visibilityProperty: true }));
    return \`figure at \${Math.round(figure.getBoundingClientRect().top)}, page of \${document.documentElement.scrollHeight}\`;
});
const clickAll = async selector => {
    const seen = new Set([await size()]);
    for (let at = 1; at <= (await page.$$eval(selector, all => all.filter(each => each.checkVisibility({ visibilityProperty: true })).length)); at += 1) {
        await (await find(selector, at)).evaluate(each => each.click());
        await settled();
        seen.add(await size());
    }
    return [...seen];
};
const turnTo = async (name, mark) => {
    await (await find('.pa-open .pd-presentations a', name)).click();
    await settled();
    await (await find('.pa-shown > .pd-presentation-bar .pd-mark > a', mark)).evaluate(each => each.click());
    await settled();
    return size();
};
const heights = () => page.$$eval('.pa-open .pa-slide', slides => new Set(slides.filter(slide => slide.getClientRects().length > 0).map(slide => Math.round(slide.querySelector('.pd-figure').getBoundingClientRect().height))).size);
const first = await size();
agree('heights of the figures of Design', await heights(), 1);
agree('another slide of Design', await turnTo('Design', 4), first);
const other = await turnTo('Abstraction', 5);
agree('heights of the figures of Abstraction', await heights(), 1);
agree('another slide of Abstraction', await turnTo('Abstraction', 2), other);
const before = await size();
await (await find('.pa-open .pd-diagram .pd-art .pd-n', 'Chapter')).click();
await find('.pa-open .pd-diagram .pd-head', 'Book › Chapter');
await settled();
agree('the size after a click on a class', await size(), before);
await turnTo('Design', 1);
agree('sizes of the regions', (await clickAll('.pa-open .pd-wireframe .pd-region-name[role="button"]')).length, 1);
\`\`\`

[see: Presentation:turnTo, Theme:depth, Wireframe:press, CodeAbstraction:press]

## A link to a figure opens its slide

**Page.** \`public-design/#books--book\`, 1540 by 884.

1. Open the address \`public-design/#books--book\`.

**Expected.** The figure Book is whole on the screen, and the address then ends in \`#books\`.

**Specification.** Public Reference Manual / On Books

**Check.**

\`\`\`js
await find('.pa-open .pd-diagram .pd-head', '[ Book ]');
await settled();
agree('the figure is whole on the screen', await (await find('.pa-open .pd-diagram')).evaluate(figure => figure.getBoundingClientRect().top >= 0 && figure.getBoundingClientRect().bottom <= innerHeight), true);
agree('the address', await page.evaluate(() => location.hash), '#books');
\`\`\`

[see: Book:chapterAt, Book:openAt]

## Words that a person drags over are highlighted

1. Drag over some words of a paragraph.
2. Click in the margin beside them, and then on the words.

**Expected.** The words are highlighted, and the page does not move. A click in the margin changes nothing, and a click on the words removes the highlight.

**Specification.** Public Reference Manual / On Interactions

**Check.**

\`\`\`js
const { left, top } = await (await find('.pa-open .pd-paragraph.pa-margin', 2)).evaluate(element => element.getBoundingClientRect().toJSON());
const highlights = async () => { await settled(); return page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0); };
await page.mouse.move(left + 2, top + 12);
await page.mouse.down();
await page.mouse.move(left + 150, top + 12, { steps: 6 });
await page.mouse.up();
agree('highlights after the drag', await highlights(), 1);
await page.mouse.click(left - 20, top + 12);
agree('highlights after a click in the margin', await highlights(), 1);
await page.mouse.click(left + 20, top + 12);
agree('highlights after a click on the words', await highlights(), 0);
agree('how far the page is scrolled', await page.evaluate(() => scrollY), 0);
\`\`\`

[see: Book:select, Book:within]

## A note near the foot of the window comes into view

**Page.** \`public-design/#books\`, 1540 by 690.

1. Open a note on the paragraph at the foot of the window, and write seven lines.

**Expected.** The page moves until the note is whole on the screen, and the note stays whole as it grows.

**Specification.** Public Reference Manual / On Margins

**Check.**

\`\`\`js
const low = await find('.pa-open .pd-paragraph.pa-margin');
await page.setViewport({ width: 1540, height: Math.round(await low.evaluate(element => element.getBoundingClientRect().bottom)) + 14 });
await low.hover();
await (await find('.pa-open .pd-paragraph.pa-margin .pd-canonical-interactive')).click();
const room = async () => { await settled(); return (await find('textarea.pd-note')).evaluate(note => innerHeight - note.getBoundingClientRect().bottom); };
agree('the note is whole when it opens', await room() >= 0, true);
for (let line = 1; line <= 7; line += 1) {
    await page.keyboard.type(\`line \${line}\`);
    await page.keyboard.press('Enter');
}
agree('the note is whole when it has grown', await room() >= 0, true);
\`\`\`

[see: Margin:change, Margin:room]

## Many annotations stay inside a low window

**Page.** \`public-design/#books\`, 1540 by 600.

1. Make the window narrow, which shows every figure, and bookmark them all. Make the window wide again.
2. Turn the wheel over the annotations, and then scroll the page to its end.

**Expected.** The Navigator is inside the window at the beginning and at the end of the chapter, with the annotations under the sections. The wheel scrolls the annotations and not the page.

**Specification.** Public Reference Manual / On Annotation Catalogues

**Check.**

\`\`\`js
await page.setViewport({ width: 600, height: 600 });
await settled();
await page.$$eval('.pa-open .pd-figure .pd-bookmark-interactive', all => all.forEach(bookmark => bookmark.click()));
await page.setViewport({ width: 1540, height: 600 });
await settled();
await (await find('.pd-annotation-catalogue')).hover();
await page.mouse.wheel({ deltaY: 200 });
await settled();
const standing = () => page.evaluate(() => {
    const [navigator, annotations, sections] = ['nav.pd-container', '.pd-annotation-catalogue', '.pd-section-catalogue > .pd-catalogue-head'].map(part => document.querySelector(part).getBoundingClientRect());
    return { inside: navigator.top >= 0 && navigator.bottom <= innerHeight + 1 && annotations.bottom <= navigator.bottom + 1, under: annotations.top > sections.bottom };
});
agree('at the beginning', await standing(), { inside: true, under: true });
agree('the wheel scrolls the annotations', await page.evaluate(() => [document.querySelector('.pd-annotation-catalogue').scrollTop > 0, scrollY]), [true, 0]);
await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
await settled();
agree('at the end', await standing(), { inside: true, under: true });
\`\`\`

[see: ContentCatalogue:grid-template-rows, ContentCatalogue:overflow-y, Editor:position: sticky]

## An annotation leads to its place from another chapter

1. Bookmark the figure of the second mark of Abstraction, highlight some words of the paragraph under it, and write a note on the paragraph.
2. Open Designs in Contents, and click the bookmark in Annotations. Do the same with the highlight and with the note.

**Expected.** Each time Books opens at the slide that has the annotation, with the annotation on the screen. Its row has the mark.

**Specification.** Public Design / Books / Annotations

**Check.**

\`\`\`js
await (await find('.pa-open .pd-presentations a', 'Abstraction')).click();
await settled();
await (await find('.pa-shown > .pd-presentation-bar .pd-mark > a', 2)).evaluate(mark => mark.click());
await settled();
const slide = await (await find('.pa-open .pa-slide .pd-heading')).evaluate(heading => heading.id);
await (await find('.pa-open .pa-slide .pd-figure')).hover();
await (await find('.pa-open .pd-figure .pd-bookmark-interactive')).evaluate(bookmark => bookmark.click());
const paragraph = await find('.pa-open .pa-slide .pd-paragraph.pa-margin');
const { left, top } = await paragraph.evaluate(element => element.getBoundingClientRect().toJSON());
await page.mouse.move(left + 2, top + 12);
await page.mouse.down();
await page.mouse.move(left + 150, top + 12, { steps: 6 });
await page.mouse.up();
await (await find('.pa-open .pa-slide .pd-paragraph.pa-margin .pd-canonical-interactive')).evaluate(square => square.click());
await page.keyboard.type('A note');
await page.keyboard.press('Tab');
for (const kind of ['bookmark', 'highlight', 'note']) {
    await (await find('nav .pd-catalogue-entry, nav .pd-section a', 'Designs')).click();
    await find('.pa-open .pd-title', 'Designs');
    await (await find(\`.pd-annotation-catalogue .pd-catalogue-\${kind} .pd-interactive:nth-child(2)\`)).click();
    await find('.pa-open .pd-title', 'Books');
    await settled();
    agree(\`the slide of the \${kind}\`, await (await find('.pa-open .pa-slide .pd-heading')).evaluate(heading => heading.id), slide);
    await find(\`.pd-annotation-catalogue .pd-catalogue-\${kind}.pa-here\`);
}
\`\`\`

[see: AnnotationCatalogue:visit, Book:visit, Book:arrive, Book:go]

## Each device in the Illustrator shows the page

1. Look at the three devices in the Illustrator, with the tab \`design.html\` open.

**Expected.** The desktop, the tablet and the phone each show the page at the width of that device, without the panel of the design.

**Specification.** Public Design / Books / Illustrations

**Check.**

\`\`\`js
for (const [device, width] of Object.entries({ desktop: 1536, tablet: 820, phone: 390 })) {
    const frame = await (await page.waitForSelector(\`.pd-illustrator .pa-shown iframe[src*="device=\${device}"]\`)).contentFrame();
    await frame.waitForSelector('.pa-page.pa-open .pd-title');
    agree(device, await frame.evaluate(() => [innerWidth, document.querySelectorAll('.pd-adjust, .pd-stage-bar').length]), [width, 0]);
}
await photograph('.pd-illustrator');
\`\`\`

[see: Viewer:device, Viewer:draw]

## The arrow keys return to the page after a design had the focus

1. Press the Tab key until the focus is inside a design in the Illustrator.
2. Put the pointer on the figure of the chapter, and press the right arrow key.

**Expected.** The figure turns to its next slide.

**Specification.** Public Reference Manual / On Books

**Check.**

\`\`\`js
await page.$eval('.pd-illustrator .pa-shown iframe', frame => frame.focus());
agree('what has the focus', await page.evaluate(() => document.activeElement.tagName), 'IFRAME');
const opened = () => page.$eval('.pa-open .pa-slide.pa-open .pd-heading', heading => heading.id);
const first = await opened();
await (await find('.pa-open .pa-slide .pd-figure')).hover();
await settled();
await page.keyboard.press('ArrowRight');
await settled();
agree('the slide has changed', await opened() !== first, true);
\`\`\`

[see: Book:enter, Book:focusPage]

## On a phone the contents and the links lead to their places

**Page.** \`public-design/#books\`, 390 by 844, touch.

1. Tap a link in the words of a paragraph.
2. Tap the square in the running head, which opens the Contents, and tap Designs.

**Expected.** The link scrolls to its slide. Designs opens at its title, and the Contents are gone before it appears.

**Specification.** Public Design / Books / Phone

**Check.**

\`\`\`js
const place = await page.evaluate(() => {
    const link = [...document.querySelectorAll('.pa-open .pd-paragraph a[href]')].find(each => each.checkVisibility() && document.getElementById(new URL(each.href).hash.slice(1))?.closest('.pa-slide') != null);
    link.click();
    return new URL(link.href).hash.slice(1);
});
await settled();
agree('the place of the link is on the screen', await page.evaluate(place => { const { top } = document.getElementById(place).getBoundingClientRect(); return top >= 0 && top < innerHeight / 2; }, place), true);
await (await find('.pd-running-head a[href$="#table-of-contents"]')).evaluate(square => square.click());
await (await find('.pa-table-of-contents a', 'Designs')).click();
await find('.pa-open .pd-title', 'Designs');
await settled();
agree('the address and the scroll', await page.evaluate(() => [location.hash, scrollY]), ['#designs', 0]);
\`\`\`

[see: Book:openAt, ContentCatalogue, Editor:pa-table-of-contents]

## The design works on its device

1. Click the screen of the desktop in the Illustrator. \`design.html\` opens in a tab of its own.
2. On the page in the device, click \`Cover\` in Contents.
3. Return to the tab of \`design.html\`. In the panel, under Descriptions, click \`Below it, all at once\`.
4. Click the tablet and then the phone above the device.

**Expected.** The page is in the middle of its device, on a dark background, and the panel is beside the device and never covers it. The cover opens in a new tab, and the design is still on its device. The words about the regions then appear below the figure, all at once.

**Specification.** Public Reference Manual / On Designs

**Implementation.** The design is a page that was captured, and the features of the panel change it in place. A link to another chapter opens a new tab, because the capture contains one chapter.

[see: On Designs:openDesign]

## The icons keep their shape, their grid and their colors

1. Scroll the Illustrator to its end, and click the screen of \`interactives\`. \`interactives.html\` opens in a tab of its own.
2. In the figure The Set, click each of the sixteen icons.
3. For each icon, compare its large drawing in the Illustrator with the small one in the figure, and look at the grid and at the colors under it.

**Expected.** The large drawing has the shape of the small one. The grid has the same size for every icon. The palette has twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.

**Specification.** Public Design / Books / Interactives

**Implementation.** \`interactives.html\` is one file with a script of its own, and its figures, its grid and its palette are made from the lists in that script.
`})]}),"chapter$8"),cn=h(()=>n(y,{children:[n($,{children:["[Designs](/inexplicable-phenomena/public-design/#designs)",e(A,{children:"A Book Seen on Every Device"})]}),e(T,{root:"manual/$Design manual/$Device"}),n(a,{children:["A Design is a Book that adds one feature: the device that shows the Book. A Device is an Annotation on the Book. The default Device is a desktop, and a Book has one Device at a time. The keys 1, 2 and 3 select the phone, the tablet and the desktop. The F key shows the design of a chapter without the chapter, and Escape shows the chapter again.",e(v,{children:"A chapter that documents a design is one chapter divided into sections. A design has two sides, Design and Abstraction, named like the two tabs of the Illustrator, and the selected tab is planned to control which side the chapter documents. The order of such a chapter is not decided. Books was once written as two parts in sequence, and that version was reverted because its first part had two figures for about twenty paragraphs."}),e(v,{children:"Every section has the same structure: text, with a summary for each paragraph; an interactive figure that shows the interface; and an abstraction that shows the code. A figure is next to the text that discusses it."}),e(v,{children:"A design book is a technical book about the reasons for a design. It is a little stylish, because its subject is design, and it is never written as a story. Questions that come up while a part is planned are not printed in the chapter as a list of questions."})]}),e(T,{root:"manual/$Listing"}),n(a,{children:["A chapter of a design book has three types of illustration, and each is a ",e(i,{children:"[Listing](/inexplicable-phenomena/public-reference-manual/#on-listings)"})," in the Illustrator. The Viewer shows the design of the chapter, which is one HTML file beside the chapter, on a desktop, a tablet and a phone. Clicking a device opens the design in a new tab at the size of that device. The ",e(i,{children:"[Object Model](/inexplicable-phenomena/public-reference-manual/#on-object-models)"})," shows the classes of a codebase as a hierarchy. Clicking a class expands it to show its members and its specification, and each class has a square in its margin for a note. The ",e(i,{children:"[Code Abstraction](/inexplicable-phenomena/public-reference-manual/#on-code-abstractions)"})," shows the same classes as a diagram made of text characters, with every name checked against the code.",e(v,{children:"Every illustration in the Illustrator is also a figure in the text, in the section that discusses it, so the Illustrator lists the illustrations of a chapter in the order of the chapter."}),e(v,{children:"The set of interactives is a separate design beside Books, and it is the figure of the section on interactive reading."}),e(v,{children:"An abstraction shows the structure of the code: its classes and types, and what each is, has, contains and annotates. An arrangement of words set as an abstraction is writing, and it stands in the words."}),e(v,{children:"A page that designs the content of one chapter was tried for Books, outside the book, and abandoned. The content of a chapter is judged in the chapter itself, read in the page. A design the chapter documents is general, and is in the chapter's figures."}),e(v,{children:"Each change to a chapter is small, and the author checks the rendered page before reporting the change. A look counts as unchanged only when its photograph matches the approved photograph and every promise still passes. The author counts the words of a chapter before and after a change, and rejects a change that adds words without a figure."}),e(v,{children:"The name of an abstraction is in Title Case when the abstraction is meant, and a relation between abstractions is stated in plain English: extends, is composed of, is a type on. A heading names its subject. A heading is never a question, and it never directly follows a title or another heading."})]}),e(T,{root:"package/$Figure"}),e(a,{children:"Figure is the base class of every illustration that appears in the text. The same illustration often appears in the Illustrator too, which is the more immersive space. This chapter uses the Hierarchy figure, which shows the classes of a codebase in the text, starting from one class or from every root class. A utility generates the Hierarchy from the code."}),n(r,{children:[e(s,{children:"How a Design Is Ordered"}),e(g,{name:"Order",children:"The parts of a design file, in order"}),n(a,{children:["A design is one HTML file beside the chapter that it designs. The file is ordered so that one feature can be finished, merged into the design or removed without a change to any other feature. The page is first: it is captured from the library and is never edited. The core and the notes follow, then one block for each feature in the order in which the features were added, and finally the stage with its devices, its panel and its preview. The ",e(i,{children:"[design of Books](/inexplicable-phenomena/public-design/#books)"})," has this structure and is the model for other designs. A design for a part of the library that does not exist yet has no page to capture, so it starts from ",e(i,{children:"[the template](/inexplicable-phenomena/public-design/#templates)"})," in the appendix, which includes a page."]}),e(g,{name:"Feature",children:"A feature, one block that can be withheld or deleted as a unit"}),n(a,{children:["A feature is applied to the page in the way that ",e(i,{children:"[an Annotation is applied to its Writing](/inexplicable-phenomena/public/#a-type-draws-through-a-layer-or-its-note)"}),", and its code is never written into the page. A feature adds every attribute, class, element and listener through the core, and the core records each addition. When a feature is ",e(i,{children:"[withheld](/inexplicable-phenomena/public/#a-family-regulates-by-expression)"}),", the core removes everything that the feature added, and a deleted feature leaves no trace in the page. The style rules of a feature depend on a value that the feature sets on the page, and never on an off state, because a rule that hides content only in an off state shows the content again once the element that sets the off state is removed. A feature listens for events at the document or below it, and the stage listens at the window, so a feature always receives a key press before the stage does."]}),e(g,{name:"Life",children:"The states of a feature, from trial to deletion"}),e(a,{children:"A feature has a state. In the trial state, the panel beside the page lists the feature with its choices below it. The first choice is always the page as it is today, and clicking a choice scrolls to the relevant place and shows the choice working. Discussion of the feature goes in a note below its choices, and both the author and the reviewer can write there. When a choice is agreed, the state of the feature becomes in: the panel removes the choices and the page always shows the agreed choice. No other part of the design changes. After the feature is built in the library, the next capture of the page includes it, and the block of the feature is deleted from the design. A design is never retired. Its features are removed one at a time as they are built, and a small amount of dormant code is acceptable where a feature cannot be removed cleanly."}),n(a,{children:["Features compose. Any set of features can be on at the same time, so a choice changes only its own feature. A feature that conflicts with the others is resolved before a new feature is added. Each feature has a note that describes how the abstractions of the library would implement it, so implementation starts from a plan. Features are implemented and tested one at a time, each against the same pages, before the next feature is started.",e(v,{children:"A promise is a test. The sentence of a promise is on the page that shows the code of its test, in the appendix of the book, and a section links to that page."}),e(v,{children:"Every part of a design is reviewed with three questions. Is the interface right? Is the abstraction right? Is the part documented well? The third question comes first, because the answers to the other two are read from the chapter."}),e(v,{children:"An appendix contains only code that its own book uses. A utility that any book can use is in the Reference Manual, beside the chapter that it supports."})]})]}),e(Z,{}),e(B,{}),e(f,{identifier:"abstraction",type:".txt",children:`[ Order ]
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
`}),e(f,{identifier:"assurances",type:".md",children:`# Assurances of Designs

**Page.** \`public-design/#designs\`, 1540 by 480.

## The up and down arrows scroll the page

1. Put the pointer on the chapter, and press the down arrow key twice, then the up arrow key.
2. Hold the down arrow key.

**Expected.** Each press scrolls the page by the step of the browser, which is 40 pixels, and the page goes on scrolling while the key is held.

**Specification.** Public Reference Manual / On Books

**Check.**

\`\`\`js
const scrolled = async () => { await settled(); return page.evaluate(() => Math.round(scrollY)); };
const press = async key => { await page.keyboard.press(key); return scrolled(); };
await (await find('.pa-open .pd-paragraph')).hover();
agree('after each press', [await press('ArrowDown'), await press('ArrowDown'), await press('ArrowUp')], [40, 80, 40]);
for (let repeat = 0; repeat < 6; repeat += 1) await page.keyboard.down('ArrowDown');
await page.keyboard.up('ArrowDown');
agree('after the key is held for six steps', await scrolled(), 280);
\`\`\`

[see: Book:key, Book:focusPage]

## The arrows scroll the page and never the Illustrator

1. Click the tab \`abstraction.txt\` of the Illustrator, click a figure in it and scroll it a little.
2. Press the down arrow key with the pointer still on the Illustrator, and again with the pointer on the chapter.

**Expected.** Both presses scroll the page. The Illustrator keeps its tab and its place.

**Specification.** Public Reference Manual / On Books

**Check.**

\`\`\`js
await (await find('.pd-illustrator-bar .pd-file-tab', 'abstraction')).click();
await settled();
await (await find('.pd-illustrator .pd-plates > .pd-plate .pd-head')).click();
await settled();
const place = await page.$eval('.pd-illustrator .pa-shown .pd-plates', pane => { pane.scrollTo(0, 200); return pane.scrollTop; });
await page.evaluate(() => scrollTo(0, 0));
const press = async top => {
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(top => scrollY >= top, { timeout: 3000 }, top).catch(() => undefined);
    await settled();
    return page.evaluate(() => [scrollY, document.querySelector('.pd-illustrator .pa-shown .pd-plates').scrollTop]);
};
agree('the Illustrator is scrolled', place > 0, true);
agree('with the pointer on the Illustrator', await press(40), [40, place]);
await (await find('.pa-open .pd-paragraph')).hover();
agree('with the pointer on the chapter', await press(80), [80, place]);
\`\`\`

[see: Book:enter, Book:focusPage]
`})]}),"chapter$7"),ln=h(()=>n(y,{children:[n($,{children:["[Manuals](/inexplicable-phenomena/public-design/#manuals)",e(A,{children:"Parts, Specifications and Code"})]}),e(T,{root:"manual/$ReferenceManual"}),n(a,{children:["A ",e(i,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"})," is a ",e(i,{children:"[Book](/inexplicable-phenomena/public-design/#books)"})," whose Chapters are grouped into Parts. It opens at its first Part, as every Book opens at its first Chapter. Every numbered Chapter is in a Part, each Chapter starts with a ",e(i,{children:"[Specification](/inexplicable-phenomena/public-reference-manual/#on-specifications)"}),", and the Illustrations of a Chapter are Listings, one for each text file beside the Chapter. This design does not change the content of the manual. It changes only the presentation of the content."]}),e(T,{root:"manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing"}),e(a,{children:"Parts can be nested, but the model has no nesting. A Part has only a name. The cover of a Part has the Part Annotation of the Part that contains it, and the Title of that cover is the name of the Part that it covers. The Navigator shows the nesting. Every Book can have an Appendix, and this chapter designs it because the Manual has one. Whether the index of a chapter belongs in the model is an open question."}),n(r,{children:[e(s,{children:"The Manual's Parts"}),e(a,{children:"The position of every part and chapter of the Reference Manual"})]}),n(r,{children:[e(s,{children:"The Patterns in What Was Said"}),e(a,{children:"The Reference Manual is organized like the type system of a component library. Each part documents one type, such as Chapter or Book, and each chapter of the part documents a specific type of it. The manual has two levels and many parts."}),e(a,{children:"The chapter for a general type contains the chapters for its specific types. A type that has specific types of its own becomes a part inside its part. An Autobiography is a type of Biography, so On Autobiographies is in On Biographies. Nesting is limited: every leaf is a chapter, and a part inside a part is the deepest level."}),e(a,{children:"In a book that has parts, every chapter is in a part except the three required chapters: the Cover, the Synopsis and the Table of Contents. A part has the layout of a chapter, with a catalogue of the parts and chapters that it contains. The cover of a part combines a cover and a synopsis, and it has an example piece of code."}),e(a,{children:"The title of every part and every chapter is On followed by a plural noun. The author sets the order of the parts, and the chapters of a part are in alphabetical order. On Chapters is the first part, and On Books is the second."}),e(a,{children:"The Reference Manual contains the code that more than one book of the library uses. The code of each type is in the chapter for that type: the code of the design book is in On Designs, a chapter of the part On Books. The manual does not copy code that is already in the package. The organization of the manual must work for a large amount of code."}),e(a,{children:"A Subject is a type of book that catalogues books. The Library is the first Subject, so On Libraries is in On Subjects. The table of contents of a Subject is a catalogue of cards, and each card links to a book and its synopsis, so On Cards is also in On Subjects."})]}),n(r,{children:[e(s,{children:"Where the Code Goes"}),e(a,{children:"The file name of a chapter is its number followed by its title. The cover of a part has a number such as 2, a chapter of that part 2.5, and a chapter of a part inside it 2.5.1, and the binder orders the files by these numbers. Code that the library defines is in a code file beside its chapter. A type that the package defines has its code in the package, and its chapter has its specification. A class that renders only a piece of another class is in the chapter of that other class. For example, the classes that render the text of the Front are in On Covers. Where a chapter has more than one code file, the Content Catalogue lists each file. The manual contains only what the library has, and the utilities are named for what they do to a book, so On Organization contains On Bindings, On Moves and On Proofs."})]}),n(r,{children:[e(s,{children:"Where the Illustrations Go"}),e(a,{children:"Any book can use an Abstraction. The manual documents its illustrations in two places: Listings in On Manuals, and the other types in On Designs. The two figures below show two options. In the first, On Abstractions and On Code Abstractions are in On Designs, and no other chapter moves. In the second, a new part, On Illustrations, contains every type of illustration that a book shows beside its Page. The choice between the two is open."}),e(g,{name:"On Designs",children:"On Abstractions and On Code Abstractions under On Designs"}),e(g,{name:"On Illustrations",children:"A new part for every type of illustration beside the Page"})]}),n(r,{children:[e(s,{children:"The Manual's Questions"}),n(a,{children:[e(Pe,{}),e(S,{children:"Are the parts in alphabetical order too, or only the chapters in each?"}),e(S,{children:"On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it catalogues. Are they one chapter?"}),e(S,{children:"Two classes are named $Turn: the Annotation in the package, and the Word in a Content Catalogue that expands and collapses a part."}),e(S,{children:"Specification names two things: the figure a chapter opens with, and the clauses of a type. On Specifying is the second."}),e(S,{children:"The package's collection, identifier, reflection and html are not used by an author, and have no chapter here."}),e(S,{children:"What the sign between two types means on a Type line, and what the comma means."})]})]}),e(B,{}),e(E,{}),e(Qe,{}),e(f,{identifier:"design",type:".html",children:"/inexplicable-phenomena/design/1.3-manuals~design.html"}),e(f,{identifier:"abstraction",type:".txt",children:`[ On Designs ]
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
`}),e(f,{identifier:"assurances",type:".md",children:`# Assurances of Manuals

**Page.** \`public-design/#manuals\`, 1540 by 864.

## The mark in Sections follows the page

1. Click the fourth section in Sections, and then scroll up to the second section.

**Expected.** The mark is on the fourth section after the click, and on the second after the scroll.

**Specification.** Public Reference Manual / On Section Catalogues

**Check.**

\`\`\`js
const marked = () => page.$$eval('.pd-section-catalogue .pd-catalogue-entry', rows => rows.findIndex(row => row.classList.contains('pa-here')) + 1);
await (await find('.pd-section-catalogue .pd-catalogue-entry a', 4)).click();
await settled();
agree('after the click', await marked(), 4);
await page.$$eval('.pa-open .pd-section .pd-heading', headings => scrollBy(0, headings[1].getBoundingClientRect().top - 100));
await settled();
agree('after the scroll', await marked(), 2);
\`\`\`

[see: SectionCatalogue:locate]

## The last sections have the mark where the page cannot scroll to them

**Page.** \`public-design/#manuals\`, 1540 by 2000.

1. Click the last section in Sections, and then the section before it. The page ends before either of them reaches the top of the window.
2. Scroll the page up.

**Expected.** Each click moves the mark, although the page does not move. When a person scrolls, the mark is that of the page again.

**Specification.** Public Reference Manual / On Section Catalogues

**Check.**

\`\`\`js
const marked = () => page.$$eval('.pd-section-catalogue .pd-catalogue-entry', rows => rows.length - rows.findIndex(row => row.classList.contains('pa-here')));
const rows = await page.$$('.pd-section-catalogue .pd-catalogue-entry a');
const choose = async row => { await row.click(); await settled(); return [await marked(), await page.evaluate(() => scrollY)]; };
const [last, end] = await choose(rows.at(-1));
const [before, still] = await choose(rows.at(-2));
agree('the rows with the mark, counted from the last', [last, before], [1, 2]);
agree('the page has not moved between them', still, end);
await page.evaluate(() => scrollBy(0, -400));
await settled();
agree('the mark has left that row after a scroll', await marked() > 2, true);
\`\`\`

[see: SectionCatalogue:locate]

## A figure in the Illustrator scrolls the page to its place

1. Click the tab \`abstraction.txt\` of the Illustrator, and click the last figure in it.

**Expected.** The page scrolls to that figure, and it is in the upper half of the window.

**Specification.** Public Design / Books / Illustrations

**Check.**

\`\`\`js
await (await find('.pd-illustrator-bar .pd-file-tab', 'abstraction')).click();
await settled();
const name = await page.$$eval('.pd-illustrator .pa-shown .pd-plates > .pd-plate', plates => { plates.at(-1).click(); return plates.at(-1).dataset.diagram; });
await settled();
agree('the figure is in the upper half', await page.$$eval('.pa-open .pd-diagram > .pd-plate', (plates, name) => {
    const { top } = plates.find(plate => plate.dataset.diagram === name).getBoundingClientRect();
    return scrollY > 0 && top >= 0 && top < innerHeight / 2;
}, name), true);
\`\`\`

[see: Diagram:address, Book:turn]
`})]}),"chapter$6"),pn=h(()=>n(y,{children:[n($,{children:["[Libraries](/inexplicable-phenomena/public-design/#libraries)",e(A,{children:"The Library Catalogue"})]}),e(g,{name:"Levels",children:"From a Letter to a Library"}),n(a,{children:[e(i,{children:"[The canonical forms run from letters to libraries](/inexplicable-phenomena/public-identity/#my-lexicon)"}),", and there is a step in the middle. Up to the Book, each writing contains the one before it. Past the Book nothing is contained: a Subject refers to its Books and a Library to its Subjects, because a catalogue refers to its books and does not contain them."]}),e(g,{name:"Library",children:"The annotations on its Cover make a Book a Subject"}),n(a,{children:["So a Library is ",e(i,{children:"[closed under books](/inexplicable-phenomena/public-identity/#my-sense-of-organization)"})," without a class of its own. Every Cover has an Author and a Subject. A Book whose Cover also has an About is a Subject, and a Subject that catalogues itself is the Library. No level had to be added above the Book, because the annotations on its Cover are enough."]}),e(g,{name:"Reference",children:"A Word that refers, and a Word that can be referred to"}),n(a,{children:["The catalogue depends on one relation, between a reference and its referent. A ",e(i,{children:"[Means](/inexplicable-phenomena/public-reference-manual/#on-references)"})," is text that refers, a Mention is text that can be referred to, and the library checks that every reference resolves to a place that exists."]}),e(T,{root:"planned/$LibraryTheme"}),n(a,{children:[e(i,{children:"[The library's own book](/inexplicable-phenomena/public-library/)"})," is a ",e(i,{children:"[Subject](/inexplicable-phenomena/public-reference-manual/#on-subjects)"}),": a Book that catalogues the other Books, with one chapter for each Book that contains the synopsis of that Book. It uses ",e(i,{children:"[the Book](/inexplicable-phenomena/public-design/#books)"})," without a subclass. For each Book, its Illustrator shows the board from the cover of that Book with the title over it, so the catalogue looks like a shelf, and clicking a front opens the Book. The accent colors are not decided."]}),e(Z,{}),e(B,{}),e(f,{identifier:"abstraction",type:".txt",children:`[ Levels ]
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
`})]}),"chapter$5"),hn=h(()=>n(y,{children:[n($,{children:["[Biographies](/inexplicable-phenomena/public-design/#biographies)",e(A,{children:"A Book About One Person"})]}),e(T,{root:"planned/$Picture planned/$IdentityTheme identity/$Signature"}),n(a,{children:[e(i,{children:"[The identity book](/inexplicable-phenomena/public-identity/)"})," is an ",e(i,{children:"[Autobiography](/inexplicable-phenomena/public-reference-manual/#on-autobiographies)"}),", and it uses ",e(i,{children:"[the Book](/inexplicable-phenomena/public-design/#books)"})," without a subclass. Its Illustrator shows Pictures. A Picture is a photograph or a painting that accompanies a chapter. A chapter without one gets a piece of art selected for it, and selecting the art is part of the work. The Illustrator scrolls to the Picture of the nearest figure as the Page scrolls. That behavior suits a book of pictures and does not suit a book of code. The theme uses the opalescent colors of the signature in the chapter My Signature. The source of the art is not decided."]}),e(B,{})]}),"chapter$4"),un=h(()=>n(y,{children:[e(Xe,{}),e(F,{children:"Appendix"}),e($,{children:"[Appendix](/inexplicable-phenomena/public-design/#appendix)"}),n(a,{children:["The Appendix contains what more than one chapter uses: the ",e(i,{children:"[Files](/inexplicable-phenomena/public-design/#files)"})," that its illustrations are drawn from, the ",e(i,{children:"[Tests](/inexplicable-phenomena/public-design/#tests)"})," that go through several of its chapters, and its ",e(i,{children:"[Templates](/inexplicable-phenomena/public-design/#templates)"}),". The Appendix comes after the Chapters and is not one of them."]})]}),"chapter$3"),gn=h(()=>n(y,{children:[e(F,{children:"Appendix"}),n($,{children:["[Files](/inexplicable-phenomena/public-design/#files)",e(A,{children:"The Files the Illustrations Are Drawn From"})]}),n(a,{children:["This chapter holds the files that the whole book uses: every class of the library, captured from the code by a utility of the ",e(i,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-object-models)"}),", together with the classes that are planned and not yet built. The files that one chapter uses are beside that chapter."]}),e(B,{}),e(ke,{identifier:"design",type:".ts"}),e(f,{identifier:"model",type:".json",children:`{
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
}`}),e(f,{identifier:"design",type:".ts",children:`declare class $Navigator extends $Paragraph {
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
`})]}),"chapter$2"),mn=h(()=>n(y,{children:[e(F,{children:"Appendix"}),n($,{children:["[Tests](/inexplicable-phenomena/public-design/#tests)",e(A,{children:"The Approved Views of This Book and the Assurances of Its Chapters"})]}),n(a,{children:["Twenty views of this book are approved, at rest and in use, on a laptop, a tablet and a phone, and the approved photograph of each is below, at a quarter of its size. The steps of a view test are in ",e(i,{children:"[On Tests](/inexplicable-phenomena/public-reference-manual/#on-tests)"}),". The ",e(i,{children:"[assurances](/inexplicable-phenomena/public-reference-manual/#on-assurances)"})," here are the ones that go through several chapters of this book, and a behavior that one chapter specifies has its assurance beside that chapter."]}),n(a,{children:["The promises of this book are in its chapters, each next to the content that it protects, in a paragraph marked ",e(i,{children:"[Parenthetical](/inexplicable-phenomena/public-reference-manual/#on-public)"}),", which the page does not show, and each one is the specification that the assurances, the unit tests and the approved views check. The Navigator, the interactives, the Annotation Catalogue and every other abstraction that this book shows are tested beside the chapters of the Reference Manual that define them."]}),e(Re,{identifier:"approved",type:".png"}),e(ke,{}),e(f,{identifier:"view-tests",type:".mjs",children:`import { laptop, phone, tablet, testViews } from '../reference/2.4.8-on-tests~photographs.mjs';

const books = 'public-design/#books';
const regions = { the: 'the caption of the first figure of the open chapter', at: '.pa-page.pa-open .pd-wireframe .pd-caption > [aria-hidden="false"]', words: null };
const first = { the: 'the first paragraph of the open chapter', at: '.pa-page.pa-open .pd-paragraph:not(.pa-parenthetical)', words: 6 };

await testViews(import.meta.url, 'the views of the design book', {
    'the cover': [laptop, 'public-design/', async () => undefined],
    'the contents': [laptop, 'public-design/#table-of-contents', async () => undefined],
    'a chapter of words': [laptop, 'public-design/#libraries', async () => undefined],
    'a chapter of figures': [laptop, books, async () => undefined],
    'the title, pointed at': [laptop, books, async see => see.over('Books', 'title')],
    'a figure, pointed at': [laptop, books, async see => see.over(regions)],
    'a figure, folded and bookmarked': [laptop, books, async see => {
        await see.over(regions);
        await see.press('Bookmark');
        await see.press('Fold');
        await see.away();
    }],
    'a paragraph, pointed at': [laptop, books, async see => see.over(first)],
    'a paragraph, highlighted': [laptop, books, async see => {
        await see.drag(first);
        await see.away();
    }],
    'a paragraph, with a note open': [laptop, books, async see => {
        await see.over(first);
        await see.press('Write a note');
        await see.type('A thought about this.');
        await see.rest();
        await see.over(first);
    }],
    'a paragraph, held for its summary': [laptop, books, async see => {
        await see.over(first);
        await see.hold('Hold for summary');
    }],
    'every figure folded': [laptop, books, async see => {
        await see.over('Books', 'title');
        await see.press('Fold every figure beneath');
        await see.away();
    }],
    'the abstractions, in the Illustrator': [laptop, books, async see => {
        await see.press('abstraction.txt');
        await see.away();
    }],
    'the illustrations, in the light': [laptop, books, async see => {
        await see.press('light illustrations');
        await see.away();
    }],
    'the Illustrator, over the words': [laptop, books, async see => {
        await see.press('slide the illustrator over the words');
        await see.away();
    }],
    'on a tablet, a chapter of figures': [tablet, books, async () => undefined],
    'on a tablet, a chapter of words': [tablet, 'public-design/#libraries', async () => undefined],
    'on a phone, the cover': [phone, 'public-design/', async () => undefined],
    'on a phone, a chapter of figures': [phone, books, async () => undefined],
    'on a phone, a chapter of words': [phone, 'public-design/#libraries', async () => undefined],
});
`}),e(f,{identifier:"approved",type:".json",children:`{
 "lines": [
  "0 for 239",
  "1 color(srgb 0.605789 0.614333 0.613295)",
  "1 color(srgb 0.64521 0.652899 0.651965)",
  "1 color(srgb 0.763473 0.7686 0.767977)",
  "1 color(srgb 0.873852 0.876586 0.876254)",
  "1 color(srgb 0.94481 0.946007 0.945861)",
  "1 oklch(0.325257 0.0182191 231.931 / 0.12)",
  "1 oklch(0.325257 0.0182191 231.931 / 0.4)",
  "1 oklch(0.472 0.042 183.1)",
  "1 oklch(0.901986 0.0121153 209.827 / 0.12)",
  "1 oklch(0.901986 0.0121153 209.827 / 0.4)",
  "1 oklch(0.912 0.027 90)",
  "1 rgb(129, 216, 208)",
  "10.5 10.5 normal 400 Georgia color(srgb 0.448105 0.460066 0.458613)",
  "10.5 10.5 normal 400 Georgia rgb(214, 225, 227)",
  "10.5 10.5 normal 400 Georgia rgb(43, 54, 60)",
  "10.81 12.97 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "10.81 12.97 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "10.81 12.97 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "10.81 12.97 normal 400 Figure Mono rgb(214, 225, 227)",
  "10.81 12.97 normal 700 Figure Mono rgb(214, 225, 227)",
  "10.81 13.51 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "10.81 13.51 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "10.81 13.51 normal 400 Figure Mono rgb(214, 225, 227)",
  "10.81 13.51 normal 700 Figure Mono rgb(155, 227, 214)",
  "10.81 13.51 normal 700 Figure Mono rgb(214, 225, 227)",
  "1042 for 428",
  "11 11 normal 400 Georgia oklch(0.325257 0.0182191 231.931 / 0.62)",
  "11 11 normal 400 Georgia oklch(0.901986 0.0121153 209.827 / 0.62)",
  "11 22 normal 400 Georgia color(srgb 0.526947 0.537199 0.535954)",
  "11 22 normal 400 Georgia color(srgb 0.802895 0.807166 0.806647)",
  "11 22 normal 400 Georgia oklch(0.508 0.053 170.2)",
  "11 22 normal 400 Georgia oklch(0.738 0.033 88.3)",
  "11.32 14.15 italic 400 Figure Mono rgb(214, 225, 227)",
  "11.32 14.15 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "11.32 14.15 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "11.32 14.15 normal 400 Figure Mono oklch(0.733644 0.0811161 230.203)",
  "11.32 14.15 normal 400 Figure Mono oklch(0.750534 0.0648646 190.083)",
  "11.32 14.15 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "11.32 14.15 normal 400 Figure Mono rgb(214, 225, 227)",
  "11.32 14.15 normal 700 Figure Mono oklch(0.816868 0.0143392 211.616)",
  "11.32 14.15 normal 700 Figure Mono rgb(138, 215, 255)",
  "11.32 14.15 normal 700 Figure Mono rgb(155, 227, 214)",
  "11.32 14.15 normal 700 Figure Mono rgb(214, 225, 227)",
  "11.77 17.66 italic 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "11.77 17.66 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "11.96 22 normal 400 JetBrains Mono color(srgb 0.448105 0.460066 0.458613)",
  "12 12 normal 500 JetBrains Mono oklch(0.571984 0.0128491 189.735)",
  "12 12 normal 500 JetBrains Mono oklch(0.670951 0.0181515 214.681)",
  "12 12 normal 500 JetBrains Mono rgb(214, 225, 227)",
  "12 12 normal 500 JetBrains Mono rgb(43, 54, 60)",
  "12 14.4 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "12 14.4 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "12 14.4 normal 400 Figure Mono oklch(0.733644 0.0811161 230.203)",
  "12 14.4 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "12 14.4 normal 400 Figure Mono rgb(214, 225, 227)",
  "12 14.4 normal 700 Figure Mono oklch(0.816868 0.0143392 211.616)",
  "12 14.4 normal 700 Figure Mono rgb(138, 215, 255)",
  "12 14.4 normal 700 Figure Mono rgb(155, 227, 214)",
  "12 14.4 normal 700 Figure Mono rgb(214, 225, 227)",
  "12 16.2 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "12 22 normal 400 Georgia color(srgb 0.448105 0.460066 0.458613)",
  "13 13 normal 400 Georgia color(srgb 0.64521 0.652899 0.651965)",
  "13 13 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "13 13 normal 500 JetBrains Mono rgb(154, 164, 179)",
  "13 13 normal 500 JetBrains Mono rgb(216, 196, 142)",
  "13 13 normal 500 JetBrains Mono rgb(93, 74, 22)",
  "13 18 italic 400 Georgia oklch(0.507056 0.0142623 200.839)",
  "13 18 italic 400 Georgia oklch(0.73175 0.016563 213.404)",
  "13 18.2 italic 400 Georgia oklch(0.73175 0.016563 213.404)",
  "13 18.2 normal 400 Georgia oklch(0.646632 0.0187869 215.192)",
  "13 19.5 normal 400 Georgia color(srgb 0.448105 0.460066 0.458613)",
  "13 22 normal 400 Georgia color(srgb 0.385031 0.398359 0.39674)",
  "13 22 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "13 22 normal 400 Georgia oklch(0.520041 0.0139796 198.618)",
  "13 22 normal 400 Georgia oklch(0.71959 0.0168807 213.659)",
  "15 15 normal 400 Georgia color(srgb 0.566368 0.575766 0.574624)",
  "15 15 normal 400 Georgia color(srgb 0.826547 0.830306 0.82985)",
  "15 21 italic 400 Georgia color(srgb 0.369725 0.417961 0.453333)",
  "15 22.5 normal 400 Georgia color(srgb 0.763473 0.7686 0.767977)",
  "15 22.5 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "15 22.5 normal 400 Georgia rgb(48, 48, 48)",
  "15 22.5 normal 400 Georgia rgb(59, 74, 85)",
  "15.11 22.67 italic 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "16.24 24.35 italic 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "16.24 24.35 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "17.25 25.88 normal 400 Georgia rgb(59, 74, 85)",
  "18.3 27.44 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "2 oklch(0.816868 0.0143392 211.616)",
  "2 rgb(216, 196, 142)",
  "2 rgb(31, 78, 121)",
  "2 rgb(93, 74, 22)",
  "20 for 350",
  "20.84 31.26 italic 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "22.5 33.75 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "232 for 552",
  "24 for 203",
  "25.23 37.85 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "250 for 299",
  "250 for 516",
  "271 for 474",
  "274 for 468",
  "288 for 439",
  "296 for 656",
  "314 for 299",
  "314 for 620",
  "361 for 526",
  "38 for 314",
  "38.18 42 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "390 for 468",
  "448 for 640",
  "46 for 297",
  "46 for 298",
  "468 for 620",
  "491 for 205",
  "52.65 57.92 normal 400 Georgia oklch(0.345296 0.00597926 188.112)",
  "53 for 284",
  "572 for 393",
  "593 for 349",
  "6.52 6.52 normal 400 Georgia color(srgb 0.448105 0.460066 0.458613)",
  "6.8 8.16 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "6.8 8.16 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "6.8 8.16 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "6.8 8.16 normal 400 Figure Mono rgb(214, 225, 227)",
  "6.8 8.16 normal 700 Figure Mono rgb(214, 225, 227)",
  "68 for 253",
  "7.63 9.15 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "7.63 9.15 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "7.63 9.15 normal 400 Figure Mono rgb(214, 225, 227)",
  "7.63 9.15 normal 700 Figure Mono rgb(155, 227, 214)",
  "7.63 9.15 normal 700 Figure Mono rgb(214, 225, 227)",
  "8 for 219",
  "9.64 12.05 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "9.64 12.05 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "9.64 12.05 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "9.64 12.05 normal 400 Figure Mono rgb(214, 225, 227)",
  "9.64 12.05 normal 700 Figure Mono rgb(214, 225, 227)",
  "9.91 12.38 italic 400 Figure Mono rgb(214, 225, 227)",
  "9.91 12.38 normal 400 Figure Mono oklch(0.500715 0.0225992 218.257)",
  "9.91 12.38 normal 400 Figure Mono oklch(0.610153 0.01974 215.958)",
  "9.91 12.38 normal 400 Figure Mono oklch(0.750534 0.0648646 190.083)",
  "9.91 12.38 normal 400 Figure Mono oklch(0.833534 0.0667109 104.423)",
  "9.91 12.38 normal 400 Figure Mono rgb(214, 225, 227)",
  "9.91 12.38 normal 700 Figure Mono oklch(0.816868 0.0143392 211.616)",
  "9.91 12.38 normal 700 Figure Mono rgb(155, 227, 214)",
  "9.91 12.38 normal 700 Figure Mono rgb(214, 225, 227)",
  "oklch(0.294 0.028 222.6)",
  "oklch(0.334 0.03 219.3)",
  "oklch(0.354799 0.0264115 221.323)",
  "oklch(0.391278 0.0254585 220.556)",
  "oklch(0.414 0.026 219.3)",
  "oklch(0.870653 0.00634855 138.656)",
  "oklch(0.903792 0.0383464 188.112)",
  "oklch(0.90961 0.00550065 131.993)",
  "oklch(0.926532 0.0468679 188.112)",
  "oklch(0.952 0.007 90)",
  "oklch(0.993872 0.00303056 188.112)",
  "oklch(0.998463 0.000794988 188.112)",
  "rgb(236, 238, 232)",
  "rgb(246, 247, 244)",
  "rgb(255, 255, 255)"
 ],
 "views": {
  "the cover": {
   "at": [12, 12],
   "size": [384, 216],
   "words": "vr1hk7fpj9fr",
   "look": {
    "types": [84, 85, 93, 97, 115],
    "columns": [117, 118],
    "grounds": [160],
    "lines": [1]
   }
  },
  "the contents": {
   "at": [408, 12],
   "size": [384, 216],
   "words": "2xyki202xddde",
   "look": {
    "types": [71, 76, 77, 80, 82, 94],
    "columns": [110, 113],
    "grounds": [160],
    "lines": [3]
   }
  },
  "a chapter of words": {
   "at": [804, 12],
   "size": [384, 216],
   "words": "2srrawva7zr4f",
   "look": {
    "types": [21, 22, 23, 24, 25, 29, 34, 35, 36, 38, 39, 40, 41, 43, 46, 48, 49, 51, 52, 54, 55, 58, 59, 61, 64, 65, 69, 70, 71, 73, 76, 78, 80, 94, 132, 133, 134, 135, 136],
    "columns": [0, 26, 96, 103, 106, 109, 131],
    "grounds": [146, 156, 157, 160],
    "lines": [3, 5, 8, 9, 10, 88, 89, 90]
   }
  },
  "a chapter of figures": {
   "at": [1200, 12],
   "size": [384, 216],
   "words": "3i8ecwvqav10w",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "the title, pointed at": {
   "at": [12, 240],
   "size": [384, 216],
   "words": "3i8ecwvqav10w",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "a figure, pointed at": {
   "at": [408, 240],
   "size": [384, 216],
   "words": "3i8ecwvqav10w",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "a figure, folded and bookmarked": {
   "at": [804, 240],
   "size": [384, 216],
   "words": "zc9fohk0cpls",
   "look": {
    "types": [28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 71, 72, 73, 75, 76, 78, 86, 94],
    "columns": [0, 96, 103, 104, 131],
    "grounds": [146, 149, 156, 157, 160],
    "lines": [3, 5, 8, 9, 10, 89, 90]
   }
  },
  "a paragraph, pointed at": {
   "at": [1200, 240],
   "size": [384, 216],
   "words": "3i8ecwvqav10w",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "a paragraph, highlighted": {
   "at": [12, 468],
   "size": [384, 216],
   "words": "1nb6hda1a1b0e",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 154, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "a paragraph, with a note open": {
   "at": [408, 468],
   "size": [384, 216],
   "words": "ffxo0gdsmwhi",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 152, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 12, 89, 90]
   }
  },
  "a paragraph, held for its summary": {
   "at": [804, 468],
   "size": [384, 216],
   "words": "1nboxu3a31zpv",
   "look": {
    "types": [13, 14, 28, 29, 30, 31, 46, 48, 49, 60, 61, 62, 63, 64, 65, 68, 71, 72, 73, 75, 76, 78, 79, 80, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 149, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 89, 90]
   }
  },
  "every figure folded": {
   "at": [1200, 468],
   "size": [384, 216],
   "words": "1uxy5wc66538y",
   "look": {
    "types": [28, 29, 30, 31, 46, 48, 49, 61, 62, 63, 64, 65, 71, 72, 73, 75, 76, 78, 86, 94],
    "columns": [0, 96, 103, 104, 131],
    "grounds": [146, 149, 156, 157, 160],
    "lines": [3, 5, 8, 9, 10, 89, 90]
   }
  },
  "the abstractions, in the Illustrator": {
   "at": [12, 696],
   "size": [384, 216],
   "words": "2qa50o5mt6795",
   "look": {
    "types": [13, 14, 29, 30, 31, 33, 34, 35, 37, 38, 39, 40, 42, 43, 46, 48, 49, 61, 62, 63, 64, 65, 68, 69, 70, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94, 137, 138, 139, 140, 141, 142, 143, 144, 145],
    "columns": [0, 26, 96, 103, 104, 105, 114, 131],
    "grounds": [146, 147, 148, 150, 156, 157, 160],
    "lines": [2, 3, 4, 5, 8, 9, 10, 88, 89, 90]
   }
  },
  "the illustrations, in the light": {
   "at": [408, 696],
   "size": [384, 216],
   "words": "3i8ecwvqav10w",
   "look": {
    "types": [13, 15, 27, 29, 30, 32, 46, 47, 50, 61, 62, 63, 64, 66, 67, 71, 72, 73, 74, 76, 78, 80, 81, 86, 94],
    "columns": [0, 96, 103, 104, 105, 114, 131],
    "grounds": [151, 153, 155, 156, 157, 158, 159, 160],
    "lines": [2, 3, 4, 5, 6, 7, 11, 90, 91]
   }
  },
  "the Illustrator, over the words": {
   "at": [804, 696],
   "size": [384, 216],
   "words": "2bdg761tf3s3u",
   "look": {
    "types": [28, 29, 30, 46, 48, 49, 61, 64, 65, 72, 73],
    "columns": [0, 96, 131],
    "grounds": [146, 149, 156, 157, 160],
    "lines": [3, 5, 8, 9, 10, 89, 90]
   }
  },
  "on a tablet, a chapter of figures": {
   "at": [1200, 696],
   "size": [205, 295],
   "words": "12aza7jnl5pu2",
   "look": {
    "types": [13, 14, 29, 30, 31, 46, 61, 62, 63, 68, 71, 72, 73, 75, 76, 78, 80, 81, 86, 94, 119],
    "columns": [95, 98, 99],
    "grounds": [146, 147, 148, 156, 157, 160],
    "lines": [2, 3, 4, 5, 89, 90]
   }
  },
  "on a tablet, a chapter of words": {
   "at": [12, 1003],
   "size": [205, 295],
   "words": "17egob8osocoi",
   "look": {
    "types": [16, 17, 18, 19, 20, 29, 46, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 69, 70, 71, 73, 76, 78, 80, 94],
    "columns": [95, 100, 101, 102],
    "grounds": [146, 156, 157, 160],
    "lines": [3, 5, 88, 90]
   }
  },
  "on a phone, the cover": {
   "at": [229, 1003],
   "size": [97, 211],
   "words": "vr1hk7fpj9fr",
   "look": {
    "types": [44, 45, 83, 87, 108],
    "columns": [116, 125],
    "grounds": [160],
    "lines": [1]
   }
  },
  "on a phone, a chapter of figures": {
   "at": [338, 1003],
   "size": [97, 211],
   "words": "2tx1ngvoo29ag",
   "look": {
    "types": [13, 14, 68, 71, 75, 76, 78, 80, 81, 86, 94],
    "columns": [92, 107],
    "grounds": [146, 147, 148, 160],
    "lines": [2, 3, 89]
   }
  },
  "on a phone, a chapter of words": {
   "at": [447, 1003],
   "size": [97, 211],
   "words": "1lvy0lc12wjwv",
   "look": {
    "types": [69, 70, 71, 76, 78, 80, 94, 120, 121, 122, 123, 124, 126, 127, 128, 129, 130],
    "columns": [92, 111, 112],
    "grounds": [146, 160],
    "lines": [3, 88]
   }
  }
 }
}
`}),e(f,{identifier:"approved",type:".png",children:"/inexplicable-phenomena/design/o1.2-tests~approved.png"}),e(f,{identifier:"assurances",type:".md",children:`# Assurances of the Design Book

**Page.** \`public-design/#books\`, 1540 by 884.

## Every way to turn a slide works, before and after a visit to another chapter

1. Click the right arrow in the head of the figure, then the third mark, and then press the right arrow key with the pointer on the figure.
2. Open Designs in Contents, return to Books, and do the same again.

**Expected.** The slides are the second, the third and the fourth, both times. Books opens at its first slide when a person returns to it. The address ends in \`#books\` and the page does not move.

**Specification.** Public Reference Manual / On Presentations

**Check.**

\`\`\`js
const slide = async () => { await settled(); return page.$$eval('.pa-shown > .pd-presentation-bar .pd-mark', marks => marks.findIndex(mark => mark.classList.contains('pa-here')) + 1); };
const turnAll = async () => {
    const seen = [await slide()];
    await (await find('.pa-shown > .pd-presentation-bar a', '▷')).click();
    seen.push(await slide());
    await (await find('.pa-shown > .pd-presentation-bar .pd-mark > a', 3)).click();
    seen.push(await slide());
    await (await find('.pa-open .pa-slide .pd-figure')).hover();
    await page.keyboard.press('ArrowRight');
    return [...seen, await slide()];
};
const open = async name => { await (await find('nav .pa-table-of-contents a', name)).click(); await find('.pa-open .pd-title', name); };
agree('the slides', await turnAll(), [1, 2, 3, 4]);
await open('Designs');
await open('Books');
agree('the slides after the visit', await turnAll(), [1, 2, 3, 4]);
agree('the address and the scroll', await page.evaluate(() => [location.hash, scrollY]), ['#books', 0]);
\`\`\`

[see: Presentation:turnTo, PresentationBar, Book:key]

## The back button leaves the chapter and not the slide

**Page.** \`public-design/\`, 1540 by 884.

1. Click the cover, and turn two slides of Books.
2. Click the back button of the browser, and then the forward button.

**Expected.** One click of the back button returns to the cover. The forward button opens Books at its first slide.

**Specification.** Public Reference Manual / On Presentations

**Check.**

\`\`\`js
await (await find('.pd-front a')).click();
const marks = '.pa-shown > .pd-presentation-bar .pd-mark';
for (const at of [2, 3]) { await (await find(\`\${marks} > a\`, at)).click(); await settled(); }
await page.goBack();
await find('.pd-front a');
agree('the address of the cover', await page.evaluate(() => location.hash), '');
await page.goForward();
await find(marks);
await settled();
agree('the slide after the forward button', await page.$$eval(marks, all => all.findIndex(mark => mark.classList.contains('pa-here')) + 1), 1);
\`\`\`

[see: Book:openAt, Book:restore]

## A class opens in its figure, and Escape closes it

**Page.** \`public-design/#books--book\`, 1540 by 884, and 390 by 844, touch.

1. Click the class Chapter in the figure Book, then a class in the diagram that opens, and then a class in the words under it.
2. Press the Escape key until the figure is as it was. On a phone, tap the name Book in the head of the figure.

**Expected.** Each class opens in the same figure, and the head of the figure has the name of each one. The page does not move.

**Specification.** Public Reference Manual / On Code Abstractions

**Check.**

\`\`\`js
const figure = await (await find('.pa-open .pd-diagram .pd-head', '[ Book ]')).evaluateHandle(head => head.closest('.pd-diagram'));
await settled();
const head = async () => { await settled(); return figure.evaluate(figure => figure.querySelector('.pd-head').textContent.match(/\\p{Lu}[\\p{L} ]*\\p{L}/gu).length); };
const place = () => figure.evaluate(figure => Math.round(figure.getBoundingClientRect().top));
const click = (selector, name) => figure.evaluate((figure, selector, name) => [...figure.querySelectorAll(selector)].find(piece => piece.checkVisibility({ visibilityProperty: true }) && piece.textContent === name).click(), selector, name);
const before = await place();
await click('.pd-art .pd-n', 'Chapter');
const names = [await head()];
await click('.pd-art .pd-n, .pd-art .pd-t', 'Composition');
names.push(await head());
agree('names in the head after each click', names, [2, 3]);
agree('how far the figure has moved', await place() - before, 0);
await photograph();
await click('.pd-head *', 'Book');
agree('names in the head after a click on the first', await head(), 1);
\`\`\`

[see: CodeAbstraction:press, Diagram:back, Diagram:closeAt]

## A figure in the Illustrator opens its slide

1. Click the tab \`abstraction.txt\` of the Illustrator, and click the figure Writing.
2. Press the right arrow key with the pointer on the chapter.

**Expected.** The slide with that figure opens under the title of the chapter, and the key then opens the slide after it.

**Specification.** Public Design / Books / Illustrations

**Check.**

\`\`\`js
await (await find('.pd-illustrator-bar .pd-file-tab', 'abstraction')).click();
await (await find('.pd-illustrator .pd-plates .pd-head', '[ Writing ]')).click();
await find('.pa-open .pd-diagram .pd-head', '[ Writing ]');
await settled();
await (await find('.pa-open .pd-diagram')).hover();
await page.keyboard.press('ArrowRight');
await settled();
agree('the figure after the key is another one', await (await find('.pa-open .pa-slide .pd-figure')).evaluate(figure => figure.textContent.includes('[ Writing ]')), false);
\`\`\`

[see: Diagram:address, Book:turn, Book:key]

## A button that is let go beside it does nothing

1. Hold the button down on a tab of the Illustrator, move the pointer to the margin of the window, and let the button go.

**Expected.** The tab and the chapter are as they were.

**Specification.** Public Reference Manual / On Interactives

**Check.**

\`\`\`js
const state = () => page.evaluate(() => [location.hash, scrollY, document.querySelector('.pd-illustrator-bar .pd-file-tab[aria-pressed="true"]').textContent]);
const before = await state();
await (await find('.pd-illustrator-bar .pd-file-tab', 'abstraction')).hover();
await page.mouse.down();
await page.mouse.move(4, 4, { steps: 8 });
await page.mouse.up();
await settled();
agree('the address, the scroll and the tab', await state(), before);
\`\`\`

[see: Editor]

## A finger scrolls through the sections on a phone

**Page.** \`public-design/#books\`, 390 by 844, touch.

1. Swipe up three times.

**Expected.** The chapter goes up with the finger and shows one section after another, and the address stays. At the end of a pane of the Illustrator the page goes on scrolling.

**Specification.** Public Design / Books / Phone

**Check.**

\`\`\`js
const client = await page.createCDPSession();
const touch = (type, y) => client.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x: 195, y }] });
const places = [];
for (let swipe = 0; swipe < 3; swipe += 1) {
    await touch('touchStart', 700);
    for (let y = 660; y >= 140; y -= 40) await touch('touchMove', y);
    await touch('touchEnd');
    await settled();
    places.push(await page.evaluate(() => scrollY));
}
agree('the page went further with each swipe', places[0] > 0 && places[1] > places[0] && places[2] > places[1], true);
agree('the address', await page.evaluate(() => location.hash), '#books');
agree('panes that keep the scroll', await page.$$eval('.pd-illustrator .pa-shown :is(.pd-pane, .pd-plates, .pd-previews)', all => all.filter(pane => getComputedStyle(pane).overscrollBehaviorY !== 'auto').length), 0);
await photograph();
\`\`\`

[see: Editor:overscroll-behavior]

## A reload keeps what a person made

**Page.** \`public-design/#books\`, 1540 by 884, published.

1. Bookmark and fold the first figure, highlight some words, and write a note.
2. Load the page again.

**Expected.** The chapter opens at its beginning, and the bookmark, the fold, the highlight and the note are as they were.

**Specification.** Public Reference Manual / On Interactions

**Check.**

\`\`\`js
const paragraph = await find('.pa-open .pd-paragraph.pa-margin');
const { left, top } = await paragraph.evaluate(element => element.getBoundingClientRect().toJSON());
await page.mouse.move(left + 2, top + 12);
await page.mouse.down();
await page.mouse.move(left + 150, top + 12, { steps: 6 });
await page.mouse.up();
await (await find('.pa-open .pd-paragraph.pa-margin .pd-canonical-interactive')).click();
await page.keyboard.type('A note');
await page.keyboard.press('Tab');
await (await find('.pa-open .pd-figure')).hover();
for (const kind of ['bookmark', 'fold']) await (await find(\`.pa-open .pd-figure .pd-\${kind}-interactive\`)).click();
await settled();
const made = () => page.evaluate(() => {
    const open = document.querySelector('.pa-page.pa-open');
    return [CSS.highlights.get('pa-highlight')?.size ?? 0, ...['.pa-bookmarked', '.pd-figure.pa-folded', '.pd-canonical-interactive[data-state="written"]'].map(kind => open.querySelectorAll(kind).length)];
});
agree('the highlight, the bookmark, the fold and the note', await made(), [1, 1, 1, 1]);
await page.reload();
await find('.pa-open .pd-title', 'Books');
await find('.pa-open .pa-folded');
await settled();
agree('the same after a reload', await made(), [1, 1, 1, 1]);
\`\`\`

[see: Book:restore, Margin:apply]

## The published book needs no other server

**Page.** \`public-design/\`, 1540 by 884, published.

1. Open the cover of the published book, and then Books. Look at the requests in the Network panel of the browser.

**Expected.** Every request goes to the site itself, and the typefaces are loaded. The page looks the same before and after the application has taken over from the printed page.

**Specification.** Public Reference Manual / On Themes

**Check.**

\`\`\`js
const others = [];
page.on('request', request => { if (/^(?:https?|wss?):/u.test(request.url()) && new URL(request.url()).host !== new URL(page.url()).host) others.push(new URL(request.url()).host); });
await page.reload();
await (await find('.pd-front a')).click();
await find('.pa-open .pd-title', 'Books');
await settled();
agree('other servers', others, []);
agree('typefaces that did not load', await page.evaluate(() => [...document.fonts].filter(({ status }) => status === 'error').map(({ family }) => family)), []);
agree('styles of the printed page that the application lost', await page.evaluate(async () => {
    const names = css => new Set([...css.matchAll(/\\.([A-Za-z][\\w-]*)/gu)].map(([, name]) => name));
    const [, sheet] = /href="([^"]+)" data-prerendered/u.exec(await (await fetch(location.pathname)).text());
    const printed = names(await (await fetch(sheet)).text());
    const now = names([...document.styleSheets].filter(sheet => sheet.href === null || sheet.href.startsWith(location.origin)).flatMap(sheet => [...sheet.cssRules]).map(rule => rule.cssText).join(' '));
    return [...new Set([...document.querySelectorAll('#root *')].filter(element => element.checkVisibility()).flatMap(element => [...element.classList]))].filter(name => printed.has(name) && !now.has(name));
}), []);
await photograph();
\`\`\`

[see: Theme]
`})]}),"chapter$1"),bn=h(()=>n(y,{children:[e(F,{children:"Appendix"}),n($,{children:["[Templates](/inexplicable-phenomena/public-design/#templates)",e(A,{children:"A Template for a New Design"})]}),e(a,{children:"A design for a part of the library that does not exist yet starts from this page. The page already has the Navigator, the Page and the Illustrator of the library, and every title, heading, figure and paragraph in it has a margin with interactives, so a note can be added anywhere. Clicking the page opens it, and its three short chapters describe it."}),n(a,{children:["A new design is a copy of this file, placed beside the chapter that it designs, with its own name, chapters and figures. The interactives of ",e(i,{children:"[Books](/inexplicable-phenomena/public-design/#books)"})," were designed from this template. ",e(i,{children:"[Designs](/inexplicable-phenomena/public-design/#designs)"})," describes a design that starts from a captured page instead."]}),e(E,{}),e(f,{identifier:"template",type:".html",children:"/inexplicable-phenomena/design/o1.3-templates~template.html"})]}),"chapter"),fn=k(P),Dn=h(()=>n(fn,{children:[sn(),Ze(),on(),dn(),cn(),ln(),pn(),hn(),un(),gn(),mn(),bn()]}),"book");export{Dn as book};

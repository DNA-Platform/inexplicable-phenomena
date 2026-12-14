var ne=Object.defineProperty;var r=(X,n)=>ne(X,"name",{value:n,configurable:!0});import{jsx as e,jsxs as i,Fragment as ie}from"react/jsx-runtime";import{$ as b}from"@dna-platform/chemistry";import{Theme as ae,$Cover as te,$TableOfContents as se,html as re,$Annotation as oe,Title as g,Author as de,Subject as ce,Parenthetical as T,Paragraph as a,Section as p,Content as h,Word as D,Part as k,Svg as pe,Means as t,Append as c,Heading as m,List as ge,Line as f}from"@dna-platform/public";import{css as z}from"styled-components";import{e as ue,$ as le,W as me,f as be,m as he,g as ke,h as $e,w as fe,i as ve,j as we,k as ye,l as xe,n as Ie,O as Ce,C as u,a as De,T as A,b as Ae,S as Re,c as We,F as R,A as Te,P as U,o as v,D as l,L as Oe,d as Q,p as Ne,q as Se}from"./2.3.4-on-code-abstractions~code-jUcA6-kG.js";import{W as Be,Q as d,H as $,O as C}from"./2.3.1-on-object-models~code-CjUWKtEm.js";import"react";import"highlight.js";const M=class M extends ue{parts(){return[...super.parts(),this.viewer(),this.hierarchy()]}viewer(){return z`
            .pd-viewer { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; --frame: color-mix(in oklch, var(--night) 84%, var(--glow)); --frame-line: color-mix(in oklch, var(--glow) 55%, transparent); }
            .pd-design.pa-tablet-device .pd-viewer, .pd-viewer .pd-preview.pd-tablet { --width: 820; --height: 1180; --bezel: 26; --chin: 26; --radius: 46; --screen-radius: 18; --base: 0; --overhang: 0; }
            .pd-design.pa-phone-device .pd-viewer, .pd-viewer .pd-preview.pd-phone { --width: 390; --height: 844; --bezel: 16; --chin: 16; --radius: 58; --screen-radius: 44; --base: 0; --overhang: 0; }
            .pd-viewer .pd-preview.pd-desktop { --width: 1536; --height: 864; --bezel: 14; --chin: 14; --radius: 14; --screen-radius: 3; --base: 18; --overhang: 64; }
            .pd-viewer .pd-stage, .pd-viewer .pd-preview { --drawn-width: calc(var(--width) + 2 * var(--bezel) + 2 * var(--overhang)); --drawn-height: calc(var(--height) + var(--bezel) + var(--chin) + var(--base)); }
            .pd-viewer .pd-stage { --s: min(tan(atan2(calc(100cqw - 2 * ${({theme:n})=>n.space}), calc(var(--drawn-width) * 1px))), tan(atan2(calc(100cqh - 2 * ${({theme:n})=>n.space}), calc(var(--drawn-height) * 1px)))); container-type: size; position: relative; overflow: hidden; min-height: 0; }
            .pd-book:not(.pa-editing) .pd-viewer .pd-stage { height: 70vh; }
            .pd-viewer .pd-previews { --k: min(0.42, tan(atan2(calc(100cqw - 64px), 1692px))); --s: var(--k); grid-row: 1 / -1; container-type: inline-size; display: flex; flex-direction: column; align-items: center; gap: 26px; overflow: auto; min-height: 0; padding: 28px 0 40px; }
            .pd-viewer .pd-preview { display: flex; flex-direction: column; align-items: center; gap: 10px; }
            .pd-viewer .pd-caption { font: 400 11px/1 ${({theme:n})=>n.font}; letter-spacing: .16em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 62%, transparent); }
            .pd-viewer .pd-preview:hover .pd-caption { color: var(--glow); }
            .pd-viewer .pd-caption button.pd-square { margin-inline-start: 10px; vertical-align: -1px; color: color-mix(in oklch, var(--glow) 38%, transparent); }
            .pd-viewer .pd-caption button.pd-square:hover, .pd-viewer .pd-caption button.pd-square[aria-pressed='true'] { color: var(--glow); }
            .pd-viewer .pd-note { display: block; box-sizing: border-box; width: 100%; margin: 10px 0 0; padding: 8px 10px 10px; border: 0; border-inline-start: 2px solid ${({theme:n})=>n.dougsTiffanyBlue}; background: var(--note); font: 400 ${({theme:n})=>n.size}/1.45 ${({theme:n})=>n.font}; color: var(--glow); caret-color: var(--glow); white-space: pre-wrap; resize: vertical; }
            .pd-viewer .pd-frame { position: relative; flex: none; width: calc(var(--drawn-width) * var(--k) * 1px); height: calc(var(--drawn-height) * var(--k) * 1px); }
            .pd-viewer .pd-device { display: flex; flex-direction: column; align-items: center; width: calc(var(--drawn-width) * 1px); height: calc(var(--drawn-height) * 1px); }
            .pd-viewer .pd-preview .pd-device { position: absolute; inset-block-start: 0; inset-inline-start: 0; transform: scale(var(--k)); transform-origin: 0 0; }
            .pd-viewer .pd-stage .pd-device { position: absolute; inset-inline-start: 50cqw; inset-block-start: 50cqh; transform: translate(-50%, -50%) scale(var(--s)); }
            .pd-viewer .pd-body { position: relative; flex: none; width: calc((var(--width) + 2 * var(--bezel)) * 1px); height: calc((var(--height) + var(--bezel) + var(--chin)) * 1px); border-radius: calc(var(--radius) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen { position: absolute; inset-block-start: calc(var(--bezel) * 1px); inset-inline-start: calc(var(--bezel) * 1px); overflow: hidden; width: calc(var(--width) * 1px); height: calc(var(--height) * 1px); border-radius: calc(var(--screen-radius) * 1px); background: #ffffff; outline: calc(1px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-screen iframe, .pd-viewer .pd-screen img { display: block; width: 100%; height: 100%; border: 0; background: #ffffff; object-fit: cover; }
            .pd-viewer .pd-preview iframe { pointer-events: none; }
            .pd-viewer .pd-open { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
            .pd-viewer .pd-preview:hover .pd-body { outline-color: ${({theme:n})=>n.dougsTiffanyBlue}; }
            .pd-viewer .pd-island { display: none; position: absolute; inset-block-start: calc((var(--bezel) + 11) * 1px); inset-inline-start: 50%; width: 110px; height: 32px; margin-inline-start: -55px; border-radius: 16px; background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-lens { position: absolute; inset-block-start: calc(var(--bezel) * 0.5px - 4px); inset-inline-start: 50%; width: 8px; height: 8px; margin-inline-start: -4px; border-radius: 50%; outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base { position: relative; flex: none; width: 100%; height: calc(var(--base) * 1px); border-radius: 0 0 calc(var(--base) * 2px) calc(var(--base) * 2px) / 0 0 calc(var(--base) * 1px) calc(var(--base) * 1px); background: var(--frame); outline: calc(1.5px / var(--s)) solid var(--frame-line); }
            .pd-viewer .pd-base::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 50%; width: 220px; height: 40%; margin-inline-start: -110px; border-radius: 0 0 10px 10px; background: color-mix(in oklch, var(--glow) 20%, transparent); }
            .pd-design.pa-phone-device .pd-stage .pd-island, .pd-viewer .pd-preview.pd-phone .pd-island { display: block; }
            .pd-design.pa-phone-device .pd-stage .pd-lens, .pd-viewer .pd-preview.pd-phone .pd-lens { display: none; }
            .pd-design.pa-phone-device .pd-stage .pd-base, .pd-design.pa-tablet-device .pd-stage .pd-base, .pd-viewer .pd-preview.pd-phone .pd-base, .pd-viewer .pd-preview.pd-tablet .pd-base { display: none; }
            .pd-design.pa-design-alone .pd-viewer .pd-stage { container-type: normal; }
            .pd-design.pa-design-alone .pd-viewer .pd-device { position: static; transform: none; }
            .pd-design.pa-design-alone .pd-viewer .pd-screen iframe, .pd-design.pa-design-alone .pd-viewer .pd-screen img { position: fixed; inset: 0; z-index: 50; width: 100vw; height: 100vh; }
        `}hierarchy(){return z`
            .pd-hierarchy { --card-ink: var(--glow); --card-dim: var(--dim); --card-rule: color-mix(in oklch, var(--glow) 18%, transparent); --card-new: var(--string); --card-said: var(--name); --card-note: var(--note); display: block; padding: 10px 14px 12px 6px; background: var(--night); margin-block: ${({theme:n})=>n.space}; font: 400 12.5px/20px ${({theme:n})=>n.codeFont}; color: var(--card-ink); }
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
            .pd-hierarchy .pd-class[aria-pressed='true'] { background: color-mix(in srgb, ${({theme:n})=>n.dougsTiffanyBlue} 24%, transparent); }
            .pd-hierarchy .pd-base { color: color-mix(in oklch, var(--card-said) 70%, var(--night)); white-space: nowrap; }
            .pd-hierarchy .pd-remark { color: var(--card-dim); white-space: nowrap; }
            .pd-hierarchy .pd-remark { font: italic 400 12px/1 ${({theme:n})=>n.font}; }
            .pd-hierarchy .pd-card.pd-planned > .pd-card-head .pd-class { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-card.pd-struck > .pd-card-head .pd-class { text-decoration: line-through; color: var(--card-dim); }
            .pd-hierarchy .pd-members { display: none; margin: 0 0 4px 18px; padding: 2px 0 2px 10px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-shown > .pd-members, .pd-book.pa-detailed .pd-hierarchy .pd-members { display: block; }
            .pd-hierarchy .pd-member { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 11.5px; line-height: 18px; }
            .pd-hierarchy .pd-member.pd-protected { color: var(--card-dim); }
            .pd-hierarchy .pd-member.pd-planned { color: var(--card-new); font-style: italic; }
            .pd-hierarchy .pd-says { display: block; font: italic 12px/18px ${({theme:n})=>n.font}; color: var(--card-said); }
            .pd-hierarchy .pd-children { margin-inline-start: 7px; padding-inline-start: 11px; border-inline-start: 1px solid var(--card-rule); }
            .pd-hierarchy .pd-card.pd-folded > .pd-children { display: none; }
            .pd-hierarchy .pd-square { flex: none; margin-inline-start: 4px; color: var(--card-dim); opacity: 0; transition: opacity .15s ease; }
            .pd-hierarchy .pd-card-head:hover > .pd-square, .pd-hierarchy .pd-square:focus-visible, .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-square, .pd-hierarchy .pd-square[aria-pressed='true'] { opacity: 1; }
            .pd-hierarchy .pd-square:hover { color: var(--card-ink); }
            .pd-hierarchy .pd-card.pd-noted > .pd-card-head > .pd-square { color: ${({theme:n})=>n.dougsTiffanyBlue}; }
            .pd-hierarchy .pd-note { display: block; box-sizing: border-box; width: calc(100% - 18px); margin: 2px 0 6px 18px; padding: 4px 10px; border: 0; border-inline-start: 2px solid ${({theme:n})=>n.dougsTiffanyBlue}; background: var(--card-note); font: 400 ${({theme:n})=>n.size}/1.45 ${({theme:n})=>n.font}; color: var(--card-ink); white-space: pre-wrap; }
            .pd-hierarchy textarea.pd-note { field-sizing: content; min-height: 3lh; overflow: hidden; outline: 0; resize: none; }
        `}};r(M,"$DesignTheme");let O=M;const Pe=b(O),E=class E extends le{get devices(){return[V,Y,Z]}get device(){return this.devices.findIndex(n=>this.annotations.expressed(n)!==void 0)}key(n){if(!(n.defaultPrevented||n.repeat||n.metaKey||n.ctrlKey||n.altKey)&&!this.typing(n)){switch(n.key){case"1":case"2":case"3":this.show(this.devices[Number(n.key)-1]);break;case"f":case"F":this.toggle(W);break;case"Escape":if(![this.$is].flat().includes(W))return super.key(n);this.$is=[this.$is].flat().filter(s=>s!==W);break;default:return super.key(n)}n.preventDefault()}}show(n){const s=[this.$is].flat().filter(o=>!this.devices.includes(o));this.$is=s,this.$is=[n,...s]}toggle(n){const s=[this.$is].flat();this.$is=s.includes(n)?s.filter(o=>o!==n):[n,...s]}popOut(n,s=String(this.device)){super.popOut(n,s)}reopen(n){super.reopen(n);const s=this.devices[Number(n[1])];s!==void 0&&this.show(s)}$Define(){super.$Define(),this.classes.add(this,"pd-design");const n=b(F),s=b(me);this.annotations.add(this,e(n,{}),e(s,{}))}$Bound(){for(const s of this.text.find(be))!s.is(te)&&!s.is(se)&&he(s,this);super.$Bound();const n=this.table?.annotations.expressed(ke)?.text.find($e)[0];n!==void 0&&(fe(n,`${this.title?.name??""} / Navigator / Contents`,this),ve(n,this))}};r(E,"$Design");let w=E;const I=class I extends oe{constructor(){super(...arguments),this.specification=new Ce}defines(n){for(const s of n.annotations.after(this))s instanceof I&&n.annotations.express(s,!1)}erase(n){n.classes.revert(this)}};r(I,"$Device");let y=I;const j=class j extends y{defines(n){super.defines(n),n.classes.add(this,"pa-phone-device")}};r(j,"$PhoneDevice");let N=j;const H=class H extends y{defines(n){super.defines(n),n.classes.add(this,"pa-tablet-device")}};r(H,"$TabletDevice");let S=H;const q=class q extends y{defines(n){super.defines(n),n.classes.add(this,"pa-desktop-device")}};r(q,"$DesktopDevice");let B=q;const _=class _ extends we{defines(n){n.classes.add(this,"pa-design-alone")}};r(_,"$DesignAlone");let x=_;const G=class G extends ye{constructor(){super(...arguments),this.designs=[".html",".png",".jpg"],this.sizes={phone:[390,844],tablet:[820,1180],desktop:[1536,864]}}get component(){return L}get files(){return super.files.filter(n=>this.designs.includes(n.$type))}get address(){return this.openFile===void 0?"":re.copy(this.openFile.text).trim()}get designBook(){const n=this.book;return n instanceof w?n:void 0}get alone(){const n=this.book?.annotations;return n?.expressed(xe)!==void 0||n?.expressed(x)!==void 0}write(){const n=this.openFile;if(n===void 0||this.hidden)return null;if(this.alone)return i(ie,{children:[this.options(),e("div",{className:"pd-stage",children:this.device(n,"")})]});const s=["phone","tablet","desktop"];return e("div",{className:"pd-previews",children:[2,1,0].map(o=>i("div",{className:`pd-preview pd-${s[o]}`,children:[i("span",{className:"pd-caption",children:[s[o],this.square(this.place(s[o]),`the ${s[o]}`)]}),e("div",{className:"pd-frame",children:this.device(n,s[o],()=>this.choose(n,s[o]))}),this.noting.includes(this.place(s[o]))?this.writing(this.place(s[o]),`the ${s[o]}`):null]},s[o]))})}device(n,s,o){return i("div",{className:"pd-device",children:[i("div",{className:"pd-body",children:[i("div",{className:"pd-screen",children:[this.draw(n,s),o===void 0?null:e("button",{type:"button",className:"pd-open","aria-label":"open this design in a browser tab of its own",onClick:o})]}),e("span",{className:"pd-island"}),e("span",{className:"pd-lens"})]}),e("div",{className:"pd-base"})]})}choose(n,s){const[o,ee]=this.sizes[s]??this.sizes.desktop;open(`${this.address}?device=${s}`,`${n.$identifier}-${s}`,`popup,width=${o},height=${ee}`)}options(){const n=b(Ie),s=[K,J,F];return i("span",{className:"pd-options",children:[e("span",{className:"pd-phone",children:e(n,{annotation:K,family:s,children:"phone"})}),e("span",{className:"pd-tablet",children:e(n,{annotation:J,family:s,children:"tablet"})}),e("span",{className:"pd-desktop",children:e(n,{annotation:F,family:s,children:"desktop"})})]})}draw(n,s){return n.$type!==".html"?e("img",{src:this.address,alt:""}):e("iframe",{src:s===""?this.address:`${this.address}?device=${s}`,title:`${n.$identifier}${n.$type}`,onLoad:this.loaded})}loaded(n){const s=this.designBook;n.currentTarget.contentWindow?.addEventListener("keydown",o=>{o.key.startsWith("Arrow")||s?.key(o)})}$Define(){super.$Define(),this.classes.add(this,"pd-viewer","pd-illustration")}};r(G,"$Viewer");let P=G;const Fe=b(w),V=b(N),Y=b(S),Z=b(B),W=b(x),L=b(P);b(Fe,ae)(Pe);const K=V,J=Y,F=Z,Le=r(()=>i(u,{children:[e(De,{}),i(g,{children:["[The .Public Designs](/inexplicable-phenomena/public-designs/)",e(A,{children:"The"}),e(A,{children:".Public"}),e(A,{children:"Designs"})]}),e(de,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(ce,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(Ae,{children:"The designs of the library, one chapter each."})]}),"chapter$c"),Me=r(()=>i(u,{children:[e(Re,{}),e(T,{}),i(g,{children:[e(T,{}),"[Synopsis](/inexplicable-phenomena/public-designs/)"]}),e(a,{children:"Where the library tries on a new look before wearing it. Every design starts from a book as it is, changes one thing at a time, and waits to be chosen."})]}),"chapter$b"),Ee=r(()=>i(u,{children:[e(We,{}),e(g,{children:"[Table of Contents](/inexplicable-phenomena/public-designs/#table-of-contents)"}),i(p,{children:[e(R,{children:"[The Class Hierarchy](/inexplicable-phenomena/public-designs/#the-class-hierarchy)"}),e(a,{children:e(h,{children:"[The Book](/inexplicable-phenomena/public-designs/#the-book)"})}),e(a,{children:e(h,{children:"[The Design](/inexplicable-phenomena/public-designs/#the-design)"})}),e(a,{children:e(h,{children:"[The Manual](/inexplicable-phenomena/public-designs/#the-manual)"})}),e(a,{children:e(h,{children:"[The Library](/inexplicable-phenomena/public-designs/#the-library)"})}),e(a,{children:e(h,{children:"[The Biography](/inexplicable-phenomena/public-designs/#the-biography)"})})]}),i(p,{children:[e(R,{children:"[On Reference Manuals](/inexplicable-phenomena/public-designs/#on-reference-manuals)"}),e(a,{children:e(h,{children:"[The Manual's Parts](/inexplicable-phenomena/public-designs/#the-manuals-parts)"})}),e(a,{children:e(h,{children:"[The Manual's Questions](/inexplicable-phenomena/public-designs/#the-manuals-questions)"})}),i(a,{children:[e(T,{}),e(D,{children:e(h,{children:"[Public Designs](/inexplicable-phenomena/public-designs/)"})}),e(D,{children:e(h,{children:"[Synopsis](/inexplicable-phenomena/public-designs/#synopsis)"})}),e(D,{children:e(h,{children:"[Table of Contents](/inexplicable-phenomena/public-designs/#table-of-contents)"})})]})]}),i(p,{children:[e(Te,{}),e(R,{children:"[Appendix](/inexplicable-phenomena/public-designs/#the-tools-of-this-book)"}),e(a,{children:e(h,{children:"[The Tools of This Book](/inexplicable-phenomena/public-designs/#the-tools-of-this-book)"})})]})]}),"chapter$a"),je=r(()=>i(u,{children:[e(U,{}),e(k,{children:"The Class Hierarchy"}),e(g,{children:"[The Class Hierarchy](/inexplicable-phenomena/public-designs/#the-class-hierarchy)"}),e(pe,{identifier:"books",type:".svg"}),i(a,{children:["The library is a closed set of four books on one base. ",e(t,{children:"[The Book](/inexplicable-phenomena/public-designs/#the-book)"})," is the base, everything every Book is made of. ",e(t,{children:"[The Design](/inexplicable-phenomena/public-designs/#the-design)"})," and ",e(t,{children:"[The Manual](/inexplicable-phenomena/public-designs/#the-manual)"})," have their own versions of it. ",e(t,{children:"[The Library](/inexplicable-phenomena/public-designs/#the-library)"})," and ",e(t,{children:"[The Biography](/inexplicable-phenomena/public-designs/#the-biography)"})," use it as it is, with a theme and an illustration of their own. Each chapter is a walk through its classes, one figure at a time, with the decision beside each, and the whole model beside the words to browse and annotate."]}),e(c,{identifier:"books",type:".svg",children:`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="206" viewBox="0 0 640 206" font-family="Georgia, 'Times New Roman', serif" font-size="13" fill="currentColor">
<text x="0" y="12" font-size="10" font-weight="600" letter-spacing=".06em" fill="currentColor" fill-opacity=".6">THE FOUR BOOKS, AND THE BASE THEY SHARE</text><path d="M2,29 l5,5 l5,-5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><line x1="7" y1="41" x2="7" y2="101" stroke="currentColor" stroke-opacity=".22"/><text x="18" y="35" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" fill-opacity=".6" >$Book</text><path d="M22,51 l5,5 l5,-5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><line x1="27" y1="63" x2="27" y2="101" stroke="currentColor" stroke-opacity=".22"/><text x="38" y="57" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" >$ReferenceManual</text><path d="M42,73 l5,5 l5,-5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><line x1="47" y1="85" x2="47" y2="101" stroke="currentColor" stroke-opacity=".22"/><text x="58" y="79" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" >$DesignBook</text><text x="145.75" y="79" font-style="italic" font-size="12" fill="currentColor" fill-opacity=".6">was $Design, the book; a stand-in</text><rect x="63" y="93" width="8" height="8" fill="none" stroke="currentColor" stroke-opacity=".5"/><text x="78" y="101" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" >$WristDesignBook</text><text x="202" y="101" font-style="italic" font-size="12" fill="currentColor" fill-opacity=".6">the example</text><path d="M2,117 l5,5 l5,-5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><line x1="7" y1="129" x2="7" y2="145" stroke="currentColor" stroke-opacity=".22"/><text x="18" y="123" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" fill-opacity=".6" >$Subject</text><rect x="23" y="137" width="8" height="8" fill="none" stroke="currentColor" stroke-opacity=".5"/><text x="38" y="145" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" >the library’s catalogue</text><text x="212.75" y="145" font-style="italic" font-size="12" fill="currentColor" fill-opacity=".6">on the base</text><path d="M2,161 l5,5 l5,-5" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/><line x1="7" y1="173" x2="7" y2="189" stroke="currentColor" stroke-opacity=".22"/><text x="18" y="167" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" fill-opacity=".6" >$Autobiography</text><rect x="23" y="181" width="8" height="8" fill="none" stroke="currentColor" stroke-opacity=".5"/><text x="38" y="189" font-family="'JetBrains Mono', 'Cascadia Mono', Consolas, ui-monospace, monospace" font-size="12" fill="currentColor" >the identity book</text><text x="169.25" y="189" font-style="italic" font-size="12" fill="currentColor" fill-opacity=".6">on the base</text>
</svg>
`})]}),"chapter$9"),He=r(()=>i(u,{children:[e(k,{children:"The Class Hierarchy"}),i(g,{children:["[The Book](/inexplicable-phenomena/public-designs/#the-book)",e(v,{children:"Everything Every Book Is Made Of"})]}),e(Be,{identifier:"regions",type:".json"}),i(a,{children:["Every book in this library is read the same way, through three regions, and this chapter is about the book that makes that true. The Navigator stands at the left, the Page in the middle and the Illustrator at the right, and the ",i(t,{children:[e(d,{}),"[Theme](/inexplicable-phenomena/public-reference-manual/#on-themes)"]})," lays them out, three columns on a desktop and one on a phone. Nothing switches a book from one view to another, because there is no other view to switch to. A book is layout, and its chapters are its logical parts, which is the whole idea of the framework in a sentence."]}),e(a,{children:"Each region is something the library already had a word for. The Navigator is the book's table of contents, placed where a reader can use it. The Page is the open chapter, read as a document with nothing of the interface in it. The Illustrator holds what the chapter has to show, the files appended beside it and the illustrations made of them. Whatever else is on the screen belongs to the reader, where a book was left open, the path taken through the library, a note in a margin, a switch pressed, and the last part of this chapter is about how those are kept. A design that needed a fourth kind of thing would have to turn the library into something else first, which is a good reason to distrust it."}),e(a,{children:"The Illustrator beside this chapter holds the two halves of the design. The first is the default design itself, the whole page as a reader meets it, sketched in its own HTML, which the code is built to match, and shown at a desktop, a tablet and a phone, where a press on a device opens it at that size. The second is the abstraction that makes it work: the classes behind every region, drawn in characters, one drawing to a plate. The regions above are a third kind of illustration again, a wireframe that answers a press by saying what was pressed. A design chapter wants all three, since a page can only be judged as a page, a structure can only be judged once its parts are named and connected, and a reader needs a map before either."}),e(a,{children:"Each drawing also stands in this chapter as a figure, set where the text discusses it, numbered and captioned, and the same number and caption stand at the foot of its plate. So the plates are the chapter's illustrated contents. A press on one brings the Page to the passage that discusses it, and a press on a figure brings its plate up beside it, which is what lets a chapter this long stay easy to move through. The names in the drawings are the names in the text, and a press on any of them opens the chapter of the manual that documents the class, in a tab of its own."}),i(a,{children:["Nothing in a drawing is remembered. A tool in the ",e(t,{children:"[appendix](/inexplicable-phenomena/public-designs/#the-tools-of-this-book)"})," captures every class off the code, and every class still planned off the design file beside this chapter, which is where a class is added, moved or renamed. A name that neither holds is drawn plain, and that is exactly how a drawing catches a part of a design that still needs a name."]}),i(p,{children:[e(m,{children:"The Book and Its Types"}),e(l,{name:"Book",children:"The Book, what it has one of and what it holds"}),i(a,{children:["A Book has one ",i(t,{children:[e(d,{}),"[Cover](/inexplicable-phenomena/public-reference-manual/#on-covers)"]}),", one ",i(t,{children:[e(d,{}),"[Synopsis](/inexplicable-phenomena/public-reference-manual/#on-synopses)"]}),", one table of ",i(t,{children:[e(d,{}),"[Contents](/inexplicable-phenomena/public-reference-manual/#on-contents)"]})," and one Theme, and it holds its ",i(t,{children:[e(d,{}),"[Chapters](/inexplicable-phenomena/public-reference-manual/#on-chapters)"]}),", each with an illustration of its own. Those are the parts anyone would name if asked what a book is, and that is the reason for choosing them. The words of a book arrive with their own completeness check, and ",e(t,{children:"[the right abstraction affords the discovery of its own missing pieces](/inexplicable-phenomena/public-identity/#my-semantics)"}),", so a book without one of them looks unfinished to anyone who has ever held a book. On the screen the Cover is drawn as a front, and the book's name stands in the running head above every chapter."]}),e(l,{name:"Manual",children:"The types of book, each a class"}),i(a,{children:["A ",i(t,{children:[e(d,{}),"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"]})," is a Book with parts. It opens at its first part, every numbered chapter stands in one, and its illustrations are listings of the code kept beside each chapter. A ",i(t,{children:[e(d,{}),"[Design Book](/inexplicable-phenomena/public-reference-manual/#on-designs)"]})," is a Reference Manual whose illustrations are designs, and this is one. Each is a class, because a type of book needs what only a class can give it, defaults of its own, a theme registered on it and a specification of what its chapters must hold, and because the sentences hold when read aloud: a reference manual is a book, and a design book is a reference manual."]}),i(a,{children:["So the library's Book is ",e(t,{children:"[subclassed once, at the base](/inexplicable-phenomena/public/#subclass-once-at-the-base)"}),", and every type of book is a class beneath it. A subject that wants a textbook, a project or a blog ",e(t,{children:"[adds one box under Book](/inexplicable-phenomena/public/#three-subjects-worked)"})," and draws no new kind of line. ",e(t,{children:"[The Library](/inexplicable-phenomena/public-designs/#the-library)"})," and ",e(t,{children:"[The Biography](/inexplicable-phenomena/public-designs/#the-biography)"})," use The Book exactly as it is, which is what makes it the default rather than one design among several. The Book was never the hard part. The chapter is, because a chapter has kinds."]})]}),i(p,{children:[e(m,{children:"The Chapter and Its Kinds"}),e(l,{name:"Writing",children:"Writings, each holding the next"}),e(a,{children:"Everything a book draws is a writing, and each writing holds the next: a Book its Chapters, a Chapter its Sections, a Section its Paragraphs under one Heading, and on through the Sentence and the Word to the Letter. That anatomy belongs to the package and is left exactly as it is. What varies from book to book is said of a writing, a Theme of a Book or a Cover of a Chapter, and is never made into a second kind of writing."}),e(l,{name:"Chapter",children:"A Chapter, its Title, and the kinds said of it"}),i(a,{children:["A Chapter has one Title, which may carry a Subtitle, and it holds Sections, Paragraphs and Figures, with a Next and a Previous to turn it. Its kinds are types said of it: a Cover, a Synopsis and the Contents, each ",e(t,{children:"[a type said of one Chapter](/inexplicable-phenomena/public-reference-manual/#a-type-said-of-one-chapter)"}),", then a ",i(t,{children:[e(d,{}),"[Part](/inexplicable-phenomena/public-reference-manual/#on-parts)"]}),", an Append, a Part Cover and ",i(t,{children:[e(d,{}),"[Navigated](/inexplicable-phenomena/public-reference-manual/#on-navigations)"]}),". Any chapter carries any of them with no line written, the sprint, the entry and the post that nobody has written yet included."]}),i(a,{children:["Had the kinds been subclasses, every library that wanted a chapter of its own would have had to write its own Cover, Synopsis and Contents beneath it, once for every kind and again in every library, with an adapter wherever the package had made one of its own. That is the parallel hierarchy, and the expression problem is its general form. Family polymorphism would override the whole family at once, in a language TypeScript is not, and a subclass factory keeps super but must still be applied once for every kind. The package had already answered the question with composition. Its base classes are kept free for whoever extends them, its kinds are types said of a writing, and its annotations behave like a genome, each conferring one trait, so the library ",e(t,{children:"[subclasses Chapter once](/inexplicable-phenomena/public/#subclassing-and-composition)"})," and every kind follows."]}),e(l,{name:"Cover",children:"The Cover, and the Front the Book draws for it"}),i(a,{children:["The Book decides where a thing is drawn and the type says what it is: ",e(t,{children:"[the layout reads types](/inexplicable-phenomena/public/#the-layout-reads-types)"}),". So a Cover is said of the chapter a book opens on, with an Author, a Subject and a Tagline said of it too, and the Book draws a Front for it. Here a type first runs out of reach. It can wrap its writing, mark it and note on it, and it can never replace what its writing writes, so the front is drawn by the Book ",e(t,{children:"[in place of what the cover writes](/inexplicable-phenomena/public-reference-manual/#in-place-of-what-the-cover-writes)"}),". The same limit returns with the Drawing, which answers it the other way."]})]}),i(p,{children:[e(m,{children:"What Is Said of a Writing"}),e(l,{name:"Annotation",children:"What is said of a writing, sorted by what it does"}),i(a,{children:["So much is said of a writing that it has to be sorted by what it does. An Annotation is anything said of a writing, and it confers one property, the one its class is named for. A Format lends its writing a layer and a look, as a Cover, a Synopsis, the Contents, a Theme and a ",i(t,{children:[e(d,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]})," do. A Note holds what was noted of its writing and draws it, so the Note belongs at the head of every annotation that visibly represents something, with the Thought, the Subtitle and the Tagline beneath it. The package's Note draws nothing yet, so seating it there is a change to the package, pitched and not made."]}),i(a,{children:["An annotation has four powers and no others. It weighs in when the binder checks the writing it is said of, it acts on that writing at every draw, it takes back whatever it did before acting again, and it ",e(t,{children:"[draws through a layer or its note](/inexplicable-phenomena/public/#a-type-draws-through-a-layer-or-its-note)"}),", never in place of its writing. Genetics gives the mechanism its structure and writing gives it its meaning, and a part earns its place only where the two agree, which is the test that struck a pair of members from the package in the week they were written."]})]}),i(p,{children:[e(m,{children:"The Navigator"}),e(l,{name:"Navigator",children:"The Contents, as a reader moves through them"}),i(a,{children:["The package supplies the anatomy and the annotations, and what this library adds are the two instruments either side of the Page. The Navigator is the one a reader finds their way with, and it holds the ",i(t,{children:[e(d,{}),"[Content Tree](/inexplicable-phenomena/public-reference-manual/#on-content-trees)"]}),", which is the book's Contents seen as a tree: its Parts, the Chapters in each, and whatever is appended beside a chapter. The tree is designed to read all of that off the model rather than off the written table, which stays a chapter of its own with more to say than a tree can; today it still reads the table's sections and folds, and the model lacks only which part stands inside which. Only the part being read stays open, so the tree says where a reader is and keeps politely quiet about everything else."]}),i(a,{children:["The tree is drawn almost exactly as a code editor draws its file tree, arrows that open and squares at the left, because anyone who has written code already knows how to read one, and ",e(t,{children:"[an affordance a reader already knows is one they never have to learn](/inexplicable-phenomena/public-identity/#my-sense-of-organization)"}),". A library has no files and no folders, though. The file tree is the inspiration for the control and never its semantics, so what the tree holds keeps the library's own words, a part, a chapter and an append, and the names of its rows are still being found."]}),e(Oe,{}),i(a,{children:["Its look is an Option of the Book, one of a family of five said ",e(t,{children:"[one at a time](/inexplicable-phenomena/public-reference-manual/#one-at-a-time)"}),", each taking the others out of expression, so all five can be tried above before one is chosen. Whisper is the one in use."]})]}),i(p,{children:[e(m,{children:"The Illustrator"}),e(l,{name:"Illustrator",children:"One Illustrator, composed of its Illustrations"}),i(a,{children:["The Illustrator is the instrument a chapter illustrates its point with, in the sense in which a speaker illustrates a point. It holds Illustrations, each a figure shown beside the Page instead of in it. A ",i(t,{children:[e(d,{}),"[Listing](/inexplicable-phenomena/public-reference-manual/#on-listings)"]})," shows code, and an ",i(t,{children:[e(d,{}),"[Abstraction](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," is a listing drawn in characters. A Design shows the design of an interface, a Sketch of a page or an ",i(t,{children:[e(d,{}),"[Object Model](/inexplicable-phenomena/public-reference-manual/#on-object-models)"]})," of a codebase. A Picture shows a photograph or a painting, and a Frontispiece shows a book's front beside its title."]}),e(a,{children:"There were three ways to give every book one. A generic would have typed the pane and nothing more, and a subclass for each kind of book would have doubled the hierarchy, a manual's Illustrator beside a design book's beside a biography's, which is the parallel hierarchy again, one level up. So there is one Illustrator, composed of whatever illustrations the open chapter has, and a new kind of book brings a new Illustration and leaves the Illustrator alone. Each Illustration is a class, since each writes what no other can, and each names the file it shows the way a figure does."}),e(a,{children:"On the screen the Illustrator is a container. Each file of the open chapter's illustrations is a tab, at most three in front with a square counting the rest, and a tab can pop out into a browser tab of its own. With more than one tab, Left and Right move through them while Up and Down move the Page, which is how a programmer's hands already like to move. The arrow at the right of its bar slides it over the Page, and turns to bring the Page back."}),i(a,{children:["What a reader presses there is a ",i(t,{children:[e(d,{}),"[Switch](/inexplicable-phenomena/public-reference-manual/#on-switches)"]}),", and a Switch says an Option of the Book. A press ",e(t,{children:"[assigns a fresh value](/inexplicable-phenomena/chemistry/#a-press-assigns-a-fresh-value)"}),": it adds or takes back an annotation, the annotation puts a class on the Book, and the rules that read the class were always in the sheet, so a press costs one paint and remounts nothing. No hook holds state anywhere in the instrument. What lasts is a field, and hover belongs to the stylesheet."]}),i(a,{children:["A ",i(t,{children:[e(d,{}),"[Drawing](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"]})," is the figure this design adds to every book. It sets one drawing of the chapter's Abstraction in the passage that discusses it, while the same drawing stands on its plate in the Illustrator. ",e(t,{children:"[The Illustrator is the immersive place for an illustration](/inexplicable-phenomena/public-identity/#my-sense-of-aesthetics)"}),", and a figure is the same illustration held in the line of reading, so a good page often has both. A Drawing draws through the chapter's own Abstraction, so its boxes, names and links are the plate's, and when the book is bound it says a Referent of itself, which makes it a place the book can turn to. A press on its plate is then an ordinary link, and the book's own bookmark and ",i(t,{children:[e(d,{}),"[journey](/inexplicable-phenomena/public-reference-manual/#on-journeys)"]})," do the rest, back and refresh included. Nothing new was needed to get there."]})]}),i(p,{children:[e(m,{children:"Class or Type"}),e(l,{name:"Test",children:"The test, asked of this chapter's kinds"}),i(a,{children:["Every kind in this chapter answers to ",e(t,{children:"[the same test](/inexplicable-phenomena/public/#the-test)"}),", asked in order, where the first yes decides. Could it stand on more than one class of writing? Then it is a type, which is why a Margin is one, said of a title, a heading, a paragraph or a figure, and why Kept is, said of a book, a note and an option. Could a writing be it and something else of the same rank at once, as a Part Cover covers one part while standing in another? A type again. Is it said after the writing is made, by a reader or by the book when it is bound? Still a type, and an Option, said the moment its Switch is pressed, is the plainest case of all. Only a kind that needs what a class alone gives, a member or a way of writing of its own, becomes a class, and since the test never asks how many books use a kind today, no verdict changes as subjects arrive."]}),i(a,{children:["The Drawing is that kind. A Figure writes the whole of the file it names, and a Drawing writes one drawing of it with a number and a caption, which a type said of a Figure could wrap, mark and annotate but ",e(t,{children:"[never write](/inexplicable-phenomena/public/#a-type-cannot-change-what-its-writing-writes)"}),". So it is a class, and the sentence a subclass has to make true is true: a drawing is a figure. It is also exactly the extension the package's Figure was made for, a class under Figure that changes what it writes, and it keeps a specification of its own. A drawing names one its file holds, stands beside the abstraction that shows that file and stands once in its chapter, and the drawings of a chapter stand in the order of their file. The Cover met the same limit and the Book drew around it. The Drawing meets it with a class, because what it changes is precisely what a type cannot reach."]})]}),i(p,{children:[e(m,{children:"The Theme"}),e(l,{name:"Theme",children:"One paper, one ink and one type, and a book's accents"}),i(a,{children:["A theme is not a kind of writing. It is a set of values said of a Book, one paper, one ink and one type, and a book changes only its accents, the way atlas.love changes its colors for each photograph. Every color is named and sampled from something real, with a line beside it saying where it came from. The theme of a type of book is ",e(t,{children:"[registered once](/inexplicable-phenomena/chemistry/#a-stand-in-is-registered-once-before-anything-draws)"})," on that type, which is how this book wears its own and why a Library Theme and an Identity Theme are planned beside the manual's, and every rule ",e(t,{children:"[reaches its values through the theme that provides them](/inexplicable-phenomena/chemistry/#a-theme-reaches-every-rule-through-the-chemical-that-provides-it)"}),"."]}),i(a,{children:["Dark and light carry meaning here rather than decoration. ",e(t,{children:"[Light is the Page and dark is the illustration](/inexplicable-phenomena/public-identity/#my-sense-of-aesthetics)"}),", the place a reader reads beside the place a reader looks, so the default book is a stripe of one against the other. A Chapter weighs in one level down through a Chapter Theme, a Format whose theme extends its Book's, because themes nest and the nearer one provides, and the Book's values and the Chapter's both stay within reach."]})]}),i(p,{children:[e(m,{children:"What a Book Keeps"}),e(l,{name:"Kept",children:"What survives a refresh, said of a writing"}),e(a,{children:"A browser keeps four things of a library between visits: where each book was left open, the path taken through the library in a day, what the reader pressed, and what the reader wrote. The first name offered for whatever holds them was a reader. A reader is a person, and a person is not in the library; the package says as much, naming its reader once, in the clause that a reaction holds how its writing struck its reader. What is in the library is what the person leaves behind."}),i(a,{children:["The library's own words already hold three of the four. A bookmark is where a book was left open, and the package's Book keeps one. A journey is the path taken, and ",e(t,{children:"[On Journeys](/inexplicable-phenomena/public-reference-manual/#on-journeys)"})," says it is kept in the browser and starts again each morning. A note holds what was noted of its writing. The fourth, what was pressed, is an Option, said of the Book. None of them wants a holder; each of them wants to be kept. Reading, the dual of Writing, was weighed and set aside, since a reading is of one book and the keeping is of the library, and Copy, the library's physical word, collides with the verb."]}),i(a,{children:["So the statefulness of the library is one word, said of a writing: kept. Kept is said of a Book, and its bookmark survives a refresh. Kept is said of a Note, and the note survives, by its place. Kept is said of an Option, and whether it is said survives. Kept is the library's one reach into chemistry, where ",e(t,{children:"[an atom's fields survive](/inexplicable-phenomena/chemistry/#state-shared-across-a-page-is-an-atom-made-once)"})," by the same means, and a bookmark, a note and a yes or a no are ",e(t,{children:"[all an atom can keep](/inexplicable-phenomena/chemistry/#an-atom-keeps-only-strings-numbers-booleans-and-null)"}),", so Kept asks nothing of chemistry that chemistry does not already give. Journey and Notes, which reach past the package today, are the two classes it replaces."]}),e(a,{children:"A kept note is kept by its place: the book, the chapter, the writing's position in the chapter and its first words. The position survives a rewording, and the words say which paragraph it was when the chapter is reordered. Every writing can say its place."}),i(a,{children:["A ",i(t,{children:[e(d,{}),"[Margin](/inexplicable-phenomena/public-reference-manual/#on-margins)"]})," is said of a title, a heading, a paragraph or a figure: a square after the writing, shown under the pointer, and the note beneath it. Reviewing is the Option that says a Margin of every writing in the book, always there and off until asked. A design book ",e(t,{children:"[says a margin of every writing](/inexplicable-phenomena/public-reference-manual/#says-a-margin-of-every-writing)"})," already, and the square at the head of its Navigator is Reviewing's switch: two short lines in a square while the notes are hidden, the slightest sense of a note, and a plain square in the margin's blue while they show. The Notes atom keeps the notes, and whether that square is pressed, until Kept is built, and goes when it is."]}),e(a,{children:"A chapter is read as a document, a title, headings, paragraphs and figures, with nothing of the interface in it until the reader asks for it, and a book that is not reviewing holds nothing but its writing."})]}),i(p,{children:[e(m,{children:"The Names"}),e(l,{name:"Names",children:"The first name, and the name of the thing"}),e(a,{children:"A name says what a thing is, in a word anyone already uses, and most of the first names here were names of the screen. A viewer became the Illustrator once it was clear that what it holds is not files but a point being illustrated. A sidebar became the Navigator, since a name says what a thing is and where it stands is the Theme's to decide. A diagram became an Abstraction, an illustration drawn in characters that any book may have, and the plate a drawing stands on in the Illustrator kept its name while the figure that sets it in the text became a Drawing. The reader became what a reader leaves behind, which the language of books had named centuries ago, and the modes went altogether, since what a reader chooses is an Option."}),e(a,{children:"A subclass is a sentence that has to be true, and every class here reads as one: a Reference Manual is a Book, a Design Book is a Reference Manual, a Drawing is a Figure. True is not enough on its own, though. A cover is a chapter, in English, and the Cover is still a type, because a class would have had every other kind of chapter written again beneath it. Where two things wanted one name, one of them took a longer one, as the book of designs became the Design Book and left Design to the illustration. The rows of the content tree are the names still being found."})]}),e(L,{}),e(Q,{}),e(c,{identifier:"page",type:".html",children:"/inexplicable-phenomena/design/1.1-the-book~page.html"}),e(c,{identifier:"regions",type:".json",children:`{
    "title": "The Three Regions",
    "devices": {
        "desktop": { "caption": "A desktop: three columns, laid out by the Theme. Press a region.", "ratio": 1.75 },
        "phone": { "caption": "A phone: one column, the same three regions stacked.", "ratio": 0.5 }
    },
    "regions": [
        {
            "name": "Navigator",
            "kind": "navigator",
            "lines": 7,
            "says": "The Navigator: the book's parts and chapters, and where you are among them.",
            "boxes": { "desktop": [3, 5, 17, 90], "phone": [5, 4, 90, 12] }
        },
        {
            "name": "Page",
            "kind": "page",
            "lines": 14,
            "covered": true,
            "says": "The Page: the chapter, read as a document, with nothing of the interface in it.",
            "boxes": { "desktop": [22, 5, 44, 90], "phone": [5, 18, 90, 48] }
        },
        {
            "name": "Illustrator",
            "kind": "illustrator",
            "lines": 10,
            "plates": [4, 3, 3],
            "says": "The Illustrator slides over the Page, as its arrow does. Press it again to bring the Page back.",
            "boxes": { "desktop": [68, 5, 29, 90], "phone": [5, 68, 90, 28], "desktop slid": [22, 5, 75, 90] }
        }
    ]
}
`}),e(c,{identifier:"abstraction",type:".txt",children:`[ Book ]
                ┌────────┐
                │  Book  │
                └───┬────┘
      has one ◆─────┼─────────────┬────────────┐
   ┌───────┐  ┌──────────┐  ┌──────────┐  ┌───────┐
   │ Cover │  │ Synopsis │  │ Contents │  │ Theme │
   └───────┘  └──────────┘  └──────────┘  └───────┘
                    │ holds many ◆
               ┌──────────┐
               │ Chapter  │ ─── its own illustration
               └──────────┘

   ┌──────────────────┐  is a △   ┌─────────────┐
   │ Reference Manual │ ────────▶ │    Book     │
   └──────────────────┘           └─────────────┘

[ Manual ]
  ┌──────────────────┐  is a △   ┌──────┐
  │ Reference Manual │ ────────▶ │ Book │
  └────────┬─────────┘           └──────┘
           │ ◆ holds many
  ┌────────┴─────────┐
  │ Chapter          │  ‹Part Cover›  ‹Part›
  └──────────────────┘
     read in three regions: the Navigator, the Page,
     and the Illustrator with its Listings

  ┌─────────────┐  is a △   ┌──────────────────┐
  │ Design Book │ ────────▶ │ Reference Manual │
  └─────────────┘           └──────────────────┘

[ Writing ]
  ┌─────────────┐
  │ Book        │  ‹Theme›  ‹Paginated›
  └──────┬──────┘
         │ ◆ holds many
  ┌──────┴──────┐
  │ Chapter     │  ‹Cover›  ‹Synopsis›  ‹Contents›
  └──────┬──────┘  ‹Part›  ‹Append›
         │ ◆ holds many
  ┌──────┴──────┐
  │ Section     │ ◆ has one ── Heading
  └──────┬──────┘
         │ ◆
     Paragraph ◆ Sentence ◆ Word ◆ Letter

[ Chapter ]
  ┌─────────────┐   ◆ has one   ┌───────┐
  │ Chapter     │ ────────────▶ │ Title │  ‹Subtitle›
  └──────┬──────┘               └───────┘
         │  ‹Cover›¹  ‹Synopsis›¹  ‹Contents›¹  ‹Part›  ‹Append›
         │  ‹Part Cover›  ‹Navigated›
         │ ◆ holds many
  ┌──────┴──────┐
  │ Section     │ ◆ has one ── Heading
  └──────┬──────┘
         │ ◆ holds many
     Paragraph  ‹Margin›     Figure     Next · Previous

[ Cover ]
  ┌─────────────┐
  │ Chapter     │  ‹Cover›¹  ‹Author›  ‹Subject›  ‹Tagline›
  └──────┬──────┘
         │ ◆ has one
  ┌──────┴──────┐
  │ Title       │  ‹Title Line›  ‹Subtitle›
  └─────────────┘

  ┌─────────────┐
  │ Front       │ ─── the Book draws its cover as a front
  └─────────────┘

[ Annotation ]
  ┌────────────┐
  │ Annotation │  what is said of a writing
  └──┬─────────┘
     △
     ├── Format       lends its writing a layer and a look
     │     △── Cover · Synopsis · Contents · Theme · Margin
     ├── Note         holds what was noted of its writing
     │     △── Thought · Subtitle · Tagline
     ├── Biography  △── Autobiography
     ├── Part         said of a chapter
     └── Append       said of a chapter

[ Navigator ]
  ┌──────────────┐
  │ Navigator    │  how a reader finds their way
  └──────┬───────┘
         │ ◆ has one
  ┌──────┴───────┐
  │ Content Tree │  the Contents, drawn the way a code
  └──────┬───────┘  editor draws its file tree
         │ ◆ holds many
  ┌──────┴───────┐
  │ Part         │  opens and shuts
  └──────┬───────┘
         │ ◆ holds many
  ┌──────┴───────┐
  │ Chapter      │  opens to what is appended beside it
  └──────┬───────┘
         │ ◆ holds many
  ┌──────┴───────┐
  │ Append       │  a resource: code, a drawing, a design
  └──────────────┘
    the file tree is the inspiration for the control,
    and the library is what it holds

[ Illustrator ]
  ┌─────────────┐
  │ Illustrator │  beside the Page, or slid over it
  └──────┬──────┘
         │ ◆ holds many
  ┌──────┴───────┐
  │ Illustration │  a Figure shown beside the Page
  └──┬───────────┘
     △
     ├── Listing        code, and the Abstraction
     ├── Design         a Sketch or an Object Model
     ├── Picture        a photograph or a painting
     └── Frontispiece   the front, beside the title

  ┌─────────┐   ◆ has one   ┌─────────────┐
  │ Drawing │ ────────────▶ │ Abstraction │  the same drawing, on the Page
  └─────────┘               └─────────────┘

  ┌────────┐   says   ┌────────┐
  │ Switch │ ───────▶ │ Option │  what a reader pressed
  └────────┘          └────────┘

[ Test ]
  asked of each kind in order; the first yes decides

  Margin        any   said of a title, a heading, a figure   a type
  Kept          any   said of a book, a note, an option      a type
  Part Cover    many  covers a part and stands in another    a type
  Content Tree  late  said by the Book at bind               a type
  Option        late  said when a Switch is pressed          a type
  Navigator     is    writes the tree and the turns          a class
  Illustration  is    writes what it shows                   a class
  Drawing       is    writes one drawing, captioned          a class

[ Theme ]
  ┌───────┐
  │ Theme │  said of a Book: one paper, one ink, one type
  └──┬────┘
     △
     ├── Library Theme
     └── Identity Theme

  ┌───────────────┐   ◆ has one   ┌───────┐
  │ Chapter Theme │ ────────────▶ │ Theme │  extends its Book's
  └───────────────┘               └───────┘
     a Format said of a Chapter, one level down

[ Kept ]
  ┌──────┐
  │ Kept │  said of a writing, it survives a refresh
  └──┬───┘
     ├── of a Book      its bookmark
     ├── of a Note      by its place
     └── of an Option   whether it is said

  ┌───────┐   ┌─────────┐
  │ Notes │   │ Journey │  atoms today, which Kept replaces
  └───────┘   └─────────┘

[ Names ]
  a name says what a thing is, in a word anyone uses

  viewer           Illustrator    holds what a chapter illustrates
  sidebar          Navigator      what it is, not where it stands
  folder · file    Part · Chapter · Append
                                  the file tree lends the look only
  diagram          Abstraction    an illustration drawn in characters
  plate            Drawing        the figure of one drawing
  reader           Kept           what a reader leaves behind
  page · editor    Option         what a reader chose, never a mode
`}),e(c,{identifier:"model",type:".json",children:`{
 "captured": "2026-12-15",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "an archive holds a direction its writing took that the work left behind"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a comment holds what was said about its writing"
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
   "standing": "standing",
   "says": [
    "a correction holds what was wrong before its writing and what is right"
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
   "standing": "standing",
   "says": [
    "a description holds what its writing is"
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
   "standing": "standing",
   "says": [
    "a formalism holds the definition, notation or construction its writing introduces"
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
   "standing": "standing",
   "says": [
    "an idea holds what might be made of its writing"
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
   "standing": "standing",
   "says": [
    "an importance holds why its writing matters to its author"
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
   "standing": "standing",
   "says": [
    "a matter holds what its writing is about"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a note holds what was noted of its writing"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a question holds what its writing leaves open"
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
   "standing": "standing",
   "says": [
    "a reaction holds how its writing struck its reader"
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
   "standing": "standing",
   "says": [
    "a remark holds what is asserted of its writing"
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
   "standing": "standing",
   "says": [
    "a reminder holds what to carry forward from its writing"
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
   "standing": "standing",
   "says": [
    "a result holds what its writing states, reaches or circles"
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
   "standing": "standing",
   "says": [
    "a revision holds what its writing replaces or changes, and where the earlier form stands"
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
   "standing": "standing",
   "says": [
    "a summary holds what its writing comes to"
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
   "standing": "standing",
   "says": [
    "a thought holds what its writing prompted"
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
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a figure names an append its chapter holds"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "an author is said of a cover"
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
   "standing": "standing",
   "says": [
    "a subject is said of a cover"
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
   "standing": "standing",
   "says": [
    "a topic is said of a cover"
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
   "standing": "standing",
   "says": [
    "about is said of a cover",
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
   "standing": "standing",
   "says": [
    "a next stands in a chapter",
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
   "standing": "standing",
   "says": [
    "paginated is said of a book"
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
   "standing": "standing",
   "says": [
    "a part is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a previous stands in a chapter",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a title is in a chapter",
    "a title holds the link the compiler gives it"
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
   "standing": "standing",
   "says": [
    "an append is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a level is said of a composition",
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
   "standing": "standing",
   "says": [
    "a strict composition holds parts at its level or one below"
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
   "standing": "standing",
   "says": [
    "a permissive composition holds parts at or below its level"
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
   "standing": "standing",
   "says": [
    "open is said of a composition"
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
   "standing": "standing",
   "says": [
    "a closed composition holds only writing"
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
   "standing": "standing",
   "says": [
    "inline is said of a composition"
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
   "standing": "standing",
   "says": [
    "block is said of a composition"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a letter holds no composition"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a list is said of a composition with parts"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a means says what it means"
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
   "standing": "standing",
   "says": [
    "a mention says what it mentions"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a reference holds the address its writing means"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a referent holds the id its writing answers to",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a table is said of a composition",
    "a table has the rows it says",
    "a table has the columns it says"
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
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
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
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "standing",
   "says": [
    "a subtitle is said of a title",
    "a subtitle holds its line"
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a tagline is said of a cover"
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
   "standing": "standing",
   "says": [
    "a title line is said of a title",
    "the lines of a title say the title\\\\'s own name"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "navigated is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a part cover is said of a chapter",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
     "signature": "shown = false",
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
   "standing": "standing",
   "says": [
    "a margin is said of a title, a heading, a paragraph or a figure",
    "a margin knows its place"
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
     "name": "$noting",
     "signature": "$noting = false",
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
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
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
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$NotesSwitch",
   "name": "$NotesSwitch",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "standing",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held: [string, $PublicChapter | undefined]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $PublicChapter | undefined",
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
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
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
     "name": "go",
     "signature": "go(place: string | undefined): void",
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
   "id": "manual/$DesignBook",
   "name": "$DesignBook",
   "base": "$ReferenceManual",
   "baseId": "manual/$ReferenceManual",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Design",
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
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Alone",
   "name": "$Alone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$DesignAlone",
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
   "id": "manual/$Sketch",
   "name": "$Sketch",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Viewer",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "sizes",
     "signature": "sizes: Record<string, [number, number]>",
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
     "name": "address",
     "signature": "get address(): string",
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
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "choose",
     "signature": "choose(file: $Append, device: string): void",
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
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ],
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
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
   "standing": "standing",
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
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "standing",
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
     "name": "$chosen",
     "signature": "$chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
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
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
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
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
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
     "name": "drawings",
     "signature": "drawings = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$spot",
     "signature": "$spot = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$over",
     "signature": "$over = ''",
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
     "name": "drawingOf",
     "signature": "drawingOf(plate: Plate): $Drawing | undefined",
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
     "signature": "lit(index: number): string",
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
     "signature": "figure(plate: Plate, drawing: $Drawing): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Art): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Art, index: number): ReactNode",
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
     "signature": "caption(drawing: $Drawing): ReactNode",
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
     "signature": "piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(name: string, y: number, x: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(name: string, spot: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(name: string): void",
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
   "id": "manual/$Drawing",
   "name": "$Drawing",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
   "says": [
    "a drawing names one its file holds",
    "a drawing stands beside the abstraction that shows its file",
    "a drawing stands once in its chapter",
    "the drawings of a chapter stand in the order of their file"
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
     "name": "$Drawing",
     "signature": "$Drawing(...chemicals: $Chemical[])",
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
     "name": "bring",
     "signature": "bring(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reveal",
     "signature": "reveal(): void",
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
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "standing",
   "says": [],
   "members": [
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
   "standing": "standing",
   "says": [
    "every chapter of a reference manual stands in a part"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "standing",
   "says": [
    "an appendix is said of a part of a table of contents"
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
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$cover",
     "signature": "$cover: $Chapter | undefined",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
     "name": "at",
     "signature": "get at(): number",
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
   "id": "manual/$ContentTree",
   "name": "$ContentTree",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a content tree is said of a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, .pd-files…",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
    "this is said of a book"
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
   "id": "manual/$PageMode",
   "name": "$PageMode",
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
   "standing": "standing",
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
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "standing",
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
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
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
   "id": "manual/$Square",
   "name": "$Square",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.4-on-squares~code.tsx",
   "chapter": "On Squares",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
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
     "name": "$Square",
     "signature": "$Square(...chemicals: $Chemical[])",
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
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
   "says": [
    "a salience is said of a reference"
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "standing": "standing",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentTree | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Design",
   "name": "$Design",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $DesignBook | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "browse",
     "signature": "browse(): void",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Frontispiece",
   "name": "$Frontispiece",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Chapter | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`}),e(c,{identifier:"design",type:".ts",children:`declare class $Navigator extends $Paragraph {
    get tree(): $ContentTree | undefined;
    get chapters(): $Chapter[];
    walk(step: number): void;
}

declare class $Illustration extends $Figure {
    get follows(): boolean;
    get switches(): Given<$Annotation>[];
}

declare class $Listing extends $Illustration {}

declare class $Design extends $Illustration {
    get designBook(): $DesignBook | undefined;
    browse(): void;
}

declare class $Sketch extends $Design {
    get device(): $Device | undefined;
    walk(step: number): void;
}

declare class $ObjectModel extends $Design {}

declare class $Picture extends $Illustration {
    get follows(): true;
    get nearest(): $Figure | undefined;
}

declare class $Frontispiece extends $Illustration {
    get front(): $Chapter | undefined;
}

declare class $Alone extends $Option {}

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

declare class $ChapterTheme extends $Format {
    get theme(): $Theme;
}

declare class $DesignBook extends $ReferenceManual {}

declare class $LibraryTheme extends $Theme {}

declare class $IdentityTheme extends $Theme {}
`})]}),"chapter$8"),qe=r(()=>i(u,{children:[e(k,{children:"The Class Hierarchy"}),i(g,{children:["[The Design](/inexplicable-phenomena/public-designs/#the-design)",e(v,{children:"A Type of Illustration, of Two Interfaces"})]}),e($,{root:"manual/$DesignBook manual/$Device"}),i(a,{children:["The book of designs reads as a ",e(t,{children:"[Reference Manual](/inexplicable-phenomena/public-designs/#the-manual)"})," does, with Designs where the Manual has Listings, so it takes another name, Design Book, and frees Design for the illustration. A Device is said of the Book, one at a time."]}),e($,{root:"planned/$Design"}),i(a,{children:["A Design is an Illustration of an interface, and there are two interfaces, so two kinds. A Sketch is the design of a user interface: a page on the Book's device, opened in a tab of its own by a press, where it can be seen at every size. An Object Model is the design of a coder interface, a codebase: its classes as a hierarchy a reader presses open, each with its members and what it says, and a square in its margin for a note. The Object Model is built, in ",e(t,{children:"[On Object Models](/inexplicable-phenomena/public-reference-manual/#on-object-models)"}),", and this book is the first to use it."]}),e($,{root:"manual/$Hierarchy"}),e(a,{children:"The Hierarchy is the figure an Object Model draws and the words draw, starting at one class or at every root; what it shows is captured off the code and off the design file, never remembered."}),e($,{root:"manual/$Abstraction"}),i(a,{children:["An Abstraction is an illustration drawn in characters, light on dark, and any book may have one; a Code Abstraction is the kind a design book keeps of its code. Its drawings go down the Illustrator, each on a plate of its own; a press on one takes the Page to the Drawing that discusses it, the same drawing set as a figure in the words, and a press on a box opens the place that documents the class, in a tab of its own. Both are built, in ",e(t,{children:"[On Abstractions](/inexplicable-phenomena/public-reference-manual/#on-abstractions)"})," and ",e(t,{children:"[On Code Abstractions](/inexplicable-phenomena/public-reference-manual/#on-code-abstractions)"}),"."]}),e(a,{children:"A Figure on the Page holds an illustration, with its caption and its controls, and the same illustration stands in the Illustrator, the more immersive space, so a page often shows one in both."}),e(a,{children:"A Sketch is drawn in HTML and a Code Abstraction in characters, and both are designs. Is Design a class they both extend, or a type said of either in a design book, carrying its versions and its devices? Both are drawn beside."}),e(a,{children:"Design Book or Sketchbook, Sketch or Screen, Object Model or Class Hierarchy are open."}),e(Q,{}),e(C,{}),e(c,{identifier:"abstraction",type:".txt",children:`[ Abstraction ]
  ┌──────────────┐
  │ Illustration │  planned: what the Illustrator shows
  └──────┬───────┘
         △ is a
  ┌──────┴───────────┐
  │ Abstraction      │  drawn in characters, light on dark, any book
  └──────┬───────────┘
         △ is a
  ┌──────┴───────────┐
  │ Code Abstraction │  of code, in a design book
  └──────────────────┘
    a drawing goes to its section; a box opens its page

[ Figure ]
  ┌─────────────┐   ◆ has one   ┌──────────────┐
  │ Figure      │ ────────────▶ │ Illustration │
  └─────────────┘               └──────────────┘
    on the Page, with its caption and its controls;
    the same illustration stands in the Illustrator

[ Design ]
  as a class                         as a type said of it
  ┌─────────────┐                    ┌──────────────────┐
  │ Design      │                    │ Sketch           │  ‹Design›
  └──────┬──────┘                    └──────────────────┘
         △ is a                      ┌──────────────────┐
         ├── Sketch                  │ Code Abstraction │  ‹Design›
         └── Code Abstraction ?      └──────────────────┘
`}),e(c,{identifier:"model",type:".json",children:`{
 "captured": "2026-12-15",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "an archive holds a direction its writing took that the work left behind"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a comment holds what was said about its writing"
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
   "standing": "standing",
   "says": [
    "a correction holds what was wrong before its writing and what is right"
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
   "standing": "standing",
   "says": [
    "a description holds what its writing is"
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
   "standing": "standing",
   "says": [
    "a formalism holds the definition, notation or construction its writing introduces"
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
   "standing": "standing",
   "says": [
    "an idea holds what might be made of its writing"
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
   "standing": "standing",
   "says": [
    "an importance holds why its writing matters to its author"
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
   "standing": "standing",
   "says": [
    "a matter holds what its writing is about"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a note holds what was noted of its writing"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a question holds what its writing leaves open"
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
   "standing": "standing",
   "says": [
    "a reaction holds how its writing struck its reader"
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
   "standing": "standing",
   "says": [
    "a remark holds what is asserted of its writing"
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
   "standing": "standing",
   "says": [
    "a reminder holds what to carry forward from its writing"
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
   "standing": "standing",
   "says": [
    "a result holds what its writing states, reaches or circles"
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
   "standing": "standing",
   "says": [
    "a revision holds what its writing replaces or changes, and where the earlier form stands"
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
   "standing": "standing",
   "says": [
    "a summary holds what its writing comes to"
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
   "standing": "standing",
   "says": [
    "a thought holds what its writing prompted"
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
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a figure names an append its chapter holds"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "an author is said of a cover"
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
   "standing": "standing",
   "says": [
    "a subject is said of a cover"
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
   "standing": "standing",
   "says": [
    "a topic is said of a cover"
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
   "standing": "standing",
   "says": [
    "about is said of a cover",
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
   "standing": "standing",
   "says": [
    "a next stands in a chapter",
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
   "standing": "standing",
   "says": [
    "paginated is said of a book"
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
   "standing": "standing",
   "says": [
    "a part is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a previous stands in a chapter",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a title is in a chapter",
    "a title holds the link the compiler gives it"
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
   "standing": "standing",
   "says": [
    "an append is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a level is said of a composition",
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
   "standing": "standing",
   "says": [
    "a strict composition holds parts at its level or one below"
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
   "standing": "standing",
   "says": [
    "a permissive composition holds parts at or below its level"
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
   "standing": "standing",
   "says": [
    "open is said of a composition"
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
   "standing": "standing",
   "says": [
    "a closed composition holds only writing"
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
   "standing": "standing",
   "says": [
    "inline is said of a composition"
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
   "standing": "standing",
   "says": [
    "block is said of a composition"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a letter holds no composition"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a list is said of a composition with parts"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a means says what it means"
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
   "standing": "standing",
   "says": [
    "a mention says what it mentions"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a reference holds the address its writing means"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a referent holds the id its writing answers to",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a table is said of a composition",
    "a table has the rows it says",
    "a table has the columns it says"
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
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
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
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "standing",
   "says": [
    "a subtitle is said of a title",
    "a subtitle holds its line"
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a tagline is said of a cover"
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
   "standing": "standing",
   "says": [
    "a title line is said of a title",
    "the lines of a title say the title\\\\'s own name"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "navigated is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a part cover is said of a chapter",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
     "signature": "shown = false",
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
   "standing": "standing",
   "says": [
    "a margin is said of a title, a heading, a paragraph or a figure",
    "a margin knows its place"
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
     "name": "$noting",
     "signature": "$noting = false",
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
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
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
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$NotesSwitch",
   "name": "$NotesSwitch",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "standing",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held: [string, $PublicChapter | undefined]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $PublicChapter | undefined",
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
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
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
     "name": "go",
     "signature": "go(place: string | undefined): void",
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
   "id": "manual/$DesignBook",
   "name": "$DesignBook",
   "base": "$ReferenceManual",
   "baseId": "manual/$ReferenceManual",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Design",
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
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Alone",
   "name": "$Alone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$DesignAlone",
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
   "id": "manual/$Sketch",
   "name": "$Sketch",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Viewer",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "sizes",
     "signature": "sizes: Record<string, [number, number]>",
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
     "name": "address",
     "signature": "get address(): string",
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
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "choose",
     "signature": "choose(file: $Append, device: string): void",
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
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ],
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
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
   "standing": "standing",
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
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "standing",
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
     "name": "$chosen",
     "signature": "$chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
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
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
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
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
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
     "name": "drawings",
     "signature": "drawings = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$spot",
     "signature": "$spot = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$over",
     "signature": "$over = ''",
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
     "name": "drawingOf",
     "signature": "drawingOf(plate: Plate): $Drawing | undefined",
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
     "signature": "lit(index: number): string",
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
     "signature": "figure(plate: Plate, drawing: $Drawing): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Art): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Art, index: number): ReactNode",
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
     "signature": "caption(drawing: $Drawing): ReactNode",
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
     "signature": "piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(name: string, y: number, x: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(name: string, spot: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(name: string): void",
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
   "id": "manual/$Drawing",
   "name": "$Drawing",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
   "says": [
    "a drawing names one its file holds",
    "a drawing stands beside the abstraction that shows its file",
    "a drawing stands once in its chapter",
    "the drawings of a chapter stand in the order of their file"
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
     "name": "$Drawing",
     "signature": "$Drawing(...chemicals: $Chemical[])",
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
     "name": "bring",
     "signature": "bring(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reveal",
     "signature": "reveal(): void",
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
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "standing",
   "says": [],
   "members": [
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
   "standing": "standing",
   "says": [
    "every chapter of a reference manual stands in a part"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "standing",
   "says": [
    "an appendix is said of a part of a table of contents"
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
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$cover",
     "signature": "$cover: $Chapter | undefined",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
     "name": "at",
     "signature": "get at(): number",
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
   "id": "manual/$ContentTree",
   "name": "$ContentTree",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a content tree is said of a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, .pd-files…",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
    "this is said of a book"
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
   "id": "manual/$PageMode",
   "name": "$PageMode",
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
   "standing": "standing",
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
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "standing",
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
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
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
   "id": "manual/$Square",
   "name": "$Square",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.4-on-squares~code.tsx",
   "chapter": "On Squares",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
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
     "name": "$Square",
     "signature": "$Square(...chemicals: $Chemical[])",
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
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
   "says": [
    "a salience is said of a reference"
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "standing": "standing",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentTree | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Design",
   "name": "$Design",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $DesignBook | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "browse",
     "signature": "browse(): void",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Frontispiece",
   "name": "$Frontispiece",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Chapter | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`})]}),"chapter$7"),_e=r(()=>i(u,{children:[e(k,{children:"The Class Hierarchy"}),i(g,{children:["[The Manual](/inexplicable-phenomena/public-designs/#the-manual)",e(v,{children:"Parts, Specifications and Code"})]}),e($,{root:"manual/$ReferenceManual"}),i(a,{children:["A ",e(t,{children:"[Reference Manual](/inexplicable-phenomena/public-reference-manual/#on-manuals)"})," is a ",e(t,{children:"[Book](/inexplicable-phenomena/public-designs/#the-book)"})," with Parts. It opens at its first Part, every numbered Chapter stands in one, each Chapter opens with a ",e(t,{children:"[Specification](/inexplicable-phenomena/public-reference-manual/#on-specifications)"}),", and its Illustrations are Listings, one for every text file beside a Chapter. It keeps everything that reads today and changes only what draws it."]}),e($,{root:"manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing"}),e(a,{children:"Parts nest, and the model does not know it: a Part says only its name, so a Part's cover writes the Part it stands in and titles the Part it covers, and the Navigator reads the nesting as it reads everything else. The Appendix is every Book's, written here because the Manual has one. Whether a chapter's index belongs in the model is open."}),e(C,{}),e(c,{identifier:"model",type:".json",children:`{
 "captured": "2026-12-15",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "an archive holds a direction its writing took that the work left behind"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a comment holds what was said about its writing"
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
   "standing": "standing",
   "says": [
    "a correction holds what was wrong before its writing and what is right"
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
   "standing": "standing",
   "says": [
    "a description holds what its writing is"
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
   "standing": "standing",
   "says": [
    "a formalism holds the definition, notation or construction its writing introduces"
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
   "standing": "standing",
   "says": [
    "an idea holds what might be made of its writing"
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
   "standing": "standing",
   "says": [
    "an importance holds why its writing matters to its author"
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
   "standing": "standing",
   "says": [
    "a matter holds what its writing is about"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a note holds what was noted of its writing"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a question holds what its writing leaves open"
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
   "standing": "standing",
   "says": [
    "a reaction holds how its writing struck its reader"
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
   "standing": "standing",
   "says": [
    "a remark holds what is asserted of its writing"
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
   "standing": "standing",
   "says": [
    "a reminder holds what to carry forward from its writing"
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
   "standing": "standing",
   "says": [
    "a result holds what its writing states, reaches or circles"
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
   "standing": "standing",
   "says": [
    "a revision holds what its writing replaces or changes, and where the earlier form stands"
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
   "standing": "standing",
   "says": [
    "a summary holds what its writing comes to"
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
   "standing": "standing",
   "says": [
    "a thought holds what its writing prompted"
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
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a figure names an append its chapter holds"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "an author is said of a cover"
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
   "standing": "standing",
   "says": [
    "a subject is said of a cover"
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
   "standing": "standing",
   "says": [
    "a topic is said of a cover"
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
   "standing": "standing",
   "says": [
    "about is said of a cover",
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
   "standing": "standing",
   "says": [
    "a next stands in a chapter",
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
   "standing": "standing",
   "says": [
    "paginated is said of a book"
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
   "standing": "standing",
   "says": [
    "a part is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a previous stands in a chapter",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a title is in a chapter",
    "a title holds the link the compiler gives it"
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
   "standing": "standing",
   "says": [
    "an append is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a level is said of a composition",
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
   "standing": "standing",
   "says": [
    "a strict composition holds parts at its level or one below"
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
   "standing": "standing",
   "says": [
    "a permissive composition holds parts at or below its level"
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
   "standing": "standing",
   "says": [
    "open is said of a composition"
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
   "standing": "standing",
   "says": [
    "a closed composition holds only writing"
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
   "standing": "standing",
   "says": [
    "inline is said of a composition"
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
   "standing": "standing",
   "says": [
    "block is said of a composition"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a letter holds no composition"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a list is said of a composition with parts"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a means says what it means"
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
   "standing": "standing",
   "says": [
    "a mention says what it mentions"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a reference holds the address its writing means"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a referent holds the id its writing answers to",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a table is said of a composition",
    "a table has the rows it says",
    "a table has the columns it says"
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
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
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
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "standing",
   "says": [
    "a subtitle is said of a title",
    "a subtitle holds its line"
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a tagline is said of a cover"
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
   "standing": "standing",
   "says": [
    "a title line is said of a title",
    "the lines of a title say the title\\\\'s own name"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "navigated is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a part cover is said of a chapter",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
     "signature": "shown = false",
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
   "standing": "standing",
   "says": [
    "a margin is said of a title, a heading, a paragraph or a figure",
    "a margin knows its place"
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
     "name": "$noting",
     "signature": "$noting = false",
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
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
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
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$NotesSwitch",
   "name": "$NotesSwitch",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "standing",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held: [string, $PublicChapter | undefined]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $PublicChapter | undefined",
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
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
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
     "name": "go",
     "signature": "go(place: string | undefined): void",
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
   "id": "manual/$DesignBook",
   "name": "$DesignBook",
   "base": "$ReferenceManual",
   "baseId": "manual/$ReferenceManual",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Design",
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
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Alone",
   "name": "$Alone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$DesignAlone",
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
   "id": "manual/$Sketch",
   "name": "$Sketch",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Viewer",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "sizes",
     "signature": "sizes: Record<string, [number, number]>",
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
     "name": "address",
     "signature": "get address(): string",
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
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "choose",
     "signature": "choose(file: $Append, device: string): void",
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
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ],
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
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
   "standing": "standing",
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
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "standing",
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
     "name": "$chosen",
     "signature": "$chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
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
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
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
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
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
     "name": "drawings",
     "signature": "drawings = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$spot",
     "signature": "$spot = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$over",
     "signature": "$over = ''",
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
     "name": "drawingOf",
     "signature": "drawingOf(plate: Plate): $Drawing | undefined",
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
     "signature": "lit(index: number): string",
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
     "signature": "figure(plate: Plate, drawing: $Drawing): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Art): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Art, index: number): ReactNode",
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
     "signature": "caption(drawing: $Drawing): ReactNode",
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
     "signature": "piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(name: string, y: number, x: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(name: string, spot: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(name: string): void",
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
   "id": "manual/$Drawing",
   "name": "$Drawing",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
   "says": [
    "a drawing names one its file holds",
    "a drawing stands beside the abstraction that shows its file",
    "a drawing stands once in its chapter",
    "the drawings of a chapter stand in the order of their file"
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
     "name": "$Drawing",
     "signature": "$Drawing(...chemicals: $Chemical[])",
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
     "name": "bring",
     "signature": "bring(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reveal",
     "signature": "reveal(): void",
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
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "standing",
   "says": [],
   "members": [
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
   "standing": "standing",
   "says": [
    "every chapter of a reference manual stands in a part"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "standing",
   "says": [
    "an appendix is said of a part of a table of contents"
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
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$cover",
     "signature": "$cover: $Chapter | undefined",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
     "name": "at",
     "signature": "get at(): number",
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
   "id": "manual/$ContentTree",
   "name": "$ContentTree",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a content tree is said of a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, .pd-files…",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
    "this is said of a book"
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
   "id": "manual/$PageMode",
   "name": "$PageMode",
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
   "standing": "standing",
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
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "standing",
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
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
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
   "id": "manual/$Square",
   "name": "$Square",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.4-on-squares~code.tsx",
   "chapter": "On Squares",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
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
     "name": "$Square",
     "signature": "$Square(...chemicals: $Chemical[])",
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
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
   "says": [
    "a salience is said of a reference"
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "standing": "standing",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentTree | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Design",
   "name": "$Design",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $DesignBook | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "browse",
     "signature": "browse(): void",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Frontispiece",
   "name": "$Frontispiece",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Chapter | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`})]}),"chapter$6"),Ge=r(()=>i(u,{children:[e(k,{children:"The Class Hierarchy"}),i(g,{children:["[The Library](/inexplicable-phenomena/public-designs/#the-library)",e(v,{children:"The Catalogue, on the Base"})]}),e($,{root:"planned/$Frontispiece planned/$LibraryTheme"}),i(a,{children:[e(t,{children:"[The library's own book](/inexplicable-phenomena/public-library/)"})," is a ",e(t,{children:"[Subject](/inexplicable-phenomena/public-reference-manual/#on-subjects)"}),", a Book that catalogues the other Books, one chapter each with that Book's synopsis in it, and it uses ",e(t,{children:"[The Book](/inexplicable-phenomena/public-designs/#the-book)"})," as it is. Its Illustrator shows each Book's front, the board the cover draws with the title set over its lines, so the catalogue reads as a shelf and a press on the front opens the Book. Frontispiece or Book Front, and the accents, are open."]}),e(C,{}),e(c,{identifier:"model",type:".json",children:`{
 "captured": "2026-12-15",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "an archive holds a direction its writing took that the work left behind"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a comment holds what was said about its writing"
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
   "standing": "standing",
   "says": [
    "a correction holds what was wrong before its writing and what is right"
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
   "standing": "standing",
   "says": [
    "a description holds what its writing is"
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
   "standing": "standing",
   "says": [
    "a formalism holds the definition, notation or construction its writing introduces"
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
   "standing": "standing",
   "says": [
    "an idea holds what might be made of its writing"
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
   "standing": "standing",
   "says": [
    "an importance holds why its writing matters to its author"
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
   "standing": "standing",
   "says": [
    "a matter holds what its writing is about"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a note holds what was noted of its writing"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a question holds what its writing leaves open"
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
   "standing": "standing",
   "says": [
    "a reaction holds how its writing struck its reader"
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
   "standing": "standing",
   "says": [
    "a remark holds what is asserted of its writing"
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
   "standing": "standing",
   "says": [
    "a reminder holds what to carry forward from its writing"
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
   "standing": "standing",
   "says": [
    "a result holds what its writing states, reaches or circles"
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
   "standing": "standing",
   "says": [
    "a revision holds what its writing replaces or changes, and where the earlier form stands"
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
   "standing": "standing",
   "says": [
    "a summary holds what its writing comes to"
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
   "standing": "standing",
   "says": [
    "a thought holds what its writing prompted"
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
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a figure names an append its chapter holds"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "an author is said of a cover"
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
   "standing": "standing",
   "says": [
    "a subject is said of a cover"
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
   "standing": "standing",
   "says": [
    "a topic is said of a cover"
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
   "standing": "standing",
   "says": [
    "about is said of a cover",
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
   "standing": "standing",
   "says": [
    "a next stands in a chapter",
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
   "standing": "standing",
   "says": [
    "paginated is said of a book"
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
   "standing": "standing",
   "says": [
    "a part is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a previous stands in a chapter",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a title is in a chapter",
    "a title holds the link the compiler gives it"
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
   "standing": "standing",
   "says": [
    "an append is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a level is said of a composition",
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
   "standing": "standing",
   "says": [
    "a strict composition holds parts at its level or one below"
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
   "standing": "standing",
   "says": [
    "a permissive composition holds parts at or below its level"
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
   "standing": "standing",
   "says": [
    "open is said of a composition"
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
   "standing": "standing",
   "says": [
    "a closed composition holds only writing"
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
   "standing": "standing",
   "says": [
    "inline is said of a composition"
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
   "standing": "standing",
   "says": [
    "block is said of a composition"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a letter holds no composition"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a list is said of a composition with parts"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a means says what it means"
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
   "standing": "standing",
   "says": [
    "a mention says what it mentions"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a reference holds the address its writing means"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a referent holds the id its writing answers to",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a table is said of a composition",
    "a table has the rows it says",
    "a table has the columns it says"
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
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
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
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "standing",
   "says": [
    "a subtitle is said of a title",
    "a subtitle holds its line"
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a tagline is said of a cover"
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
   "standing": "standing",
   "says": [
    "a title line is said of a title",
    "the lines of a title say the title\\\\'s own name"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "navigated is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a part cover is said of a chapter",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
     "signature": "shown = false",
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
   "standing": "standing",
   "says": [
    "a margin is said of a title, a heading, a paragraph or a figure",
    "a margin knows its place"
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
     "name": "$noting",
     "signature": "$noting = false",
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
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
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
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$NotesSwitch",
   "name": "$NotesSwitch",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "standing",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held: [string, $PublicChapter | undefined]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $PublicChapter | undefined",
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
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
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
     "name": "go",
     "signature": "go(place: string | undefined): void",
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
   "id": "manual/$DesignBook",
   "name": "$DesignBook",
   "base": "$ReferenceManual",
   "baseId": "manual/$ReferenceManual",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Design",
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
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Alone",
   "name": "$Alone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$DesignAlone",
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
   "id": "manual/$Sketch",
   "name": "$Sketch",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Viewer",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "sizes",
     "signature": "sizes: Record<string, [number, number]>",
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
     "name": "address",
     "signature": "get address(): string",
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
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "choose",
     "signature": "choose(file: $Append, device: string): void",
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
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ],
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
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
   "standing": "standing",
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
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "standing",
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
     "name": "$chosen",
     "signature": "$chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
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
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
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
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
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
     "name": "drawings",
     "signature": "drawings = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$spot",
     "signature": "$spot = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$over",
     "signature": "$over = ''",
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
     "name": "drawingOf",
     "signature": "drawingOf(plate: Plate): $Drawing | undefined",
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
     "signature": "lit(index: number): string",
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
     "signature": "figure(plate: Plate, drawing: $Drawing): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Art): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Art, index: number): ReactNode",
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
     "signature": "caption(drawing: $Drawing): ReactNode",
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
     "signature": "piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(name: string, y: number, x: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(name: string, spot: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(name: string): void",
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
   "id": "manual/$Drawing",
   "name": "$Drawing",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
   "says": [
    "a drawing names one its file holds",
    "a drawing stands beside the abstraction that shows its file",
    "a drawing stands once in its chapter",
    "the drawings of a chapter stand in the order of their file"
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
     "name": "$Drawing",
     "signature": "$Drawing(...chemicals: $Chemical[])",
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
     "name": "bring",
     "signature": "bring(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reveal",
     "signature": "reveal(): void",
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
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "standing",
   "says": [],
   "members": [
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
   "standing": "standing",
   "says": [
    "every chapter of a reference manual stands in a part"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "standing",
   "says": [
    "an appendix is said of a part of a table of contents"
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
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$cover",
     "signature": "$cover: $Chapter | undefined",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
     "name": "at",
     "signature": "get at(): number",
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
   "id": "manual/$ContentTree",
   "name": "$ContentTree",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a content tree is said of a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, .pd-files…",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
    "this is said of a book"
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
   "id": "manual/$PageMode",
   "name": "$PageMode",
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
   "standing": "standing",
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
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "standing",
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
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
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
   "id": "manual/$Square",
   "name": "$Square",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.4-on-squares~code.tsx",
   "chapter": "On Squares",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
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
     "name": "$Square",
     "signature": "$Square(...chemicals: $Chemical[])",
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
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
   "says": [
    "a salience is said of a reference"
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "standing": "standing",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentTree | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Design",
   "name": "$Design",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $DesignBook | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "browse",
     "signature": "browse(): void",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Frontispiece",
   "name": "$Frontispiece",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Chapter | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`})]}),"chapter$5"),ze=r(()=>i(u,{children:[e(k,{children:"The Class Hierarchy"}),i(g,{children:["[The Biography](/inexplicable-phenomena/public-designs/#the-biography)",e(v,{children:"A Book of One Person, on the Base"})]}),e($,{root:"planned/$Picture planned/$IdentityTheme identity/$Signature"}),i(a,{children:[e(t,{children:"[The identity book](/inexplicable-phenomena/public-identity/)"})," is an ",e(t,{children:"[Autobiography](/inexplicable-phenomena/public-reference-manual/#on-autobiographies)"}),", and it uses ",e(t,{children:"[The Book](/inexplicable-phenomena/public-designs/#the-book)"})," as it is. Its Illustrator shows Pictures: a photograph or a painting kept beside a chapter, and where a chapter keeps none, a piece of art chosen to go with it, which is part of the work. A Picture follows the words, moving to the nearest figure as the reader scrolls, which is what a book of pictures wants and a book of code does not. The theme takes the opalescent colours of the signature, which stays in the chapter that signs itself. Picture or Plate, and where the art comes from, are open."]}),e(C,{}),e(c,{identifier:"model",type:".json",children:`{
 "captured": "2026-12-15",
 "classes": [
  {
   "id": "package/$Annotation",
   "name": "$Annotation",
   "base": "$Writing",
   "baseId": "package/$Writing",
   "where": "package",
   "file": ".public/package/src/annotations/Annotation.tsx",
   "chapter": "",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "an archive holds a direction its writing took that the work left behind"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a comment holds what was said about its writing"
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
   "standing": "standing",
   "says": [
    "a correction holds what was wrong before its writing and what is right"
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
   "standing": "standing",
   "says": [
    "a description holds what its writing is"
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
   "standing": "standing",
   "says": [
    "a formalism holds the definition, notation or construction its writing introduces"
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
   "standing": "standing",
   "says": [
    "an idea holds what might be made of its writing"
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
   "standing": "standing",
   "says": [
    "an importance holds why its writing matters to its author"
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
   "standing": "standing",
   "says": [
    "a matter holds what its writing is about"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a note holds what was noted of its writing"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a question holds what its writing leaves open"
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
   "standing": "standing",
   "says": [
    "a reaction holds how its writing struck its reader"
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
   "standing": "standing",
   "says": [
    "a remark holds what is asserted of its writing"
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
   "standing": "standing",
   "says": [
    "a reminder holds what to carry forward from its writing"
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
   "standing": "standing",
   "says": [
    "a result holds what its writing states, reaches or circles"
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
   "standing": "standing",
   "says": [
    "a revision holds what its writing replaces or changes, and where the earlier form stands"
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
   "standing": "standing",
   "says": [
    "a summary holds what its writing comes to"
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
   "standing": "standing",
   "says": [
    "a thought holds what its writing prompted"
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
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a figure names an append its chapter holds"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "an author is said of a cover"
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
   "standing": "standing",
   "says": [
    "a subject is said of a cover"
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
   "standing": "standing",
   "says": [
    "a topic is said of a cover"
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
   "standing": "standing",
   "says": [
    "about is said of a cover",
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
   "standing": "standing",
   "says": [
    "a next stands in a chapter",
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
   "standing": "standing",
   "says": [
    "paginated is said of a book"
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
   "standing": "standing",
   "says": [
    "a part is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a previous stands in a chapter",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a title is in a chapter",
    "a title holds the link the compiler gives it"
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
   "standing": "standing",
   "says": [
    "an append is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a level is said of a composition",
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
   "standing": "standing",
   "says": [
    "a strict composition holds parts at its level or one below"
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
   "standing": "standing",
   "says": [
    "a permissive composition holds parts at or below its level"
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
   "standing": "standing",
   "says": [
    "open is said of a composition"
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
   "standing": "standing",
   "says": [
    "a closed composition holds only writing"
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
   "standing": "standing",
   "says": [
    "inline is said of a composition"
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
   "standing": "standing",
   "says": [
    "block is said of a composition"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a letter holds no composition"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a list is said of a composition with parts"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a means says what it means"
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
   "standing": "standing",
   "says": [
    "a mention says what it mentions"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a reference holds the address its writing means"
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a referent holds the id its writing answers to",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a table is said of a composition",
    "a table has the rows it says",
    "a table has the columns it says"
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
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "kind": "method",
     "name": "container",
     "signature": "container(props: ContainerProps): ReactNode",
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
   "id": "manual/$Subtitle",
   "name": "$Subtitle",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1-on-chapters~code.tsx",
   "chapter": "On Chapters",
   "standing": "standing",
   "says": [
    "a subtitle is said of a title",
    "a subtitle holds its line"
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
   "standing": "standing",
   "says": [
    "a table of contents is said of a chapter"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.nav\` .pa-table-of-contents .p…",
     "scope": "public",
     "override": true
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
   "standing": "standing",
   "says": [
    "a cover is said of a chapter",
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
   "standing": "standing",
   "says": [
    "a tagline is said of a cover"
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
   "standing": "standing",
   "says": [
    "a title line is said of a title",
    "the lines of a title say the title\\\\'s own name"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "navigated is said of a chapter"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a part cover is said of a chapter",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "a synopsis is said of a chapter",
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
     "signature": "shown = false",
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
   "standing": "standing",
   "says": [
    "a margin is said of a title, a heading, a paragraph or a figure",
    "a margin knows its place"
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
     "name": "$noting",
     "signature": "$noting = false",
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
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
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
     "kind": "getter",
     "name": "notes",
     "signature": "get notes(): $Note[]",
     "scope": "public",
     "planned": true
    }
   ]
  },
  {
   "id": "manual/$NotesSwitch",
   "name": "$NotesSwitch",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/1.7-on-margins~code.tsx",
   "chapter": "On Margins",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "method",
     "name": "note",
     "signature": "note(): ReactNode",
     "scope": "public",
     "override": true
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    }
   ]
  },
  {
   "id": "manual/$Book",
   "name": "$Book",
   "base": "$Book",
   "baseId": "package/$Book",
   "where": "manual",
   "file": "reference/2-on-books~code.tsx",
   "chapter": "On Books",
   "standing": "standing",
   "says": [
    "a book has one cover",
    "a book has one synopsis of itself",
    "a book has one table of contents",
    "a book has one theme"
   ],
   "members": [
    {
     "kind": "field",
     "name": "_held",
     "signature": "_held: [string, $PublicChapter | undefined]",
     "scope": "protected"
    },
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
     "name": "sections",
     "signature": "get sections(): $Section[]",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "spot",
     "signature": "get spot(): string | undefined",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "bookmark",
     "signature": "get bookmark(): $PublicChapter | undefined",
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
     "name": "moveTab",
     "signature": "moveTab(step: number): boolean",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "popOut",
     "signature": "popOut(name: string, ...kept: string[]): void",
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
     "name": "go",
     "signature": "go(place: string | undefined): void",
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
   "id": "manual/$DesignBook",
   "name": "$DesignBook",
   "base": "$ReferenceManual",
   "baseId": "manual/$ReferenceManual",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Design",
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
   "id": "manual/$Device",
   "name": "$Device",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Alone",
   "name": "$Alone",
   "base": "$Option",
   "baseId": "manual/$Option",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$DesignAlone",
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
   "id": "manual/$Sketch",
   "name": "$Sketch",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3-on-designs~code.tsx",
   "chapter": "On Designs",
   "standing": "renamed",
   "was": "$Viewer",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "designs",
     "signature": "designs = ['.html', '.png', '.jpg']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "sizes",
     "signature": "sizes: Record<string, [number, number]>",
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
     "name": "address",
     "signature": "get address(): string",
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
     "name": "device",
     "signature": "device(file: $Append, device: string, press?: () => void): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "choose",
     "signature": "choose(file: $Append, device: string): void",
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
    },
    {
     "kind": "method",
     "name": "walk",
     "signature": "walk(step: number): void",
     "scope": "public",
     "planned": true
    }
   ],
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$DesignTheme",
   "name": "$DesignTheme",
   "base": "$Theme",
   "baseId": "manual/$Theme",
   "where": "manual",
   "file": "reference/2.3-on-designs~theme.tsx",
   "chapter": "On Designs",
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "drafts",
     "signature": "drafts: Record<string, string>",
     "scope": "protected"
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
   "standing": "standing",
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
   "plannedBase": "$Design",
   "plannedBaseId": "planned/$Design"
  },
  {
   "id": "manual/$Wireframe",
   "name": "$Wireframe",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.2-on-wireframes~code.tsx",
   "chapter": "On Wireframes",
   "standing": "standing",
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
     "name": "$chosen",
     "signature": "$chosen = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$slid",
     "signature": "$slid = false",
     "scope": "public"
    },
    {
     "kind": "getter",
     "name": "plan",
     "signature": "get plan(): Plan",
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
     "name": "lines",
     "signature": "lines(count: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "show",
     "signature": "show(device: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "press",
     "signature": "press(region: Region, device: string): void",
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
   "id": "manual/$Abstraction",
   "name": "$Abstraction",
   "base": "$Listing",
   "baseId": "manual/$Listing",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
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
     "name": "drawings",
     "signature": "drawings = ['.txt']",
     "scope": "protected"
    },
    {
     "kind": "field",
     "name": "$lit",
     "signature": "$lit = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$spot",
     "signature": "$spot = ''",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$over",
     "signature": "$over = ''",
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
     "name": "drawingOf",
     "signature": "drawingOf(plate: Plate): $Drawing | undefined",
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
     "signature": "lit(index: number): string",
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
     "signature": "figure(plate: Plate, drawing: $Drawing): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "columns",
     "signature": "columns(art: Art): CSSProperties",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "art",
     "signature": "art(art: Art, index: number): ReactNode",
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
     "signature": "caption(drawing: $Drawing): ReactNode",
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
     "signature": "piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "spot",
     "signature": "spot(name: string, y: number, x: number): ReactNode",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "light",
     "signature": "light(name: string, spot: string): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "dim",
     "signature": "dim(name: string): void",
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
   "id": "manual/$Drawing",
   "name": "$Drawing",
   "base": "$Figure",
   "baseId": "package/$Figure",
   "where": "manual",
   "file": "reference/2.3.3-on-abstractions~code.tsx",
   "chapter": "On Abstractions",
   "standing": "standing",
   "says": [
    "a drawing names one its file holds",
    "a drawing stands beside the abstraction that shows its file",
    "a drawing stands once in its chapter",
    "the drawings of a chapter stand in the order of their file"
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
     "name": "$Drawing",
     "signature": "$Drawing(...chemicals: $Chemical[])",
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
     "name": "bring",
     "signature": "bring(event: MouseEvent<HTMLElement>): void",
     "scope": "public"
    },
    {
     "kind": "method",
     "name": "reveal",
     "signature": "reveal(): void",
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
   "id": "manual/$CodeAbstraction",
   "name": "$CodeAbstraction",
   "base": "$Abstraction",
   "baseId": "manual/$Abstraction",
   "where": "manual",
   "file": "reference/2.3.4-on-code-abstractions~code.tsx",
   "chapter": "On Code Abstractions",
   "standing": "standing",
   "says": [],
   "members": [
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
   "standing": "standing",
   "says": [
    "every chapter of a reference manual stands in a part"
   ],
   "members": [
    {
     "kind": "getter",
     "name": "start",
     "signature": "get start(): ",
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
   "id": "manual/$Appendix",
   "name": "$Appendix",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/2.4.1-on-appendices~code.tsx",
   "chapter": "On Appendices",
   "standing": "standing",
   "says": [
    "an appendix is said of a part of a table of contents"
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
   "id": "manual/$Leaf",
   "name": "$Leaf",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a turn holds what the subject turns to at its writing"
   ],
   "members": [
    {
     "kind": "field",
     "name": "$cover",
     "signature": "$cover: $Chapter | undefined",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
     "name": "at",
     "signature": "get at(): number",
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
   "id": "manual/$ContentTree",
   "name": "$ContentTree",
   "base": "$Format",
   "baseId": "package/$Format",
   "where": "manual",
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
   "says": [
    "a content tree is said of a table of contents"
   ],
   "members": [
    {
     "kind": "field",
     "name": "style",
     "signature": "style = selection.div\` & > .pd-parts, .pd-files…",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
   "file": "reference/2.4.2-on-content-trees~code.tsx",
   "chapter": "On Content Trees",
   "standing": "standing",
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
    "this is said of a book"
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
   "id": "manual/$PageMode",
   "name": "$PageMode",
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
   "standing": "standing",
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
   "id": "manual/$Slide",
   "name": "$Slide",
   "base": "$Switch",
   "baseId": "manual/$Switch",
   "where": "manual",
   "file": "reference/2.4.3-on-editors~code.tsx",
   "chapter": "On Editors",
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
     "name": "$noting",
     "signature": "$noting = ''",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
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
   "standing": "standing",
   "says": [
    "this is said of a book"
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
   "standing": "standing",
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
   "standing": "standing",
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
   "id": "manual/$Journey",
   "name": "$Journey",
   "base": "$Atom",
   "baseId": "chemistry/$Atom",
   "where": "manual",
   "file": "reference/3.1-on-journeys~code.tsx",
   "chapter": "On Journeys",
   "standing": "standing",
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
   "id": "manual/$Theme",
   "name": "$Theme",
   "base": "$Theme",
   "baseId": "package/$Theme",
   "where": "manual",
   "file": "reference/3.2-on-themes~code.tsx",
   "chapter": "On Themes",
   "standing": "standing",
   "says": [
    "a theme is said of a book"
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
     "name": "narrowWidth",
     "signature": "narrowWidth = '40rem'",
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
   "id": "manual/$Square",
   "name": "$Square",
   "base": "$Word",
   "baseId": "package/$Word",
   "where": "manual",
   "file": "reference/3.4-on-squares~code.tsx",
   "chapter": "On Squares",
   "standing": "standing",
   "says": [],
   "members": [
    {
     "kind": "field",
     "name": "$pressed",
     "signature": "$pressed = false",
     "scope": "public"
    },
    {
     "kind": "field",
     "name": "$label",
     "signature": "$label = ''",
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
     "name": "$Square",
     "signature": "$Square(...chemicals: $Chemical[])",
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
   "id": "manual/$Salience",
   "name": "$Salience",
   "base": "$Annotation",
   "baseId": "package/$Annotation",
   "where": "manual",
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
   "says": [
    "a salience is said of a reference"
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "file": "reference/3.5-on-references~code.tsx",
   "chapter": "On References",
   "standing": "standing",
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
   "standing": "standing",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "tree",
     "signature": "get tree(): $ContentTree | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Design",
   "name": "$Design",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "designBook",
     "signature": "get designBook(): $DesignBook | undefined",
     "scope": "public",
     "planned": true
    },
    {
     "kind": "method",
     "name": "browse",
     "signature": "browse(): void",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "id": "planned/$Frontispiece",
   "name": "$Frontispiece",
   "base": "$Illustration",
   "baseId": "planned/$Illustration",
   "where": "planned",
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": [
    {
     "kind": "getter",
     "name": "front",
     "signature": "get front(): $Chapter | undefined",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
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
   "file": "design/1.1-the-book~design.ts",
   "chapter": "The Book",
   "standing": "planned",
   "says": [],
   "members": []
  }
 ]
}`})]}),"chapter$4"),Ke=r(()=>i(u,{children:[e(U,{}),e(k,{children:"On Reference Manuals"}),e(g,{children:"[On Reference Manuals](/inexplicable-phenomena/public-designs/#on-reference-manuals)"}),i(a,{children:["The designs of ",e(t,{children:"[The .Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)"}),": how its parts are organized, and the questions they leave."]})]}),"chapter$3"),Je=r(()=>i(u,{children:[e(k,{children:"On Reference Manuals"}),e(g,{children:"[The Manual's Parts](/inexplicable-phenomena/public-designs/#the-manuals-parts)"}),e(a,{children:"Where every part and chapter of the reference manual goes, read out of what was said about the manual."}),i(p,{children:[e(m,{children:"The Patterns in What Was Said"}),e(a,{children:`A part is a type, and its chapters are the types of it: "Perhaps we have On Chapters, On Books, On Annotations, etc… and then it's still just the two level thing, but we have a lot more parts", since the manual is "representing something like type systems in a component library".`}),e(a,{children:'The abstract holds the specific. A type that has types of its own grows into a part inside its part: "if you talk about something in the abstract and then talk about specific versions of it, you could ask one with respect to the other". So "Autobiography is a type of Biography", and On Autobiographies stands in On Biographies. The growth is bounded: "We want some nesting as a way of growing, but make sure the leaves are chapters and make sure not to runaway with nesting."'}),e(a,{children:'Everything stands in a part: "if there are parts, everything is a part", and in a book with parts that is everything but "the three basic chapters", the cover, the synopsis and the table of contents. A part reads like a chapter, "with a parenthetical catalogue for navigating the parts and chapters it has, like a little microcosm of subjects and books", and its cover is "something like a cover and a synopsis" with "an example piece of code".'}),e(a,{children:'Every part and every chapter is titled On and a plural. The parts stand "in order by hand and chapters in alphabetical order in the part", and "On Chapters is first, then On Books".'}),e(a,{children:'The manual holds code: "The reference manual is where we put the code that we use across the library", and each type keeps its code in its chapter, as "the code for the design book should be in a chapter in On Books part called On Design. The code goes in there." What the package already holds is not copied: "Most of that exists already." And the organization "has to adapt to holding lots of code."'}),e(a,{children:`A subject is a type of book that catalogues books, "a subject is a subject catalogue", and the library is a subject, "because the library is the first subject", so On Libraries stands in On Subjects. A subject's table of contents is a catalogue of cards, each card linking to a book and its synopsis, so On Cards stands there too.`})]}),i(p,{children:[e(m,{children:"Where the Code Goes"}),e(a,{children:"A chapter's file is its number and its title. A part's cover is numbered 2, a chapter of it 2.5, and a chapter of a part inside it 2.5.1, which the binder orders number by number. The library's own code stands beside its chapter as its code file. A type the package already holds keeps its code in the package, and its chapter holds its specification. A class that only draws a piece of another stands in that other's chapter, as the words of the front stand in On Covers. Where a chapter keeps more than one piece of code, the tree shows each. The manual holds only what the library has, and the tools are named for what they do to a book, so On Organization holds On Bindings, On Moves and On Proofs."})]}),i(p,{children:[e(m,{children:"Where the Illustrations Go"}),e(a,{children:"An Abstraction is true of any book, and the manual files its illustrations in two places, Listings under On Manuals and the rest under On Designs. Two placements are drawn beside: On Abstractions and On Code Abstractions under On Designs, where nothing else moves, or a part of their own, On Illustrations, for everything a book shows beside its Page. Which should it be?"})]}),e(L,{}),e(Ne,{}),e(c,{identifier:"sketch",type:".html",children:"/inexplicable-phenomena/design/2.1-the-manuals-parts~sketch.html"}),e(c,{identifier:"abstraction",type:".txt",children:`[ Under On Designs ]
  On Books
  ├── On Designs
  │     ├── On Object Models
  │     ├── On Wireframes
  │     ├── On Abstractions        drawn in characters, any book
  │     └── On Code Abstractions   of code, in a design book
  └── On Manuals
        └── On Listings            code, beside the Page

  nothing else moves

[ A Part of Their Own ]
  On Illustrations                 what every book shows beside its Page
  ├── On Listings                  code
  ├── On Abstractions              drawn in characters, any book
  │     └── On Code Abstractions   of code, in a design book
  ├── On Object Models
  ├── On Wireframes
  └── On Figures                   an illustration held on the Page

  On Designs keeps the design of an interface, its versions and devices
`})]}),"chapter$2"),Ue=r(()=>i(u,{children:[e(k,{children:"On Reference Manuals"}),e(g,{children:"[The Manual's Questions](/inexplicable-phenomena/public-designs/#the-manuals-questions)"}),i(a,{children:[e(ge,{}),e(f,{children:"Are the parts in alphabetical order too, or only the chapters in each?"}),e(f,{children:"On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it holds. Are they one chapter?"}),e(f,{children:"Two classes are named $Turn: the package's annotation, and the word that turns a part in a content tree."}),e(f,{children:"$Leaf and $PageLeaf say a word that is struck. The rows they draw are files."}),e(f,{children:"Specification names two things: the figure a chapter opens with, and the clauses a type keeps. On Specifying takes the second."}),e(f,{children:"The package's collection, identifier, reflection and html are not a writer's, and have no chapter here."}),e(f,{children:"What the sign between two types means on a Type line, and what the comma means."})]})]}),"chapter$1"),Qe=r(()=>i(u,{children:[e(k,{children:"Appendix"}),i(g,{children:["[The Tools of This Book](/inexplicable-phenomena/public-designs/#the-tools-of-this-book)",e(v,{children:"Capture, Harvest and Answer"})]}),e(a,{children:"Three tools serve this book and no other. Capture reads the code with the TypeScript parser and writes the model beside each chapter of The Class Hierarchy. Harvest prints the notes kept in the review browser. Answer writes a short reply into a note, on its own line after the sentence it answers, and turns the notes on so the reply is seen."}),e(Se,{}),e(c,{identifier:"capture",type:".mjs",children:`import { writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Project } from 'ts-morph';

const here = dirname(fileURLToPath(import.meta.url));
const library = resolve(here, '..');

const renamed = {
    $Viewer: '$Sketch',
    $Design: '$DesignBook',
    $DesignAlone: '$Alone',
};

const struck = ['$Mode', '$PageMode', '$EditorMode', '$FilePage', '$Notes'];

const sources = [
    { where: 'package', files: '.public/package/src/**/*.tsx' },
    { where: 'manual', files: 'reference/*~code.tsx' },
    { where: 'manual', files: 'reference/*~theme.tsx' },
    { where: 'identity', files: 'identity/.subject/*~code.tsx' },
    { where: 'planned', files: 'design/1.1-the-book~design.ts' },
];

const chapters = ['1.1-the-book', '1.2-the-design', '1.3-the-manual', '1.4-the-library', '1.5-the-biography'];

const titled = file => {
    const named = /^[\\d.]+-([a-z-]+)~/u.exec(file.split('/').pop() ?? '');
    return named === null ? '' : named[1].split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
};

const short = (text, most) => text.length > most ? \`\${text.slice(0, most - 1)}…\` : text;

const member = (kind, name, signature, scope, override) => ({ kind, name, signature, scope, ...(override ? { override: true } : {}) });

const overrides = node => node.getModifiers().some(modifier => modifier.getText() === 'override');

const members = declaration => {
    const read = [];
    for (const one of declaration.getConstructors())
        read.push(member('constructor', 'constructor', \`constructor(\${one.getParameters().map(parameter => parameter.getText()).join(', ')})\`, 'public', false));
    for (const one of declaration.getProperties()) {
        const name = one.getName();
        if (name === 'specification' || one.isStatic()) continue;
        const type = one.getTypeNode()?.getText();
        const initializer = one.getInitializer()?.getText();
        const signature = type !== undefined ? \`\${name}: \${short(type, 60)}\` : initializer !== undefined ? \`\${name} = \${short(initializer.replace(/\\s+/gu, ' '), 40)}\` : name;
        read.push(member('field', name, signature, one.getScope(), overrides(one)));
    }
    for (const one of declaration.getGetAccessors())
        read.push(member('getter', one.getName(), \`get \${one.getName()}(): \${short(one.getReturnTypeNode()?.getText() ?? '', 60)}\`, one.getScope(), overrides(one)));
    for (const one of declaration.getSetAccessors())
        read.push(member('setter', one.getName(), \`set \${one.getName()}(\${one.getParameters().map(parameter => parameter.getText()).join(', ')})\`, one.getScope(), overrides(one)));
    for (const one of declaration.getMethods()) {
        if (one.isStatic()) continue;
        const name = one.getName();
        const parameters = one.getParameters().map(parameter => short(parameter.getText().replace(/\\s+/gu, ' '), 40)).join(', ');
        const returns = one.getReturnTypeNode()?.getText();
        read.push(member(/^[$][A-Z]/u.test(name) ? 'constructor' : 'method', name, \`\${name}(\${parameters})\${returns === undefined ? '' : \`: \${short(returns, 40)}\`}\`, one.getScope(), overrides(one)));
    }
    return read;
};

const clauses = declaration =>
    declaration.getMethods().flatMap(one => {
        const said = one.getDecorator('specify')?.getArguments()[0]?.getText();
        return said === undefined ? [] : [said.slice(1, -1)];
    });

const imported = (file, local) => {
    for (const declaration of file.getImportDeclarations())
        for (const named of declaration.getNamedImports())
            if ((named.getAliasNode()?.getText() ?? named.getName()) === local)
                return { name: named.getName(), from: declaration.getModuleSpecifierValue() };
    return undefined;
};

const placed = (from, where) =>
    from === undefined ? where
        : from === '@dna-platform/public' ? 'package'
            : from === '@dna-platform/chemistry' ? 'chemistry'
                : from.includes('reference/') ? 'manual'
                    : where;

const project = new Project({ skipAddingFilesFromTsConfig: true, skipFileDependencyResolution: true });
const files = [];
for (const source of sources)
    for (const file of project.addSourceFilesAtPaths(resolve(library, source.files).replaceAll('\\\\', '/')))
        files.push({ where: source.where, file });

const specifications = new Map();
const standing = new Map();
const planned = new Map();

for (const { where, file } of files) {
    const path = relative(library, file.getFilePath()).replaceAll('\\\\', '/');
    for (const declaration of file.getClasses()) {
        const name = declaration.getName() ?? '';
        if (name.endsWith('Specification')) {
            specifications.set(name, clauses(declaration));
            continue;
        }
        if (!name.startsWith('$')) continue;
        const local = declaration.getExtends()?.getExpression().getText() ?? '';
        const source = imported(file, local);
        const base = source?.name ?? local;
        const basePlace = placed(source?.from, where);
        const specification = declaration.getProperty('specification')?.getInitializer()?.getText().match(/new (\\w+)/u)?.[1] ?? \`\${name.slice(1)}Specification\`;
        const entry = { name, base, basePlace, where, file: path, chapter: where === 'package' ? '' : titled(path), members: members(declaration), specification };
        (where === 'planned' ? planned : standing).set(\`\${where}/\${name}\`, entry);
    }
}

const classes = [];
for (const entry of standing.values()) {
    const name = entry.where === 'manual' ? renamed[entry.name] ?? entry.name : entry.name;
    const base = entry.basePlace === 'manual' ? renamed[entry.base] ?? entry.base : entry.base;
    classes.push({
        id: \`\${entry.where}/\${name}\`,
        name,
        base,
        baseId: \`\${entry.basePlace}/\${base}\`,
        where: entry.where,
        file: entry.file,
        chapter: entry.chapter,
        standing: struck.includes(entry.name) ? 'struck' : renamed[entry.name] !== undefined && entry.where === 'manual' ? 'renamed' : 'standing',
        ...(renamed[entry.name] !== undefined && entry.where === 'manual' ? { was: entry.name } : {}),
        says: specifications.get(entry.specification) ?? [],
        members: entry.members,
    });
}

const ids = new Set(classes.map(one => one.id));
const chemistry = new Set(classes.filter(one => one.baseId.startsWith("chemistry/")).map(one => one.base));
const found = name => chemistry.has(name) ? \`chemistry/\${name}\` : ids.has(\`manual/\${name}\`) ? \`manual/\${name}\` : ids.has(\`package/\${name}\`) ? \`package/\${name}\` : ids.has(\`identity/\${name}\`) ? \`identity/\${name}\` : \`planned/\${name}\`;

for (const design of planned.values()) {
    const id = found(design.name);
    const baseId = found(design.base);
    const one = classes.find(one => one.id === id);
    if (one === undefined) {
        classes.push({ id, name: design.name, base: design.base, baseId, where: 'planned', file: design.file, chapter: 'The Book', standing: 'planned', says: [], members: design.members.map(one => ({ ...one, planned: true })) });
        continue;
    }
    const own = new Set(one.members.map(one => one.name));
    if (baseId !== one.baseId) Object.assign(one, { plannedBase: design.base, plannedBaseId: baseId });
    one.members.push(...design.members.filter(one => !own.has(one.name)).map(one => ({ ...one, planned: true })));
}

const order = { package: 0, manual: 1, identity: 2, planned: 3 };
classes.sort((one, other) => order[one.where] - order[other.where] || one.file.localeCompare(other.file));

const model = { captured: new Date().toLocaleDateString('en-CA'), classes };
const text = JSON.stringify(model, null, 1);
for (const chapter of chapters) writeFileSync(resolve(here, \`\${chapter}~model.json\`), text);

const byId = new Map(classes.map(one => [one.id, one]));
const typed = one => {
    for (let at = one, steps = 0; at !== undefined && steps < 64; at = byId.get(at.plannedBaseId ?? at.baseId), steps += 1)
        if (at.id === 'package/$Annotation') return true;
    return false;
};
const quoted = text => \`'\${text.replace(/\\\\/gu, '\\\\\\\\').replace(/'/gu, "\\\\'")}'\`;
const booksOf = { manual: 'Public Reference Manual', package: 'Public Reference Manual', planned: 'Public Designs', identity: 'Public Identity' };
const referenceOf = one => {
    const chapter = one.chapter !== '' ? one.chapter : one.where === 'package' ? 'On Public' : '';
    return chapter === '' ? '' : \`$[[ \${chapter} ]]( \${booksOf[one.where]} / \${chapter} )\`;
};
const entries = classes.map(one => \`    { name: \${quoted(one.name)}, where: \${quoted(one.where)}, chapter: \${quoted(one.chapter)}, typed: \${typed(one)}, planned: \${one.where === 'planned' || one.standing === 'planned'}, says: \${quoted(one.says[0] ?? '')}, reference: \${quoted(referenceOf(one))} },\`);
writeFileSync(resolve(here, '../reference/2.3.4-on-code-abstractions~glossary.tsx'), \`import type { Entry } from './2.3.3-on-abstractions~code.tsx';\\n\\nexport const glossary: Entry[] = [\\n\${entries.join('\\n')}\\n];\\n\`);

const counts = Object.fromEntries(Object.keys(order).map(where => [where, classes.filter(one => one.where === where).length]));
console.log(\`\${classes.length} classes captured into \${chapters.length} chapters:\`, counts, \`\${classes.filter(one => one.standing === 'renamed').length} renamed, \${classes.filter(one => one.standing === 'struck').length} struck, \${classes.filter(one => one.plannedBase !== undefined).length} to be moved\`);
`}),e(c,{identifier:"harvest",type:".mjs",children:`import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const clearing = process.argv.includes('--clear');

const browser = await puppeteer.connect({ browserURL: \`http://localhost:\${port}\`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173')) ?? pages[0];
if (page === undefined) {
    console.log('no page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

const kept = await page.evaluate(() => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    return atom?.notes || '{}';
});
const notes = JSON.parse(kept);
const names = Object.keys(notes);

console.log(\`# Notes harvested \${new Date().toLocaleDateString('en-CA')} from \${page.url()}\\n\`);
if (names.length === 0) console.log('no notes');
for (const name of names) console.log(\`## \${name}\\n\\n\${notes[name]}\\n\`);

if (clearing && names.length > 0) {
    await page.evaluate(() => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        for (const one of Object.values(held)) if (typeof one?.notes === 'string') one.notes = '{}';
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
        location.reload();
    });
    console.log(\`\${names.length} notes cleared\`);
}

browser.disconnect();
`}),e(c,{identifier:"answer",type:".mjs",children:`import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const file = process.argv.slice(2).find(argument => argument.endsWith('.json'));
if (file === undefined) {
    console.log('give the answers as a json file: [{ "place": "...", "after": "the words answered", "by": "...", "text": "..." }]');
    process.exit(1);
}
const given = JSON.parse(readFileSync(file, 'utf8'));

const browser = await puppeteer.connect({ browserURL: \`http://localhost:\${port}\`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173'));
if (page === undefined) {
    console.log('no library page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

await page.evaluate(() => {
    for (const box of document.querySelectorAll('textarea.pd-note')) box.blur();
});
await new Promise(resolve => setTimeout(resolve, 600));

const result = await page.evaluate(given => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    if (atom === undefined) return { error: 'no notes are kept in this browser' };
    const notes = JSON.parse(atom.notes || '{}');
    const unfound = [];
    let written = 0;
    for (const answer of given) {
        const note = notes[answer.place];
        const line = \`[\${answer.by}: \${answer.text}]\`;
        if (note === undefined || note.includes(line)) {
            if (note === undefined) unfound.push(answer.place);
            continue;
        }
        const found = note.indexOf(answer.after);
        if (found === -1) {
            unfound.push(\`\${answer.place} :: \${answer.after}\`);
            continue;
        }
        const end = found + answer.after.length;
        const rest = note.slice(end).replace(/^[ \\t]+/u, '');
        notes[answer.place] = \`\${note.slice(0, end)}\\n\${line}\${rest.startsWith('\\n') || rest === '' ? '' : '\\n'}\${rest}\`;
        written += 1;
    }
    atom.notes = JSON.stringify(notes);
    atom.shown = true;
    delete atom.answers;
    localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
    location.reload();
    return { written, unfound };
}, given);

console.log(result.error ?? \`\${result.written} answers written into the notes\${result.unfound.length > 0 ? \`; not found: \${result.unfound.join(' | ')}\` : ''}\`);
browser.disconnect();
`})]}),"chapter"),Ve=b(w),on=r(()=>i(Ve,{children:[Le(),Me(),Ee(),je(),He(),qe(),_e(),Ge(),ze(),Ke(),Je(),Ue(),Qe()]}),"book");export{on as book};

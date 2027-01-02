var m=Object.defineProperty;var a=(s,u)=>m(s,"name",{value:u,configurable:!0});import{jsxs as n,jsx as e}from"react/jsx-runtime";import{$ as y}from"@dna-platform/chemistry";import{C as r,a as x,T as o,b as f,J as h,c as g,I as k,d as P}from"./1.6-on-synopses~code-ChexOVF_.js";import{Title as t,Author as w,Subject as $,About as T,Parenthetical as b,Paragraph as c,Section as j,Heading as v,Word as i,Content as l,Append as d,Means as p}from"@dna-platform/public";import{c as C}from"./.synopsis-C1LM8dai.js";import{c as I}from"./.synopsis-Bfq99xTJ.js";import{c as R}from"./.synopsis-DPjwKF73.js";import{c as D}from"./.synopsis-CiCE6skX.js";import{c as S}from"./.synopsis-Dwdt76DY.js";import{c as E}from"./.synopsis-DmWQCeQj.js";import"react";import"styled-components";import"highlight.js/lib/core";const M=a(()=>n(r,{children:[e(x,{}),n(t,{children:["[The .Public Library](/inexplicable-phenomena/public-library/)",e(o,{children:"The"}),e(o,{children:".Public"}),e(o,{children:"Library"})]}),e(w,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e($,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(T,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(f,{children:"The catalogue of the library, whose subject is itself."})]}),"chapter$8"),B=a(()=>n(r,{children:[e(h,{}),e(b,{}),n(t,{children:[e(b,{}),"[Synopsis](/inexplicable-phenomena/public-library/)"]}),e(c,{children:"This book is the catalogue of the library. Its subject is the library, so the catalogue lists itself, and it catalogues every other book in the library, either directly or through another book."})]}),"chapter$7"),L=a(()=>n(r,{children:[e(g,{}),e(t,{children:"[Table of Contents](/inexplicable-phenomena/public-library/#table-of-contents)"}),n(j,{children:[e(v,{children:"Contents"}),n(c,{children:[e(i,{children:e(l,{children:"[.Doug](/inexplicable-phenomena/public-library/#public-identity)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/public-identity/)"})})]}),n(c,{children:[e(i,{children:e(l,{children:"[The .Public Reference Manual](/inexplicable-phenomena/public-library/#public-reference-manual)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/public-reference-manual/)"})})]}),n(c,{children:[e(i,{children:e(l,{children:"[The .Public Project](/inexplicable-phenomena/public-library/#public-project)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/public-project/)"})})]}),n(c,{children:[e(i,{children:e(l,{children:"[.Public Design](/inexplicable-phenomena/public-library/#public-design)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/public-design/)"})})]}),n(c,{children:[e(i,{children:e(l,{children:"[Inexplicable .Publication](/inexplicable-phenomena/public-library/#public)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/public/)"})})]}),n(c,{children:[e(i,{children:e(l,{children:"[Inexplicably $Reactive](/inexplicable-phenomena/public-library/#chemistry)"})})," ",e(i,{children:e(l,{children:"[▷](/inexplicable-phenomena/chemistry/)"})})]}),n(c,{children:[e(b,{}),e(i,{children:e(l,{children:"[Public Library](/inexplicable-phenomena/public-library/)"})}),e(i,{children:e(l,{children:"[Synopsis](/inexplicable-phenomena/public-library/#synopsis)"})}),e(i,{children:e(l,{children:"[Table of Contents](/inexplicable-phenomena/public-library/#table-of-contents)"})})]}),n(c,{children:[e(k,{}),e(i,{children:e(l,{children:"[assurances.md](/inexplicable-phenomena/public-library/#table-of-contents)"})}),e(i,{children:e(l,{children:"[unit-tests.ts](/inexplicable-phenomena/public-library/#table-of-contents)"})})]})]}),e(d,{identifier:"unit-tests",type:".ts",children:`import { checkContents } from '../reference/2.4.10-on-indexes~contents-check.ts';

checkContents(import.meta.url);
`}),e(d,{identifier:"assurances",type:".md",children:`# Assurances of the Library

**Page.** \`public-library/#public-identity\`, 1540 by 884.

## The chapter of a book leads to that book

**Page.** \`public-library/#public-design\`, 1540 by 884

1. Read the chapter Public Design, and click the name of the book in it.

**Expected.** The chapter has the synopsis of the book. The click opens the design book.

**Specification.** Public Reference Manual / On Subject Catalogues

**Check.**

\`\`\`js
const synopsis = await page.$$eval('.pa-open .pd-paragraph', all => all.map(paragraph => paragraph.textContent.trim().length));
show('the letters of each paragraph', synopsis);
await Promise.all([page.waitForNavigation(), (await find('.pa-open .pd-paragraph a.pa-reference')).click()]);
agree('the address', await page.evaluate(() => location.pathname.split('/').filter(Boolean).at(-1)), 'public-design');
\`\`\`

[see: Book:go]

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
`})]}),"chapter$6"),A=a(()=>n(r,{children:[e(t,{children:"[.Doug](/inexplicable-phenomena/public-library/#public-identity)"}),e(h,{children:C()}),e(c,{children:e(p,{children:"[.Doug](/inexplicable-phenomena/public-identity/)"})})]}),"chapter$5"),O=a(()=>n(r,{children:[e(t,{children:"[The .Public Reference Manual](/inexplicable-phenomena/public-library/#public-reference-manual)"}),e(h,{children:I()}),e(c,{children:e(p,{children:"[The .Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)"})})]}),"chapter$4"),F=a(()=>n(r,{children:[e(t,{children:"[The .Public Project](/inexplicable-phenomena/public-library/#public-project)"}),e(h,{children:R()}),e(c,{children:e(p,{children:"[The .Public Project](/inexplicable-phenomena/public-project/)"})})]}),"chapter$3"),N=a(()=>n(r,{children:[e(t,{children:"[.Public Design](/inexplicable-phenomena/public-library/#public-design)"}),e(h,{children:D()}),e(c,{children:e(p,{children:"[.Public Design](/inexplicable-phenomena/public-design/)"})})]}),"chapter$2"),W=a(()=>n(r,{children:[e(t,{children:"[Inexplicable .Publication](/inexplicable-phenomena/public-library/#public)"}),e(h,{children:S()}),e(c,{children:e(p,{children:"[Inexplicable .Publication](/inexplicable-phenomena/public/)"})})]}),"chapter$1"),H=a(()=>n(r,{children:[e(t,{children:"[Inexplicably $Reactive](/inexplicable-phenomena/public-library/#chemistry)"}),e(h,{children:E()}),e(c,{children:e(p,{children:"[Inexplicably $Reactive](/inexplicable-phenomena/chemistry/)"})})]}),"chapter"),J=y(P),le=a(()=>n(J,{children:[M(),B(),L(),A(),O(),F(),N(),W(),H()]}),"book");export{le as book};

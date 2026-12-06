var he=Object.defineProperty;var h=(w,i)=>he(w,"name",{value:i,configurable:!0});import{jsx as e,jsxs as n,Fragment as de}from"react/jsx-runtime";import{$check as T,$ as v}from"@dna-platform/chemistry";import{$ as le,E as ce,C as pe,T as O,a as fe,b as me,L as y}from"./6-the-book~code-BvQZ4XCY.js";import{specify as x,BookSpecification as be,$Part as R,$Section as j,$Heading as ae,$Chapter as D,html as ge,$Paragraph as ie,$Line as ue,Chapter as f,Title as m,Author as we,Subject as ye,$Annotation as oe,$Referent as ke,$Format as ve,AnnotationSpecification as se,Section as o,Paragraph as a,Content as b,Parenthetical as $e,Word as W,Part as u,Append as d,$Code as Te,Heading as s,Means as c,List as r,Line as t}from"@dna-platform/public";import{c as xe}from"./.synopsis-U5mPosEg.js";import"styled-components";var Ae=Object.defineProperty,Se=Object.getOwnPropertyDescriptor,Y=h((w,i,l,k)=>{for(var p=Se(i,l),g=w.length-1,$;g>=0;g--)($=w[g])&&(p=$(i,l,p)||p);return p&&Ae(i,l,p),p},"__decorateClass$1");const B=h(w=>w.text.find(D).filter(i=>[...i.classes].includes("pd-canonical")),"chaptersOf"),Ne=h(w=>w.text.find(ie).flatMap(i=>i.text.find(ue)),"clausesOf"),C=h(w=>ge.copy(w.text).trim(),"opening"),U=class U extends be{$everyChapterStandsInAPart(i){for(const l of B(i))T(l.annotations.expressed(R)!==void 0,`every chapter of a manual stands in a part, and "${l.canonical?.name}" stands in none`)}$numbersItsSections(i){for(const l of B(i))for(const[k,p]of l.text.find(j).entries()){const g=p.text.find(ae)[0];g!==void 0&&T(C(g).startsWith(`${k+1}. `),`a manual numbers its sections from one, in order, and "${l.canonical?.name}" stands "${C(g)}" ${k+1}st`)}}$numbersItsClauses(i){for(const l of B(i))for(const[k,p]of l.text.find(j).entries())for(const[g,$]of Ne(p).entries())T(C($).startsWith(`${k+1}.${g+1} `),`a manual numbers its clauses within their section, and "${l.canonical?.name}" stands "${C($).slice(0,32)}" at ${k+1}.${g+1}`)}};h(U,"ManualSpecification");let A=U;Y([x("every chapter of a manual stands in a part")],A.prototype,"$everyChapterStandsInAPart");Y([x("a manual numbers its sections from one, in order")],A.prototype,"$numbersItsSections");Y([x("a manual numbers its clauses within their section")],A.prototype,"$numbersItsClauses");const V=class V extends le{constructor(){super(...arguments),this.specification=new A}$Define(){super.$Define(),this.annotations.add(this,e(ce,{}))}};h(V,"$TheManual");let F=V;const Ee=h(()=>n(f,{children:[e(pe,{}),n(m,{children:["[The .Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)",e(O,{children:"The"}),e(O,{children:".Public"}),e(O,{children:"Reference"}),e(O,{children:"Manual"})]}),e(we,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(ye,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(fe,{children:"The least a library needs to bind."})]}),"chapter$f");var Ie=Object.defineProperty,Pe=Object.getOwnPropertyDescriptor,L=h((w,i,l,k)=>{for(var p=Pe(i,l),g=w.length-1,$;g>=0;g--)($=w[g])&&(p=$(i,l,p)||p);return p&&Ie(i,l,p),p},"__decorateClass");const K=class K extends oe{defines(i){for(const l of i.annotations.after(this))l instanceof ke&&i.annotations.express(l,!1)}};h(K,"$Anonymous");let M=K;const J=class J extends ae{$Define(){super.$Define(),this.classes.add(this,"pd-fold");const i=v(Ce);this.annotations.add(this,e(i,{}))}};h(J,"$Fold");let E=J;const X=class X extends oe{constructor(){super(...arguments),this.specification=new I}get folds(){return this.chapter?.text.find(j)??[]}get name(){return this.chapter?.book?.bookmark?.annotations.expressed(R)?.name??""}get section(){return this.name===""?void 0:this.folds.find(i=>i.text.find(E)[0]?.name===this.name)}defines(i){i.classes.add(this,"pa-folded");const l=this.section,k=this.folds.find(p=>[...p.classes].includes("pa-open"));k!==l&&(k?.classes.revert(i),l?.classes.add(i,"pa-open"))}erase(i){i.classes.revert(this)}};h(X,"$Folded");let H=X;const _=class _ extends ve{constructor(){super(...arguments),this.specification=new S}defines(i){super.defines(i),i.classes.add(this,"pa-part-cover"),i.classes.remove(this,"pd-canonical")}erase(i){super.erase(i),i.classes.revert(this)}};h(_,"$PartCover");let z=_;const Q=class Q extends se{$saidOfAChapter(i){T(i instanceof D,"folded is said of a chapter, and this is not one")}$everySectionIsHeadedByAFold(i){const l=i.annotations.expressed(H);l!==void 0&&T(l.folds.every(k=>k.text.find(E).length===1),"every section of a folded chapter is headed by a fold, and one of these has none or several")}};h(Q,"FoldedSpecification");let I=Q;L([x("folded is said of a chapter")],I.prototype,"$saidOfAChapter");L([x("every section of a folded chapter is headed by a fold")],I.prototype,"$everySectionIsHeadedByAFold");const Z=class Z extends se{$saidOfAChapter(i){T(i instanceof D,"a part cover is said of a chapter, and this is not one")}$namesItsPart(i){T(i.annotations.expressed(R)!==void 0,"a part cover names the part it covers, and this one wears no part")}$isTitledAsItsPart(i){if(!(i instanceof D))return;const l=i.annotations.expressed(R)?.name;T(i.canonical?.name===l,`a part cover is titled as its part is named, and this one is titled "${i.canonical?.name}" of the part "${l}"`)}};h(Z,"PartCoverSpecification");let S=Z;L([x("a part cover is said of a chapter")],S.prototype,"$saidOfAChapter");L([x("a part cover names the part it covers")],S.prototype,"$namesItsPart");L([x("a part cover is titled as its part is named")],S.prototype,"$isTitledAsItsPart");const Le=v(M),ne=v(E),Oe=v(H),re=v(z),Ce=Le,Re=h(()=>n(f,{children:[e(me,{}),e(Oe,{}),e(m,{children:"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#table-of-contents)"}),n(o,{children:[e(ne,{children:"[On Books](/inexplicable-phenomena/public-reference-manual/#on-books)"}),e(a,{children:e(b,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"})}),e(a,{children:e(b,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"})}),e(a,{children:e(b,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"})})]}),n(o,{children:[e(ne,{children:"[The Tools](/inexplicable-phenomena/public-reference-manual/#the-tools)"}),e(a,{children:e(b,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})}),e(a,{children:e(b,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})}),e(a,{children:e(b,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"})}),e(a,{children:e(b,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})}),e(a,{children:e(b,{children:"[Developing the Library](/inexplicable-phenomena/public-reference-manual/#developing-the-library)"})}),e(a,{children:e(b,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"})}),e(a,{children:e(b,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})}),e(a,{children:e(b,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})}),e(a,{children:e(b,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"})}),n(a,{children:[e($e,{}),e(W,{children:e(b,{children:"[Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)"})}),e(W,{children:e(b,{children:"[Synopsis](/inexplicable-phenomena/public-reference-manual/#synopsis)"})}),e(W,{children:e(b,{children:"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#table-of-contents)"})})]})]})]}),"chapter$e"),De=h(()=>n(f,{children:[e(re,{}),e(u,{children:"On Books"}),e(m,{children:"[On Books](/inexplicable-phenomena/public-reference-manual/#on-books)"}),e(a,{children:"What a book is made of, said once and in one place. A book is a composition of parts, and the canonical part of a book is a chapter; a cover, a synopsis and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter."}),e(a,{children:"The three chapters of this part specify that: the form a chapter prints in, as a grammar and as examples; what the three special chapters change about it; and what a part is, which is the thing you are reading the cover of."}),e(a,{children:"Beside these words stands an example chapter whose every writing says what it is, so the form can be read as a chapter rather than only as a grammar."}),e(y,{}),e(d,{identifier:"example",type:".md",children:`# Title: [An Example Chapter](/public-reference-manual#an-example-chapter)
Book: [The .Public Reference Manual](/public-reference-manual)
Type: Chapter
Index: 1
Part: On Books

---

This is a paragraph, and because it stands above every heading it belongs
to the chapter rather than to any section of it. It is the plainest thing
a chapter holds: a run of words, printed as its text and a blank line.

## 1. This is a heading, and it opens a section

This is the first paragraph of the first section. The heading above it is
the section's canonical, which is the library's word for the one writing
that says what the thing is, and a section without one is refused.

This is the second paragraph. Nothing marks it as second; it is second
because it stands second, which is the only way anything here is ordered.

## 2. This section holds a list

- This is a line of a list, and the list is said of the paragraph that
  holds the lines rather than wrapped around them.
- This is a second line. It prints with a dash in front of it.
- This is the last line, and the blank line after the list is the list's.

## 3. This section points somewhere

This sentence holds a reference, and the reference is
[The .Public Reference Manual](/public-reference-manual), which is the
book you are reading. It prints as a link, in brackets with its address
in parentheses, and it is clickable where it stands.

A reference is the only writing here that carries an address. A heading
carries one too, but a heading's address is its own.

## 4. This section keeps a file beside it

Below this paragraph is a resource. It is named by the chapter and drawn
nowhere, which is why you are reading it in the pane beside these words
and not in the words themselves.

![[ example.tsx ]]
`}),e(d,{identifier:"example",type:".tsx",children:`import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';

export default () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ An Example Chapter ]]</Title>
        <Paragraph>
            This is a paragraph, and because it stands above every heading it belongs to
            the chapter rather than to any section of it. It is the plainest thing a
            chapter holds: a run of words, printed as its text and a blank line.
        </Paragraph>
        <Section>
            <Heading>1. This is a heading, and it opens a section</Heading>
            <Paragraph>
                This is the first paragraph of the first section. The heading above it is
                the section's canonical, which is the library's word for the one writing
                that says what the thing is, and a section without one is refused.
            </Paragraph>
            <Paragraph>
                This is the second paragraph. Nothing marks it as second; it is second
                because it stands second, which is the only way anything here is ordered.
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. This section holds a list</Heading>
            <Paragraph>
                <List />
                <Line>This is a line of a list, and the list is said of the paragraph that holds the lines rather than wrapped around them.</Line>
                <Line>This is a second line. It prints with a dash in front of it and no blank line after it.</Line>
                <Line>This is the last line, and the blank line after the list is the list's, not the line's.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. This section points somewhere</Heading>
            <Paragraph>
                This sentence holds a reference, and the reference is
                <Means>$[[ The .Public Reference Manual ]]( Public Reference Manual )</Means>,
                which is the book you are reading. It prints as a link, in brackets with
                its address in parentheses, and it is clickable where it stands.
            </Paragraph>
            <Paragraph>
                A reference is the only writing here that carries an address. A heading
                carries one too, but a heading's address is its own.
            </Paragraph>
        </Section>
        <Section>
            <Heading>4. This section keeps a file beside it</Heading>
            <Paragraph>
                Below this paragraph is a resource. It is the file this chapter is written
                in, named by the chapter and drawn nowhere, which is why you are reading
                it in the pane beside these words and not in the words themselves.
            </Paragraph>
        </Section>
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);
`})]}),"chapter$d"),ee=class ee extends Te{$Define(){super.$Define(),this.classes.add(this,"pd-inset")}};h(ee,"$Inset");let q=ee;const te=class te extends ie{constructor(){super(...arguments),this.$source="",this.$prints=""}$Example(...i){this.$Writing(...i),this.containers.replace(this,"span","div")}write(){const i=v(He);return n(de,{children:[e(i,{identifier:this.$source,type:".txt",language:"typescript"}),e(i,{identifier:this.$prints,type:".md",language:"markdown"})]})}$Define(){super.$Define(),this.classes.add(this,"pd-example")}};h(te,"$Example");let G=te;const P=v(q),N=v(G),He=P,We=h(()=>n(f,{children:[e(u,{children:"On Books"}),e(m,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"}),n(o,{children:[e(s,{children:"1. Preliminaries"}),n(a,{children:["A book is a composition of parts. A chapter is the canonical part of a book. A cover and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter, which is the subject of ",e(c,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"}),"."]}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A definition is what a chapter is, printed: the fields said of it, in order, above a rule."}),e(t,{children:"1.2 A field is one line of a definition: a name, a colon, a space, and what the chapter holds for it."}),e(t,{children:"1.3 A writing is anything a chapter holds below the rule."}),e(t,{children:"1.4 A link is a display text in brackets followed by an address in parentheses, and it is clickable where it stands."}),e(t,{children:"1.5 A mark is a number in brackets standing after a writing, naming an entry in the Annotations block that closes its section."})]})]}),n(o,{children:[e(s,{children:"2. The grammar of a chapter"}),e(a,{children:"This grammar describes what a chapter prints and never what it is written in. A chapter is written in the words of the package; what follows is the form it takes when it is printed rather than drawn."}),e(P,{identifier:"grammar",type:".txt",language:"ebnf"})]}),n(o,{children:[e(s,{children:"3. The definition"}),n(a,{children:[e(r,{}),e(t,{children:"3.1 A chapter must hold exactly one title, and that title holds the address the chapter answers to."}),e(t,{children:"3.2 A necessary field is printed always, with nothing after its name where the chapter holds nothing for it. Title, Book, Type and Index are necessary."}),e(t,{children:"3.3 An optional field is printed only where the chapter holds it. Part is optional."}),e(t,{children:"3.4 Fields must be printed in the order the specification gives, and a specification that changes an inherited field keeps the place that field was given."}),e(t,{children:"3.5 Title and Book are printed as links. A title's address is the chapter's own; a book's is the book that holds the chapter, which the chapter never writes down and reaches through the composition it stands in."}),e(t,{children:"3.6 Type is the most specific thing the chapter is."}),e(t,{children:"3.7 Index is the chapter's place among the chapters of its book, counted from one."}),e(t,{children:"3.8 The rule must stand, even where a chapter holds no writings at all."})]}),e(a,{children:"A chapter with a title and one paragraph. Every example below gives the source a writer writes and the definition it prints, and the pair is a conformance test."}),e(N,{source:"source-1",prints:"prints-1"}),e(a,{children:"A reference in a paragraph is printed as a link, inline, where it stands:"}),e(N,{source:"source-2",prints:"prints-2"}),e(a,{children:"A chapter that wears a part and keeps a file beside it:"}),e(N,{source:"source-3",prints:"prints-3"})]}),n(o,{children:[e(s,{children:"4. The writings"}),n(a,{children:[e(r,{}),e(t,{children:"4.1 A section is printed as a heading at its level and then its blocks. A chapter may hold no sections at all, as the first example above does."}),e(t,{children:"4.2 A paragraph is printed as its text and a blank line."}),e(t,{children:"4.3 A resource is printed as the file it names and is never drawn, so an appended document is one line and not its contents."}),e(t,{children:"4.4 A writing in parentheses is hidden in the book and printed here. Nothing is elided from a definition; what this form drops is the styling, never the content."}),e(t,{children:"4.5 A mark stands after the writing it is said of, and its entry stands in the Annotations block that closes the section."}),e(t,{children:"4.6 A chapter's own marks are its fields. They stand at the head and carry no number, because a number exists so that a mark can point at an entry, and nothing in a chapter points at its title."})]})]}),n(o,{children:[e(s,{children:"5. Where the library does not yet conform"}),n(a,{children:[e(r,{}),e(t,{children:"5.1 Index. A chapter's number lives in the theme as a counter and nowhere in the object, and a counter counts the chapters it draws, so on a page that opens one chapter at a time every chapter is the first: measured 5 December 2026, The Theme reads Chapter 1, and so does The Books, which is the tenth. The examples above print the index this form requires. The library prints the line blank, which is honest, and it holds until a chapter holds its own number."}),e(t,{children:"5.2 Annotations. The twenty-one marking sorts of the package draw nowhere since the rail was struck on 21 November 2026, so no section of this library closes with an Annotations block. The production stands; nothing yet emits it."})]})]}),n(o,{children:[e(s,{children:"6. How the insets and examples on this page are drawn"}),n(a,{children:[e(r,{}),e(t,{children:"6.1 An inset is a code block set into the prose, where a listing lists a file of the book's own. It takes the listing's night rather than a second palette, and it is a face: it writes nothing a code block does not already write."}),e(t,{children:'6.2 An example is a source and what it prints, numbered by the book, which is the form a markdown specification uses. The CommonMark specification says why of its own: "It contains many examples with side-by-side Markdown and HTML. These are intended to double as conformance tests."'}),e(t,{children:"6.3 Every specimen is a file beside this chapter rather than a string inside it, so the form can be read, copied and checked without the chapter being opened."})]})]}),e(y,{identifier:"code",type:".tsx"}),e(d,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Code, $Paragraph } from '@dna-platform/public';

// AN INSET IS A CODE BLOCK SET INTO THE PROSE, Doug's word of 5 December 2026, "examples as code block insets",
// where a listing lists a file of the book's own. It takes the listing's night rather than a second palette, on
// the same word: "code blocks should look like code resources, that beautiful dark with highlighting against the
// book white of the view." A face and not a noun, by How a Thing Is Named: it writes nothing a Code does not
// already write, so it is a Code with a look, and the theme carries the look in its own part.
export class $Inset extends $Code {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-inset');
    }
}

// AN EXAMPLE IS A SOURCE AND WHAT IT PRINTS, numbered, which is the form a markdown specification uses and says
// why: the CommonMark spec's own 1.3, "It contains many examples with side-by-side Markdown and HTML. These are
// intended to double as conformance tests." Ours pairs the chapter a writer writes with the definition it prints,
// which is the same claim one level up, and it is the one thing on the page a hand-authored specimen cannot fake.
// The number is the theme's counter, since nothing in the writing knows where it stands among its siblings.
export class $Example extends $Paragraph {
    $source = '';
    $prints = '';

    $Example(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const Inset = $(inset);
        return (
            <>
                <Inset
                    identifier={this.$source}
                    type=".txt"
                    language="typescript"
                />
                <Inset
                    identifier={this.$prints}
                    type=".md"
                    language="markdown"
                />
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-example');
    }
}

export const Inset = $($Inset);
export const Example = $($Example);

const inset = Inset;
`}),e(d,{identifier:"grammar",type:".txt",children:`/* W3C EBNF. "..." is a literal; | separates alternatives;
   ? is zero or one; * is zero or more; + is one or more. */

Chapter       ::= Definition Rule Writings

/* THE DEFINITION. A field is one line. */

Definition    ::= Title Book Type Index Part?
Title         ::= "# Title: " Link NL
Book          ::= "Book: " Link NL
Type          ::= "Type: " Name NL
Index         ::= "Index: " Number? NL
Part          ::= "Part: " Name NL
Rule          ::= NL "---" NL NL

/* THE WRITINGS. */

Writings      ::= ( Section | Block )*
Section       ::= Heading Block* Annotations?
Heading       ::= "##" "#"* " " Inline+ NL NL
Block         ::= Paragraph | List | Resource
Paragraph     ::= Inline+ NL NL
List          ::= ( "- " Inline+ NL )+ NL
Resource      ::= "![[ " File " ]]" NL NL
Annotations   ::= "### Annotations" NL Entry+ NL
Entry         ::= "- [" Number "]: " Name NL Held*
Held          ::= "  - " Text NL

/* THE INLINES. */

Inline        ::= Text | Link | Hidden | Mark
Link          ::= "[" Text "](" Address ")"
Hidden        ::= "(" Inline+ ")"
Mark          ::= "[" Number "]"

/* THE TERMINALS. */

Name          ::= Text
Address       ::= Text
File          ::= Text
Number        ::= [0-9]+
Text          ::= [^#x0A]+
NL            ::= #x0A
`}),e(d,{identifier:"source-1",type:".txt",children:`<Chapter>
    <Title>[[ The Signature ]]</Title>
    <Paragraph>Doug writes the library.</Paragraph>
</Chapter>
`}),e(d,{identifier:"prints-1",type:".md",children:`# Title: [The Signature](/public-identity#the-signature)
Book: [.Doug](/public-identity)
Type: Chapter
Index: 1

---

Doug writes the library.
`}),e(d,{identifier:"source-2",type:".txt",children:`<Chapter>
    <Title>[[ The Specification ]]( Sprint 134 )</Title>
    <Paragraph>
        Which words of
        <Means>$[[ The .Public Reference Manual ]]</Means>
        draw each of them.
    </Paragraph>
</Chapter>
`}),e(d,{identifier:"prints-2",type:".md",children:`# Title: [The Specification](/public-project#the-specification)
Book: [The .Public Project](/public-project)
Type: Chapter
Index: 1

---

Which words of [The .Public Reference Manual](/public-reference-manual)
draw each of them.
`}),e(d,{identifier:"source-3",type:".txt",children:`<Chapter>
    <Part>On Books</Part>
    <Title>[[ The Chapter ]]</Title>
    <Section>
        <Heading>1. A book and its parts</Heading>
        <Paragraph>A book is a composition of parts.</Paragraph>
    </Section>
    <Append
        identifier="code"
        type=".tsx"
    >
        ![[ code.tsx ]]
    </Append>
</Chapter>
`}),e(d,{identifier:"prints-3",type:".md",children:`# Title: [The Chapter](/public-reference-manual#the-chapter)
Book: [The .Public Reference Manual](/public-reference-manual)
Type: Chapter
Index: 1
Part: On Books

---

## 1. A book and its parts

A book is a composition of parts.

![[ code.tsx ]]
`})]}),"chapter$c"),Be=h(()=>n(f,{children:[e(u,{children:"On Books"}),e(m,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"}),n(o,{children:[e(s,{children:"1. A chapter wearing a word"}),e(a,{children:"A cover is a chapter. So is a synopsis, and so is a table of contents. None of them is a kind of chapter in the type hierarchy: each is a plain chapter that says what it is, and the saying is a word said of the chapter."}),n(a,{children:[e(r,{}),e(t,{children:"1.1 Everything said of chapters reaches them. The drawn title, the navigation, the editor's grid: they are chapters first, and a book writes no special layout for any of them."}),e(t,{children:"1.2 A book's specification may demand exactly one of each, because a book asks its chapters what they are rather than being handed three slots to fill."}),e(t,{children:"1.3 A special chapter replaces the chapter's Definition and nothing else. Its Rule and its Writings are the chapter's, unchanged."})]})]}),n(o,{children:[e(s,{children:"2. The grammar of the three"}),e(P,{identifier:"grammar",type:".txt",language:"ebnf"}),e(a,{children:"Of is a proxy name and is flagged: a synopsis knows the book it summarizes, and nothing in the library has yet had to say so in a line."})]}),n(o,{children:[e(s,{children:"3. The change, stated as a change"}),e(a,{children:"A grammar says what a thing is. It does not say what moved. Three operations are enough to say that, and they are written as a plus, a tilde and a minus."}),e(P,{identifier:"changes",type:".txt",language:"plaintext"}),n(a,{children:[e(r,{}),e(t,{children:"3.1 Add puts a new field after the fields it inherits. Replace puts a field in the place the base gave it, so an overridden Type is still read third. Remove takes a field out, and nothing prints in its place."}),e(t,{children:"3.2 The three are not invented for the page. A specification collects its fields by walking the chain it extends, base first, keyed by name, so adding is a new name, replacing is the same name, and removing is a name answered with nothing."}),e(t,{children:"3.3 All three remove Index, and the removal is not a matter of taste. Each takes the canonical mark off its chapter when it defines it, and that mark is what the theme's counter keys on, so all three are already uncounted on the page. A reader arriving at a cover is not anywhere in a book yet, and a number would tell them they were."}),e(t,{children:"3.4 Author, Subject, About and Tagline are written in the cover file and nowhere else, because each is said of a cover and a specification refuses it anywhere else. They are not fields of a book: a book has no voice of its own, and everything a reader learns about a book is said by its cover."})]})]}),n(o,{children:[e(s,{children:"4. The cover of this library"}),n(a,{children:["The source of the cover of ",e(c,{children:"[Public Library](/inexplicable-phenomena/public-library/)"}),", and the definition it prints. Read it against the chapter's own definition in ",e(c,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"}),": no Index line stands, Type reads Cover, and five fields have arrived under it."]}),e(N,{source:"source-1",prints:"prints-1"})]}),n(o,{children:[e(s,{children:"5. The names of the files"}),n(a,{children:[e(r,{}),e(t,{children:"5.1 A book is a folder. The four files that begin with a dot are the book itself and its three special chapters: .book is the class every page of it is drawn by, and .cover, .synopsis and .table are the three chapters that say what they are."}),e(t,{children:"5.2 Every other chapter is a numbered file named for the thing it is, as this one is, and the number is the order the chapters stand in rather than anything the chapter holds."}),e(t,{children:"5.3 A file beside a chapter carries a tilde and is named for what it holds, one concern each: a chapter's own code, a document it keeps, a specimen it shows. It is reached by its name and never by its position."})]})]}),e(d,{identifier:"grammar",type:".txt",children:`/* A SPECIAL CHAPTER REPLACES Definition AND NOTHING ELSE.
   Rule and Writings are the chapter's, unchanged. Every
   production not restated below is the chapter's own. */

CoverDefinition   ::= Title Book TypeCover Subtitle?
                      Author Subject About? Tagline?
TypeCover         ::= "Type: Cover" NL
Subtitle          ::= "Subtitle: " Text NL
Author            ::= "Author: " Link NL
Subject           ::= "Subject: " Link NL
About             ::= "About: " Link NL
Tagline           ::= "Tagline: " Text NL

SynopsisDefinition
                  ::= Title Book TypeSynopsis Of
TypeSynopsis      ::= "Type: Synopsis" NL
Of                ::= "Of: " Link NL

TableDefinition   ::= Title Book TypeTable Contents
TypeTable         ::= "Type: Table of Contents" NL
Contents          ::= ( "- " Link NL )+
`}),e(d,{identifier:"changes",type:".txt",children:`/* THE CHANGE FROM THE CHAPTER'S OWN Definition.
   +  adds a field after the fields it inherits
   ~  replaces a field and keeps the place it was given
   -  removes a field, and nothing prints in its place */

ChapterDefinition
     Title          necessary, a link to the chapter's own address
     Book           necessary, a link to the book
     Type           necessary
     Index          necessary
     Part           optional

CoverDefinition    extends ChapterDefinition
  -  Index
  ~  Type           Cover
  +  Subtitle       optional
  +  Author         necessary, a link
  +  Subject        necessary, a link
  +  About          optional, a link
  +  Tagline        optional

SynopsisDefinition extends ChapterDefinition
  -  Index
  ~  Type           Synopsis
  +  Of             necessary, a link to the book it summarizes

TableDefinition    extends ChapterDefinition
  -  Index
  ~  Type           Table of Contents
  +  Contents       necessary, one link for every chapter
`}),e(d,{identifier:"source-1",type:".txt",children:`<Chapter>
    <Cover />
    <Title>
        [[ The .Public Library ]]( Public Library )
        <TitleLine>The</TitleLine>
        <TitleLine>.Public</TitleLine>
        <TitleLine>Library</TitleLine>
    </Title>
    <Author>*[[ Doug ]]( Public Identity )</Author>
    <Subject>**[[ Inexplicable Phenomena ]]</Subject>
    <About>[[ Inexplicable Phenomena ]]</About>
    <Tagline>
        The catalogue of the library, whose subject is itself.
    </Tagline>
</Chapter>
`}),e(d,{identifier:"prints-1",type:".md",children:`# Title: [The .Public Library](/public-library)
Book: [The .Public Library](/public-library)
Type: Cover
Author: [Doug](/public-identity)
Subject: [Inexplicable Phenomena](/public-library)
About: [Inexplicable Phenomena](/public-library)
Tagline: The catalogue of the library, whose subject is itself.

---
`})]}),"chapter$b"),je=h(()=>n(f,{children:[e(u,{children:"On Books"}),e(m,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"}),n(o,{children:[e(s,{children:"1. What a part is"}),e(a,{children:"A part is a name a chapter wears to stand with others. It is written in every chapter of the part and in no other place, so the parts of a book and their order are what the chapters say rather than a second list that can disagree with them."}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A part has a name and nothing else. It carries no address, so it is never a link."}),e(t,{children:"1.2 The parts of a book stand in the order their first chapters do."}),e(t,{children:"1.3 A chapter may wear no part. A book whose chapters wear none has no parts."})]})]}),n(o,{children:[e(s,{children:"2. The grammar of a part"}),e(P,{identifier:"grammar",type:".txt",language:"ebnf"})]}),n(o,{children:[e(s,{children:"3. A part has a little cover"}),e(a,{children:'Doug, 5 December 2026: "I always think of the way The Once and Future King had four parts and each one had a little tiny cover. In this case I would include a synopsis of the part in the part."'}),n(a,{children:[e(r,{}),e(t,{children:"3.1 A part's cover is a section of the table of contents: its name, a synopsis of what the part holds, and then the chapters of the part."}),e(t,{children:"3.2 The synopsis is written in the table and nowhere else, because a part's name is said in every chapter of the part and a synopsis said eight times is eight synopses."}),e(t,{children:"3.3 Nothing else is written twice. The chapters a part holds are the chapters that wear its name, and the table lists them in the order they stand."})]}),e(N,{source:"source-1",prints:"prints-1"})]}),n(o,{children:[e(s,{children:"4. The parts fold"}),e(a,{children:'Doug, 5 December 2026: "They start collapsed and when you click on another one, it is more like a chapter transition."'}),n(a,{children:[e(r,{}),e(t,{children:"4.1 A table of contents whose sections are parts is Folded. One section stands open and the rest are shut, which is what makes opening one read as a turn rather than as a disclosure."}),e(t,{children:"4.2 A fold is the part's name, and it is pressed to open the part. It is a word whose element is a button, which is how this library has made a thing pressable since the bar's switches. It is not a heading: a heading mints a referent and wears a self-reference, and a button inside an anchor is neither valid nor pressable."}),e(t,{children:"4.3 Folded keeps only the name of the open part. The sections are marked the way a paginated book marks its pages, by moving one class rather than by building anything, so a press costs a paint and never a remount."}),e(t,{children:"4.4 Where nothing has been pressed, the part holding the open chapter stands open. That is one step from what he asked for and it is deliberate: a reader is never shown a table that does not say where they are. It is his to change."})]})]}),n(o,{children:[e(s,{children:"5. What is not built"}),n(a,{children:[e(r,{}),e(t,{children:`5.1 The example resource a part might show. His "perhaps an example resource for what's in the part" is not built. A part's cover carries a name, a synopsis and its chapters, and nothing beside them.`}),n(t,{children:["5.2 The manual is the only book with parts. The other three keep the one section their tables already have, which the grammar's second form allows, and neither is Folded. See ",e(c,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," for the tree the editor draws from this same table."]})]})]}),e(y,{identifier:"code",type:".tsx"}),e(d,{identifier:"code",type:".tsx",children:`import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Format, $Heading, $Part, $Referent, $Section, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

// ANONYMOUS IS SAID OF A WRITING THAT IS NOT AN ADDRESS. A heading whose words are a reference takes the target's
// own id for itself, so a heading pointing at a chapter on the same page wears that chapter's address and two
// elements answer to it; the binder refuses the page and is right to. This strikes the id and leaves the link, so
// the heading goes where it points and is not a place to go. It unexpresses what stands after it, which is the
// package's own idiom for one word overruling another, and it is added after the heading's own define so that the
// referent is behind it. FLAGGED: the heading minting its target's id looks like a defect of the package rather
// than of this library, and is his to rule on.
export class $Anonymous extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent)
                writing.annotations.express(annotation, false);
    }
}

// A FOLD IS A PART'S NAME IN A TABLE OF CONTENTS, and pressing it turns to that part's cover. Doug, 2026-12-05:
// "they start collapsed and when you click on another one, it is more like a chapter transition." It is one: the
// fold is a heading whose words are a reference to the part's cover, so a press is an ordinary turn and this
// class holds no state and answers no press of its own. It is anonymous, because its words are the cover's name
// and the cover already answers to that address.
export class $Fold extends $Heading {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold');
        const Anonymous = $(anonymous);
        this.annotations.add(this,
            <Anonymous />
        );
    }
}

// FOLDED IS SAID OF A TABLE OF CONTENTS whose sections are the book's parts. The section of the part the reader
// stands in is open and the rest are shut, so opening one is not a disclosure but the consequence of a turn, and
// a reader arriving at a cover, which wears no part, is shown every part shut. The sections are marked the way a
// paginated book marks its pages, by moving one class rather than by building anything, so a turn costs a paint.
export class $Folded extends $Annotation {
    specification = new FoldedSpecification();
    get folds(): $Section[] { return this.chapter?.text.find($Section) ?? []; }
    get name(): string { return this.chapter?.book?.bookmark?.annotations.expressed($Part)?.name ?? ''; }
    get section(): $Section | undefined {
        return this.name === '' ? undefined : this.folds.find(section => section.text.find($Fold)[0]?.name === this.name);
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-folded');
        const open = this.section;
        const opened = this.folds.find(section => [...section.classes].includes('pa-open'));
        if (opened === open) return;
        opened?.classes.revert(writing);
        open?.classes.add(writing, 'pa-open');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

// A PART'S COVER IS THE CHAPTER THAT ANNOUNCES IT, Doug, 2026-12-05: "I always think of the way The Once and
// Future King had four parts and each one had a little tiny cover. In this case I would include a synopsis of the
// part in the part." And 2026-12-06: "have the name and description of the part on the left of the code, and
// perhaps put some sort of example as the code resource." So it is a chapter wearing a word, as a cover and a
// table of contents are: it carries the part's name as its title and the part's description as its writing, it
// is uncounted because it is not a chapter a reader is anywhere in, and the file it keeps beside it is the
// part's example. PROXY name.
export class $PartCover extends $Format {
    specification = new PartCoverSpecification();

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-part-cover');
        writing.classes.remove(this, 'pd-canonical');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class FoldedSpecification extends AnnotationSpecification {
    @specify('folded is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'folded is said of a chapter, and this is not one');
    }

    @specify('every section of a folded chapter is headed by a fold')
    $everySectionIsHeadedByAFold(writing: $Writing): void {
        const folded = writing.annotations.expressed($Folded);
        if (folded === undefined) return;
        $check(folded.folds.every(section => section.text.find($Fold).length === 1),
            'every section of a folded chapter is headed by a fold, and one of these has none or several');
    }
}

export class PartCoverSpecification extends AnnotationSpecification {
    @specify('a part cover is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a part cover is said of a chapter, and this is not one');
    }

    @specify('a part cover names the part it covers')
    $namesItsPart(writing: $Writing): void {
        $check(writing.annotations.expressed($Part) !== undefined,
            'a part cover names the part it covers, and this one wears no part');
    }

    @specify('a part cover is titled as its part is named')
    $isTitledAsItsPart(writing: $Writing): void {
        if (!(writing instanceof $Chapter)) return;
        const part = writing.annotations.expressed($Part)?.name;
        $check(writing.canonical?.name === part,
            \`a part cover is titled as its part is named, and this one is titled "\${writing.canonical?.name}" of the part "\${part}"\`);
    }
}

export const Anonymous = $($Anonymous);
export const Fold = $($Fold);
export const Folded = $($Folded);
export const PartCover = $($PartCover);

const anonymous = Anonymous;
`}),e(d,{identifier:"grammar",type:".txt",children:`/* A PART IS A NAME A CHAPTER WEARS. It is said in every
   chapter of the part and is the field Part of a definition. */

Part              ::= "Part: " Name NL

/* A TABLE OF CONTENTS OF A BOOK THAT HAS PARTS holds one
   section for each part, in the order the chapters stand. */

TableDefinition   ::= Title Book TypeTable Parts
Parts             ::= PartSection+
PartSection       ::= Fold Synopsis Contents
Fold              ::= "## " Name NL NL
Synopsis          ::= Inline+ NL NL
Contents          ::= ( "- " Link NL )+ NL

/* AND A BOOK THAT HAS NO PARTS KEEPS THE ONE SECTION. */

TableDefinition   ::= Title Book TypeTable Contents
`}),e(d,{identifier:"source-1",type:".txt",children:`<Section>
    <Fold>On Books</Fold>
    <Paragraph>
        What a book is made of, said once and in one place.
    </Paragraph>
    <Paragraph>
        <Content>$[[ ./The Chapter ]]</Content>
    </Paragraph>
    <Paragraph>
        <Content>$[[ ./The Special Chapters ]]</Content>
    </Paragraph>
</Section>
`}),e(d,{identifier:"prints-1",type:".md",children:`## On Books

What a book is made of, said once and in one place.

- [The Chapter](/public-reference-manual#the-chapter)
- [The Special Chapters](/public-reference-manual#the-special-chapters)
`})]}),"chapter$a"),Fe=h(()=>n(f,{children:[e(re,{}),e(u,{children:"The Tools"}),e(m,{children:"[The Tools](/inexplicable-phenomena/public-reference-manual/#the-tools)"}),e(a,{children:"The words this library draws its books with, each documented beside the code that makes it: the class every book extends, the theme, the running head, the faces of the three special chapters, the paper a page is printed on, the editor, and the kinds of book a subject keeps."}),e(a,{children:"Where the first part says what a book is, this one says what builds one. A chapter here is read beside its file, which is why the manual opens in the editor and why every chapter of this part keeps its code where a reader can see it."}),e(a,{children:"Beside these words stands an example of the form a chapter of this part takes: numbered clauses, a file named and listed, and a citation rather than a repetition."}),e(y,{}),e(d,{identifier:"example",type:".md",children:`# Title: [An Example Tool](/public-reference-manual#an-example-tool)
Book: [The .Public Reference Manual](/public-reference-manual)
Type: Chapter
Index: 1
Part: The Tools

---

## 1. What a tool chapter is

- A tool chapter documents one word the library draws its books with, and
  the word's code stands beside the chapter in a file named for what it
  holds.
- A clause states what the thing does and, where a ruling made it so,
  whose words those were and on what day. The code carries no comment
  that the chapter could carry instead.

## 2. How it names its code

- The chapter appends its file and lists it. The append names the file so
  the binder knows the chapter keeps it; the listing draws it.
- A chapter that keeps a file and does not name it is refused, which is
  the binder saying that a file nobody claims is a file nobody maintains.

## 3. Where it points

A tool chapter cites the chapters it depends on rather than repeating
them, as this sentence cites [The Chapter](/public-reference-manual#the-chapter)
for the form every book here is printed in.

![[ example.tsx ]]
`}),e(d,{identifier:"example",type:".tsx",children:`import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export default () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ An Example Tool ]]</Title>
        <Section>
            <Heading>1. What a tool chapter is</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A tool chapter documents one word the library draws its books with, and the word's code stands beside the chapter in a file named for what it holds.</Line>
                <Line>1.2 The clauses are numbered by hand, section first and clause second, so a clause can be cited from another chapter and keep its number when a paragraph moves.</Line>
                <Line>1.3 A clause states what the thing does and, where a ruling made it so, whose words those were and on what day. The code carries no comment that the chapter could carry instead.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. How it names its code</Heading>
            <Paragraph>
                <List />
                <Line>2.1 The chapter appends its file and lists it. The append names the file so the binder knows the chapter keeps it; the listing draws it, in the pane beside these words while the book is editing and under the chapter otherwise.</Line>
                <Line>2.2 A chapter that keeps a file and does not name it is refused, which is the binder saying that a file nobody claims is a file nobody maintains.</Line>
                <Line>2.3 The word this chapter would document is exported from that file and imported by the chapters that write it, never by a barrel, because a book's bundle is the closure of what it imports.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. Where it points</Heading>
            <Paragraph>
                A tool chapter cites the chapters it depends on rather than repeating them, as this sentence cites <Means>$[[ The Chapter ]]</Means> for the form every book here is printed in.
            </Paragraph>
        </Section>
        <Listing
            identifier="example"
            type=".tsx"
        />
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);
`})]}),"chapter$9"),Me=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"}),n(o,{children:[e(s,{children:"1. What a book is here"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 Every book in this library extends the library's own, so what a book is here is decided once and a change to it reaches all of them."}),e(t,{children:"1.2 The book class is the layout: the running head, the front drawn from what the book's cover says, then the chapters, and after them the file's page the editor shows. Its file is where the library's theme is registered, once, on the class every book extends."}),e(t,{children:"1.3 A cover's route opens at the top of the page; every other bookmark turns as the framework does, and a page opens at its top, never scrolled down, on my word of 16 November 2026."}),e(t,{children:"1.4 Every chapter but the cover is navigated, said by the book at its bond before the bond reaches the chapters: the arrow looking back, the square to the table, the arrow looking on, above and below. On the table itself, on my word of 19 November 2026, the arrow looking back names the cover, and the square is a self the theme keeps in place, grey and unpressable — a door is never a door to the room it stands in."}),e(t,{children:`1.5 A special chapter is a base chapter wearing a word. The cover, the table of contents and the synopsis say what they are; the saying is a format said of the chapter, the book finds each by asking the chapter what it is, and its specification demands exactly one of each. Everything said of chapters — the drawn title, the navigation, the editor's grid — reaches them because they are chapters first, and a book writes no special layout for any of them. On my word of 16 November 2026: "Table of contents can be an attribute to capture polymorphism."`})]})]}),n(o,{children:[e(s,{children:"2. The book's class and what it says of every book"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 The class stands beside this chapter as its code, borrowed on 30 October 2026 from the binder's own test library, whose manual the team wrote, and rebuilt from here by sketches rather than kept."}),n(t,{children:["2.2 The theme it registers is ",e(c,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),"; the running head it draws is ",e(c,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"}),"; the front and the navigation are ",e(c,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"}),"."]}),n(t,{children:["2.3 It says of every book the editor, the paging and the page mode, in that order, so the editor's layer is the book's nearest and the page is the mode a book opens in unless its own class says the editor after; and at its bond it hangs a branch on every entry of the table of contents, so the table can be the editor's tree. Both are ",e(c,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),"'s, sections 4 and 5."]})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Cover, $Paragraph, $Section, Paginated, Theme } from '@dna-platform/public';
import { LibraryTheme } from './7-the-theme~code.tsx';
import { RunningHead as runningHead } from './8-the-running-head-and-the-byline~code.tsx';
import { $Navigation, Front as front, Navigated as navigated } from './9-the-faces~code.tsx';
import { $Branch, Branch as branch, Editor, FilePage as filePage, PageMode } from './12-the-reference-manual~code.tsx';

// THE HEADING IS MINIMAL AND THE BYLINE IS NOT DRAWN, Doug, 2026-11-16: first "Why does every chapter need a
// title and author?!?", then "what happened to a minimal heading, at least with the book title" — the running
// head is the book's title alone, a way to the table and, from the table, to the cover; the author lives on the
// front and in the table of contents.
export class $TheLibrary extends $Book {
    override write(): ReactNode {
        const RunningHead = $(runningHead);
        const Front = $(front);
        const FilePage = $(filePage);
        return (
            <>
                <RunningHead chapter={this.cover} />
                <Front chapter={this.cover} />
                {super.write()}
                <FilePage chapter={this.cover} />
            </>
        );
    }

    // A PAGE OPENS AT ITS TOP, Doug, 2026-11-16: "We need pages to open at the top... not scrolled down" — a
    // turn lands on the page's top with the running head in view, never past it.
    protected override turn(): void {
        window.scrollTo(0, 0);
    }

    // EVERY BOOK HAS THE EDITOR AND OPENS ON THE PAGE, Sprint 131, Doug, 2026-11-17: "Reference manuals should
    // default to full but maybe appendix authors can choose?" — the editor stands before Paginated so its layer is the
    // book's nearest and the grid reaches the chapters; the page is the default, and a manual's own class says the
    // editor after this, which suppresses it.
    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <Editor />,
            <Paginated />,
            <PageMode />
        );
    }

    // EVERY CHAPTER BUT THE COVER IS NAVIGATED, said by the book at its bond and before the bond reaches the
    // chapters, so the lines the format holds are bound with them. The cover's page is the front; a chapter that
    // already says Navigation in its own text keeps its own. Doug, 2026-11-16: "You need next and table of
    // contents and previous on the top and bottom of every chapter in the library."
    protected override $Bound(): void {
        const Navigated = $(navigated);
        const Branch = $(branch);
        // EVERY ENTRY OF THE TABLE IS A BRANCH, Sprint 131: the table is the editor's tree, each row's files hung
        // beneath it as leaves; the branch reads the chapter the row means and draws nothing for a row with none.
        for (const section of this.table?.text.find($Section) ?? [])
            for (const entry of section.text.find($Paragraph))
                if (entry.annotations.expressed($Branch) === undefined) entry.annotations.append(this, <Branch />);
        for (const chapter of this.text.find($Chapter)) {
            // THE TABLE IS NAVIGATED LIKE ANY CHAPTER, Doug, 2026-11-19: "Why doesn't the table have a front back
            // navigation or other controls" — superseding 2026-11-16's "WHAT IS THIS!!!", which had struck the
            // table's navigation whole. The dead door he raged at stays dead: on the table the trio's square is a
            // Self the theme greys and unpresses; the Navigation's own bond carries that case.
            if (chapter.is($Cover) || chapter.text.find($Navigation).length > 0) continue;
            chapter.annotations.add(this, <Navigated />);
            chapter.annotations.define();
        }
        super.$Bound();
    }
}

export const TheLibrary = $($TheLibrary);
$(TheLibrary, Theme)(LibraryTheme);
`})]}),"chapter$8"),ze=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),n(o,{children:[e(s,{children:"1. The values and the parts of a theme"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A theme is a set of values, the font, the size, the leading, the measure, the space, the ink, the slate the headings wear since 19 November 2026 on my word for subtlety, the paper, the link, and the parts that use them: the page, the levels of a book, the labels, the links, the apparatus, the figures, the front, the plate, the navigation and the listing."}),n(t,{children:["1.2 The file beside this chapter is the one the book registers, ",e(c,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.2. It began as the test library's theme as borrowed, a serif on warm paper, and has been rewritten part by part as the sketches said what this library's own looks like: white paper, Georgia at seventeen, one hairline under the running head, the link's teal on the running head and the links alone."]}),e(t,{children:"1.3 A theme is composed of parts so that a subclass changes one and keeps the rest; every selector in it is a mark of what a writing is."})]})]}),n(o,{children:[e(s,{children:"2. The theme's listing part"}),n(a,{children:[e(r,{}),n(t,{children:["2.1 The listing part dresses the reference manual's listing in the numbers measured off my own library's manual on 17 November 2026, ",e(c,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 3.1: JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a 44px column of brass, and the light palette when the book wears the light switch."]}),n(t,{children:["2.2 The same part lets the sheet's measure go while the book is editing, so the editor's layer may grid the window. The appendix section of a table takes no rule of its own: it is a section of the table like any other, in the same voice, ",e(c,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 6.3, on my word of 19 November 2026 against a faded smaller section behind a divider."]})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ElementType } from 'react';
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
    style: ElementType = selection.div\`\${this.parts()}\`;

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
        return css\`
            .pd-listing { --night: oklch(0.294 0.028 222.6); --dusk-top: oklch(0.414 0.026 219.3); --dusk: oklch(0.334 0.030 219.3); --bar-line: oklch(0.472 0.042 183.1); --glow: #d6e1e3; --dim: oklch(0.508 0.053 170.2); --brass: #d8c48e; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); min-width: 0; margin-block: \${({ theme }) => theme.space}; background: var(--night); color: var(--glow); }
            .pd-book.pa-light-code .pd-listing { --night: #f6f7f4; --dusk-top: oklch(0.952 0.007 90); --dusk: #eceee8; --bar-line: oklch(0.912 0.027 90); --glow: #2b363c; --dim: oklch(0.738 0.033 88.3); --brass: #5d4a16; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; box-shadow: inset 0 0 0 1px color-mix(in srgb, \${({ theme }) => theme.ink} 12%, transparent); }
            .pd-listing-bar { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1px; min-width: 0; margin-block: 0; padding: 0 0 0 2px; background: linear-gradient(180deg, var(--dusk-top), var(--dusk)); border-block-end: thin solid var(--bar-line); }
            .pd-listing-bar .pd-file-tab { display: flex; align-items: center; gap: 7px; padding: 9px 14px 8px 12px; border: 0; border-block-start: 2px solid transparent; background: none; font: 500 12px/1 'JetBrains Mono', ui-monospace, monospace; color: color-mix(in oklch, var(--glow) 62%, var(--night)); cursor: pointer; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] { color: var(--glow); background: var(--night); border-block-start-color: var(--brass); }
            .pd-listing-bar .pd-mark { color: #9aa4b3; font-size: 13px; letter-spacing: -1px; }
            .pd-listing-bar .pd-file-tab[aria-pressed='true'] .pd-mark { color: var(--brass); }
            .pd-listing-bar .pd-faces, .pd-listing-bar .pd-options, .pd-listing-bar .pd-modes { display: flex; align-items: center; gap: 2px; padding: 0 8px 0 4px; border-inline-start: thin solid color-mix(in oklch, var(--glow) 12%, transparent); }
            .pd-listing-bar .pd-options { margin-inline-start: auto; }
            .pd-listing-bar .pd-switch, .pd-listing-bar .pd-run-switch { border: 0; background: none; padding: 5px 7px; font-family: \${({ theme }) => theme.font}; font-size: 11.9px; letter-spacing: .15em; text-transform: uppercase; color: color-mix(in oklch, var(--glow) 55%, var(--night)); cursor: pointer; white-space: nowrap; }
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
        \`;
    }

    // THE NAVIGATION, one line of apparatus at the top and bottom of a chapter, drawn around the chapter by the book's
    // Navigated format: three glyphs, the arrow looking back on the left, the square for the table of contents in the
    // middle, the arrow looking on at the right, on Doug's "left arrow, square, right arrow for the next previous and
    // table. Visually engaging" (2026-11-16); a self edge, the first or the last chapter's, keeps its place unseen.
    // Doug, the same day: "We need to be able to move easily."
    protected navigation(): RuleSet {
        return css\`
            .pd-navigation { display: flex; justify-content: center; align-items: baseline; gap: .15em; margin-block: calc(\${({ theme }) => theme.space} / 2); }
            *:has(> .pd-navigation:first-child) { position: relative; }
            .pd-navigation:first-child { position: absolute; inset-block-start: .1rem; inset-inline-end: 0; margin-block: 0; z-index: 2; }
            .pd-navigation a { text-decoration: none; }
            .pd-navigation .pd-word { font-size: \${({ theme }) => theme.size}; line-height: 1; color: color-mix(in srgb, \${({ theme }) => theme.ink} 55%, \${({ theme }) => theme.paper}); transition: color .15s ease; }
            .pd-navigation a:hover .pd-word { color: \${({ theme }) => theme.ink}; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) { pointer-events: none; }
            .pd-navigation :is(a.pa-self-reference, a:has(.pa-self-reference)) .pd-word { color: color-mix(in srgb, \${({ theme }) => theme.ink} 22%, \${({ theme }) => theme.paper}); }
        \`;
    }

    // THE FRONT, the cover drawn as a book, Sprint 125: shown alone while the cover is the open page, the running
    // head, the byline and the cover chapter itself unseen then and back the moment another page opens; a page
    // that opens comes in with a short fade, the library's one transition. Sketch 004, form a.
    protected front(): RuleSet {
        return css\`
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
            .pd-front { --front-width: min(calc((100vh - 7 * \${({ theme }) => theme.space}) * 2 / 3), calc(min(\${({ theme }) => theme.measure}, 100vw) - 2 * \${({ theme }) => theme.space})); position: relative; box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * \${({ theme }) => theme.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 50%, \${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 .375em \${({ theme }) => theme.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, \${({ theme }) => theme.ink} 35%, \${({ theme }) => theme.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: \${({ theme }) => theme.paper}; }
            .pd-front::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 1.25em; background: linear-gradient(to right, color-mix(in srgb, \${({ theme }) => theme.ink} 22%, transparent), color-mix(in srgb, \${({ theme }) => theme.ink} 5%, transparent) 55%, transparent); z-index: 1; pointer-events: none; }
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
            .pd-front a:hover { color: color-mix(in srgb, \${({ theme }) => theme.ink} 78%, #000); }
            .pd-front-name { font-size: 2.4em; line-height: 1.1; font-weight: bold; margin-block: .15em .33em; }
            .pd-front-name::after { content: ''; display: block; width: 1.45em; border-top: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 50%, \${({ theme }) => theme.paper}); margin: .375em auto 0; }
            .pd-front-author { font-size: 1.15em; letter-spacing: .04em; }
            .pd-front-tagline { font-style: italic; opacity: .75; margin-top: 1.15em; font-size: .95em; }
            .pd-front > :nth-last-child(2) { margin-top: auto; }
            .pd-front-imprint { font-size: .74em; letter-spacing: .15em; text-transform: uppercase; opacity: .65; margin-top: .47em; }
            .pa-page.pa-open { animation: come .5s ease; }
            @keyframes come { from { opacity: 0; transform: translateY(1rem); } to { opacity: 1; transform: none; } }
        \`;
    }

    // THE PLATE, a publication's small picture at the top left of its page with the text flowing under it, Sprint
    // 125; its opening carries no underline, the picture being the link. Sketch 002, form a.
    protected plate(): RuleSet {
        return css\`
            .pd-plate { float: inline-start; width: 11rem; margin: .25rem 1.5rem 1rem 0; }
            .pd-plate .pd-image img { margin-block: 0; border: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 20%, \${({ theme }) => theme.paper}); box-shadow: 0 1px 3px rgba(0, 0, 0, .12); }
            .pd-plate .pa-opening { text-decoration: none; color: inherit; }
            .pd-plate .pa-opening .pd-word { display: block; font-size: .8rem; margin-top: .4rem; opacity: .75; text-decoration: underline; }
            .pd-chapter:has(> .pd-paragraph > .pd-plate) > .pd-paragraph:first-child { margin-block: 0; }
            @media (max-width: 640px) { .pd-plate { width: 7rem; margin-right: 1rem; } }
        \`;
    }

    protected page(): RuleSet {
        return css\`
            font-family: \${({ theme }) => theme.font};
            font-size: \${({ theme }) => theme.size};
            line-height: \${({ theme }) => theme.leading};
            color: \${({ theme }) => theme.ink};
            background: \${({ theme }) => theme.paper};
            max-width: \${({ theme }) => theme.measure};
            margin-inline: auto;
            padding: \${({ theme }) => theme.space};
        \`;
    }

    protected levels(): RuleSet {
        return css\`
            /* THE UPPER MARGIN STANDS EVERYWHERE, Doug, 2026-11-17: "No upper margin. That should be put back
               everywhere" — every page breathes above its first line. */
            .pd-book { margin-block: calc(2 * \${({ theme }) => theme.space}) \${({ theme }) => theme.space}; counter-reset: chapter equation; }
            .pd-chapter { margin-block: \${({ theme }) => theme.space}; scroll-margin-block-start: \${({ theme }) => theme.space}; }
            .pa-page.pa-open { margin-block-start: calc(\${({ theme }) => theme.space} / 2); }
            /* NO LINE BREAKS, Doug, 2026-11-16: "No line break", then "Still breaks EVERYWHERE!!!" — a section
               carries no rule and no extra padding anywhere in the library; margins alone separate. */
            .pd-section { margin-block: \${({ theme }) => theme.space}; }
            .pd-paragraph { margin-block: \${({ theme }) => theme.space}; }
            .pa-item { margin-block: calc(\${({ theme }) => theme.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * \${({ theme }) => theme.size}); font-weight: bold; margin-block-end: \${({ theme }) => theme.space}; }
            /* A SUBTITLE READS AS A SECOND LINE OF THE TITLE, Doug, 2026-11-21: "Figure out how to write a subtitle
               that looks good" — the book's own size, not the title's, so the title stays the loudest thing on the
               page; the weight dropped to normal and the ink mixed toward the slate the headings wear, so it reads
               as a line of writing rather than a smaller heading; italic, which is how a second line of a title has
               been set since the title page. */
            .pd-title .pa-subtitle { display: block; font-size: \${({ theme }) => theme.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(\${({ theme }) => theme.space} / 3); color: color-mix(in srgb, \${({ theme }) => theme.slate} 82%, \${({ theme }) => theme.paper}); }
            .pd-heading { font-weight: bold; font-size: calc(1.15 * \${({ theme }) => theme.size}); margin-block: \${({ theme }) => theme.space} 0; color: \${({ theme }) => theme.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)) { display: none; }
            .pd-line { white-space: pre-wrap; }
            .pd-word { overflow-wrap: break-word; }
            .pd-canonical.pd-chapter { counter-increment: chapter; }
            .pd-chapter .pd-title::before { display: block; margin-block-end: calc(\${({ theme }) => theme.space} / 4); }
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
            .pa-post.pd-chapter > .pa-dateline { order: 2; margin-block-end: calc(\${({ theme }) => theme.space} / 2); }
            .pa-post .pd-title { margin-block-end: calc(\${({ theme }) => theme.space} / 3); }
            /* A column does not collapse its margins, so a post's blocks carry half each and meet at one space. */
            .pa-post.pd-chapter > .pd-paragraph, .pa-post.pd-chapter > .pd-section { margin-block: calc(\${({ theme }) => theme.space} / 2); }
        \`;
    }

    protected labels(): RuleSet {
        return css\`
            .pd-label, .pd-chapter .pd-title::before, .pa-post .pa-dateline {
                font-size: calc(0.7 * \${({ theme }) => theme.size});
                font-weight: normal;
                letter-spacing: 0.15em;
                text-transform: uppercase;
                opacity: 0.6;
            }
        \`;
    }

    protected links(): RuleSet {
        return css\`
            .pa-reference { color: \${({ theme }) => theme.link}; text-decoration-color: \${({ theme }) => theme.link}; text-underline-offset: 0.15em; }
            .pa-self-reference { color: inherit; text-decoration: none; }
            /* a heading references itself, and the inheriting above would take the headings' slate from it */
            .pd-heading.pa-self-reference { color: \${({ theme }) => theme.slate}; }
            .pa-referent { scroll-margin-block-start: \${({ theme }) => theme.space}; }
            .pa-content { color: \${({ theme }) => theme.link}; }
        \`;
    }

    protected apparatus(): RuleSet {
        return css\`
            /* THE HEADER IS ONE COMPACT BAND, Doug, 2026-11-16: "You need to organize the header in the theme. It
               takes up too much space and isn't used. Look how far down the title of the chapter is. Wait are you
               making every chapter like a cover?!?" — the running head a bordered line with no paragraph margin, the
               byline one small line beneath it, author and subject side by side, not a title block of rows. */
            .pd-running-head {
                font-size: calc(0.7 * \${({ theme }) => theme.size});
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-block: 0 calc(\${({ theme }) => theme.space} / 2);
                padding-block-end: calc(\${({ theme }) => theme.space} / 4);
                border-block-end: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 30%, \${({ theme }) => theme.paper});
            }
            /* THE RUNNING HEAD IS GREY, not the links' teal: the word inside the anchor wears the reference class, and
               the links' colour beat this rule on it from 16 to 19 November; Doug, 2026-11-19: "Why color on the
               title at the top?... Yeah you can fix that." */
            .pd-running-head a, .pd-running-head .pa-reference { text-decoration: none; color: color-mix(in srgb, \${({ theme }) => theme.ink} 70%, \${({ theme }) => theme.paper}); }
            .pd-running-head a:hover, .pd-running-head a:hover .pa-reference { color: \${({ theme }) => theme.ink}; }
            /* ONE HEADER, EVERY PAGE, ITS TABLE-NESS AN ATTRIBUTE, Doug, 2026-11-16: "I notice that your table of
               contents doesn't have the little square. Why isn't it the same thing as the others? Table of contents
               can be an attribute to capture polymorphism." — the same running head stands on every page, the square
               to the cover everywhere, the table's page included; only the title's destination flips, keyed here
               alone on the open table and the title's own data-to attribute. */
            .pd-running-head .pd-square { margin-inline-start: 0.6em; }
            .pd-running-head .pd-book-title[data-to="cover"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="table"] { display: none; }
            .pd-book:has(.pa-table-of-contents.pa-open) .pd-running-head .pd-book-title[data-to="cover"] { display: inline; }
        \`;
    }

    protected figures(): RuleSet {
        return css\`
            .pd-figure { max-width: 100%; }
            .pd-code {
                font-family: ui-monospace, monospace;
                font-size: calc(0.85 * \${({ theme }) => theme.size});
                line-height: 1.5;
                white-space: pre;
                overflow-x: auto;
                margin-block: \${({ theme }) => theme.space};
                padding: calc(0.75 * \${({ theme }) => theme.space}) \${({ theme }) => theme.space};
                border-inline-start: 2px solid color-mix(in srgb, \${({ theme }) => theme.ink} 25%, \${({ theme }) => theme.paper});
            }
            .pd-code-line::before { content: attr(data-line); display: inline-block; width: 3ch; margin-inline-end: 1.5ch; text-align: end; opacity: 0.4; user-select: none; }
            .pd-image img, .pd-svg svg { display: block; max-width: 100%; height: auto; margin-block: \${({ theme }) => theme.space}; }
            .pd-document object { display: block; width: 100%; aspect-ratio: 1 / 1.4142; margin-block: \${({ theme }) => theme.space}; }
            .pd-math, .pd-date { white-space: nowrap; }
            .pd-equation { position: relative; counter-increment: equation; }
            .pd-equation::after { content: '(' counter(equation) ')'; position: absolute; inset-inline-end: 0; top: 50%; transform: translateY(-50%); }
        \`;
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
        return css\`
            .pd-inset { --night: oklch(0.294 0.028 222.6); --glow: #d6e1e3; --keyword: #8ad7ff; --string: #ffd48a; --name: #9be3d6; --comment: #5f8a86; margin-block: \${({ theme }) => theme.space}; padding: calc(0.9 * \${({ theme }) => theme.space}) \${({ theme }) => theme.space}; border: 0; background: var(--night); color: var(--glow); font: 400 12px/20.4px 'JetBrains Mono', ui-monospace, monospace; white-space: pre; overflow-x: auto; }
            .pd-book.pa-light-code .pd-inset { --night: #f6f7f4; --glow: #2b363c; --keyword: #5a4fa8; --string: #2f7f6e; --name: #23407a; --comment: #8a94a3; box-shadow: inset 0 0 0 1px color-mix(in srgb, \${({ theme }) => theme.ink} 12%, transparent); }
            .pd-inset .hljs-section, .pd-inset .hljs-keyword, .pd-inset .hljs-built_in, .pd-inset .hljs-literal { color: var(--keyword); font-weight: 400; }
            .pd-inset .hljs-string, .pd-inset .hljs-link, .pd-inset .hljs-regexp, .pd-inset .hljs-number { color: var(--string); }
            .pd-inset .hljs-bullet, .pd-inset .hljs-code, .pd-inset .hljs-title, .pd-inset .hljs-type, .pd-inset .hljs-tag, .pd-inset .hljs-name, .pd-inset .hljs-attr, .pd-inset .hljs-symbol { color: var(--name); }
            .pd-inset .hljs-comment, .pd-inset .hljs-meta, .pd-inset .hljs-quote { color: var(--comment); }
            .pd-inset .hljs-emphasis { font-style: italic; }
            .pd-inset .hljs-strong { font-weight: 700; }
            .pd-chapter { counter-reset: example; }
            .pd-example { counter-increment: example; margin-block: \${({ theme }) => theme.space}; }
            .pd-example::before { content: 'Example ' counter(example); display: block; font-size: calc(0.7 * \${({ theme }) => theme.size}); letter-spacing: 0.15em; text-transform: uppercase; color: \${({ theme }) => theme.slate}; opacity: 0.75; }
            .pd-example .pd-inset { margin-block: 0; }
            .pd-example .pd-inset + .pd-inset { border-block-start: 1px solid color-mix(in oklch, #d6e1e3 18%, transparent); }
            .pd-book.pa-light-code .pd-example .pd-inset + .pd-inset { border-block-start-color: color-mix(in srgb, \${({ theme }) => theme.ink} 15%, transparent); }
        \`;
    }

}

export const LibraryTheme = $($LibraryTheme);
`})]}),"chapter$7"),qe=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"}),n(o,{children:[e(s,{children:"1. The running head"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 The running head is the book's title alone, the minimal heading in the page's top margin, ruled on 16 November 2026: pressed, it opens the table of contents, except on the table itself, where it opens the cover."}),e(t,{children:"1.2 One running head stands on every page, the title written twice with its destination carried by its own attribute and chosen by the theme in one place; the square to the cover stands beside it everywhere, the table's page like any other, since the table-ness is an attribute and not a different head."})]})]}),n(o,{children:[e(s,{children:"2. The byline"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 The byline, who wrote the book, what it is about when the book is a subject's own, and its subject, is no longer drawn above the chapters; it lives on the front and in the table of contents."}),e(t,{children:"2.2 Both the running head and the byline are read from the cover and nowhere else; neither is written in a chapter. A subject is a book made one by its About, so the four books whose subject is Mathematics resolve to the book that is about it."}),e(t,{children:"2.3 The file beside this chapter is both faces, borrowed from the test library and kept as the sketches confirmed them."})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';\r
import { $ } from '@dna-platform/chemistry';\r
import { $Paragraph, $Word, Reference as reference, Word as word } from '@dna-platform/public';\r
\r
export class $RunningHead extends $Paragraph {\r
    protected override $Define(): void {\r
        super.$Define();\r
        this.classes.add(this, 'pd-running-head');\r
    }\r
\r
    // THE MINIMAL HEADING, Doug, 2026-11-16: "a minimal heading, at least with the book title and if you click it\r
    // it should go to the table of contents except the version on the table and that one takes you to the cover" —\r
    // just the book's title, both destinations bound, the theme showing the one the open page calls for.\r
    // THE TABLE-NESS IS AN ATTRIBUTE, Doug, 2026-11-16: "I notice that your table of contents doesn't have the\r
    // little square. Why isn't it the same thing as the others? Table of contents can be an attribute to capture\r
    // polymorphism." — one running head on every page: the title written twice, its destination carried by its\r
    // own data-to attribute and chosen by the theme in one place; the square to the cover always, the table's\r
    // page like any other.\r
    override write(): ReactNode {\r
        const book = this.book;\r
        if (book === undefined) return null;\r
        const table = book.table?.canonical;\r
        const Word = $(word);\r
        const Reference = $(reference);\r
        return (\r
            <>\r
                <span className="pd-book-title" data-to="table">\r
                    <Word>\r
                        <Reference>{table?.means?.identifier}</Reference>\r
                        {book.title?.name}\r
                    </Word>\r
                </span>\r
                <span className="pd-book-title" data-to="cover">\r
                    <Word>\r
                        <Reference>{book.means?.identifier}</Reference>\r
                        {book.title?.name}\r
                    </Word>\r
                </span>\r
                <span className="pd-square">\r
                    <Word>\r
                        <Reference>{book.means?.identifier}</Reference>\r
                        ☐\r
                    </Word>\r
                </span>\r
            </>\r
        );\r
    }\r
}\r
\r
export class $Label extends $Word {\r
    protected override $Define(): void {\r
        super.$Define();\r
        this.classes.add(this, 'pd-label');\r
    }\r
}\r
\r
export class $Byline extends $Paragraph {\r
    protected override $Define(): void {\r
        super.$Define();\r
        this.classes.add(this, 'pd-byline');\r
    }\r
\r
    override write(): ReactNode {\r
        const book = this.book;\r
        if (book === undefined) return null;\r
        const Label = $(label);\r
        const Word = $(word);\r
        const Reference = $(reference);\r
        return (\r
            <>\r
                <Label>Author</Label> <Word>\r
                    <Reference>{book.author?.means?.identifier}</Reference>\r
                    {book.author?.name}\r
                </Word>\r
                {book.about === undefined ? null : <>\r
                    <Label>About</Label> <Word>\r
                        <Reference>{book.about.means?.identifier}</Reference>\r
                        {book.about.name}\r
                    </Word>\r
                </>}\r
                <Label>Subject</Label> <Word>\r
                    <Reference>{book.subject?.means?.identifier}</Reference>\r
                    {book.subject?.name}\r
                </Word>\r
            </>\r
        );\r
    }\r
}\r
\r
export const RunningHead = $($RunningHead);\r
export const Label = $($Label);\r
const label = Label;\r
export const Byline = $($Byline);\r
`})]}),"chapter$6"),Ge=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"}),n(o,{children:[e(s,{children:"1. The four faces"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A face is how a book's apparatus looks: the cover a book opens on, the synopsis beside it, the table of contents that answers for its chapters and, when the book is a subject, for the books whose subject it is, and the table drawn inside a chapter."}),e(t,{children:"1.2 Each is a word of the package dressed here, and every book of this library wears these four from the file beside this chapter, borrowed from the test library until a sketch replaced them."}),e(t,{children:"1.3 A tagline is one line of what the book is, said of a cover as its author and its subject are, written in the cover file and drawn on the front; the synopsis is the block, and has its own page, on my word of 12 November 2026."}),n(t,{children:["1.4 A subtitle is the second line of a chapter's title, said of the title as a tagline is said of a cover and drawn where it is written, on my word of 21 November 2026 opening the subject's blog. It is the tagline's shape one level down, and it had to be made: a title draws its name alone and discards whatever else stands inside it, a parenthetical inside a title hides the title rather than adding to it, and a tagline refuses to be said of anything but a cover. An annotation draws through its note and not through its write, which is why the tagline's own write is never called and the front reads its line by hand. Its face stands in the theme's levels beside the title's, ",e(c,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})," 1.1: the book's own size and not the title's, so the title stays the loudest thing on the page, the weight normal, the ink mixed toward the slate, and italic. The name is a proxy, and the component is likely the package's beside its title rather than this manual's — a change to the package is mine to approve."]})]})]}),n(o,{children:[e(s,{children:"2. The front"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 Since 10 November 2026 the cover is drawn as a book: the front, in the file beside this chapter, a board of a book's shape standing alone on the page while the cover is the open page, as tall as the screen allows since 17 November 2026, its type growing with it."}),e(t,{children:`2.2 On the board stand the title, the author, the tagline and the imprint, read from what the cover already says, as the byline is; the synopsis's first paragraph stood in the tagline's place until 12 November 2026, when I struck it, "an extensive block is a synopsis", the synopsis being its own page, reached from the table.`}),e(t,{children:"2.3 Its words are its links, the title opening the table of contents, the author and the subject their books, the library's name the library; the running head, the byline and the cover's own title stand unseen behind it until another page opens. The theme draws it and gives a page that opens its one transition, a short fade."}),e(t,{children:`2.4 A title is set over the lines its cover gives it, one said of the title for each line and in the order they are written, on my word of 4 December 2026 when the board had broken The .Public from Library at its own width: "Can we try this as: The / .Public / Library?" A title is one string and draws as its name alone, so until then where it broke was the board's width and never mine, and a title whose word carries a mark wants the mark to begin the line. The setting is the title page's and nowhere else: the running head, the table of contents and the chapter's own title keep the name on one line, since a running head that breaks is not a running head. Each line is drawn as one of the front's own words, which the board already sets as a block, so its centring stacks them; a title that gives no lines draws as the one string it always was. The specification holds the two in agreement, the lines joined by a space being the title's own name, so a book renamed without its lines reset refuses the bind rather than drawing a name it does not have, and the same clause proves their order. The name is a proxy.`})]})]}),n(o,{children:[e(s,{children:"3. The navigation"}),n(a,{children:[e(r,{}),n(t,{children:["3.1 Every chapter but the cover carries one line of apparatus above and below, in the running head's register: the previous chapter's arrow looking back, the square to the table, the next chapter's arrow looking on, three outline characters typed tight at text size, on my words of 16 November 2026; an edge with no neighbour keeps its place and is greyed, never hidden. The table of contents stood excluded with the cover until 19 November 2026, when it took the line too — its back arrow naming the cover itself past the hidden synopsis, and its own square a dead self the theme keeps grey and unpressable, ",e(c,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4."]}),n(t,{children:["3.2 The line is a format said of the chapter by the book, ",e(c,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4, whose layer wraps the chapter's element with the two lines; the words are made at the bond, since a word made at render stood on the page as plain text."]})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ElementType, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Cover, $Format, $Paragraph, $Synopsis, $Table, $TableOfContents, $Title, $Word, $Writing, AnnotationSpecification, Means as means, Next as nextWord, Previous as previousWord, Reference as reference, Self as selfReference, Word as word, html, specify } from '@dna-platform/public';

// A TAGLINE IS ONE LINE OF WHAT THE BOOK IS, said of a cover as its author and its subject are, written in the cover
// file and drawn on the front; the synopsis is the block, and has its own page. Doug, 2026-11-12, Sprint 127: "You
// can add a one line note about what the book is. That would be a tagline, but an extensive block is a synopsis".
// PROXY name.
export class $Tagline extends $Annotation {
    specification = new TaglineSpecification();
    get line(): string { return html.copy(this.text); }
    override write(): ReactNode { return this.line; }
}
export class TaglineSpecification extends AnnotationSpecification {
    @specify('a tagline is said of a cover')
    $saidOfACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'a tagline is said of a cover, and this is not one');
    }
}

// A SUBTITLE IS THE SECOND LINE OF A TITLE, said of the title as a tagline is said of a cover, and drawn where it is
// written. Doug, 2026-11-21, opening the mathematics blog: "Figure out how to write a subtitle that looks good."
// Nothing in the library could say one — $Title.write() returns its name alone and discards everything else inside
// it, a Parenthetical inside a title HIDES the title, and $Tagline's specification refuses anything but a cover. So
// this is the tagline's shape one level down: an annotation carrying its own line, as a cover's Author, Subject and
// About carry theirs in the package's own Cover.tsx. It draws through note(), which is the annotation's drawing
// path — write() is not, which is why $Tagline's own write() is never called and $Front reads its line by hand.
// PROXY name, and the FLAG: a subtitle is as universal as a title, so this likely belongs in the package beside
// $Title rather than here; it stands in this manual because a change to the package is Doug's to approve.
export class $Subtitle extends $Annotation {
    specification = new SubtitleSpecification();
    span = selection.span.attrs({ className: 'pa-subtitle' })\`\`;
    get line(): string { return html.copy(this.text).trim(); }

    override note(): ReactNode {
        const Span = this.span;
        return <Span>{this.line}</Span>;
    }

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-subtitled'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}
export class SubtitleSpecification extends AnnotationSpecification {
    @specify('a subtitle is said of a title')
    $saidOfATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a subtitle is said of a title, and this is not one');
    }

    @specify('a subtitle holds its line')
    $holdsItsLine(writing: $Writing): void {
        $check(writing.annotations.find($Subtitle).every(subtitle => subtitle.line !== ''),
            'a subtitle holds its line, and this one holds nothing');
    }
}

// A TITLE LINE IS ONE LINE OF A TITLE AS THE TITLE PAGE SETS IT, said of the title, one annotation per line, in the
// order they are written. Doug, 2026-12-04, looking at a front that had broken "The .Public" and "Library" at the
// board's width: "Can we try this as: The / .Public / Library?" and, of this manual's own title, "might need a
// special title that can be formatted a little more carefully that can be used across the library". A title is one
// string — $Title.write() returns this.name — so until now where it broke was the board's width and never the
// author's choice, and a title whose word carries a mark wants the mark to begin a line.
//
// THE SETTING IS THE TITLE PAGE'S AND NOWHERE ELSE. The running head, the table of contents and the chapter's own
// title keep the name on one line, because a running head that breaks is not a running head; only the front reads
// these, as it already reads the tagline by hand.
//
// THE SPECIFICATION HOLDS THE TWO IN AGREEMENT: the lines joined by a space are the title's own name, so a title
// renamed without its lines being reset refuses the bind rather than drawing a name the book does not have — and
// the same clause proves their order, since lines out of order join to a different sentence. PROXY name.
export class $TitleLine extends $Annotation {
    specification = new TitleLineSpecification();
    get line(): string { return html.copy(this.text).trim(); }
}

// THE LINE IS DRAWN BY THE FRONT'S OWN WORD, $FrontLine below, and not by a span this class carries. A subtitle
// carries its span because it draws itself; a title line is read from outside by the front, and a chemical's
// styled field read from outside comes back wrapped — "Element type is invalid, got: object", measured twice on
// 2026-12-04, as an instance field and then at module scope. The front already builds every piece of the board
// out of a $Word, so a line of the title is one too.

// THE COLLECTION KEEPS AN ANNOTATION'S LAST FIRST, so a title's lines come back reversed and the first bind said
// so: "these say Library .Public The where the title is The .Public Library". The package reverses in the two
// places it needs source order, Writing.tsx line 63 where it draws a writing's annotations and line 158 where it
// defines them, so this reverses with it rather than inventing a second rule.
const lines = (title: $Title): $TitleLine[] => [...title.annotations.find($TitleLine)].reverse();
export class TitleLineSpecification extends AnnotationSpecification {
    @specify('a title line is said of a title')
    $saidOfATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a title line is said of a title, and this is not one');
    }

    @specify('the lines of a title say the title\\'s own name')
    $sayTheirTitlesName(writing: $Writing): void {
        if (!(writing instanceof $Title)) return;
        const said = lines(writing).map(one => one.line).join(' ');
        $check(said === writing.name,
            \`the lines of a title say the title's own name, and these say "\${said}" where the title is "\${writing.name}"\`);
    }
}

// THE FRONT IS THE BOOK'S COVER DRAWN AS A BOOK: the title, the author, the tagline and the imprint on a board of a
// book's shape, standing alone on the page while the cover is open; its words are its links, the title to the table
// of contents, the author and the subject to their books, the library's name to the library. Drawn from what the
// cover already says, as the byline is. The synopsis's first paragraph stood on the board until 2026-11-12,
// Sprint 127, Doug: "get rid of the big wad of text on the cover... those notes are the synopsis, and they aren't
// bad, but then use the synopsis page"; the synopsis is its own chapter, reached from the table, and the tagline
// took its place on the board the same day. Sprint 125, Doug, 2026-11-10: "Give the cover the feel of a book... it
// should have the author and subject on the cover and not have the header", and on the first build, "various things
// should be clickable on the cover - author, subject and getting to the table", and "I don't like this 'Filed under'
// because that isn't about a subject", so the imprint names the subject plainly. Sketch 004 of the design book,
// form a. PROXY names: Front and its four words.
export class $FrontName extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-name'); }
}
export class $FrontLine extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-line'); }
}
export class $FrontAuthor extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-author'); }
}
export class $FrontTagline extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-tagline'); }
}
export class $FrontImprint extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-imprint'); }
}

export class $Front extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Name = $(frontName);
        const Author = $(frontAuthor);
        const Tagline = $(frontTagline);
        const Imprint = $(frontImprint);
        const Means = $(means);
        const Reference = $(reference);
        const tagline = book.cover?.annotations.expressed($Tagline);
        // THE NAME IS SET OVER THE LINES THE TITLE GIVES, and over none when it gives none, which is the whole of
        // the difference between a title page and a running head.
        const set = book.title === undefined ? [] : lines(book.title);
        const name = set.length === 0
            ? book.title?.name
            : set.map((one, at) => {
                const Line = $(frontLine);
                return <Line key={at}>{one.line}</Line>;
            });
        // THE TABLE'S ADDRESS IS ITS TITLE'S, as the running head reads it: a chapter's means is the means its title
        // carries, and the table chapter itself carries none.
        const table = book.table?.canonical;
        return (
            <>
                <a
                    className="pd-board"
                    href={table?.means?.identifier}
                    tabIndex={-1}
                    aria-hidden="true"
                />
                <Name>
                    <Reference>{table?.means?.identifier}</Reference>
                    {name}
                </Name>
                <Author>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {book.author?.name}
                </Author>
                {tagline === undefined ? null : <Tagline>{tagline.line}</Tagline>}
                <Imprint>
                    <Reference>{book.subject?.means?.identifier}</Reference>
                    {book.subject?.name}
                </Imprint>
                <Imprint>
                    <Means>$[[ Inexplicable Phenomena ]]</Means>
                </Imprint>
            </>
        );
    }
}

// THE NAVIGATION, Doug, 2026-11-16: "You need next and table of contents and previous on the top and bottom of
// every chapter in the library. We need to be able to move easily." One line of apparatus in the running head's
// register: the previous chapter's title on the left, Contents in the middle on the table's address, the next
// chapter's title on the right; an edge with no neighbour keeps its place empty so the line holds. Written into
// a chapter for now; the seam that puts it on every chapter of the library awaits his word on the layer.
// PROXY name. Styled by the theme as pd-navigation.
export class $Navigation extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigation');
    }

    // THE WORDS ARE MADE AT THE BOND, not in write(): Previous and Next take their references in their own bond,
    // and the bond reaches only the authored tree, so a word made at render stood on the page as plain text, seen
    // on the bound textbook page on 2026-11-16, Contents the only link of the three. At an edge the package
    // answers the chapter itself, never nothing, and Next means it as a Self; the theme keeps that edge's place
    // and hides it.
    protected override $Bound(): void {
        const chapter = this.chapter;
        const book = this.book;
        if (chapter !== undefined && book !== undefined && [...this.text].length === 0) {
            const Previous = $(previousWord);
            const Next = $(nextWord);
            const Word = $(word);
            const Reference = $(reference);
            const Self = $(selfReference);
            const table = book.table?.canonical;
            // THE TABLE IS NAVIGATED TOO, Doug, 2026-11-19: "Why doesn't the table have a front back navigation
            // or other controls" — superseding 2026-11-16's "WHAT IS THIS!!!", which had struck the table's
            // navigation whole. Both words hold: the table moves — back to the cover, on to the first chapter —
            // and its own door is a Self the theme keeps in place, grey and unpressable. The back arrow names the
            // cover itself, never chapter.previous, because the hidden synopsis stands between them.
            if (chapter.is($TableOfContents)) {
                this.text.add(this,
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        ◁
                    </Word>,
                    <Word>
                        <Self>{chapter.mention?.identifier}</Self>
                        ☐
                    </Word>,
                    <Next>▷</Next>
                );
                super.$Bound();
                return;
            }
            // THREE CHARACTERS IN A ROW, Doug, 2026-11-16, after the buttons were refused: "Not a button!! I
            // wanted in three characters a left triangle (not arrow) and then a square in the middle that goes
            // to table, then the right arrow as a triangle. Three characters in a row like the arrow we use in
            // catalogues to go straight to a book", and on sight: "ALL WHITE OUTLINE characters!! Just three
            // characters. left triangle square (not filled in!!!) right arrow. Grey it but don't hide it. Don't
            // make it take up the whole line" — ◁ □ ▷, outline glyphs, solid grey, a cluster of their own width.
            // LSR, Doug, 2026-11-16: "Three characters. Up against each other. Spaced like in text. Same height.
            // White with outline. Two triangles and a square. The ones we use in cataloguing pages and we used to
            // use in my library for a canonical reference." — and, on the plain square inking 8px against the
            // triangles' 13, "Not the same size!!", and on the rounded ▢, "It has rounded edges. Pretty sure
            // there is a character. But all three have to match": measured in Chrome, ☐ inks 12×13 at ascent 12
            // with sharp corners — the triangles' own metrics — so the trio is ◁ ☐ ▷, typed tight at text size;
            // no edge is ever hidden.
            this.text.add(this,
                <Previous>◁</Previous>,
                <Word>
                    <Reference>{table?.means?.identifier}</Reference>
                    ☐
                </Word>,
                <Next>▷</Next>
            );
        }
        super.$Bound();
    }
}

// NAVIGATED, said of a chapter by its book, the seam of 2026-11-16: a format whose layer wraps the chapter's
// element with the navigation above it and below it. The two lines are the format's own text, so the chapter's
// bond reaches them and their words take their links; the layer draws those two instances and makes nothing at
// render. A format's layer stands outside the chapter's element, which Paginated hides by a class on the element
// itself, so the layer hides itself whenever its page is not the open one. The book says it of every chapter but
// the cover, whose page is the front, and leaves alone a chapter that already says Navigation in its own text.
// PROXY name; reads "this chapter is Navigated".
export class $Navigated extends $Format {
    specification = new NavigatedSpecification();
    protected _layer?: ElementType;
    override style = selection.div\`
        &:not(:has(.pa-page.pa-open)) { display: none; }
    \`;

    protected override $Define(): void {
        super.$Define();
        const Navigation = $(navigation);
        this.text.add(this,
            <Navigation />,
            <Navigation />
        );
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-navigated');
        writing.containers.add(this, this.layer);
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }

    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [above, below] = [...this.text];
        const Above = $(above);
        const Below = $(below);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                <Above />
                {children}
                <Below />
            </Style>
        );
    }
}

export class NavigatedSpecification extends AnnotationSpecification {
    @specify('navigated is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'navigated is said of a chapter, and this is not one');
    }
}

export class $LibraryCover extends $Cover {
    override style = selection.header\`
        .pd-chapter.pa-cover { margin-block: \${({ theme }) => theme.space} calc(2 * \${({ theme }) => theme.space}); }
        .pa-cover .pd-title { margin-block: 0; font-size: calc(2.25 * \${({ theme }) => theme.size}); line-height: 1.2; }
        .pa-cover .pd-title::before { content: 'Cover'; }
        .pa-biography .pd-title::before { content: 'Biography'; }
        .pa-autobiography .pd-title::before { content: 'Autobiography'; }
    \`;
}

export class $LibrarySynopsis extends $Synopsis {
    style = selection.div\`
        .pa-synopsis .pd-title::before { content: 'Synopsis'; }
    \`;
}

export class $LibraryTableOfContents extends $TableOfContents {

    // ONE VOICE FOR THE TABLE, Doug, 2026-11-19: "Your headings are smaller and different font than the links and the
    // links are blue which maybe isn't right?... I like subtlety in design and thoughtful choices about saliency,
    // accent, comfort on the eyes" — the headings in the text's own voice at its size, bold in the theme's slate,
    // and every row in ink: a list that is all links says nothing by colouring each one. Chosen from the sketch's
    // form d, "one row, headed", the same day.
    // THE VOICE IS SAID ON THE ANCHOR, Doug, 2026-11-19: "Why do the links on the table look so bad?" — the row's
    // anchor stands OUTSIDE its paragraph, so the paragraph-first rules inked the words while the anchor kept the
    // links' blue underline under them. The title draws its own words now, so the ::before label is struck.
    // THE PARTS FOLD, Doug, 2026-12-05: "they start collapsed and when you click on another one, it is more like a
    // chapter transition... I always think of the way The Once and Future King had four parts and each one had a
    // little tiny cover." A fold is the part's title and is pressed; a shut part keeps its title and nothing else,
    // so what a reader sees of a shut part is the little cover's spine. Its rows indent under it and lose the
    // table's weight, on the same day's "less bold and more indent" — the part's name carries the weight now, and
    // only one of them is ever shown, so nothing else needs to.
    override style = selection.nav\`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(\${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; font-weight: bold; color: \${({ theme }) => theme.slate}; margin-block: \${({ theme }) => theme.space} calc(\${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > .pd-heading { margin-block-start: 0; }
        .pa-table-of-contents a.pa-reference { color: \${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: \${({ theme }) => theme.ink}; }
        .pa-folded .pd-section { margin-block: 0 calc(\${({ theme }) => theme.space} / 2); }
        .pa-folded .pd-fold { display: block; width: 100%; padding: .2rem 0; border: 0; background: none; text-align: start; cursor: pointer; font-family: \${({ theme }) => theme.font}; font-size: 1em; font-weight: bold; color: \${({ theme }) => theme.slate}; }
        .pa-folded .pd-section.pa-open .pd-fold { color: \${({ theme }) => theme.ink}; }
        .pa-folded .pd-section:not(.pa-open) > :not(:first-child) { display: none; }
        .pa-folded .pd-section > :not(:first-child) { margin-inline-start: 1.1rem; font-weight: normal; }
        .pa-folded .pd-section > :nth-child(2) { margin-block: calc(\${({ theme }) => theme.space} / 4) calc(\${({ theme }) => theme.space} / 2); color: color-mix(in srgb, \${({ theme }) => theme.ink} 62%, \${({ theme }) => theme.paper}); font-size: .92em; }
    \`;
}

export class $LibraryTable extends $Table {
    override style = selection(this.style)\`
        .pa-table { column-gap: 0; row-gap: 0; grid-auto-columns: minmax(min-content, auto); font-size: calc(0.85 * \${({ theme }) => theme.size}); line-height: 1.5; }
        .pa-table .pd-paragraph { margin-block: 0; }
        .pa-table .pa-col { padding: calc(\${({ theme }) => theme.space} / 3) calc(0.75 * \${({ theme }) => theme.space}) calc(\${({ theme }) => theme.space} / 3) 0; border-block-start: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 15%, \${({ theme }) => theme.paper}); }
        .pa-table .pa-row-start-1 .pa-col { border-block-start: none; font-weight: bold; border-block-end: 2px solid color-mix(in srgb, \${({ theme }) => theme.ink} 35%, \${({ theme }) => theme.paper}); }
        .pa-table .pd-sentence:last-of-type .pa-col { border-block-end: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 15%, \${({ theme }) => theme.paper}); }
    \`;
}

export const Cover = $($LibraryCover);
export const Synopsis = $($LibrarySynopsis);
export const TableOfContents = $($LibraryTableOfContents);
export const Table = $($LibraryTable);
export const FrontName = $($FrontName);
export const FrontLine = $($FrontLine);
export const FrontAuthor = $($FrontAuthor);
export const FrontTagline = $($FrontTagline);
export const FrontImprint = $($FrontImprint);
export const Tagline = $($Tagline);
export const Subtitle = $($Subtitle);
export const TitleLine = $($TitleLine);
const frontName = FrontName;
const frontLine = FrontLine;
const frontAuthor = FrontAuthor;
const frontTagline = FrontTagline;
const frontImprint = FrontImprint;
export const Front = $($Front);
export const Navigation = $($Navigation);
const navigation = Navigation;
export const Navigated = $($Navigated);
`})]}),"chapter$5"),Ye=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[Developing the Library](/inexplicable-phenomena/public-reference-manual/#developing-the-library)"}),n(o,{children:[e(s,{children:"1. The loop"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A save shows on an open page in under a second; a bind is the gate at the end of a piece of work and never the way to look during one."}),e(t,{children:"1.2 The workbench beside this chapter is the loop: it serves the library live from its sources, keeps one browser open on it, and answers a look with what it found and a photograph. Borrowed from the librarian's own library on 30 October 2026, its built address this library's."}),e(t,{children:"1.3 It is opened once and left open, node library++/reference/10-developing-the-library~workbench.mjs, and asked from another terminal with look and a book's address, phone for a phone's width, built for the site the last bind made, close at the end."})]})]}),n(o,{children:[e(s,{children:"2. The bind and the site"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 In the binding beside the site, npm run bind binds every book and leaves the site under the base the configuration names, and npm run preview with its port, 4343 here, serves what the bind left."}),e(t,{children:"2.2 The site is committed as it is bound, and what is published is what was committed."})]})]}),n(o,{children:[e(s,{children:"3. Where a component goes"}),n(a,{children:[e(r,{}),e(t,{children:"3.1 A component lives beside the chapter that specifies it. What the whole library wears — the book, the theme, the running head, the faces — stands in this manual, one chapter and its code each."}),e(t,{children:`3.2 A subject's reference holds what speaks the subject's own language, and nothing a second subject would borrow. The moment a second subject wants a component, it is lifted up to this manual and the subject re-exports it, so its books keep one door. On my word of 19 November 2026: "Yes you need to generalize... Time to bring them up." No subject holds such a component today: mathematics held a theorem and a proof until my word of 21 November 2026 struck them, and this clause states the rule without an instance until one is earned.`}),e(t,{children:"3.3 A book's own one-off stands beside its appendix, the way the sketch's tools stand in The Design; it enters no reference until a second book asks for it."}),e(t,{children:"3.4 The dress of a special chapter belongs to its format in the faces, never to a book's hand: a book says what a chapter is, and the format says what that looks like, so saying it is enough in every book at once."})]})]}),e(y,{}),e(d,{identifier:"workbench",type:".mjs",children:`// The workbench: the library served live from its sources, a browser kept open on it, and a way to ask that
// browser what a page looks like. Open it once and leave it open:
//
//     node library/.reference/5-developing-the-library~workbench.mjs
//
// Then look at a book from another terminal, as often as needed:
//
//     node library/.reference/5-developing-the-library~workbench.mjs look the-team
//     node library/.reference/5-developing-the-library~workbench.mjs look the-team/#closure phone at=.pd-title
//
// A look waits for the last save to reach the page, prints what it found and says where it put the photograph.
// After the book's address it takes, in any order:
//
//     phone                          a phone's width, where a desk's is the default
//     built                          the site the last bind built, served on 4242, where the live one is the default
//     fresh                          load the page again first, as a reader arriving would
//     whole                          photograph the whole page, where the screen is the default
//     at=<selector>                  photograph that element alone
//     click=<selector>               press it first
//     read=<selector>                print what each match says
//     style=<selector>|<property>    print what each match computes to, the properties separated by commas
//     box=<selector>                 print where each match is
//     tree=<selector>|<depth>        print the elements under the first match, each with its classes and its size
//     after=<selector>               print what is drawn before and after the first match
//     rules=<word>|<property>        print every rule whose selector holds the word, in the order they apply
//     out=<file>                     where the photograph goes
//
// And when the work is done:
//
//     node library/.reference/5-developing-the-library~workbench.mjs close
import { execSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, watch, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const library = dirname(dirname(fileURLToPath(import.meta.url)));
const binding = readdirSync(library).map(name => join(library, name, '.binding')).find(one => existsSync(join(one, 'serving.ts')));
const kept = join(tmpdir(), \`workbench-\${createHash('sha1').update(library).digest('hex').slice(0, 8)}\`);
const note = join(kept, 'open.json');
const devices = { desk: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const built = 'http://localhost:4343/inexplicable-phenomena/';
const [verb, ...words] = process.argv.slice(2);

const asked = async what => {
    if (!existsSync(note)) return null;
    try {
        return await (await fetch(\`http://127.0.0.1:\${JSON.parse(readFileSync(note, 'utf8')).port}/\${what}\`)).text();
    } catch {
        rmSync(note, { force: true });
        return null;
    }
};

const open = async () => {
    if (binding === undefined) throw new Error(\`no folder with a binding is in \${library}\`);
    if (await asked('open') !== null) return console.log('the workbench is already open');
    mkdirSync(kept, { recursive: true });

    const live = spawn('npm run dev', { cwd: binding, shell: true });
    const site = await new Promise((resolve, reject) => {
        let said = '';
        const read = chunk => {
            said += chunk;
            const found = /http:\\/\\/localhost:\\d+\\/\\S*/u.exec(said.replace(/\\u001b\\[[0-9;]*m/gu, ''));
            if (found === null) return;
            live.stdout.off('data', read);
            live.stderr.off('data', read);
            live.stdout.resume();
            live.stderr.resume();
            resolve(found[0]);
        };
        live.stdout.on('data', read);
        live.stderr.on('data', read);
        live.on('exit', code => reject(new Error(\`the live site stopped with \${code}\\n\${said}\`)));
    });

    const puppeteer = createRequire(join(binding, 'package.json'))('puppeteer');
    const browser = await puppeteer.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] });
    const tabs = new Map();
    let saved = 0;
    watch(library, { recursive: true }, () => { saved = Date.now(); });

    // The live site sends a page with nothing printed on it and draws the book once its code arrives, and the
    // built site prints the page and takes it up a moment later. So a page just loaded is waited on until the
    // book's code has taken hold of it and it says something, or until the compiler speaks.
    const drawn = page => page.waitForFunction(() => {
        if (document.querySelector('vite-error-overlay') !== null) return true;
        const root = document.getElementById('root');
        const taken = root !== null && Object.keys(root).some(key => key.startsWith('__reactContainer'));
        return taken && document.body.innerText.trim() !== '';
    }, { timeout: 20000, polling: 50 }).catch(() => undefined);

    // A page behind another draws nothing and cannot be photographed, so the one looked at is brought forward.
    const tab = async (address, device, fresh) => {
        const key = \`\${device} \${address}\`;
        const held = tabs.get(key);
        if (held !== undefined && !held.page.isClosed()) {
            await held.page.bringToFront();
            if (fresh) {
                await held.page.goto('about:blank');
                await held.page.goto(address, { waitUntil: 'load' });
                await drawn(held.page);
            }
            return held;
        }
        const page = await browser.newPage();
        const opened = { page, wrong: [] };
        page.on('pageerror', error => opened.wrong.push(String(error.message ?? error)));
        page.on('console', message => { if (message.type() === 'error') opened.wrong.push(message.text()); });
        await page.setViewport({ ...devices[device], deviceScaleFactor: 1 });
        await page.goto(address, { waitUntil: 'load' });
        await drawn(page);
        tabs.set(key, opened);
        return opened;
    };

    // A save reaches the open page in under a second, so a look waits out that second and then for the page to
    // go quiet.
    const settled = async page => {
        const since = Date.now() - saved;
        if (since < 900) await new Promise(done => setTimeout(done, 900 - since));
        await page.waitForNetworkIdle({ idleTime: 100, timeout: 10000 }).catch(() => undefined);
        for (let tries = 0; tries < 3; tries++) {
            try {
                await page.evaluate(() => new Promise(done => {
                    let finished = false;
                    const finish = () => {
                        if (finished) return;
                        finished = true;
                        watching.disconnect();
                        document.fonts.ready.then(() => done());
                    };
                    let quiet = setTimeout(finish, 120);
                    const watching = new MutationObserver(() => {
                        clearTimeout(quiet);
                        quiet = setTimeout(finish, 120);
                    });
                    watching.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
                    setTimeout(finish, 3000);
                }));
                return;
            } catch {
                await new Promise(done => setTimeout(done, 300));
            }
        }
    };

    const look = async (wanted, doing) => {
        const began = Date.now();
        const device = wanted.has('phone') ? 'phone' : 'desk';
        const [book, mark] = (wanted.get('book') ?? '').split('#');
        const path = book.replace(/^\\/+|\\/+$/gu, '');
        const route = \`\${path === '' ? '' : \`\${path}/\`}\${mark === undefined ? '' : \`#\${mark}\`}\`;
        const address = \`\${wanted.has('built') ? built : site}\${route}\`;
        doing.key = \`\${device} \${address}\`;
        doing.what = 'opening the page';
        const { page, wrong } = await tab(address, device, wanted.has('fresh'));
        // A book turns to the place its address names a moment after it is drawn, so that place is waited for.
        if (mark !== undefined) {
            doing.what = \`waiting for the book to turn to \${mark}\`;
            await page.waitForFunction(to => (document.getElementById(to)?.getBoundingClientRect().height ?? 0) > 0, { timeout: 5000, polling: 50 }, mark).catch(() => undefined);
        }
        doing.what = 'waiting for the page to go quiet';
        await settled(page);
        for (const selector of wanted.getAll('click')) {
            doing.what = \`pressing \${selector}\`;
            await page.click(selector);
            await settled(page);
        }

        doing.what = 'reading the page';
        const says = [];
        const refused = await page.evaluate(() => {
            const overlay = document.querySelector('vite-error-overlay')?.shadowRoot;
            return overlay === undefined || overlay === null ? null : (overlay.querySelector('.message-body') ?? overlay).textContent.trim().slice(0, 700);
        });
        if (refused !== null) says.push(\`refused: \${refused}\`);
        // What runs past the edge inside something that scrolls sideways, as a long line of code does, is not counted.
        says.push(\`\${await page.evaluate(() => {
            const wide = document.documentElement.clientWidth;
            const scrolled = one => {
                for (let above = one.parentElement; above !== null && above !== document.body; above = above.parentElement)
                    if (getComputedStyle(above).overflowX !== 'visible') return true;
                return false;
            };
            return Array.from(document.querySelectorAll('body *')).filter(one => {
                const box = one.getBoundingClientRect();
                return box.width > 0 && box.right > wide + 1 && getComputedStyle(one).position !== 'fixed' && !scrolled(one);
            }).length;
        })} past the right edge\`);
        for (const one of new Set(wrong.splice(0))) says.push(\`wrong: \${one.slice(0, 300)}\`);

        for (const selector of wanted.getAll('read')) {
            const read = await page.$$eval(selector, all => all.slice(0, 12).map(one => one.innerText.replace(/\\s+/gu, ' ').trim().slice(0, 300)));
            says.push(...(read.length === 0 ? [\`nothing matches \${selector}\`] : read.map(text => \`\${selector} says: \${text}\`)));
        }
        for (const pair of wanted.getAll('style')) {
            const [selector, names = ''] = pair.split('|');
            const computed = await page.$$eval(selector, (all, properties) => all.slice(0, 12).map(one => {
                const style = getComputedStyle(one);
                return properties.map(name => \`\${name}: \${style.getPropertyValue(name) || style[name]}\`).join(' · ');
            }), names.split(','));
            says.push(...(computed.length === 0 ? [\`nothing matches \${selector}\`] : computed.map(text => \`\${selector} \${text}\`)));
        }
        for (const selector of wanted.getAll('box')) {
            const boxes = await page.$$eval(selector, all => all.slice(0, 12).map(one => {
                const box = one.getBoundingClientRect();
                return \`\${Math.round(box.x)},\${Math.round(box.y)} \${Math.round(box.width)}×\${Math.round(box.height)}\`;
            }));
            says.push(...(boxes.length === 0 ? [\`nothing matches \${selector}\`] : boxes.map(text => \`\${selector} is at \${text}\`)));
        }

        for (const pair of wanted.getAll('tree')) {
            const [selector, deep = '3'] = pair.split('|');
            const drawn = await page.$eval(selector, (one, depth) => {
                const lines = [];
                const walk = (element, level) => {
                    const box = element.getBoundingClientRect();
                    const classes = [...element.classList].map(name => \`.\${name}\`).join('');
                    lines.push(\`\${'  '.repeat(level)}\${element.tagName.toLowerCase()}\${element.id === '' ? '' : \`#\${element.id}\`}\${classes} \${Math.round(box.width)}×\${Math.round(box.height)}\`);
                    if (level < depth)
                        for (const child of element.children)
                            walk(child, level + 1);
                };
                walk(one, 0);
                return lines;
            }, Number(deep)).catch(() => [\`nothing matches \${selector}\`]);
            says.push(...drawn);
        }
        for (const selector of wanted.getAll('after')) {
            const drawn = await page.$eval(selector, one => ['::before', '::after'].map(which => {
                const style = getComputedStyle(one, which);
                return \`\${which} content \${style.content} · \${style.width} by \${style.height} · display \${style.display} · background \${style.backgroundColor} · border \${style.border}\`;
            })).catch(() => [\`nothing matches \${selector}\`]);
            says.push(...drawn.map(text => \`\${selector} \${text}\`));
        }
        // Which rule wins is read off the page's own sheets, in their order, and never guessed.
        for (const pair of wanted.getAll('rules')) {
            const [named, names = ''] = pair.split('|');
            const rules = await page.evaluate((substring, properties) => {
                const found = [];
                for (const sheet of document.styleSheets) {
                    let rules;
                    try {
                        rules = sheet.cssRules;
                    } catch {
                        continue;
                    }
                    for (const rule of rules) {
                        if (rule.selectorText === undefined || !rule.selectorText.includes(substring)) continue;
                        const declared = properties.filter(name => name !== '').map(name => \`\${name}: \${rule.style.getPropertyValue(name) || 'unsaid'}\`).join(' · ');
                        found.push(\`\${rule.selectorText.slice(0, 120)} { \${declared || rule.style.cssText.slice(0, 200)} }\`);
                    }
                }
                return found;
            }, named, names.split(','));
            says.push(...(rules.length === 0 ? [\`no rule names \${named}\`] : rules.map(text => \`rule: \${text}\`)));
        }

        doing.what = 'photographing the page';
        const photograph = wanted.get('out') ?? join(kept, \`\${(path || 'library').replace(/\\W+/gu, '-')}-\${device}.png\`);
        // An element is photographed by clipping the page to where it is. Asking the element to photograph
        // itself can hang.
        const clip = wanted.has('at') ? await page.$eval(wanted.get('at'), one => {
            const box = one.getBoundingClientRect();
            return { x: Math.max(0, box.left + window.scrollX), y: Math.max(0, box.top + window.scrollY), width: Math.ceil(box.width), height: Math.ceil(box.height) };
        }).catch(() => null) : null;
        if (wanted.has('at') && (clip === null || clip.width === 0 || clip.height === 0)) says.push(\`nothing to photograph at \${wanted.get('at')}\`);
        else if (clip !== null) {
            await page.screenshot({ path: photograph, clip, captureBeyondViewport: true });
            says.push(\`photograph: \${photograph}\`);
        } else {
            // A press leaves the page where the press took it; otherwise the look is at the address asked for.
            if (!wanted.has('click')) await page.evaluate(to => (to === null ? window.scrollTo(0, 0) : document.getElementById(to)?.scrollIntoView()), mark ?? null);
            await page.screenshot({ path: photograph, fullPage: wanted.has('whole') });
            says.push(\`photograph: \${photograph}\`);
        }

        return [\`\${route || 'the library'} at a \${device}, \${wanted.has('built') ? 'built' : 'live'}, in \${Date.now() - began}ms\`, ...says].join('\\n');
    };

    const shut = async () => {
        rmSync(note, { force: true });
        await browser.close().catch(() => undefined);
        if (process.platform === 'win32') {
            try {
                execSync(\`taskkill /pid \${live.pid} /T /F\`, { stdio: 'ignore' });
            } catch { /* it had already stopped */ }
        } else live.kill();
        process.exit(0);
    };

    let turn = Promise.resolve();
    const answering = createServer((request, response) => {
        const wanted = new URL(request.url, 'http://workbench');
        const answer = text => {
            response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
            response.end(text);
        };
        if (wanted.pathname === '/open') return answer('open');
        if (wanted.pathname === '/close') {
            answer('the workbench is closed');
            return void shut();
        }
        // A page that never answers is closed after thirty seconds, so one stuck look does not hold up the next.
        turn = turn.then(async () => {
            const doing = { what: 'starting', key: undefined };
            let late;
            const slow = new Promise(done => { late = setTimeout(done, 30000, null); });
            const found = await Promise.race([look(wanted.searchParams, doing).catch(error => \`the look failed while \${doing.what}: \${error.message}\`), slow]);
            clearTimeout(late);
            if (found !== null) return found;
            const stuck = tabs.get(doing.key);
            tabs.delete(doing.key);
            stuck?.page.close().catch(() => undefined);
            return \`no answer in thirty seconds while \${doing.what}; that page is closed, and the next look opens it again\`;
        }).then(answer);
    });
    answering.listen(0, '127.0.0.1', () => {
        writeFileSync(note, JSON.stringify({ port: answering.address().port, site }));
        console.log(\`the library is live at \${site}\`);
        console.log('look at a book with: look <its address>');
    });
    process.on('SIGINT', shut);
    process.on('SIGTERM', shut);
};

if (verb === undefined) await open();
else if (verb === 'look' || verb === 'close') {
    const wanted = new URLSearchParams();
    if (verb === 'look') wanted.set('book', words[0] ?? '');
    for (const word of words.slice(1)) {
        const cut = word.indexOf('=');
        if (cut === -1) wanted.append(word, '1');
        else wanted.append(word.slice(0, cut), word.slice(cut + 1));
    }
    console.log(await asked(verb === 'look' ? \`look?\${wanted}\` : 'close') ?? 'no workbench is open; open one by running this file with nothing after it');
} else console.log('open the workbench with nothing after the file; then look <a book\\'s address>, or close');
`})]}),"chapter$4"),Ue=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"}),n(o,{children:[e(s,{children:"1. A paper's page"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A paper is a citable publication held in the library as a resource: the file itself beside a chapter of a subject's library of publications, which carries the paper's citation and the notes its author writes on it, the paper signed by its own author."}),e(t,{children:"1.2 The page is minimal, on my word of 10 November 2026: a small picture of the publication at the top left with the text flowing under it, the citation, the notes, and a link that opens the publication in another tab; the picture itself opens it. The page's form is sketch 002 of the design book, form a."})]})]}),n(o,{children:[e(s,{children:"2. The plate and the opening"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 Two words in the file beside this chapter. A plate is the word that carries the picture, floated at the top left of the chapter by the theme; an opening is a reference that opens its address in another tab, a twin of the package's own reference with its anchor given a target."}),e(t,{children:"2.2 A chapter writes the plate first, before its title, as a word holding an opening whose text is the paper's literal and an image whose text is the picture's: the literals become the two files' addresses at the bind, so the picture is served beside the pages and the paper with it."})]})]}),n(o,{children:[e(s,{children:"3. The picture"}),n(a,{children:[e(r,{}),e(t,{children:"3.1 The picture is the paper's first page, made once by the tool beside this chapter: Chrome's own viewer draws the PDF with its toolbar and panes asked off, served to it by the tool since the viewer draws nothing opened from the disk as a file, photographed at a page's shape and cut to the page."}),e(t,{children:"3.2 The tool takes a page number for a scan of a bound book, which opens on its boards: Lobachevsky's title page is its fifth leaf. The picture stands beside the paper's chapter, named by the plate's literal, and is made again only when the paper changes."}),e(t,{children:"3.3 The listing beside this chapter shows both files, the code and the tool, a tab each, which is how a chapter with two files beside it reads in the manual."})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ElementType } from 'react';
import { $, selection } from '@dna-platform/chemistry';
import { $Reference, $Word } from '@dna-platform/public';

// A PLATE IS THE SMALL PICTURE OF A PUBLICATION ON ITS PAGE, at the top left with the text flowing under it; the
// word carries the picture and the opening that takes a reader to the publication. Sprint 125, Doug, 2026-11-10:
// "a small picture of the publication... And then clicking it perhaps causes it to open in another tab". PROXY name.
export class $Plate extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-plate');
    }
}

// AN OPENING IS A REFERENCE THAT OPENS ITS ADDRESS IN ANOTHER TAB, a twin of the package's Reference with the anchor
// given its target, in the library's own code and nowhere in the package. PROXY name.
export class $Opening extends $Reference {
    override anchor: ElementType = selection.a.attrs({ className: 'pa-reference pa-opening', target: '_blank', rel: 'noopener' })\`\`;
}

export const Plate = $($Plate);
export const Opening = $($Opening);
`}),e(d,{identifier:"preview",type:".mjs",children:`// Makes the small picture of a publication: its first page, drawn by Chrome's own viewer with the viewer's toolbar
// and panes asked off, photographed at a page's shape and cut to the page. The viewer draws a document served to
// it and not one opened from the disk as a file, so the tool serves the PDF itself for the moment of the
// photograph. Run once for a paper, and the picture stands beside the paper's chapter as any picture does.
//
//     node library/.reference/6-the-paper~preview.mjs <paper.pdf> <picture.png> [page]
//
// The page is the first unless said otherwise: a scan of a bound book opens on its boards, and its title page is
// the one to show.

import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const puppeteer = createRequire(resolve(repository, 'package.json'))('puppeteer');
const [paper, picture, pageNumber = '1'] = process.argv.slice(2);
if (paper === undefined || picture === undefined) { console.log('node 6-the-paper~preview.mjs <paper.pdf> <picture.png> [page]'); process.exit(1); }

// THE PAGE'S OWN SHAPE, read off the first page box the PDF declares, so a letter-size paper and an A4 one are each
// cut to their page; A4's shape where a PDF declares none. The viewer draws the page across the width and leaves a
// gutter of its own colour at the edges, which the cut leaves out.
const bytes = readFileSync(resolve(paper));
const box = /MediaBox\\s*\\[\\s*([\\d.-]+)\\s+([\\d.-]+)\\s+([\\d.-]+)\\s+([\\d.-]+)\\s*\\]/u.exec(bytes.toString('latin1'));
const shape = box === null ? 1.4142 : Math.abs(Number(box[4]) - Number(box[2])) / Math.abs(Number(box[3]) - Number(box[1]));
const width = 640;
const gutter = 10;
const height = Math.round((width - 2 * gutter) * shape) + 2 * gutter;

// THE WHOLE DOCUMENT AT ONCE, AND NO RANGES OFFERED: offered ranges, the viewer drew the page and cleared it again
// between two photographs, or never drew; given the whole file it draws and keeps it. Measured 2026-11-10.
const server = createServer((request, response) => {
    response.setHeader('Content-Type', 'application/pdf');
    response.setHeader('Content-Length', bytes.length);
    response.end(bytes);
});
await new Promise(ready => server.listen(0, '127.0.0.1', ready));
const { port } = server.address();

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width, height });
await page.goto(\`http://127.0.0.1:\${port}/paper.pdf#toolbar=0&navpanes=0&scrollbar=0&page=\${pageNumber}\`, { waitUntil: 'load', timeout: 60000 });
// THE VIEWER DRAWS WHEN IT DRAWS, and nothing in the page says when: a photograph of a page not yet drawn weighs a
// few kilobytes and one drawn weighs many, so the tool photographs until the weight says drawn, for twenty seconds
// at most, and says so when it gave up.
const clip = { x: gutter, y: 0, width: width - 2 * gutter, height: height - 2 * gutter };
let photograph;
let waited = 0;
for (;;) {
    await new Promise(settle => setTimeout(settle, 1000));
    waited += 1;
    photograph = await page.screenshot({ clip });
    if (photograph.length > 8000 || waited >= 20) break;
}
// THE PHOTOGRAPH THAT PASSED IS THE ONE KEPT, since the viewer may clear the page again between two photographs.
writeFileSync(picture, photograph);
console.log(\`\${paper} -> \${picture}, \${width - 2 * gutter} by \${height - 2 * gutter}, the page's shape \${shape.toFixed(3)}\${box === null ? ' assumed' : ''}, drawn after \${waited} s\${photograph.length > 8000 ? '' : ' — NOT DRAWN, the picture is blank'}\`);
await browser.close();
server.close();
`})]}),"chapter$3"),Ve=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),n(o,{children:[e(s,{children:"1. What a reference manual is"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 Every subject carries a reference manual: the specification of that subject in this library. This book is the library's own. I ruled this on 12 November 2026, at the opening of the textbook's sprint."}),n(t,{children:["1.2 A subject's manual keeps only what its own subject makes different. The kinds of book a subject keeps, and the idioms each follows, are this manual's, ",e(c,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"})," — a subject's manual had held a chapter per book until my word of 21 November 2026 found that the first subject's four such chapters named it only as their first instance and nothing in them was its own, leaving it the one chapter that was."]}),e(t,{children:"1.3 Where an idiom is enforced by code, the code stands with the chapter that states it, the way this book's theme and faces stand beside theirs; an idiom followed by hand is stated in the same place and marked so."}),e(t,{children:"1.4 A manual is written the way a specification is — numbered sections of numbered clauses, each clause citing the code it governs. I asked for this on 16 November 2026, this chapter was the first so written, and since 19 November 2026 every chapter of this book is. The form had a chapter of its own here until my word of 21 November 2026 struck it, to be specified again from nothing; what the manuals keep is the numbering, which is this chapter's own."})]})]}),n(o,{children:[e(s,{children:"2. The three shelves"}),n(a,{children:[e(r,{}),e(t,{children:"2.1 What is true of every book in the library lives here, in The .Public Reference Manual."}),e(t,{children:"2.2 What is true of a subject's books lives in that subject's manual, and the test is whether a second subject would borrow it."}),e(t,{children:"2.3 What is true of one book alone stays beside that book, never in a manual."})]})]}),n(o,{children:[e(s,{children:"3. The listing"}),n(a,{children:[e(r,{}),n(t,{children:[`3.1 A listing looks identical to a listing in my own library's manual, on my word of 17 November 2026, "the code should probably look identical to what's in mine, but the container for the specification might not": JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a column of brass, the light palette behind the bar's light, wrap under its wrap, the numbers away under its lines. The numbers stand in `,e(c,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),", section 2."]}),e(t,{children:"3.2 The listing is the package's Code figure dressed: the highlighter's spans coloured, the lines numbered by the figure, nothing drawn that the figure does not already draw. It stands in a paragraph of its own, written in the chapter where the code figure stood, which shows the chapter's files as tabs on its bar, or the one file it names."}),e(t,{children:"3.3 The face is JetBrains Mono, taken from Google Fonts as my page takes it. It is the library's one monospace: a second had stood in the content's source pane until my word of 21 November 2026 struck that format."}),e(t,{children:"3.4 Code can be written anywhere it is needed, on my word of the same day: a listing stands in any chapter of any book, a manual's or not, and the dress and the modes follow the file beside the chapter, never the book's kind."}),e(t,{children:"3.5 An appended HTML has two faces: the listing of its source, as every file has, and the page itself run in a frame under the bar's run, which in the editor mode is the full screen. The sketches of The Design are the standing case; this manual's own had been a specification's tree, struck with it on my word of 21 November 2026."})]})]}),n(o,{children:[e(s,{children:"4. The modes"}),n(a,{children:[e(r,{}),e(t,{children:'4.1 The reference manual has two modes, as the code has, on my words of 17 November 2026, "a full screen versus page mode for the reference manual like you do for the code", "So it can be book like and editor like": the page, book-like, the chapter at the measure with the listing as a plate in it; and the editor, full screen and editor-like, which still feels bookish and paperly.'}),e(t,{children:"4.2 A mode is an annotation said of the book, one at a time; the options, light, wrap, lines and the words put away, are annotations beside it. A word on the bar sets the book's edit, the book wears the mode's class, and the sheet decides what shows, so a flip costs one paint and draws nothing twice."}),e(t,{children:"4.3 The bar stands as drawn: the file tabs, run for a page, light, wrap and lines, then words, the page and the editor, the one in force pressed; its word the page returns the chapter to the book-like mode."}),e(t,{children:`4.4 A reference manual opens in the editor; every other book opens on the page, and an appendix's author chooses by the same line in their book's class, on my answer "Reference manuals should default to full but maybe appendix authors can choose?".`}),e(t,{children:`4.5 The paper is unfinished: no shading, no rule but the running heads' hairlines; the white paper against the editor with its options is the contrast kept, on my words "Not bookish with shading. Paperish as in unfinished" and "The white paper and the vscode with UI options is absolutely breathtaking in contrast".`})]})]}),n(o,{children:[e(s,{children:"5. The tree and the file's page"}),n(a,{children:[e(r,{}),e(t,{children:`5.1 In the editor the table of contents is the file tree, on my word "the editor view does use the table as the file tree": it stands open down the left in the page's own voice, every chapter a row, the open chapter's row marked by a hairline of the link's teal, and every file a chapter appends written after its name on the same row as a parenthesis in the code's face, the little square before each file opening the page at that file and the name opening the editor, on my word of 19 November 2026; the open file stands in ink, underlined. A branch is said of each entry of the table by the book at its bond; the written table catalogues chapters and nothing else, and the parenthesis is the view's, on the table's page and in the tree alike.`}),e(t,{children:"5.2 The chapter's words stand beside the tree at a measure of their own, wider than the page's, since a manual sets specimens of code in its prose and a code block does not reflow. The file's page stands beside the words at the right, the open chapter's listing the height of the window and naming its own file in its bar, which is why nothing is titled above it. The book draws the file's page after its chapters, so every book has one, shown only while editing."}),e(t,{children:"5.3 The bar's word words puts the words away, so the tree and the file stand alone, as my library's words tab does."}),e(t,{children:`5.4 A book is editing while the editor mode is on and the open chapter is an ordinary one. It had turned on whether the open chapter held a listing, and that made turning a page change the layout under the reader: Doug, 5 December 2026, "the arrow isn't sticky to the view so it switches to the wrong layout." It then turned on for every chapter, and gridded the cover, which is a front and not a page of code: his "whatever this screen is, it's nonsensical" of 6 December. So a chapter reads as the page where it wears a word and keeps no file: a cover, a synopsis and a table are fronts whatever the mode, an ordinary chapter keeps the grid whether it holds a file or not, and a part's cover keeps it too, because its file is the part's example and it is there to be read beside the words. A leaf pressed opens its chapter in the editor turned to that file; the book's editor holds the open file, so the plate, the file's page and the tree agree on it.`}),e(t,{children:"5.5 At a phone's width the three stand in one column, the tree put away, the file's page beneath the words with its pane at seven tenths of the window."})]})]}),n(o,{children:[e(s,{children:"6. The appendix"}),n(a,{children:[e(r,{}),e(t,{children:`6.1 An appendix is a special part of a book, written with the reference manual's components, that refers to the code specific to the book, the files beside its chapters, code, tools, documents, pictures, so an appendix catalogues what the book already holds and invents no second place for it; on my answer of 17 November 2026, "it uses reference manual components, and is like a special part of a book that can refer to code that is specific to the book".`}),e(t,{children:`6.2 The appendix is another part of the table of contents, on my answer "By default yeah it can be another part of the table, since it's kind of different": a section of the table wearing Appendix, headed with the part's name, its rows the part's chapters, each of which says the part at its head.`}),e(t,{children:"6.3 That section reads as any section of the table, the same heading, the same rows, the same voice, standing last because it is written last and taking no rule, no divider and no fade of its own, on my word of 19 November 2026; what marks it is its part alone, since every row of the table carries its chapter's files as a parenthesis, 5.1, the appendix's rows among them; a press on a file opens the chapter the file stands beside, turned to the file, the square on the page and the name in the editor. The components work for an appendix as they do in my personal library, where an appendix reads as its own reference manual inside the book it is in."}),e(t,{children:"6.4 A document opens as the Document figure shows it; code, a tool and a markdown file open as listings."})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ElementType, ReactNode } from 'react';
import { $, $check, $Chemical, selection } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Chapter, $Content, $Format, $Paragraph, $Section, $Word, $Writing, AnnotationSpecification, Code as code, ContainerProps, Given, html, specify } from '@dna-platform/public';

// THE LISTING IS HIS, Doug, 2026-11-17, Sprint 131: "the code should probably look identical to what's in mine, but
// the container for the specification might not" — measured off his manual the same day and carried into the theme's
// listing part: JetBrains Mono at 12 on 20.4, the ink on the night, the four colours, the numbers in their column, his
// light palette behind the bar's switch. The modes and the options are annotations said of the book, as his panel's
// states are: a word on the bar sets the book's edit, the book wears the mode's class, and the sheet decides what
// shows, so a flip costs one paint and draws nothing twice.
export class OfABookSpecification extends AnnotationSpecification {
    @specify('this is said of a book')
    $saidOfABook(writing: $Writing): void {
        $check(writing instanceof $Book, 'this is said of a book, and this is not one');
    }
}

// ONE MODE AT A TIME, Doug, 2026-11-17: "a full screen versus page mode for the reference manual like you do for the
// code", "So it can be book like and editor like". The page is the book-like mode, the chapter at the measure with the
// listing as its plate; the editor is the full screen, the table as the tree, the words beside it, the file's page at
// the right. A mode said later suppresses the one said earlier, so the book's own default yields to a press.
export class $Mode extends $Annotation {
    specification = new OfABookSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Mode)
                writing.annotations.express(annotation, false);
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $PageMode extends $Mode {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-page-mode');
    }
}

export class $EditorMode extends $Mode {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor-mode');
    }
}

export class $Option extends $Annotation {
    specification = new OfABookSpecification();

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

// THE WORDS PUT AWAY, as his words tab does: the tree and the file stand alone.
export class $WordsAway extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-words-away');
    }
}

export class $LightCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-light-code');
    }
}

export class $WrappedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-wrapped-code');
    }
}

export class $UnnumberedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-unnumbered-code');
    }
}

// A SWITCH TOGGLES ONE ANNOTATION OF THE BOOK; pressed when the book carries it, or, inverted, when it does not, so
// that words reads pressed while the words show and lines while the numbers do.
export class $Switch extends $Word {
    $annotation: Given<$Annotation> | undefined = undefined;
    $inverse = false;
    get on(): boolean {
        const chosen = this.$annotation !== undefined && [this.book!.$is].flat().includes(this.$annotation);
        return chosen !== this.$inverse;
    }

    $Switch(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        const book = this.book!;
        const chosen = this.$annotation;
        if (chosen === undefined) return;
        const annotations = [book.$is].flat();
        book.$is = annotations.includes(chosen)
            ? annotations.filter(annotation => annotation !== chosen)
            : [chosen, ...annotations];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-switch');
    }
}

// A TAB CHOOSES ONE OF A FAMILY; pressed when the book's edit holds it, or, while the edit holds none of the family,
// when the book says it at its define, which is how a manual reads the editor pressed before any press.
export class $Tab extends $Switch {
    $family: Given<$Annotation>[] = [];
    override get on(): boolean {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return false;
        const chosen = [book.$is].flat();
        if (chosen.some(annotation => this.$family.includes(annotation))) return chosen.includes(own);
        return book.annotations.expressed(own) !== undefined;
    }

    override press(): void {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return;
        const annotations = [book.$is].flat().filter(annotation => !this.$family.includes(annotation));
        book.$is = [own, ...annotations];
    }
}

export const languages: Record<string, string> = { tsx: 'typescript', ts: 'typescript', mjs: 'javascript', js: 'javascript', css: 'css', html: 'xml', svg: 'xml', json: 'json', md: 'markdown' };

export const fileNameOf = (file: $Append): string => \`\${file.$identifier}\${file.$type}\`;

// An annotation added is prepended, so a chapter's appends are found newest first; the written order is the reverse.
export const filesOf = (chapter: $Chapter | undefined): $Append[] => [...(chapter?.annotations.find($Append) ?? [])].reverse();

// THE FACE, Doug, 2026-11-17: JetBrains Mono from Google Fonts, as his page takes it.
export const face = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';

export const editorOf = (writing: $Writing): $Editor | undefined => writing.book?.annotations.expressed($Editor);

// THE LISTING, the package's Code figure dressed: one tab per file the chapter appends, or the one file it names, the
// open file numbered by the figure in the pane beneath the bar. CODE ANYWHERE IT IS NEEDED, Doug, 2026-11-17: "It is
// important to be able to write code anywhere it is needed" — a listing stands in any chapter of any book, and its
// dress follows the file, never the book's kind. AN APPENDED HTML HAS TWO FACES, his ruling lifted by Sprint 130's
// room the same day, "the reference manual should have this code": the listing of its source, and the page itself
// run in a frame, which in the editor mode is the full screen. The open file is the book's editor's, one for the
// book, so the chapter's plate, the file's page and the tree agree on it.
export class $Listing extends $Paragraph {
    $identifier = '';
    $type = '';
    $running = false;
    get files(): $Append[] {
        const appends = filesOf(this.chapter);
        if (this.$identifier === '') return appends;
        return appends.filter(append => append.$identifier === this.$identifier && (this.$type === '' || append.$type === this.$type));
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = editorOf(this)?.$openFile;
        return wanted !== undefined && files.includes(wanted) ? wanted : files[0];
    }
    get runs(): boolean { return this.openFile?.$type === '.html'; }

    $Listing(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined) return null;
        const Bar = $(listingBar);
        const Code = $(code);
        const language = languages[file.$type.replace(/^\\./u, '')] ?? '';
        return (
            <>
                <Bar listing={this} />
                <div className="pd-pane">
                    {this.$running && this.runs ? (
                        <iframe
                            className="pd-run"
                            sandbox="allow-scripts"
                            srcDoc={html.copy(file.text)}
                            title={fileNameOf(file)}
                        />
                    ) : (
                        <Code
                            identifier={file.$identifier}
                            type={file.$type}
                            language={language}
                            numbered
                        />
                    )}
                </div>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-listing');
    }
}

// THE BAR AS DRAWN, Doug, 2026-11-17: "I like the bar" — the file tabs, run for a page, then light, wrap and lines,
// then words, the page and the editor.
export class $ListingBar extends $Paragraph {
    $listing: $Listing | undefined = undefined;

    $ListingBar(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const listing = this.$listing;
        if (listing === undefined) return null;
        const FileTab = $(fileTab);
        const Run = $(run);
        const Switch = $(switchOf);
        const Tab = $(tab);
        return (
            <>
                {listing.files.map(file => (
                    <FileTab
                        key={fileNameOf(file)}
                        listing={listing}
                        file={file}
                    />
                ))}
                {listing.runs ? (
                    <span className="pd-faces">
                        <Run listing={listing} />
                    </span>
                ) : null}
                <span className="pd-options">
                    <Switch annotation={lightCode}>
                        light
                    </Switch>
                    <Switch annotation={wrappedCode}>
                        wrap
                    </Switch>
                    <Switch
                        annotation={unnumberedCode}
                        inverse
                    >
                        lines
                    </Switch>
                </span>
                <span className="pd-modes">
                    <Switch
                        annotation={wordsAway}
                        inverse
                    >
                        words
                    </Switch>
                    <Tab
                        annotation={pageMode}
                        family={modes}
                    >
                        the page
                    </Tab>
                    <Tab
                        annotation={editorMode}
                        family={modes}
                    >
                        the editor
                    </Tab>
                </span>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-listing-bar');
    }
}

export class $FileTab extends $Word {
    $listing: $Listing | undefined = undefined;
    $file: $Append | undefined = undefined;
    get on(): boolean { return this.$file !== undefined && this.$listing?.openFile === this.$file; }

    $FileTab(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        const listing = this.$listing;
        if (listing === undefined || this.$file === undefined) return;
        const editor = editorOf(listing);
        if (editor !== undefined) editor.$openFile = this.$file;
        listing.$running = false;
    }

    override write(): ReactNode {
        return (
            <>
                <span className="pd-mark">
                    ‹›
                </span>
                {this.$file === undefined ? '' : fileNameOf(this.$file)}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-file-tab');
    }
}

export class $Run extends $Word {
    $listing: $Listing | undefined = undefined;

    $Run(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.$listing?.$running === true, onClick: () => this.press(), ...props });
    }

    press(): void {
        const listing = this.$listing;
        if (listing !== undefined) listing.$running = !listing.$running;
    }

    override write(): ReactNode {
        return 'run';
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-run-switch');
    }
}

// THE EDITOR, said of every book by the library's book class, before Paginated so its layer is the book's nearest:
// the format whose layer is the grid of the editor view, the table of contents as the tree at the left, the open
// chapter's words beside it, the file's page at the right the window's height, three pages of one sheet. Doug,
// 2026-11-17: "the editor view does use the table as the file tree", "Not bookish with shading. Paperish as in
// unfinished", "The white paper and the vscode with UI options is absolutely breathtaking in contrast" — no shadow,
// no rule but the running heads' hairlines. The book wears editing while the editor mode is on and the open chapter
// holds a listing; a chapter without a file reads as the page whatever the mode, so a book is never gridded around
// an empty right-hand page. The editor holds the book's open file, which the tree's leaves and the file tabs set.
export class $Editor extends $Format {
    specification = new OfABookSpecification();
    $openFile: $Append | undefined = undefined;
    override style: ElementType = selection.div\`
        &:has(> .pd-book.pa-editing) { display: grid; grid-template-columns: 13rem minmax(0, 44rem) minmax(0, 1fr); align-items: start; min-height: 100vh; }
        &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 13rem minmax(0, 1fr); }
        & > .pd-book.pa-editing { display: contents; }
        & > .pd-book.pa-editing > * { grid-column: 2; box-sizing: border-box; min-width: 0; padding-inline: 1.5rem; }
        & > .pd-book.pa-editing > .pd-running-head { padding-block-start: calc(2 * \${({ theme }) => theme.space}); }
        & > .pd-book.pa-editing.pa-words-away > :not(.pd-file-page):not(.pd-container:has(.pa-table-of-contents)) { display: none; }
        & > .pd-book.pa-editing .pa-page.pa-open > .pd-listing { display: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { grid-column: 1; grid-row: 1 / span 99; position: sticky; top: 0; height: 100vh; overflow: auto; padding: calc(2 * \${({ theme }) => theme.space}) \${({ theme }) => theme.space} \${({ theme }) => theme.space} 1.5rem; font-size: .86em; scrollbar-width: thin; scrollbar-color: transparent transparent; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents):hover { scrollbar-color: color-mix(in srgb, \${({ theme }) => theme.ink} 25%, transparent) transparent; }
        & > .pd-book.pa-editing .pa-table-of-contents.pa-page:not(.pa-open) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) > .pd-navigation { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents { margin-block: 0; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-title, & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph:has(> .pa-parenthetical), & > .pd-book.pa-editing .pa-table-of-contents .pa-parenthetical { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-section { margin-block: 0 \${({ theme }) => theme.space}; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-heading { margin-block: 0 1rem; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph { margin: 0 0 .25rem -1.5rem; padding: .15rem 0 .15rem calc(1.5rem - 2px); border-inline-start: 2px solid transparent; color: color-mix(in srgb, \${({ theme }) => theme.ink} 72%, \${({ theme }) => theme.paper}); }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph.pa-open { border-inline-start-color: \${({ theme }) => theme.link}; color: \${({ theme }) => theme.ink}; }
        & > .pd-book.pa-editing > .pd-file-page { display: grid; grid-column: 3; grid-row: 1 / span 99; grid-template-rows: auto minmax(0, 1fr); position: sticky; top: 0; height: 100vh; padding: calc(2 * \${({ theme }) => theme.space}) 2rem \${({ theme }) => theme.space}; margin-block: 0; background: \${({ theme }) => theme.paper}; }
        & > .pd-book.pa-editing > .pd-file-page .pd-listing { margin: 0; min-height: 0; }
        & > .pd-book.pa-editing > .pd-file-page .pd-pane { max-height: none; }
        & > .pd-book.pa-editing > .pd-file-page .pd-run { height: 100%; }
        .pd-file-page { display: none; }
        /* the files, a parenthesis on the chapter's row in the code's face at the label's size: the square before
           each opens the page at the file, the name the editor; the open file in ink and underlined */
        .pa-table-of-contents .pd-container:has(> .pd-files) { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: .55em; }
        .pd-files { font: 400 12px 'JetBrains Mono', ui-monospace, monospace; color: color-mix(in srgb, \${({ theme }) => theme.ink} 50%, \${({ theme }) => theme.paper}); white-space: nowrap; }
        .pd-files .pd-square { font-family: \${({ theme }) => theme.font}; font-size: 13px; margin-inline-end: .3em; color: color-mix(in srgb, \${({ theme }) => theme.ink} 45%, \${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-files .pd-square:hover { color: \${({ theme }) => theme.ink}; }
        .pd-files .pd-leaf { color: inherit; text-decoration: none; }
        .pd-files .pd-leaf:hover, .pd-files .pd-leaf.pa-open { color: \${({ theme }) => theme.ink}; text-decoration: underline; text-underline-offset: .15em; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-files { white-space: normal; }
        @media (max-width: 640px) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { display: block; }
            & > .pd-book.pa-editing { display: block; }
            & > .pd-book.pa-editing > * { padding-inline: 0; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { display: none; }
            & > .pd-book.pa-editing.pa-words-away > :not(.pd-file-page):not(.pd-container:has(.pa-table-of-contents)) { display: revert; }
            & > .pd-book.pa-editing > .pd-file-page { position: static; height: auto; padding: 0 0 \${({ theme }) => theme.space}; }
            & > .pd-book.pa-editing > .pd-file-page .pd-pane { max-height: 70vh; }
        }
    \`;

    // THE FACE COMES ONCE WITH THE EDITOR: one link to Google Fonts per book, in the editor's note, where a link per
    // listing had stood a dozen stylesheet links on a page and held its turn to the bookmark past a second.
    override note(): ReactNode {
        return (
            <link
                rel="stylesheet"
                href={face}
            />
        );
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor');
        if (!(writing instanceof $Book)) return;
        const open = writing.bookmark ?? writing.cover;
        const front = open === undefined || (open.annotations.expressed($Format) !== undefined && open.text.find($Listing).length === 0);
        if (writing.annotations.expressed($EditorMode) !== undefined && !front)
            writing.classes.add(this, 'pa-editing');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

// THE FILE'S PAGE, drawn by the book after its chapters and shown by the editor's layer at the right: a head naming
// the file in the running head's voice, and the open chapter's listing beneath it the height of the page.
export class $FilePage extends $Paragraph {
    $FilePage(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const open = book.bookmark ?? book.cover;
        const written = open?.text.find($Listing)[0];
        if (open === undefined || written === undefined) return null;
        const Listing = $(listing);
        return (
            <Listing
                chapter={open}
                identifier={written.$identifier}
                type={written.$type}
            />
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-file-page');
    }
}

// A BRANCH, said of each entry of the table of contents by the book at its bond, as the binder's explorer did: it
// finds the chapter the entry means, marks the entry while that chapter is open, and hangs the chapter's files
// beneath it as leaves, each a press that opens the chapter in the editor turned to that file. The written table
// catalogues chapters and nothing else; the leaves are the view's, shown in the tree and under an appendix's rows.
export class $Branch extends $Format {
    get meant(): $Chapter | undefined {
        const identifier = this.parent?.annotations.expressed($Content)?.identifier;
        if (identifier === undefined || identifier === '') return undefined;
        return this.book?.text.find($Chapter).find(chapter => chapter.mention?.identifier === identifier);
    }

    $Branch(...chemicals: $Chemical[]) {
        this.$Format(...chemicals);
        this.style = ({ className, children }: { className?: string; children?: ReactNode }) => {
            const chapter = this.meant;
            const files = chapter === undefined || chapter.text.find($Listing).length === 0 ? [] : filesOf(chapter);
            const wanted = editorOf(this)?.$openFile;
            const current = wanted !== undefined && files.includes(wanted) ? wanted : files[0];
            const open = this.book?.bookmark === chapter;
            // THE FILES ARE A PARENTHESIS ON THE CHAPTER'S ROW, Doug, 2026-11-19: "Make resources parenthetical and
            // include them in the regular table with our little white square in the font perhaps or back (try
            // front) and have the square take them to the book view and the main link to the fullscreen view."
            return (
                <div className={className}>
                    {children}
                    {files.length === 0 ? null : (
                        <span className="pd-files">
                            (
                            {files.map((file, index) => (
                                <span
                                    key={fileNameOf(file)}
                                    className="pd-file"
                                >
                                    {index === 0 ? '' : ', '}
                                    <a
                                        className="pd-square"
                                        href={chapter?.mention?.identifier}
                                        title="the page"
                                        onClick={() => this.press(file, pageMode)}
                                    >
                                        ☐
                                    </a>
                                    <a
                                        className={open && current === file ? 'pd-leaf pa-open' : 'pd-leaf'}
                                        href={chapter?.mention?.identifier}
                                        title="the editor"
                                        onClick={() => this.press(file, editorMode)}
                                    >
                                        {fileNameOf(file)}
                                    </a>
                                </span>
                            ))}
                            )
                        </span>
                    )}
                </div>
            );
        };
    }

    press(file: $Append, mode: Given<$Annotation>): void {
        const book = this.book;
        if (book === undefined) return;
        const editor = editorOf(this);
        if (editor !== undefined) editor.$openFile = file;
        const annotations = [book.$is].flat().filter(annotation => !modes.includes(annotation));
        book.$is = [mode, ...annotations];
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-branch');
        const book = this.book;
        const chapter = this.meant;
        if (book === undefined) return;
        const open = chapter !== undefined && book.bookmark === chapter;
        const lit = [...writing.classes].includes('pa-open');
        if (open && !lit) writing.classes.add(book, 'pa-open');
        if (!open && lit) writing.classes.revert(book);
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

// THE APPENDIX, Doug, 2026-11-17: "it uses reference manual components, and is like a special part of a book that
// can refer to code that is specific to the book", "By default yeah it can be another part of the table, since it's
// kind of different" — said of a section of the table of contents whose heading is the part's name and whose rows
// are the part's chapters; the theme sets it at the table's foot in the smaller voice, and the branch hangs each
// row's files beneath it, so an appendix reads as its own reference manual inside the book it is in.
export class $Appendix extends $Annotation {
    specification = new AppendixSpecification();

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-appendix');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class AppendixSpecification extends AnnotationSpecification {
    @specify('an appendix is said of a section')
    $saidOfASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'an appendix is said of a section of the table of contents, and this is not a section');
    }
}

export const PageMode = $($PageMode);
export const EditorMode = $($EditorMode);
export const WordsAway = $($WordsAway);
export const LightCode = $($LightCode);
export const WrappedCode = $($WrappedCode);
export const UnnumberedCode = $($UnnumberedCode);
export const Switch = $($Switch);
export const Tab = $($Tab);
export const Listing = $($Listing);
export const ListingBar = $($ListingBar);
export const FileTab = $($FileTab);
export const Run = $($Run);
export const Editor = $($Editor);
export const FilePage = $($FilePage);
export const Branch = $($Branch);
export const Appendix = $($Appendix);
export const modes: Given<$Annotation>[] = [PageMode, EditorMode];
const pageMode = PageMode;
const editorMode = EditorMode;
const wordsAway = WordsAway;
const lightCode = LightCode;
const wrappedCode = WrappedCode;
const unnumberedCode = UnnumberedCode;
const switchOf = Switch;
const tab = Tab;
const listing = Listing;
const listingBar = ListingBar;
const fileTab = FileTab;
const run = Run;
`})]}),"chapter$2"),Ke=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"}),n(o,{children:[e(s,{children:"1. What this chapter is for"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A chapter of a manual has a form, and until now it was only a habit. The chapter that held it was struck on 21 November 2026 to be specified again from nothing, and this is that specification."}),e(t,{children:`1.2 It is written as a refusal and not as advice, on my word of 6 December 2026: "we need to specify the reference manual more specifically, guess and check isn't working." A form that is only described is a form each writer guesses at and I correct; a form the binder holds is a form nobody has to remember.`}),e(t,{children:"1.3 The rules stand on the book and not on each chapter, because the book is the layout and because a rule said in every chapter is a rule its chapters can disagree about. Nothing is written in a chapter to opt in: standing in this manual is the opting in."})]})]}),n(o,{children:[e(s,{children:"2. The form, held by the binder"}),n(a,{children:[e(r,{}),n(t,{children:["2.1 Every chapter of a manual stands in a part. A chapter that wears none is refused, and the part it names must be one a section of the table is headed for, which ",e(c,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"})," holds it to."]}),e(t,{children:'2.2 A manual numbers its sections from one, in order. The heading of the first section opens "1. ", the second "2. ", and a heading standing out of order is refused by its own number.'}),e(t,{children:'2.3 A manual numbers its clauses within their section. The first clause of section three opens "3.1 ", the next "3.2 ", counting across every paragraph of the section rather than within one, so a list broken by prose keeps counting.'}),e(t,{children:"2.4 A special chapter is exempt from the numbering. A cover, a synopsis, a table of contents and a part's cover are not written as specifications and hold no numbered sections, and the rule finds them by the word they wear rather than by a list of names."})]})]}),n(o,{children:[e(s,{children:"3. The form, followed by hand"}),n(a,{children:[e(r,{}),e(t,{children:"3.1 A clause states what the thing does. Where a ruling made it so, the clause carries whose words those were and on what day, in the clause and not in a comment beside the code."}),e(t,{children:"3.2 A clause cites rather than repeats. What another chapter states is named with a mention, so a change is made once."}),e(t,{children:"3.3 A paragraph that is not a clause stands only to introduce what follows it: a specimen, an example, or a list. Prose that states a rule belongs in a clause where it can be cited."}),e(t,{children:"3.4 The code a chapter governs stands beside it, named by an append and drawn by a listing. The code carries no comment the chapter could carry instead."}),e(t,{children:"3.5 A name that is still a stand-in is marked PROXY where I will read it, so nothing settles by my not having objected."})]})]}),n(o,{children:[e(s,{children:"4. What is not held and why"}),n(a,{children:[e(r,{}),e(t,{children:"4.1 Section 3 is followed by hand because none of it can be checked by reading the writing: whether a clause states a rule or introduces a specimen is a judgement, and a checker that guessed at it would refuse good chapters."}),n(t,{children:["4.2 The register of a specification, which is to say the grammar and the worked examples that ",e(c,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"})," is written in, is a form of its own and is that part's, not this one's. This chapter holds the shape a manual's chapter takes; that one holds what a specification says."]})]})]}),e(y,{identifier:"code",type:".tsx"}),e(d,{identifier:"code",type:".tsx",children:`import { $check } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Heading, $Line, $Paragraph, $Part, $Section, BookSpecification, html, specify } from '@dna-platform/public';

// A special chapter is left out: a cover, a synopsis, a table and a part's cover are not written as
// specifications and have no numbered sections to count. They are found by the mark the counter keeps rather
// than by the word they wear, because every chapter of this library wears a format of some kind — measured 6
// December 2026, 0 of 17 chapters of this manual carry none — and only a special chapter takes the canonical
// mark off itself when it defines.
const chaptersOf = (book: $Book): $Chapter[] =>
    book.text.find($Chapter).filter(chapter => [...chapter.classes].includes('pd-canonical'));

// find() is one level deep, and a clause stands in a paragraph inside the section rather than in the section.
const clausesOf = (section: $Section): $Line[] =>
    section.text.find($Paragraph).flatMap(paragraph => paragraph.text.find($Line));

const opening = (writing: $Heading | $Line): string => html.copy(writing.text).trim();

// THE FORM OF A MANUAL'S CHAPTERS, HELD BY THE BOOK AND NOT BY EACH CHAPTER. Doug, 2026-12-06: "We need to
// specify the reference manual more specifically. Guess and check isn't working." The form had been stated in a
// chapter of the manual and struck on 21 November 2026 to be specified again from nothing; stated alone it is a
// convention, and a convention is the thing guess and check is for. Here it is a refusal carrying a sentence, so
// a chapter written the wrong way does not reach a page for him to find.
//
// IT IS THE BOOK'S BECAUSE THE BOOK IS THE LAYOUT, and because a rule said in every chapter is a rule eight
// chapters can disagree about. Nothing is written in a chapter to opt into this: standing in the manual is the
// opting in.
export class ManualSpecification extends BookSpecification {
    @specify('every chapter of a manual stands in a part')
    $everyChapterStandsInAPart(book: $Book): void {
        for (const chapter of chaptersOf(book))
            $check(chapter.annotations.expressed($Part) !== undefined,
                \`every chapter of a manual stands in a part, and "\${chapter.canonical?.name}" stands in none\`);
    }

    @specify('a manual numbers its sections from one, in order')
    $numbersItsSections(book: $Book): void {
        for (const chapter of chaptersOf(book))
            for (const [at, section] of chapter.text.find($Section).entries()) {
                const heading = section.text.find($Heading)[0];
                if (heading === undefined) continue;
                $check(opening(heading).startsWith(\`\${at + 1}. \`),
                    \`a manual numbers its sections from one, in order, and "\${chapter.canonical?.name}" stands "\${opening(heading)}" \${at + 1}st\`);
            }
    }

    @specify('a manual numbers its clauses within their section')
    $numbersItsClauses(book: $Book): void {
        for (const chapter of chaptersOf(book))
            for (const [at, section] of chapter.text.find($Section).entries())
                for (const [index, line] of clausesOf(section).entries())
                    $check(opening(line).startsWith(\`\${at + 1}.\${index + 1} \`),
                        \`a manual numbers its clauses within their section, and "\${chapter.canonical?.name}" stands "\${opening(line).slice(0, 32)}" at \${at + 1}.\${index + 1}\`);
    }
}
`})]}),"chapter$1"),Je=h(()=>n(f,{children:[e(u,{children:"The Tools"}),e(m,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"}),n(a,{children:[`The kinds of book a subject keeps, and the idioms each follows. These stood in the first subject's own manual until my word of 21 November 2026: "Most of those things should be specified in the library manual because they are not specific to mathematics." They were right — every one of them named mathematics only as its first instance, and nothing in their idioms was mathematics' — so they stand here by the first of the three shelves, `,e(c,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 2.1. What a subject makes different about a kind stays in that subject's manual, and the textbook is the standing case."]}),n(o,{children:[e(s,{children:"1. The kinds"}),n(a,{children:[e(r,{}),e(t,{children:"1.1 A subject keeps as many of these as its work asks for, and no subject is required to keep any: the notebook that takes the notes, the textbook that states the official results, the project that records the work, the library that holds the publications the work leans on, the design that holds the visual decisions, and the identity in which the subject speaks for itself."}),n(t,{children:["1.2 A kind is a shape, never a privilege: a book of a kind wears the same four faces as every other book and is reached the same way, ",e(c,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 1.1."]}),e(t,{children:"1.3 The idioms below hold for every subject's book of that kind. A subject's manual adds only what its own subject makes different, and says so in a chapter of its own."}),e(t,{children:"1.4 Two idioms hold across all six and are not repeated under each: every chapter gets its row on the table of contents and its clause in the synopsis, written in the same act as the chapter; and a resource stands beside its chapter, named for it with a tilde, appended to it and drawing nothing of itself."})]})]}),n(o,{children:[e(s,{children:"2. The notebook"}),e(a,{children:"The notebook takes the notes. Nothing in it is official: it is where rulings, analogies and specifications live while the textbook is not ready to state them."}),n(a,{children:[e(r,{}),e(t,{children:"2.1 A chapter names its part with the part annotation and opens with one provenance paragraph: where the note came from and on whose word it stands."}),e(t,{children:"2.2 Only I am quoted. Everyone else — a paper, a session, a teammate — is paraphrased, with the source named."}),e(t,{children:"2.3 Titles are short names, and no heading on the page repeats a title or another heading."}),e(t,{children:"2.4 One idiom is enforced by code: every quoted span of four or more words must stand in a conversation's message or a sprint record, and a checker proves it, failing the loop until every span is found. That checker speaks no subject's language and is owed its place in this manual beside this chapter."})]})]}),n(o,{children:[e(s,{children:"3. The project"}),e(a,{children:"The project is the record of the work: what each sprint accomplished and what it leaves."}),n(a,{children:[e(r,{}),e(t,{children:"3.1 One entry per sprint, written at the close, in the form of the entries before it."}),e(t,{children:"3.2 An entry names what was built, refers into the notebook and the library where the work landed, and says what the sprint leaves."}),e(t,{children:"3.3 The sprint's full record lives in the branch library, not here; this book is the subject's own account of it."})]})]}),n(o,{children:[e(s,{children:"4. The library of publications"}),e(a,{children:"A subject's library holds the publications its work leans on."}),n(a,{children:[e(r,{}),e(t,{children:"4.1 A publication is a chapter, keyed by author and year in the form of Gödel 1931, and the table lists the rows alphabetically by key."}),n(t,{children:["4.2 A free text is held beside its chapter with its file and a plate of the first page, ",e(c,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"}),"; a copyrighted one is cited by address."]}),e(t,{children:"4.3 The chapter carries the citation and the notes; the citing books refer in by the key, and the chapter's writeup refers back to them."}),e(t,{children:"4.4 Enforced by code: the prover in the branch library opens every row in a real browser, follows the plate to the held file or the address, and fails on a landing that does not answer. The keys and the rows are held by hand."})]})]}),n(o,{children:[e(s,{children:"5. The design"}),e(a,{children:"A design book holds visual decisions as sketches. The library keeps its own, and a subject keeps one for what its own pages need."}),n(a,{children:[e(r,{}),e(t,{children:"5.1 A sketch is an HTML page beside its chapter, its forms lettered, each photographed at a desk's width and a phone's."}),e(t,{children:"5.2 A sketch is drawn in the pages' own palette and never with the print's class names; the decided form is cited by its number when it is built."}),e(t,{children:"5.3 A built design refers to the chapters that exemplify it, and the photographs stand beside the chapter as its record."})]})]}),n(o,{children:[e(s,{children:"6. The identity"}),e(a,{children:"The identity is the book in which a subject speaks for itself — a blog the subject writes in its own voice, about its own formalization and about what has become possible in it, on my word of 21 November 2026."}),n(a,{children:[e(r,{}),e(t,{children:'6.1 A post is a blog post, and is built as one. On my word of 21 November 2026, when it was put to me as a question of styling: "But literally it will be on the web, with a link, writing my thoughts about a topic. It is MORE real as a blog post than anything else." A book here is a metaphor and a conversation is a transcript; a post is the thing itself, published at an address and read by whoever follows the link.'}),n(t,{children:["6.2 It is said of its chapter, as every special chapter is said of one, ",e(c,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4, and the code beside this chapter says it. Two things follow from being a post. It is not counted, because a book numbers its chapters so a reader knows where they are in it and a reader arriving from a link is not anywhere in anything. And it carries the day it was published, drawn under the title in a time the machine can read, which is what a post has and a chapter does not."]}),n(t,{children:["6.3 A post is titled by what it is about and carries a subtitle saying what it is a reflection on, ",e(c,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 1.4."]}),e(t,{children:"6.4 A post is drafted in a markdown document appended beside its chapter, which is where the writing is done; the document is the draft and the chapter is the post. The document draws nothing of itself, 1.4 above, and is kept because a draft is a record."}),e(t,{children:"6.5 The draft is integrated into the chapter's own writing by hand — paragraphs, sections, mentions and annotations in the library's own words — and never rendered in place. A document rendered verbatim was the library's practice until my word of 21 November 2026 struck the whole apparatus that did it; what replaces it is a person reading a draft and writing the page. What the draft marks as an annotation becomes one of the package's own sorts, chosen by what the note does: a thought holds what its writing prompted, a question holds what its writing leaves open."}),e(t,{children:"6.6 A sentence I have braced in a draft is mine to write, and stands on the page as a question naming what it waits on, never as words put in my mouth."}),e(t,{children:"6.7 A draft that is rewritten keeps its versions beside the chapter, each appended under its own name, as the conversations of my own library keep theirs."}),e(t,{children:`6.8 The voice is the subject's, in the first person, and the posts carry the insights of whoever writes them. The switch of perspective between the subject's voice and the author's is not built, and stands open on my word of 21 November 2026: "It was always meant to be a blog, but one that mathematics itself writes in its voice. We can add that switch of perspective in later."`})]})]}),e(y,{}),e(d,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const written = (at: string): string => {
    const [year, month, day] = at.split('-');
    const name = months[Number(month) - 1];
    return name === undefined || day === undefined ? at : \`\${Number(day)} \${name} \${year}\`;
};

// A POST IS A BLOG POST. Doug, 2026-11-21, when this was hedged at him as a styling question: "But literally it
// will be on the web, with a link, writing my thoughts about a topic. It is MORE real as a blog post than anything
// else." He is right and the hedge was the error. A book in this library is a metaphor for a thing made of paper
// and a conversation is a transcript of something that already happened; a post is the thing itself, published at
// an address, read by whoever follows the link. So it is built as what it is rather than as a chapter pretending.
//
// It is still said of a chapter, because that is how every special chapter here works — a base chapter wearing a
// word, The Book's 1.4, as a cover and a table of contents are. What being a post changes:
//   - the chapter is not counted. A book numbers its chapters because a reader wants to know where they are in it;
//     a reader arriving at a post from a link is not anywhere in anything, and "Chapter 1" over a post was wrong.
//   - the post carries its date, which is what a post has and a chapter does not. It draws where it is written,
//     under the title, in a time element the machine can read, so the page says when the thought was had.
// PROXY name.
export class $Post extends $Annotation {
    specification = new PostSpecification();
    $at = '';
    time = selection.time.attrs({ className: 'pa-dateline' })\`\`;

    override note(): ReactNode {
        if (this.$at === '') return null;
        const Time = this.time;
        return <Time dateTime={this.$at}>{written(this.$at)}</Time>;
    }

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-post'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}

export class PostSpecification extends AnnotationSpecification {
    @specify('a post is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a post is said of a chapter, and this is not one');
    }

    @specify('a post carries the day it was published')
    $carriesItsDay(writing: $Writing): void {
        $check(writing.annotations.find($Post).every(post => !Number.isNaN(Date.parse(post.$at))),
            'a post carries the day it was published, and this one carries no day a machine can read');
    }
}

export const Post = $($Post);
`})]}),"chapter"),Xe=v(F),it=h(()=>n(Xe,{children:[Ee(),xe(),Re(),De(),We(),Be(),je(),Fe(),Me(),ze(),qe(),Ge(),Ye(),Ue(),Ve(),Ke(),Je()]}),"book");export{it as book};

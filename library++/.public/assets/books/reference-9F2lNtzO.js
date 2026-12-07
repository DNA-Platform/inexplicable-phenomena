var _=Object.defineProperty;var l=(g,d)=>_(g,"name",{value:d,configurable:!0});import{jsx as e,jsxs as t,Fragment as U}from"react/jsx-runtime";import{$ as A,$check as S}from"@dna-platform/chemistry";import{specify as I,$Chapter as z,$Cover as J,$Synopsis as Y,$TableOfContents as K,BookSpecification as V,$Part as X,$Section as M,$Heading as Q,html as Z,$Paragraph as q,$Line as ee,Chapter as c,Title as p,Author as ne,Subject as te,Section as o,Paragraph as i,Content as f,Parenthetical as ie,Word as P,Part as b,Append as h,$Code as ae,Heading as r,Means as a,List as s,Line as n}from"@dna-platform/public";import{$ as oe,E as re,d as se,e as he,C as de,T as N,a as le,b as ce,F as H,P as G,L as u}from"./6-the-book~code-B3LRBha5.js";import{c as pe}from"./.synopsis-5pcnbyXN.js";import"styled-components";var fe=Object.defineProperty,me=Object.getOwnPropertyDescriptor,j=l((g,d,m,k)=>{for(var w=me(d,m),y=g.length-1,v;y>=0;y--)(v=g[y])&&(w=v(d,m,w)||w);return w&&fe(d,m,w),w},"__decorateClass");const L=l(g=>g.text.find(z).filter(d=>[...d.classes].includes("pd-canonical")),"chaptersOf"),be=l(g=>g.text.find(q).flatMap(d=>d.text.find(ee)),"clausesOf"),C=l(g=>Z.copy(g.text).trim(),"opening"),B=class B extends V{$everyChapterStandsInAPart(d){for(const m of L(d))S(m.annotations.expressed(X)!==void 0,`every chapter of a manual stands in a part, and "${m.canonical?.name}" stands in none`)}$numbersItsSections(d){for(const m of L(d))for(const[k,w]of m.text.find(M).entries()){const y=w.text.find(Q)[0];y!==void 0&&S(C(y).startsWith(`${k+1}. `),`a manual numbers its sections from one, in order, and "${m.canonical?.name}" stands "${C(y)}" ${k+1}st`)}}$numbersItsClauses(d){for(const m of L(d))for(const[k,w]of m.text.find(M).entries())for(const[y,v]of be(w).entries())S(C(v).startsWith(`${k+1}.${y+1} `),`a manual numbers its clauses within their section, and "${m.canonical?.name}" stands "${C(v).slice(0,32)}" at ${k+1}.${y+1}`)}};l(B,"ManualSpecification");let $=B;j([I("every chapter of a manual stands in a part")],$.prototype,"$everyChapterStandsInAPart");j([I("a manual numbers its sections from one, in order")],$.prototype,"$numbersItsSections");j([I("a manual numbers its clauses within their section")],$.prototype,"$numbersItsClauses");const O=class O extends oe{constructor(){super(...arguments),this.specification=new $}get start(){return this.text.find(z).find(d=>!d.is(J)&&!d.is(Y)&&!d.is(K))??super.start}$Define(){super.$Define(),this.annotations.add(this,e(re,{}))}$Bound(){const d=this.table;if(d!==void 0&&d.annotations.expressed(se)===void 0){const m=A(he);d.annotations.add(this,e(m,{})),d.annotations.define()}super.$Bound()}};l(O,"$TheManual");let R=O;const ue=l(()=>t(c,{children:[e(de,{}),t(p,{children:["[The .Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)",e(N,{children:"The"}),e(N,{children:".Public"}),e(N,{children:"Reference"}),e(N,{children:"Manual"})]}),e(ne,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(te,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(le,{children:"The least a library needs to bind."})]}),"chapter$f"),ge=l(()=>t(c,{children:[e(ce,{}),e(p,{children:"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#table-of-contents)"}),t(o,{children:[e(H,{children:"[On Books](/inexplicable-phenomena/public-reference-manual/#on-books)"}),e(i,{children:e(f,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"})}),e(i,{children:e(f,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"})}),e(i,{children:e(f,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"})})]}),t(o,{children:[e(H,{children:"[The Tools](/inexplicable-phenomena/public-reference-manual/#the-tools)"}),e(i,{children:e(f,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})}),e(i,{children:e(f,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})}),e(i,{children:e(f,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"})}),e(i,{children:e(f,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})}),e(i,{children:e(f,{children:"[Developing the Library](/inexplicable-phenomena/public-reference-manual/#developing-the-library)"})}),e(i,{children:e(f,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"})}),e(i,{children:e(f,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})}),e(i,{children:e(f,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})}),e(i,{children:e(f,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"})}),t(i,{children:[e(ie,{}),e(P,{children:e(f,{children:"[Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)"})}),e(P,{children:e(f,{children:"[Synopsis](/inexplicable-phenomena/public-reference-manual/#synopsis)"})}),e(P,{children:e(f,{children:"[Table of Contents](/inexplicable-phenomena/public-reference-manual/#table-of-contents)"})})]})]})]}),"chapter$e"),we=l(()=>t(c,{children:[e(G,{}),e(b,{children:"On Books"}),e(p,{children:"[On Books](/inexplicable-phenomena/public-reference-manual/#on-books)"}),e(i,{children:"What a book is made of, said once and in one place. A book is a composition of parts, and the canonical part of a book is a chapter; a cover, a synopsis and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter."}),e(i,{children:"The three chapters of this part specify that: the form a chapter prints in, as a grammar and as examples; what the three special chapters change about it; and what a part is, which is the thing you are reading the cover of."}),e(i,{children:"Beside these words stands an example chapter whose every writing says what it is, so the form can be read as a chapter rather than only as a grammar."}),e(u,{}),e(h,{identifier:"example",type:".md",children:`# Title: [An Example Chapter](/public-reference-manual#an-example-chapter)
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
`}),e(h,{identifier:"example",type:".tsx",children:`import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';

export const chapter = () => (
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
`})]}),"chapter$d"),E=class E extends ae{$Define(){super.$Define(),this.classes.add(this,"pd-inset")}};l(E,"$Inset");let D=E;const F=class F extends q{constructor(){super(...arguments),this.$source="",this.$prints=""}$Example(...d){this.$Writing(...d),this.containers.replace(this,"span","div")}write(){const d=A(ye);return t(U,{children:[e(d,{identifier:this.$source,type:".txt",language:"typescript"}),e(d,{identifier:this.$prints,type:".md",language:"markdown"})]})}$Define(){super.$Define(),this.classes.add(this,"pd-example")}};l(F,"$Example");let W=F;const T=A(D),x=A(W),ye=T,ke=l(()=>t(c,{children:[e(b,{children:"On Books"}),e(p,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"}),t(o,{children:[e(r,{children:"1. Preliminaries"}),t(i,{children:["A book is a composition of parts. A chapter is the canonical part of a book. A cover and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter, which is the subject of ",e(a,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"}),"."]}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A definition is what a chapter is, printed: the fields said of it, in order, above a rule."}),e(n,{children:"1.2 A field is one line of a definition: a name, a colon, a space, and what the chapter holds for it."}),e(n,{children:"1.3 A writing is anything a chapter holds below the rule."}),e(n,{children:"1.4 A link is a display text in brackets followed by an address in parentheses, and it is clickable where it stands."}),e(n,{children:"1.5 A mark is a number in brackets standing after a writing, naming an entry in the Annotations block that closes its section."})]})]}),t(o,{children:[e(r,{children:"2. The grammar of a chapter"}),e(i,{children:"This grammar describes what a chapter prints and never what it is written in. A chapter is written in the words of the package; what follows is the form it takes when it is printed rather than drawn."}),e(T,{identifier:"grammar",type:".txt",language:"ebnf"})]}),t(o,{children:[e(r,{children:"3. The definition"}),t(i,{children:[e(s,{}),e(n,{children:"3.1 A chapter must hold exactly one title, and that title holds the address the chapter answers to."}),e(n,{children:"3.2 A necessary field is printed always, with nothing after its name where the chapter holds nothing for it. Title, Book, Type and Index are necessary."}),e(n,{children:"3.3 An optional field is printed only where the chapter holds it. Part is optional."}),e(n,{children:"3.4 Fields must be printed in the order the specification gives, and a specification that changes an inherited field keeps the place that field was given."}),e(n,{children:"3.5 Title and Book are printed as links. A title's address is the chapter's own; a book's is the book that holds the chapter, which the chapter never writes down and reaches through the composition it stands in."}),e(n,{children:"3.6 Type is the most specific thing the chapter is."}),e(n,{children:"3.7 Index is the chapter's place among the chapters of its book, counted from one."}),e(n,{children:"3.8 The rule must stand, even where a chapter holds no writings at all."})]}),e(i,{children:"A chapter with a title and one paragraph. Every example below gives the source a writer writes and the definition it prints, and the pair is a conformance test."}),e(x,{source:"source-1",prints:"prints-1"}),e(i,{children:"A reference in a paragraph is printed as a link, inline, where it stands:"}),e(x,{source:"source-2",prints:"prints-2"}),e(i,{children:"A chapter that wears a part and keeps a file beside it:"}),e(x,{source:"source-3",prints:"prints-3"})]}),t(o,{children:[e(r,{children:"4. The writings"}),t(i,{children:[e(s,{}),e(n,{children:"4.1 A section is printed as a heading at its level and then its blocks. A chapter may hold no sections at all, as the first example above does."}),e(n,{children:"4.2 A paragraph is printed as its text and a blank line."}),e(n,{children:"4.3 A resource is printed as the file it names and is never drawn, so an appended document is one line and not its contents."}),e(n,{children:"4.4 A writing in parentheses is hidden in the book and printed here. Nothing is elided from a definition; what this form drops is the styling, never the content."}),e(n,{children:"4.5 A mark stands after the writing it is said of, and its entry stands in the Annotations block that closes the section."}),e(n,{children:"4.6 A chapter's own marks are its fields. They stand at the head and carry no number, because a number exists so that a mark can point at an entry, and nothing in a chapter points at its title."})]})]}),t(o,{children:[e(r,{children:"5. Where the library does not yet conform"}),t(i,{children:[e(s,{}),e(n,{children:"5.1 Index. A chapter's number lives in the theme as a counter and nowhere in the object, and a counter counts the chapters it draws, so on a page that opens one chapter at a time every chapter is the first: measured 5 December 2026, The Theme reads Chapter 1, and so does The Books, which is the tenth. The examples above print the index this form requires. The library prints the line blank, which is honest, and it holds until a chapter holds its own number."}),e(n,{children:"5.2 Annotations. The twenty-one marking sorts of the package draw nowhere since the rail was struck on 21 November 2026, so no section of this library closes with an Annotations block. The production stands; nothing yet emits it."})]})]}),t(o,{children:[e(r,{children:"6. How the insets and examples on this page are drawn"}),t(i,{children:[e(s,{}),e(n,{children:"6.1 An inset is a code block set into the prose, where a listing lists a file of the book's own. It takes the listing's night rather than a second palette, and it is a face: it writes nothing a code block does not already write."}),e(n,{children:'6.2 An example is a source and what it prints, numbered by the book, which is the form a markdown specification uses. The CommonMark specification says why of its own: "It contains many examples with side-by-side Markdown and HTML. These are intended to double as conformance tests."'}),e(n,{children:"6.3 Every specimen is a file beside this chapter rather than a string inside it, so the form can be read, copied and checked without the chapter being opened."})]})]}),e(u,{identifier:"code",type:".tsx"}),e(h,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Code, $Paragraph } from '@dna-platform/public';

export class $Inset extends $Code {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-inset');
    }
}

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
`}),e(h,{identifier:"grammar",type:".txt",children:`/* W3C EBNF. "..." is a literal; | separates alternatives;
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
`}),e(h,{identifier:"source-1",type:".txt",children:`<Chapter>
    <Title>[[ The Signature ]]</Title>
    <Paragraph>Doug writes the library.</Paragraph>
</Chapter>
`}),e(h,{identifier:"prints-1",type:".md",children:`# Title: [The Signature](/public-identity#the-signature)
Book: [.Doug](/public-identity)
Type: Chapter
Index: 1

---

Doug writes the library.
`}),e(h,{identifier:"source-2",type:".txt",children:`<Chapter>
    <Title>[[ The Specification ]]( Sprint 134 )</Title>
    <Paragraph>
        Which words of
        <Means>$[[ The .Public Reference Manual ]]</Means>
        draw each of them.
    </Paragraph>
</Chapter>
`}),e(h,{identifier:"prints-2",type:".md",children:`# Title: [The Specification](/public-project#the-specification)
Book: [The .Public Project](/public-project)
Type: Chapter
Index: 1

---

Which words of [The .Public Reference Manual](/public-reference-manual)
draw each of them.
`}),e(h,{identifier:"source-3",type:".txt",children:`<Chapter>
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
`}),e(h,{identifier:"prints-3",type:".md",children:`# Title: [The Chapter](/public-reference-manual#the-chapter)
Book: [The .Public Reference Manual](/public-reference-manual)
Type: Chapter
Index: 1
Part: On Books

---

## 1. A book and its parts

A book is a composition of parts.

![[ code.tsx ]]
`})]}),"chapter$c"),$e=l(()=>t(c,{children:[e(b,{children:"On Books"}),e(p,{children:"[The Special Chapters](/inexplicable-phenomena/public-reference-manual/#the-special-chapters)"}),t(o,{children:[e(r,{children:"1. A chapter wearing a word"}),e(i,{children:"A cover is a chapter. So is a synopsis, and so is a table of contents. None of them is a kind of chapter in the type hierarchy: each is a plain chapter that says what it is, and the saying is a word said of the chapter."}),t(i,{children:[e(s,{}),t(n,{children:["1.1 Everything said of chapters reaches them. The drawn title and the navigation: they are chapters first, and a book writes no special layout for any of them. The editor's grid alone passes over the three, by asking each what it is, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 5.11."]}),e(n,{children:"1.2 A book's specification may demand exactly one of each, because a book asks its chapters what they are rather than being handed three slots to fill."}),e(n,{children:"1.3 A special chapter replaces the chapter's Definition and nothing else. Its Rule and its Writings are the chapter's, unchanged."})]})]}),t(o,{children:[e(r,{children:"2. The grammar of the three"}),e(T,{identifier:"grammar",type:".txt",language:"ebnf"}),e(i,{children:"Of is a proxy name and is flagged: a synopsis knows the book it summarizes, and nothing in the library has yet had to say so in a line."})]}),t(o,{children:[e(r,{children:"3. The change, stated as a change"}),e(i,{children:"A grammar says what a thing is. It does not say what moved. Three operations are enough to say that, and they are written as a plus, a tilde and a minus."}),e(T,{identifier:"changes",type:".txt",language:"plaintext"}),t(i,{children:[e(s,{}),e(n,{children:"3.1 Add puts a new field after the fields it inherits. Replace puts a field in the place the base gave it, so an overridden Type is still read third. Remove takes a field out, and nothing prints in its place."}),e(n,{children:"3.2 The three are not invented for the page. A specification collects its fields by walking the chain it extends, base first, keyed by name, so adding is a new name, replacing is the same name, and removing is a name answered with nothing."}),e(n,{children:"3.3 All three remove Index, and the removal is not a matter of taste. Each takes the canonical mark off its chapter when it defines it, and that mark is what the theme's counter keys on, so all three are already uncounted on the page. A reader arriving at a cover is not anywhere in a book yet, and a number would tell them they were."}),e(n,{children:"3.4 Author, Subject, About and Tagline are written in the cover file and nowhere else, because each is said of a cover and a specification refuses it anywhere else. They are not fields of a book: a book has no voice of its own, and everything a reader learns about a book is said by its cover."})]})]}),t(o,{children:[e(r,{children:"4. The cover of this library"}),t(i,{children:["The source of the cover of ",e(a,{children:"[Public Library](/inexplicable-phenomena/public-library/)"}),", and the definition it prints. Read it against the chapter's own definition in ",e(a,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"}),": no Index line stands, Type reads Cover, and five fields have arrived under it."]}),e(x,{source:"source-1",prints:"prints-1"})]}),t(o,{children:[e(r,{children:"5. The names of the files"}),t(i,{children:[e(s,{}),e(n,{children:"5.1 A book is a folder. The four files that begin with a dot are the book itself and its three special chapters: .book is the class every page of it is drawn by, and .cover, .synopsis and .table are the three chapters that say what they are."}),e(n,{children:"5.2 Every other chapter is a numbered file named for the thing it is, as this one is, and the number is the order the chapters stand in rather than anything the chapter holds."}),e(n,{children:"5.3 A file beside a chapter carries a tilde and is named for what it holds, one concern each: a chapter's own code, a document it keeps, a specimen it shows. It is reached by its name and never by its position."})]})]}),e(h,{identifier:"grammar",type:".txt",children:`/* A SPECIAL CHAPTER REPLACES Definition AND NOTHING ELSE.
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
`}),e(h,{identifier:"changes",type:".txt",children:`/* THE CHANGE FROM THE CHAPTER'S OWN Definition.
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
`}),e(h,{identifier:"source-1",type:".txt",children:`<Chapter>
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
`}),e(h,{identifier:"prints-1",type:".md",children:`# Title: [The .Public Library](/public-library)
Book: [The .Public Library](/public-library)
Type: Cover
Author: [Doug](/public-identity)
Subject: [Inexplicable Phenomena](/public-library)
About: [Inexplicable Phenomena](/public-library)
Tagline: The catalogue of the library, whose subject is itself.

---
`})]}),"chapter$b"),ve=l(()=>t(c,{children:[e(b,{children:"On Books"}),e(p,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"}),t(o,{children:[e(r,{children:"1. What a part is"}),e(i,{children:"A part is a name a chapter wears to stand with others. It is written in every chapter of the part and in no other place, so the parts of a book and their order are what the chapters say rather than a second list that can disagree with them."}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A part has a name and nothing else. It carries no address, so it is never a link."}),e(n,{children:"1.2 The parts of a book stand in the order their first chapters do."}),e(n,{children:"1.3 A chapter may wear no part. A book whose chapters wear none has no parts."})]})]}),t(o,{children:[e(r,{children:"2. The grammar of a part"}),e(T,{identifier:"grammar",type:".txt",language:"ebnf"})]}),t(o,{children:[e(r,{children:"3. A part has a little cover"}),e(i,{children:'Doug, 5 December 2026: "I always think of the way The Once and Future King had four parts and each one had a little tiny cover. In this case I would include a synopsis of the part in the part."'}),t(i,{children:[e(s,{}),e(n,{children:"3.1 A part's cover is a chapter. It wears the part, it is titled as the part is named, and it says in its own words what the part holds."}),e(n,{children:"3.2 A part's cover is not counted. It is where a reader of the part begins and not a chapter they are anywhere in, so the numbering passes over it."}),e(n,{children:"3.3 The cover keeps an example beside it, which is the file a reader of the part reads before any chapter of it."}),e(n,{children:"3.4 Nothing is written twice. The chapters a part holds are the chapters that wear its name, the table lists them in the order they stand, and what the part is is said on its cover and nowhere else."})]}),e(x,{source:"source-1",prints:"prints-1"})]}),t(o,{children:[e(r,{children:"4. The fold"}),e(i,{children:'Doug, 7 December 2026: "The table has no indent. It should list the part as the root node."'}),t(i,{children:[e(s,{}),e(n,{children:"4.1 A fold is the part's name at the head of the part's section of the table of contents, the root the part's chapters stand under. A table writes a fold over each part's chapters and nothing else for its parts."}),e(n,{children:`4.2 A fold is a heading whose words are a reference to the part's cover, so pressing a fold's name is an ordinary chapter turn, on my word of 5 December 2026: "when you click on another one, it is more like a chapter transition." The theme takes the press away from every other heading's link and leaves a fold's, since a fold's goes to its part's cover and its toggle stands inside it.`}),e(n,{children:"4.3 A fold is anonymous. A heading whose words are a reference takes the target's own address for itself, and two elements answering to one address is a page the binder refuses, so the fold keeps the link and gives up the address."}),e(n,{children:`4.4 A fold holds whether it is shut, and starts open. Before its name it writes a toggle, a word with the role of a button, handed the fold as its folder, whose press shuts or opens that folder and never turns the page. The state is the fold's own field, so a fold shut stays shut across a turn. On my word of 7 December 2026: "Drive the app and check every arrow of the tree... The tree needs to work."`}),t(n,{children:["4.5 A folder is whatever holds whether it is shut, and a toggle is handed any folder. A fold is one; the other is a chapter that keeps several files, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 5.3."]}),t(n,{children:["4.6 What a table makes of its folds is not this chapter's. In a manual the table is a content tree and a part is a folder of it, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),", section 5. On a table's own page, and in a book that is not a manual, a fold is the part's name over its chapters and its toggle is not drawn, ",e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 1.5."]})]})]}),t(o,{children:[e(r,{children:"5. What is not built"}),t(i,{children:[e(s,{}),t(n,{children:["5.1 The manual is the only book with parts. The other three keep the one section their tables already have, which the grammar's second form allows. See ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),", section 5, for the content tree drawn from this same table."]}),e(n,{children:"5.2 A part's section of the table holds its chapters and no synopsis. The synopsis the grammar once required was struck when the cover became a chapter, since what a part is is said there."})]})]}),e(u,{identifier:"code",type:".tsx"}),e(h,{identifier:"code",type:".tsx",children:`import { ElementType, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Format, $Heading, $Part, $Referent, $Word, $Writing, AnnotationSpecification, ContainerProps, specify } from '@dna-platform/public';

export class $Anonymous extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent)
                writing.annotations.express(annotation, false);
    }
}

export interface Folder {
    $shut: boolean;
}

export class $Toggle extends $Word {
    $folder: Folder | undefined = undefined;

    override container(props: ContainerProps): ReactNode {
        return super.container({ role: 'button', tabIndex: 0, 'aria-expanded': this.$folder?.$shut !== true, onClick: event => this.press(event), onKeyDown: event => this.key(event), ...props });
    }

    key(event: KeyboardEvent): void {
        if (event.key === 'Enter' || event.key === ' ') this.press(event);
    }

    press(event: SyntheticEvent): void {
        event.preventDefault();
        if (this.$folder !== undefined) this.$folder.$shut = !this.$folder.$shut;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-toggle');
    }
}

export class $Fold extends $Heading implements Folder {
    $shut = false;
    protected _toggle?: ElementType;

    override write(): ReactNode {
        const Toggle = this._toggle ??= $(toggle);
        return (
            <>
                <Toggle folder={this} />
                {super.write()}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold');
        const Anonymous = $(anonymous);
        this.annotations.add(this,
            <Anonymous />
        );
    }
}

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
export const Toggle = $($Toggle);
export const Fold = $($Fold);
export const PartCover = $($PartCover);

const anonymous = Anonymous;
const toggle = Toggle;
`}),e(h,{identifier:"grammar",type:".txt",children:`/* A PART IS A NAME A CHAPTER WEARS. It is said in every
   chapter of the part and is the field Part of a definition. */

Part              ::= "Part: " Name NL

/* A TABLE OF CONTENTS OF A BOOK THAT HAS PARTS holds one
   section for each part, in the order the chapters stand. */

TableDefinition   ::= Title Book TypeTable Parts
Parts             ::= PartSection+
PartSection       ::= Fold Contents
Fold              ::= "## " Name NL NL
Contents          ::= ( "- " Link NL )+ NL

/* AND A BOOK THAT HAS NO PARTS KEEPS THE ONE SECTION. */

TableDefinition   ::= Title Book TypeTable Contents
`}),e(h,{identifier:"source-1",type:".txt",children:`<Section>
    <Fold>On Books</Fold>
    <Paragraph>
        <Content>$[[ ./The Chapter ]]</Content>
    </Paragraph>
    <Paragraph>
        <Content>$[[ ./The Special Chapters ]]</Content>
    </Paragraph>
</Section>
`}),e(h,{identifier:"prints-1",type:".md",children:`## On Books

- [The Chapter](/public-reference-manual#the-chapter)
- [The Special Chapters](/public-reference-manual#the-special-chapters)
`})]}),"chapter$a"),xe=l(()=>t(c,{children:[e(G,{}),e(b,{children:"The Tools"}),e(p,{children:"[The Tools](/inexplicable-phenomena/public-reference-manual/#the-tools)"}),e(i,{children:"The words this library draws its books with, each documented beside the code that makes it: the class every book extends, the theme, the running head, the faces of the three special chapters, the paper a page is printed on, the editor, and the kinds of book a subject keeps."}),e(i,{children:"Where the first part says what a book is, this one says what builds one. A chapter here is read beside its file, which is why the manual opens in the editor and why every chapter of this part keeps its code where a reader can see it."}),e(i,{children:"Beside these words stands an example of the form a chapter of this part takes: numbered clauses, a file named and listed, and a citation rather than a repetition."}),e(u,{}),e(h,{identifier:"example",type:".md",children:`# Title: [An Example Tool](/public-reference-manual#an-example-tool)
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
`}),e(h,{identifier:"example",type:".tsx",children:`import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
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
`})]}),"chapter$9"),Te=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"}),t(o,{children:[e(r,{children:"1. What a book is here"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 Every book in this library extends the library's own, so what a book is here is decided once and a change to it reaches all of them."}),e(n,{children:"1.2 The book class is the layout: the running head, the front drawn from what the book's cover says, then the chapters, and after them the file's page the editor shows. Its file is where the library's theme is registered, once, on the class every book extends."}),t(n,{children:["1.3 A cover's route opens at the top of the page; every other bookmark turns as the framework does, and a page opens at its top, never scrolled down, on my word of 16 November 2026. The theme holds the browser to it, ",e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})," 1.12."]}),e(n,{children:"1.4 Every chapter but the cover is navigated, said by the book at its bond before the bond reaches the chapters: the arrow looking back, the square to the table, the arrow looking on, above and below. On the table itself, on my word of 19 November 2026, the arrow looking back names the cover, and the square is a self the theme keeps in place, grey and unpressable, a door is never a door to the room it stands in."}),t(n,{children:["1.5 A special chapter is a base chapter wearing a word. The cover, the table of contents and the synopsis say what they are; the saying is a format said of the chapter, the book finds each by asking the chapter what it is, and its specification demands exactly one of each. Everything said of chapters, the drawn title and the navigation among it, reaches them because they are chapters first, and a book writes no special layout for any of them: where the editor leaves the three as plain pages it asks each what it is, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),' 5.11. On my word of 16 November 2026: "Table of contents can be an attribute to capture polymorphism."']})]})]}),t(o,{children:[e(r,{children:"2. The book's class and what it says of every book"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 The class stands beside this chapter as its code, borrowed on 30 October 2026 from the binder's own test library, whose manual the team wrote, and rebuilt from here by sketches rather than kept."}),t(n,{children:["2.2 The theme it registers is ",e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),"; the running head it draws is ",e(a,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"}),"; the front and the navigation are ",e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"}),"."]}),t(n,{children:[`2.3 It says of every book the editor, the paging and the page mode, in that order, so the editor's layer is the book's nearest and a book opens on the page, on my word of 7 December 2026: "Yes reference manuals are special. They get their own parts. Every other book is normal." A manual says the editor mode after it, `,e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 1.4. The modes are ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),"'s, section 4."]}),t(n,{children:["2.4 At its bond it hangs a branch on every entry of the table of contents, so no table writes one. A branch finds the chapter its entry means and the files that chapter's listing names, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 5.5. The content tree is not said here. It is a manual's, said by the manual's own class, ",e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"}),' 1.4, as my word of 7 December 2026 had asked: "the table needs to be specified for all reference manuals in the reference manual". It stood here, on every book, for part of that day, and came off on my word that every other book is normal, 2.3.']}),t(n,{children:["2.5 A book has a start, the chapter its front and its running head open it at, ",e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 2.3 and ",e(a,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"})," 1.1. A book's start is its table of contents. A manual overrides it with its first part, ",e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 1.4."]}),t(n,{children:["2.6 While a book is editing, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),` 5.11, it draws the open chapter and the table of contents and no other chapter, on my word of 7 December 2026: "The component is far too slow". Measured that day in this manual: a turn took from 1.4 to 3.5 seconds, the book redrawing all seventeen of its chapters and highlighting each chapter's code twice, and takes a median of 270 milliseconds since. A book on the page draws every chapter, as it always has.`]})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Cover, $Paragraph, $Section, Paginated, Theme } from '@dna-platform/public';
import { LibraryTheme } from './7-the-theme~code.tsx';
import { RunningHead as runningHead } from './8-the-running-head-and-the-byline~code.tsx';
import { $Navigation, Front as front, Navigated as navigated } from './9-the-faces~code.tsx';
import { $Branch, Branch as branch, Editor, FilePage as filePage, PageMode } from './12-the-reference-manual~code.tsx';

export class $TheLibrary extends $Book {
    get start(): $Chapter | undefined {
        return this.table;
    }

    pages(): ReactNode {
        const editing = [...this.classes].includes('pa-editing');
        const open = this.bookmark ?? this.cover;
        const table = this.table;
        return [...this.text].map((chemical, index) => {
            if (editing && chemical instanceof $Chapter && chemical !== open && chemical !== table) return null;
            const Chemical = $(chemical);
            return <Chemical key={index} />;
        });
    }

    override write(): ReactNode {
        const RunningHead = $(runningHead);
        const Front = $(front);
        const FilePage = $(filePage);
        return (
            <>
                <RunningHead
                    chapter={this.cover}
                    start={this.start}
                />
                <Front
                    chapter={this.cover}
                    start={this.start}
                />
                {this.pages()}
                <FilePage chapter={this.cover} />
            </>
        );
    }

    protected override turn(): void {
        window.scrollTo(0, 0);
    }

    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <Editor />,
            <Paginated />,
            <PageMode />
        );
    }

    protected override $Bound(): void {
        const Navigated = $(navigated);
        const Branch = $(branch);
        for (const section of this.table?.text.find($Section) ?? [])
            for (const entry of section.text.find($Paragraph))
                if (entry.annotations.expressed($Branch) === undefined) entry.annotations.append(this, <Branch />);
        for (const chapter of this.text.find($Chapter)) {
            if (chapter.is($Cover) || chapter.text.find($Navigation).length > 0) continue;
            chapter.annotations.add(this, <Navigated />);
            chapter.annotations.define();
        }
        super.$Bound();
    }
}

export const TheLibrary = $($TheLibrary);
$(TheLibrary, Theme)(LibraryTheme);
`})]}),"chapter$8"),Ae=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),t(o,{children:[e(r,{children:"1. The values and the parts of a theme"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A theme is a set of values and the parts that use them. The values are the font, the size, the label's size, the leading, the measure, the space, the named colours, 1.8, and the four a page is drawn in: the ink, 1.10, the slate the headings wear since 19 November 2026 on my word for subtlety, the paper and the link. The parts are the page, the levels of a book, the labels, the links, the apparatus, the figures, the front, the plate, the navigation, the listing and the insets."}),t(n,{children:["1.2 The file beside this chapter is the one the book registers, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.2. It began as the test library's theme as borrowed, a serif on warm paper, and has been rewritten part by part as the sketches said what this library's own looks like: white paper, Georgia at one rem, one hairline under the running head, the link's colour on the links, the one accent on a page of text."]}),e(n,{children:"1.3 A theme is composed of parts so that a subclass changes one and keeps the rest; every selector in it is a mark of what a writing is."}),e(n,{children:"1.4 Hofstadter's black is a dedication. It is the black of the cover of the twentieth anniversary edition of Douglas Hofstadter's Gödel, Escher, Bach, which I was almost certain was not pure black, and it is not: the field of that cover is rgb(6, 7, 9), measured on 7 December 2026 off the publisher's own cover file. It is darker than the ink, so it is what a line of a book's front darkens to when it is pointed at, and it is the outline of my signature."}),t(n,{children:[`1.5 No weight says a depth, and nothing is bold, on my words of 7 December 2026: "We shouldn't use bold ANYWHERE to specify header depth", and then, "no bold. The file tree top can be slightly bold. Subtle". A title, a heading, a cover's title, the title on a book's front and the header row of a table stand at the text's own weight, told apart from each other and from the text by their size and by the slate the headings wear, and a table's header row by the heavier rule under it. The one exception is the label at the head of the content tree, slightly and subtly, `,e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 5.7. A listing keeps the dress measured off my own manual, 2.1."]}),e(n,{children:`1.6 The size is one rem, the reader's own, where it had been seventeen pixels, on my word of 7 December 2026 for a "more standard font size".`}),e(n,{children:`1.7 A label has a size of its own, thirteen sixteenths of a rem, which the labels, the running head and an example's number take. They had been seven tenths of the text until my word of 7 December 2026: "Look how ridiculously small that THE PUBLIC LIBRARY looks compared to the rest."`}),e(n,{children:`1.8 A colour has a name, and the names are values of the theme, on my word of 7 December 2026: "Find a place to keep track of colors and name that one something like: no2-pencil-gray hofstadters-black dougs-tiffany-blue", the opalescent colours after them, "And have them accessible in the place that is like a theme". They are pencil grey, Hofstadter's black, Doug's Tiffany blue, and Doug's opalescent turquoise, ice, seafoam, mint, mist, sky, lilac, rose and honey, the nine colours of my teaser of May 2026. No value is named black or turquoise, or for a grade of pencil.`}),t(n,{children:[`1.9 Each colour carries a comment in the theme's file, one or two lines saying what it is and where it came from, on my word the same day, offered a name for each grade of pencil: "Just call it pencil grey and express the meaning in comments. Add a comment for all the colors." They are the only comments in a book's code, `,e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 3.4."]}),e(n,{children:"1.10 The ink is pencil grey mixed in oklch with fifteen parts in a hundred of Doug's Tiffany blue: the grey of a 9B pencil laid down firmly, a No. 2 being too light to read as text, with the least blue that can be seen, on my word of 7 December 2026. It is written from the two names and holds no value of its own."}),t(n,{children:["1.11 There is one font. The library is set in the theme's font and code in the listing's own, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),' 3.3. A second was tried in the content tree and struck the same day, on my word of 7 December 2026: "no!! We are not having random fonts..." The theme keeps one font among its values.']}),e(n,{children:`1.12 A chapter title's anchor carries a scroll margin of a whole screen, so a turn lands at the top of the page, on my word of 7 December 2026: "Check for that janky hop - I think it has to do with placement of anchors." The browser had scrolled to that anchor after every turn and stopped 75 pixels down. Measured that day: 75 before, 0 after, on every press. Every other referent keeps a margin of one space.`})]})]}),t(o,{children:[e(r,{children:"2. The theme's listing part"}),t(i,{children:[e(s,{}),t(n,{children:["2.1 The listing part dresses the reference manual's listing in the numbers measured off my own library's manual on 17 November 2026, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 3.1: JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a 44px column of brass, and the light palette when the book wears the light switch."]}),t(n,{children:["2.2 The same part lets the sheet's measure go while the book is editing, so the editor's layer may grid the window. The appendix section of a table takes no rule of its own: it is a section of the table like any other, in the same voice, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 6.3, on my word of 19 November 2026 against a faded smaller section behind a divider."]})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ElementType } from 'react';
import { css, RuleSet } from 'styled-components';
import { $, selection } from '@dna-platform/chemistry';
import { $Theme } from '@dna-platform/public';

declare module 'styled-components' {
    export interface DefaultTheme extends $LibraryTheme {}
}

export class $LibraryTheme extends $Theme {
    font = "Georgia, 'Times New Roman', serif";
    size = '1rem';
    label = '0.8125rem';
    leading = '1.6';
    measure = '40rem';
    space = '1.25rem';
    // Pencil grey: a 9B pencil laid down firmly, read off pencil makers' grade charts. A No. 2 line is #a1a1a1,
    // too light to read as text, and an 8B is #484848.
    pencilGrey = '#303030';
    // Hofstadter's black: the cover of Gödel, Escher, Bach, twentieth anniversary edition, read off the
    // publisher's cover file. A dedication. Not pure black.
    hofstadtersBlack = '#060709';
    // Doug's Tiffany blue: Tiffany Blue as Tiffany's own press material gives it.
    dougsTiffanyBlue = '#81d8d0';
    // Doug's opalescent turquoise: the outline that fades in around the title of his teaser of May 2026.
    dougsOpalescentTurquoise = '#64d2d2';
    // Doug's opalescent ice: the teaser's letters at rest, and where its shimmer begins and ends.
    dougsOpalescentIce = '#c8f4fb';
    // Doug's opalescent seafoam: a green stop of the shimmer.
    dougsOpalescentSeafoam = '#b8eee8';
    // Doug's opalescent mint: the greenest stop of the shimmer.
    dougsOpalescentMint = '#c1f5e8';
    // Doug's opalescent mist: the palest stop of the shimmer.
    dougsOpalescentMist = '#d0f0f0';
    // Doug's opalescent sky: the blue stop of the shimmer.
    dougsOpalescentSky = '#d4eef8';
    // Doug's opalescent lilac: the violet stop of the shimmer.
    dougsOpalescentLilac = '#e2d7fd';
    // Doug's opalescent rose: the pink stop of the shimmer.
    dougsOpalescentRose = '#f2d4f0';
    // Doug's opalescent honey: the one warm stop of the shimmer.
    dougsOpalescentHoney = '#feefc9';
    // The ink: the text. Pencil grey with the least Tiffany blue that can be seen.
    ink = \`color-mix(in oklch, \${this.pencilGrey} 85%, \${this.dougsTiffanyBlue})\`;
    // The slate: the headings. A little short of the ink and a little bluer, so size and colour mark a heading
    // and weight never does.
    slate = '#3b4a55';
    // The paper: the page. White, with no shading.
    paper = '#ffffff';
    // The link: the one accent on a page of text.
    link = '#1f4e79';
    style: ElementType = selection.div\`\${this.parts()}\`;

    protected parts(): RuleSet[] {
        return [this.page(), this.levels(), this.labels(), this.links(), this.apparatus(), this.figures(), this.front(), this.plate(), this.navigation(), this.listing(), this.insets()];
    }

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
            &:has(.pd-book.pa-editing) { max-width: none; margin-inline: 0; padding: 0; }
        \`;
    }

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

    protected front(): RuleSet {
        return css\`
            .pd-front { display: none; }
            .pd-book:has(.pa-cover.pa-open) .pd-front { display: flex; }
            .pd-book:has(.pa-cover.pa-open) .pd-running-head, .pd-book:has(.pa-cover.pa-open) .pd-byline, .pd-book:has(.pa-cover.pa-open) .pa-cover.pa-open { display: none; }
            .pd-front { --front-width: min(calc((100vh - 7 * \${({ theme }) => theme.space}) * 2 / 3), calc(min(\${({ theme }) => theme.measure}, 100vw) - 2 * \${({ theme }) => theme.space})); position: relative; box-sizing: border-box; width: var(--front-width); font-size: calc(var(--front-width) / 22); flex-direction: column; align-items: center; text-align: center; aspect-ratio: 2 / 3; margin: 0 auto calc(2 * \${({ theme }) => theme.space}); padding: 3em 2em 1.75em; border: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 50%, \${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 .375em \${({ theme }) => theme.paper}, inset 0 0 0 calc(.375em + 1px) color-mix(in srgb, \${({ theme }) => theme.ink} 35%, \${({ theme }) => theme.paper}), 2px 12px 28px -12px rgba(0, 0, 0, .45); background: \${({ theme }) => theme.paper}; }
            .pd-front::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 1.25em; background: linear-gradient(to right, color-mix(in srgb, \${({ theme }) => theme.ink} 22%, transparent), color-mix(in srgb, \${({ theme }) => theme.ink} 5%, transparent) 55%, transparent); z-index: 1; pointer-events: none; }
            .pd-front > a, .pd-front .pd-word { display: block; }
            .pd-front .pa-reference { color: inherit; text-decoration: none; }
            .pd-front .pd-board { position: absolute; inset: 0; z-index: 0; cursor: default; }
            .pd-front > :not(.pd-board) { position: relative; z-index: 1; pointer-events: none; }
            .pd-front .pa-reference { pointer-events: auto; cursor: pointer; }
            .pd-front a { transition: color .18s ease; }
            .pd-front a:hover { color: \${({ theme }) => theme.hofstadtersBlack}; }
            .pd-front-name { font-size: 2.4em; line-height: 1.1; font-weight: normal; margin-block: .15em .33em; }
            .pd-front-name::after { content: ''; display: block; width: 1.45em; border-top: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 50%, \${({ theme }) => theme.paper}); margin: .375em auto 0; }
            .pd-front-author { font-size: 1.15em; letter-spacing: .04em; }
            .pd-front-tagline { font-style: italic; opacity: .75; margin-top: 1.15em; font-size: .95em; }
            .pd-front > :nth-last-child(2) { margin-top: auto; }
            .pd-front-imprint { font-size: .74em; letter-spacing: .15em; text-transform: uppercase; opacity: .65; margin-top: .47em; }
        \`;
    }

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
            .pd-book { margin-block: calc(2 * \${({ theme }) => theme.space}) \${({ theme }) => theme.space}; counter-reset: chapter equation; }
            .pd-chapter { margin-block: \${({ theme }) => theme.space}; scroll-margin-block-start: \${({ theme }) => theme.space}; }
            .pa-page.pa-open { margin-block-start: calc(\${({ theme }) => theme.space} / 2); }
            .pd-section { margin-block: \${({ theme }) => theme.space}; }
            .pd-paragraph { margin-block: \${({ theme }) => theme.space}; }
            .pa-item { margin-block: calc(\${({ theme }) => theme.space} / 4); }
            .pa-list .pa-item { list-style-position: outside; margin-inline-start: 1.2em; }
            .pd-title { font-size: calc(1.5 * \${({ theme }) => theme.size}); font-weight: normal; margin-block-end: \${({ theme }) => theme.space}; }
            .pd-title .pa-subtitle { display: block; font-size: \${({ theme }) => theme.size}; font-weight: 400; font-style: italic; line-height: 1.4; margin-block-start: calc(\${({ theme }) => theme.space} / 3); color: color-mix(in srgb, \${({ theme }) => theme.slate} 82%, \${({ theme }) => theme.paper}); }
            .pd-heading { font-weight: normal; font-size: calc(1.15 * \${({ theme }) => theme.size}); margin-block: \${({ theme }) => theme.space} 0; color: \${({ theme }) => theme.slate}; }
            .pd-section > .pd-heading { margin-block-start: 0; }
            .pd-section:not(:has(.pd-paragraph:not(.pa-parenthetical))):not(:has(.pd-figure)) { display: none; }
            .pd-line { white-space: pre-wrap; }
            .pd-word { overflow-wrap: break-word; }
            .pd-canonical.pd-chapter { counter-increment: chapter; }
            .pd-chapter .pd-title::before { display: block; margin-block-end: calc(\${({ theme }) => theme.space} / 4); }
            .pd-canonical.pd-chapter .pd-title::before { content: 'Chapter ' counter(chapter); }
            .pa-post.pd-chapter .pd-title::before { content: none; }
            .pa-post.pd-chapter { display: flex; flex-direction: column; }
            .pa-post.pd-chapter > * { order: 3; }
            .pa-post.pd-chapter > :has(> .pd-title) { order: 1; }
            .pa-post.pd-chapter > .pa-dateline { order: 2; margin-block-end: calc(\${({ theme }) => theme.space} / 2); }
            .pa-post .pd-title { margin-block-end: calc(\${({ theme }) => theme.space} / 3); }
            .pa-post.pd-chapter > .pd-paragraph, .pa-post.pd-chapter > .pd-section { margin-block: calc(\${({ theme }) => theme.space} / 2); }
        \`;
    }

    protected labels(): RuleSet {
        return css\`
            .pd-label, .pd-chapter .pd-title::before, .pa-post .pa-dateline {
                font-size: \${({ theme }) => theme.label};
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
            .pd-heading.pa-self-reference { color: \${({ theme }) => theme.slate}; }
            a.pa-self-reference:has(> .pd-heading:not(.pd-fold)) { pointer-events: none; }
            .pa-referent { scroll-margin-block-start: \${({ theme }) => theme.space}; }
            .pd-title.pa-referent { scroll-margin-block-start: 100vh; }
            .pa-content { color: \${({ theme }) => theme.link}; }
        \`;
    }

    protected apparatus(): RuleSet {
        return css\`
            .pd-running-head {
                font-size: \${({ theme }) => theme.label};
                letter-spacing: 0.08em;
                text-transform: uppercase;
                margin-block: 0 calc(\${({ theme }) => theme.space} / 2);
                padding-block-end: calc(\${({ theme }) => theme.space} / 4);
                border-block-end: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 30%, \${({ theme }) => theme.paper});
            }
            .pd-running-head a, .pd-running-head .pa-reference { text-decoration: none; color: color-mix(in srgb, \${({ theme }) => theme.ink} 70%, \${({ theme }) => theme.paper}); }
            .pd-running-head a:hover, .pd-running-head a:hover .pa-reference { color: \${({ theme }) => theme.ink}; }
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
            .pd-example::before { content: 'Example ' counter(example); display: block; font-size: \${({ theme }) => theme.label}; letter-spacing: 0.15em; text-transform: uppercase; color: \${({ theme }) => theme.slate}; opacity: 0.75; }
            .pd-example .pd-inset { margin-block: 0; }
            .pd-example .pd-inset + .pd-inset { border-block-start: 1px solid color-mix(in oklch, #d6e1e3 18%, transparent); }
            .pd-book.pa-light-code .pd-example .pd-inset + .pd-inset { border-block-start-color: color-mix(in srgb, \${({ theme }) => theme.ink} 15%, transparent); }
        \`;
    }

}

export const LibraryTheme = $($LibraryTheme);
`})]}),"chapter$7"),Ne=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Running Head and the Byline](/inexplicable-phenomena/public-reference-manual/#the-running-head-and-the-byline)"}),t(o,{children:[e(r,{children:"1. The running head"}),t(i,{children:[e(s,{}),t(n,{children:["1.1 The running head is the book's title alone, the minimal heading in the page's top margin, ruled on 16 November 2026. Pressed, it opens the book at its start, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 2.5, which is the table of contents in a book and the first part in a manual, except on the table itself, where it opens the cover."]}),e(n,{children:"1.2 One running head stands on every page, the title written twice with its destination carried by its own attribute and chosen by the theme in one place; the square to the cover stands beside it everywhere, the table's page like any other, since the table-ness is an attribute and not a different head."})]})]}),t(o,{children:[e(r,{children:"2. The byline"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 The byline, who wrote the book, what it is about when the book is a subject's own, and its subject, is no longer drawn above the chapters; it lives on the front and in the table of contents."}),e(n,{children:"2.2 Both the running head and the byline are read from the cover and nowhere else; neither is written in a chapter. A subject is a book made one by its About, so the four books whose subject is Mathematics resolve to the book that is about it."}),e(n,{children:"2.3 The file beside this chapter is both faces, borrowed from the test library and kept as the sketches confirmed them."})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';\r
import { $ } from '@dna-platform/chemistry';\r
import { $Chapter, $Paragraph, $Word, Reference as reference, Word as word } from '@dna-platform/public';\r
\r
export class $RunningHead extends $Paragraph {\r
    $start: $Chapter | undefined = undefined;\r
\r
    protected override $Define(): void {\r
        super.$Define();\r
        this.classes.add(this, 'pd-running-head');\r
    }\r
\r
    override write(): ReactNode {\r
        const book = this.book;\r
        if (book === undefined) return null;\r
        const Word = $(word);\r
        const Reference = $(reference);\r
        return (\r
            <>\r
                <span className="pd-book-title" data-to="table">\r
                    <Word>\r
                        <Reference>{this.$start?.mention?.identifier}</Reference>\r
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
`})]}),"chapter$6"),Ce=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"}),t(o,{children:[e(r,{children:"1. The four faces"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A face is how a book's apparatus looks: the cover a book opens on, the synopsis beside it, the table of contents that answers for its chapters and, when the book is a subject, for the books whose subject it is, and the table drawn inside a chapter."}),e(n,{children:"1.2 Each is a word of the package dressed here, and every book of this library wears these four from the file beside this chapter, borrowed from the test library until a sketch replaced them."}),e(n,{children:"1.3 A tagline is one line of what the book is, said of a cover as its author and its subject are, written in the cover file and drawn on the front; the synopsis is the block, and has its own page, on my word of 12 November 2026."}),t(n,{children:["1.4 A subtitle is the second line of a chapter's title, said of the title as a tagline is said of a cover and drawn where it is written, on my word of 21 November 2026 opening the subject's blog. It is the tagline's shape one level down, and it had to be made: a title draws its name alone and discards whatever else stands inside it, a parenthetical inside a title hides the title rather than adding to it, and a tagline refuses to be said of anything but a cover. An annotation draws through its note and not through its write, which is why the tagline's own write is never called and the front reads its line by hand. Its face stands in the theme's levels beside the title's, ",e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})," 1.1: the book's own size and not the title's, so the title stays the loudest thing on the page, the weight normal, the ink mixed toward the slate, and italic. The name is a proxy, and the component is likely the package's beside its title rather than this manual's, a change to the package is mine to approve."]}),t(n,{children:[`1.5 On its own page a table of contents is a table of contents, in every book: a section's heading, the part's name where the book has parts, with the section's rows indented one space under it, on my word of 7 December 2026: "The table has no indent. It should list the part as the root node." The heading stands at the text's own size and at the weight the theme gives every heading, `,e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),` 1.5, so the depth is said by the indent and by nothing else, and the rows stand in the ink, not underlined. It draws no arrows, no squares, no files and no head, a manual's table included, on my word the same day: "One is a file list and one tree is not. You can probably make a component, but it might need different styles. A file tree doesn't fit in a table of contents." The file tree a manual makes of the same table in its editor is `,e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),"'s, section 5."]})]})]}),t(o,{children:[e(r,{children:"2. The front"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 Since 10 November 2026 the cover is drawn as a book: the front, in the file beside this chapter, a board of a book's shape standing alone on the page while the cover is the open page, as tall as the screen allows since 17 November 2026, its type growing with it."}),e(n,{children:`2.2 On the board stand the title, the author, the tagline and the imprint, read from what the cover already says, as the byline is; the synopsis's first paragraph stood in the tagline's place until 12 November 2026, when I struck it, "an extensive block is a synopsis", the synopsis being its own page, reached from the table.`}),t(n,{children:["2.3 Its words are its links, the title opening the book at its start, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"}),` 2.5, and the board under the words with it, on my word of 6 December 2026, "please make the whole book clickable"; the author and the subject open their books, the library's name the library; the running head, the byline and the cover's own title stand unseen behind it until another page opens. The theme draws it. A page opens at once: the short fade it came in with was removed on my word of 7 December 2026, "The cover flickers on refresh for non cover chapters. Remove the cover animation, we don't need it." The flicker itself was the binder's: a page the dev server serves has no print, and it was drawn at the cover before it was turned to its fragment, where it is now first drawn. A bound page is still first drawn as it was printed, and is left so on my word the same day: "The published site is being deprecated. Leave it."`]}),e(n,{children:`2.4 A title is set over the lines its cover gives it, one said of the title for each line and in the order they are written, on my word of 4 December 2026 when the board had broken The .Public from Library at its own width: "Can we try this as: The / .Public / Library?" A title is one string and draws as its name alone, so until then where it broke was the board's width and never mine, and a title whose word carries a mark wants the mark to begin the line. The setting is the title page's and nowhere else: the running head, the table of contents and the chapter's own title keep the name on one line, since a running head that breaks is not a running head. Each line is drawn as one of the front's own words, which the board already sets as a block, so its centring stacks them; a title that gives no lines draws as the one string it always was. The specification holds the two in agreement, the lines joined by a space being the title's own name, so a book renamed without its lines reset refuses the bind rather than drawing a name it does not have, and the same clause proves their order. The name is a proxy.`}),t(n,{children:["2.5 The author's line is the author's signature where the author's own book keeps one, and the author's name where it does not. Mine is kept beside The Signature, the first chapter of my own book, ",e(a,{children:"[Public Identity](/inexplicable-phenomena/public-identity/)"}),`, and the front draws it from there, on my word of 7 December 2026: "make this component a resource associated with a chapter in my book, so that people know it represents me. And import it from there where my name goes". What the signature does is that chapter's to say and not this one's.`]})]})]}),t(o,{children:[e(r,{children:"3. The navigation"}),t(i,{children:[e(s,{}),t(n,{children:["3.1 Every chapter but the cover carries one line of apparatus above and below, in the running head's register: the previous chapter's arrow looking back, the square to the table, the next chapter's arrow looking on, three outline characters typed tight at text size, on my words of 16 November 2026; an edge with no neighbour keeps its place and is greyed, never hidden. The table of contents stood excluded with the cover until 19 November 2026, when it took the line too, its back arrow naming the cover itself past the hidden synopsis, and its own square a dead self the theme keeps grey and unpressable, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4."]}),t(n,{children:["3.2 The line is a format said of the chapter by the book, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4, whose layer wraps the chapter's element with the two lines; the words are made at the bond, since a word made at render stood on the page as plain text."]})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ElementType, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Cover, $Format, $Paragraph, $Synopsis, $Table, $TableOfContents, $Title, $Word, $Writing, AnnotationSpecification, Means as means, Next as nextWord, Previous as previousWord, Reference as reference, Self as selfReference, Word as word, html, specify } from '@dna-platform/public';
import { signatureOf } from '../identity/.subject/1-the-signature~code.tsx';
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

export class $TitleLine extends $Annotation {
    specification = new TitleLineSpecification();
    get line(): string { return html.copy(this.text).trim(); }
}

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
    $start: $Chapter | undefined = undefined;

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
        const set = book.title === undefined ? [] : lines(book.title);
        const name = set.length === 0
            ? book.title?.name
            : set.map((one, at) => {
                const Line = $(frontLine);
                return <Line key={at}>{one.line}</Line>;
            });
        const address = this.$start?.mention?.identifier;
        return (
            <>
                <a
                    className="pd-board"
                    href={address}
                    tabIndex={-1}
                    aria-hidden="true"
                />
                <Name>
                    <Reference>{address}</Reference>
                    {name}
                </Name>
                <Author>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {signatureOf(book.author) ?? book.author?.name}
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

export class $Navigation extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigation');
    }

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

    override style = selection.nav\`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(\${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; margin-block: 0 calc(\${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > :not(:first-child) { margin-inline-start: \${({ theme }) => theme.space}; }
        .pa-table-of-contents a.pa-reference { color: \${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: \${({ theme }) => theme.ink}; }
    \`;
}

export class $LibraryTable extends $Table {
    override style = selection(this.style)\`
        .pa-table { column-gap: 0; row-gap: 0; grid-auto-columns: minmax(min-content, auto); font-size: calc(0.85 * \${({ theme }) => theme.size}); line-height: 1.5; }
        .pa-table .pd-paragraph { margin-block: 0; }
        .pa-table .pa-col { padding: calc(\${({ theme }) => theme.space} / 3) calc(0.75 * \${({ theme }) => theme.space}) calc(\${({ theme }) => theme.space} / 3) 0; border-block-start: 1px solid color-mix(in srgb, \${({ theme }) => theme.ink} 15%, \${({ theme }) => theme.paper}); }
        .pa-table .pa-row-start-1 .pa-col { border-block-start: none; font-weight: normal; border-block-end: 2px solid color-mix(in srgb, \${({ theme }) => theme.ink} 35%, \${({ theme }) => theme.paper}); }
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
`})]}),"chapter$5"),Se=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[Developing the Library](/inexplicable-phenomena/public-reference-manual/#developing-the-library)"}),t(o,{children:[e(r,{children:"1. The loop"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A save shows on an open page in under a second; a bind is the gate at the end of a piece of work and never the way to look during one."}),e(n,{children:"1.2 The workbench beside this chapter is the loop: it serves the library live from its sources, keeps one browser open on it, and answers a look with what it found and a photograph. Borrowed from the librarian's own library on 30 October 2026, its built address this library's."}),e(n,{children:"1.3 It is opened once and left open, node library++/reference/10-developing-the-library~workbench.mjs, and asked from another terminal with look and a book's address, phone for a phone's width, built for the site the last bind made, close at the end."})]})]}),t(o,{children:[e(r,{children:"2. The bind and the site"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 In the binding beside the site, npm run bind binds every book and leaves the site under the base the configuration names, and npm run preview with its port, 4343 here, serves what the bind left."}),e(n,{children:"2.2 The site is committed as it is bound, and what is published is what was committed."})]})]}),t(o,{children:[e(r,{children:"3. Where a component goes"}),t(i,{children:[e(s,{}),e(n,{children:"3.1 A component lives beside the chapter that specifies it. What the whole library wears, the book, the theme, the running head, the faces, stands in this manual, one chapter and its code each."}),e(n,{children:`3.2 A subject's reference holds what speaks the subject's own language, and nothing a second subject would borrow. The moment a second subject wants a component, it is lifted up to this manual and the subject re-exports it, so its books keep one door. On my word of 19 November 2026: "Yes you need to generalize... Time to bring them up." No subject holds such a component today: mathematics held a theorem and a proof until my word of 21 November 2026 struck them, and this clause states the rule without an instance until one is earned.`}),e(n,{children:"3.3 A book's own one-off stands beside its appendix, the way the sketch's tools stand in The Design; it enters no reference until a second book asks for it."}),e(n,{children:"3.4 The dress of a special chapter belongs to its format in the faces, never to a book's hand: a book says what a chapter is, and the format says what that looks like, so saying it is enough in every book at once."})]})]}),e(u,{}),e(h,{identifier:"workbench",type:".mjs",children:`// The workbench: the library served live from its sources, a browser kept open on it, and a way to ask that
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
`})]}),"chapter$4"),Pe=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"}),t(o,{children:[e(r,{children:"1. A paper's page"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A paper is a citable publication held in the library as a resource: the file itself beside a chapter of a subject's library of publications, which carries the paper's citation and the notes its author writes on it, the paper signed by its own author."}),e(n,{children:"1.2 The page is minimal, on my word of 10 November 2026: a small picture of the publication at the top left with the text flowing under it, the citation, the notes, and a link that opens the publication in another tab; the picture itself opens it. The page's form is sketch 002 of the design book, form a."})]})]}),t(o,{children:[e(r,{children:"2. The plate and the opening"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 Two words in the file beside this chapter. A plate is the word that carries the picture, floated at the top left of the chapter by the theme; an opening is a reference that opens its address in another tab, a twin of the package's own reference with its anchor given a target."}),e(n,{children:"2.2 A chapter writes the plate first, before its title, as a word holding an opening whose text is the paper's literal and an image whose text is the picture's: the literals become the two files' addresses at the bind, so the picture is served beside the pages and the paper with it."})]})]}),t(o,{children:[e(r,{children:"3. The picture"}),t(i,{children:[e(s,{}),e(n,{children:"3.1 The picture is the paper's first page, made once by the tool beside this chapter: Chrome's own viewer draws the PDF with its toolbar and panes asked off, served to it by the tool since the viewer draws nothing opened from the disk as a file, photographed at a page's shape and cut to the page."}),e(n,{children:"3.2 The tool takes a page number for a scan of a bound book, which opens on its boards: Lobachevsky's title page is its fifth leaf. The picture stands beside the paper's chapter, named by the plate's literal, and is made again only when the paper changes."}),e(n,{children:"3.3 The listing beside this chapter shows both files, the code and the tool, a tab each, which is how a chapter with two files beside it reads in the manual."})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ElementType } from 'react';
import { $, selection } from '@dna-platform/chemistry';
import { $Reference, $Word } from '@dna-platform/public';

export class $Plate extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-plate');
    }
}

export class $Opening extends $Reference {
    override anchor: ElementType = selection.a.attrs({ className: 'pa-reference pa-opening', target: '_blank', rel: 'noopener' })\`\`;
}

export const Plate = $($Plate);
export const Opening = $($Opening);
`}),e(h,{identifier:"preview",type:".mjs",children:`// Makes the small picture of a publication: its first page, drawn by Chrome's own viewer with the viewer's toolbar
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
`})]}),"chapter$3"),Le=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"}),t(o,{children:[e(r,{children:"1. What a reference manual is"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 Every subject carries a reference manual: the specification of that subject in this library. This book is the library's own. I ruled this on 12 November 2026, at the opening of the textbook's sprint."}),t(n,{children:["1.2 A subject's manual keeps only what its own subject makes different. The kinds of book a subject keeps, and the idioms each follows, are this manual's, ",e(a,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"}),", a subject's manual had held a chapter per book until my word of 21 November 2026 found that the first subject's four such chapters named it only as their first instance and nothing in them was its own, leaving it the one chapter that was."]}),e(n,{children:"1.3 Where an idiom is enforced by code, the code stands with the chapter that states it, the way this book's theme and faces stand beside theirs; an idiom followed by hand is stated in the same place and marked so."}),t(n,{children:["1.4 A manual is written the way a specification is: numbered sections of numbered clauses, each clause citing the code it governs. I asked for this on 16 November 2026, this chapter was the first so written, and since 19 November 2026 every chapter of this book is. The form had a chapter of its own here until my word of 21 November 2026 struck it, and has one again since 6 December 2026, ",e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"}),", which the binder holds every manual to."]})]})]}),t(o,{children:[e(r,{children:"2. The three shelves"}),t(i,{children:[e(s,{}),e(n,{children:"2.1 What is true of every book in the library lives here, in The .Public Reference Manual."}),e(n,{children:"2.2 What is true of a subject's books lives in that subject's manual, and the test is whether a second subject would borrow it."}),e(n,{children:"2.3 What is true of one book alone stays beside that book, never in a manual."})]})]}),t(o,{children:[e(r,{children:"3. The listing"}),t(i,{children:[e(s,{}),t(n,{children:[`3.1 A listing looks identical to a listing in my own library's manual, on my word of 17 November 2026, "the code should probably look identical to what's in mine, but the container for the specification might not": JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a column of brass, the light palette behind the bar's light, wrap under its wrap, the numbers away under its lines. The numbers stand in `,e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"}),", section 2."]}),e(n,{children:"3.2 The listing is the package's Code figure dressed: the highlighter's spans coloured, the lines numbered by the figure, nothing drawn that the figure does not already draw. It stands in a paragraph of its own, written in the chapter where the code figure stood, which shows the chapter's files as tabs on its bar, or the one file it names."}),e(n,{children:"3.3 The face is JetBrains Mono, taken from Google Fonts as my page takes it. It is the library's one monospace: a second had stood in the content's source pane until my word of 21 November 2026 struck that format."}),e(n,{children:"3.4 Code can be written anywhere it is needed, on my word of the same day: a listing stands in any chapter of any book, a manual's or not, and the dress and the modes follow the file beside the chapter, never the book's kind."}),e(n,{children:"3.5 An appended HTML has two faces: the listing of its source, as every file has, and the page itself run in a frame under the bar's run, which in the editor mode is the full screen. The sketches of The Design are the standing case; this manual's own had been a specification's tree, struck with it on my word of 21 November 2026."})]})]}),t(o,{children:[e(r,{children:"4. The modes"}),t(i,{children:[e(s,{}),e(n,{children:'4.1 The reference manual has two modes, as the code has, on my words of 17 November 2026, "a full screen versus page mode for the reference manual like you do for the code", "So it can be book like and editor like": the page, book-like, the chapter at the measure with the listing as a plate in it; and the editor, full screen and editor-like, which still feels bookish and paperly.'}),e(n,{children:"4.2 A mode is an annotation said of the book, one at a time; the options, light, wrap, lines and the words put away, are annotations beside it. A word on the bar sets the book's edit, the book wears the mode's class, and the sheet decides what shows, so a flip costs one paint and draws nothing twice."}),e(n,{children:"4.3 The bar stands as drawn: the file tabs, run for a page, light, wrap and lines, then words, the page and the editor, the one in force pressed; its word the page returns the chapter to the book-like mode."}),t(n,{children:[`4.4 A reference manual opens in the editor and every other book opens on the page, on my answer of 17 November 2026, "Reference manuals should default to full but maybe appendix authors can choose?", and on my word of 7 December 2026, after the editor had stood as every book's default for part of that day: "Yes reference manuals are special. They get their own parts. Every other book is normal." The library's book class says the page mode of every book, `,e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 2.3, and a manual's class says the editor mode after it, which suppresses the library's, ",e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 1.4; an appendix's author chooses by the same line in their book's class. A press on the bar still chooses either."]}),e(n,{children:`4.5 The paper is unfinished: no shading, no rule but the running heads' hairlines; the white paper against the editor with its options is the contrast kept, on my words "Not bookish with shading. Paperish as in unfinished" and "The white paper and the vscode with UI options is absolutely breathtaking in contrast".`})]})]}),t(o,{children:[e(r,{children:"5. The content tree and the file's page"}),t(i,{children:[e(s,{}),t(n,{children:[`5.1 The table of contents of a reference manual is a content tree, a cross between a file tree and a table of contents, on my word of 7 December 2026: "Why are you calling it a sidebar? Isn't it a table of contents? How about ContentTree". It is a format said of the table by the manual's own class at its bond, `,e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 1.4, and refused of anything but a table of contents. A branch is said of each entry of every table by the library's book class, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 2.4, so the written table catalogues chapters and nothing else, and the tree is the view's."]}),t(n,{children:[`5.2 The tree is drawn in two places and is not the same thing in both. In the first column of the editor, beside whatever chapter is open, it is a file tree, on my word of 17 November 2026, "the editor view does use the table as the file tree". On the table's own page it is the book view, a table of contents that draws nothing of the file tree, `,e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"}),` 1.5, on my words of 7 December 2026: "we should have a book view for this too but ide view is the default", and of what that view is, "One is a file list and one tree is not." The clauses from 5.3 to 5.8 are the file tree's.`]}),t(n,{children:['5.3 The file tree starts open, on my word of 7 December 2026: "Start the file tree open. It looks good". A folder is a part, which is a fold, ',e(a,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"}),", section 4, or a chapter that keeps two files or more. Each holds whether it is shut and stands behind a toggle, an arrow that points down while its folder is open and to the right while it is shut. A press on the arrow shuts or opens its folder and never turns the page; a press on the folder's name turns to the part's cover or to the chapter, as it would anywhere. A part shut puts its chapters away, a chapter shut puts its files away, and a folder shut stays shut across a turn."]}),e(n,{children:"5.4 A chapter that keeps fewer than two files is a file, and so is each file of a chapter that keeps several. A file stands behind a little square, which opens its chapter on the page, turned to that file; the chapter's name beside it is the ordinary link to the chapter. Under a chapter that keeps several, a file's name opens the chapter in the editor at that file, and stands in the ink while it is the open one."}),t(n,{children:["5.5 The files of a chapter are the files its listing names and not every file appended beside it. A listing that names one file makes its chapter a file in the tree whatever else stands beside it, as ",e(a,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"})," is, and a listing that names none takes every file the chapter appends."]}),e(n,{children:"5.6 The head of the tree carries its label, the word parts, and two turns: to the cover of the part before the one the open chapter stands in, and to the cover of the part after it. A turn with nowhere to go keeps its place, greyed. A book with no part's cover draws no head."}),t(n,{children:["5.7 The tree is set in the theme's one font, thirteen pixels on a line of twenty-two, a shade short of the ink. The open chapter's row, its part's name and the open file stand in the ink, and the open row carries a rule of the link's colour at its edge. Nothing in the tree is bold but the label at its head, in capitals at eleven pixels, grey, and only slightly, ",e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})," 1.5 and 1.11. Code has no dress of its own in it."]}),e(n,{children:'5.8 The tree was driven as a reader drives it, on my word of 7 December 2026: "Drive the app and check every arrow of the tree... The tree needs to work." Thirty-one checks of thirty-one that day: every arrow, every row, every file and both turns.'}),t(n,{children:["5.9 The chapter's words stand beside the tree at a measure of their own, wider than the page's, since a manual sets specimens of code in its prose and a code block does not reflow. The file's page stands beside the words at the right, the open chapter's listing the height of the window and naming its own file in its bar, which is why nothing is titled above it. The book draws the file's page after its chapters, so every book has one, shown only while editing, and the book's editor holds the open file, so the plate, the file's page and the tree agree on it. The chapter's own listing is not drawn while the book is editing, since the file's page draws it, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 2.6."]}),e(n,{children:"5.10 The bar's word words puts the words away, so the tree and the file stand alone, as my library's words tab does."}),e(n,{children:`5.11 A book is editing while the editor mode is on and the open chapter is not a cover, a synopsis or a table of contents. It had turned on whether the open chapter held a listing, and that made turning a page change the layout under the reader, on my word of 5 December 2026: "the arrow isn't sticky to the view so it switches to the wrong layout." It then turned on for every chapter, and gridded the cover, which is a front and not a page of code: my "whatever this screen is, it's nonsensical" of 6 December. So those three read as the page whatever the mode, and every other chapter keeps the grid whether it holds a file or not, a part's cover among them, because its file is the part's example and it is there to be read beside the words.`}),e(n,{children:"5.12 At a phone's width the three stand in one column, the tree put away, the file's page beneath the words with its pane at seven tenths of the window."})]})]}),t(o,{children:[e(r,{children:"6. The appendix"}),t(i,{children:[e(s,{}),e(n,{children:`6.1 An appendix is a special part of a book, written with the reference manual's components, that refers to the code specific to the book, the files beside its chapters, code, tools, documents, pictures, so an appendix catalogues what the book already holds and invents no second place for it; on my answer of 17 November 2026, "it uses reference manual components, and is like a special part of a book that can refer to code that is specific to the book".`}),e(n,{children:`6.2 The appendix is another part of the table of contents, on my answer "By default yeah it can be another part of the table, since it's kind of different": a section of the table wearing Appendix, headed with the part's name, its rows the part's chapters, each of which says the part at its head.`}),e(n,{children:"6.3 That section reads as any section of the table, the same heading, the same rows, the same voice, standing last because it is written last and taking no rule, no divider and no fade of its own, on my word of 19 November 2026; what marks it is its part alone. In a manual its rows are rows of the content tree as every row is, 5.1, and a press on a file opens the chapter the file stands beside, turned to the file, the square on the page and the name in the editor, 5.4."}),e(n,{children:"6.4 A document opens as the Document figure shows it; code, a tool and a markdown file open as listings."}),t(n,{children:[`6.5 Owed and not built: the full screen appendix. On my word of 7 December 2026, "The reference manual parts should work for a full screen appendix that we can put in any book to hold its tools", an appendix is to read as its own reference manual inside the book it is in, as it does in my personal library: in the editor, with the content tree beside it, in a book that is otherwise normal. Today the editor's default and the content tree are said by a manual's class of the whole book, `,e(a,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"})," 1.4, and nothing says them of a part. No book of this library keeps an appendix yet, and one written now would be a section of its book's table whose chapters open on the page, the editor reached by the bar alone and the table beside it a table of contents and not a file tree."]})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ElementType, ReactNode } from 'react';
import { $, $check, $Chemical, selection } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Chapter, $Content, $Cover, $Format, $Paragraph, $Part, $Section, $Synopsis, $TableOfContents, $Word, $Writing, AnnotationSpecification, Code as code, ContainerProps, Given, html, specify } from '@dna-platform/public';
import { $Fold, $PartCover, Folder, Toggle as toggle } from './4-the-parts~code.tsx';
import { Label as label } from './8-the-running-head-and-the-byline~code.tsx';

export class OfABookSpecification extends AnnotationSpecification {
    @specify('this is said of a book')
    $saidOfABook(writing: $Writing): void {
        $check(writing instanceof $Book, 'this is said of a book, and this is not one');
    }
}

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

export const filesOf = (chapter: $Chapter | undefined): $Append[] => [...(chapter?.annotations.find($Append) ?? [])].reverse();

export const face = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';

export const editorOf = (writing: $Writing): $Editor | undefined => writing.book?.annotations.expressed($Editor);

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
        if (this.parent instanceof $Chapter && [...(this.book?.classes ?? [])].includes('pa-editing')) return null;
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

export class $Editor extends $Format {
    specification = new OfABookSpecification();
    $openFile: $Append | undefined = undefined;
    override style: ElementType = selection.div\`
        &:has(> .pd-book.pa-editing) { display: grid; grid-template-columns: 15rem minmax(0, 44rem) minmax(0, 1fr); align-items: start; min-height: 100vh; }
        &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 15rem minmax(0, 1fr); }
        & > .pd-book.pa-editing { display: contents; }
        & > .pd-book.pa-editing > * { grid-column: 2; box-sizing: border-box; min-width: 0; padding-inline: 1.5rem; }
        & > .pd-book.pa-editing > .pd-running-head { padding-block-start: calc(2 * \${({ theme }) => theme.space}); }
        & > .pd-book.pa-editing.pa-words-away > :not(.pd-file-page):not(.pd-container:has(.pa-table-of-contents)) { display: none; }
        & > .pd-book.pa-editing .pa-page.pa-open > .pd-listing { display: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { grid-column: 1; grid-row: 1 / span 99; position: sticky; top: 0; height: 100vh; overflow: auto; padding: calc(2 * \${({ theme }) => theme.space}) .5rem \${({ theme }) => theme.space} 1.5rem; font-size: .86em; scrollbar-width: thin; scrollbar-color: transparent transparent; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents):hover { scrollbar-color: color-mix(in srgb, \${({ theme }) => theme.ink} 25%, transparent) transparent; }
        & > .pd-book.pa-editing .pa-table-of-contents.pa-page:not(.pa-open) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) > .pd-navigation { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents { margin-block: 0; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-title, & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph:has(> .pa-parenthetical), & > .pd-book.pa-editing .pa-table-of-contents .pa-parenthetical { display: none; }
        & > .pd-book.pa-editing > .pd-file-page { display: grid; grid-column: 3; grid-row: 1 / span 99; grid-template-rows: auto minmax(0, 1fr); position: sticky; top: 0; height: 100vh; padding: calc(2 * \${({ theme }) => theme.space}) 2rem \${({ theme }) => theme.space}; margin-block: 0; background: \${({ theme }) => theme.paper}; }
        & > .pd-book.pa-editing > .pd-file-page .pd-listing { margin: 0; min-height: 0; }
        & > .pd-book.pa-editing > .pd-file-page .pd-pane { max-height: none; }
        & > .pd-book.pa-editing > .pd-file-page .pd-run { height: 100%; }
        .pd-file-page, .pa-table-of-contents .pd-files, .pa-table-of-contents .pd-square, .pa-table-of-contents .pd-toggle { display: none; }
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
        const front = open === undefined || open.is($Cover) || open.is($Synopsis) || open.is($TableOfContents);
        if (writing.annotations.expressed($EditorMode) !== undefined && !front)
            writing.classes.add(this, 'pa-editing');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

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

export class $Leaf extends $Word {
    $branch: $Branch | undefined = undefined;
    $file: $Append | undefined = undefined;
    get mode(): Given<$Annotation> { return editorMode; }
    get on(): boolean { return this.$branch?.open === true && this.$branch.openFile === this.$file; }

    $Leaf(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$branch?.meant?.mention?.identifier, 'aria-current': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        this.$branch?.press(this.$file, this.mode);
    }

    override write(): ReactNode {
        return this.$file === undefined ? '' : fileNameOf(this.$file);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-leaf');
    }
}

export class $PageLeaf extends $Leaf {
    override get mode(): Given<$Annotation> { return pageMode; }
    override get on(): boolean { return false; }

    override write(): ReactNode {
        return '☐';
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.remove(this, 'pd-leaf');
        this.classes.add(this, 'pd-square');
    }
}

export class $Branch extends $Format implements Folder {
    $shut = false;
    get meant(): $Chapter | undefined {
        const identifier = this.parent?.annotations.expressed($Content)?.identifier;
        if (identifier === undefined || identifier === '') return undefined;
        return this.book?.text.find($Chapter).find(chapter => chapter.mention?.identifier === identifier);
    }
    get files(): $Append[] {
        return this.meant?.text.find($Listing)[0]?.files ?? [];
    }
    get open(): boolean {
        const chapter = this.meant;
        return chapter !== undefined && this.book?.bookmark === chapter;
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = editorOf(this)?.$openFile;
        return wanted !== undefined && files.includes(wanted) ? wanted : files[0];
    }

    $Branch(...chemicals: $Chemical[]) {
        this.$Format(...chemicals);
        const Leaf = $(leaf);
        const PageLeaf = $(pageLeaf);
        const Toggle = $(toggle);
        this.style = ({ className, children }: { className?: string; children?: ReactNode }) => {
            const files = this.files;
            if (this.meant === undefined)
                return (
                    <div className={className}>
                        {children}
                    </div>
                );
            if (files.length < 2)
                return (
                    <div className={className}>
                        <PageLeaf
                            branch={this}
                            file={files[0]}
                        />
                        {children}
                    </div>
                );
            return (
                <div className={\`\${className ?? ''} pd-folder\`}>
                    <Toggle folder={this} />
                    {children}
                    <span className="pd-files">
                        {files.map(file => (
                            <span
                                key={fileNameOf(file)}
                                className="pd-file"
                            >
                                <PageLeaf
                                    branch={this}
                                    file={file}
                                />
                                <Leaf
                                    branch={this}
                                    file={file}
                                />
                            </span>
                        ))}
                    </span>
                </div>
            );
        };
    }

    press(file: $Append | undefined, mode: Given<$Annotation>): void {
        const book = this.book;
        if (book === undefined) return;
        const editor = editorOf(this);
        if (editor !== undefined && file !== undefined) editor.$openFile = file;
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

export class $Turn extends $Word {
    $cover: $Chapter | undefined = undefined;

    $Turn(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$cover?.mention?.identifier, ...props });
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-turn');
    }
}

export class $PartNavigation extends $Paragraph {
    get covers(): $Chapter[] {
        return this.book?.text.find($Chapter).filter(chapter => chapter.annotations.expressed($PartCover) !== undefined) ?? [];
    }
    get at(): number {
        const name = this.chapter?.annotations.expressed($ContentTree)?.name ?? '';
        return name === '' ? -1 : this.covers.findIndex(cover => cover.annotations.expressed($Part)?.name === name);
    }

    override write(): ReactNode {
        const covers = this.covers;
        if (covers.length === 0) return null;
        const at = this.at;
        const Label = $(label);
        const Turn = $(turn);
        return (
            <>
                <Label>
                    parts
                </Label>
                <span className="pd-turns">
                    <Turn cover={at < 1 ? undefined : covers[at - 1]}>
                        ◁
                    </Turn>
                    <Turn cover={at < 0 ? undefined : covers[at + 1]}>
                        ▷
                    </Turn>
                </span>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-parts');
    }
}

export class $ContentTree extends $Format {
    specification = new ContentTreeSpecification();
    protected _layer?: ElementType;
    override style = selection.div\`
        & > .pd-parts, .pd-files, .pd-square, .pd-toggle { display: none; }
        .pd-book.pa-editing & { font: 400 13px/22px \${({ theme }) => theme.font}; color: color-mix(in srgb, \${({ theme }) => theme.ink} 78%, \${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty) { display: flex; align-items: center; justify-content: space-between; margin: 0 0 2px; }
        .pd-book.pa-editing & > .pd-parts .pd-label { font-size: 11px; font-weight: 600; letter-spacing: .04em; opacity: 1; color: color-mix(in srgb, \${({ theme }) => theme.ink} 55%, \${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turns { font-size: 11px; white-space: nowrap; letter-spacing: .3em; }
        .pd-book.pa-editing & > .pd-parts .pd-turn { color: color-mix(in srgb, \${({ theme }) => theme.ink} 25%, \${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href] { color: color-mix(in srgb, \${({ theme }) => theme.ink} 60%, \${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href]:hover { color: \${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section { margin: 0; }
        .pd-book.pa-editing & .pd-section .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph { display: block; margin: 0; padding: 0; font: inherit; color: color-mix(in srgb, \${({ theme }) => theme.ink} 78%, \${({ theme }) => theme.paper}); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section > :first-child { display: block; }
        .pd-book.pa-editing & .pd-toggle { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 22px; vertical-align: top; cursor: pointer; color: color-mix(in srgb, \${({ theme }) => theme.ink} 55%, \${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-toggle::before { content: ''; box-sizing: border-box; width: 6px; height: 6px; margin: 0 0 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-toggle[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-toggle:hover { color: \${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section > :not(:first-child) { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; margin: 0 0 0 -1.5rem; padding: 0 0 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; }
        .pd-book.pa-editing & .pd-section > :not(:first-child):has(.pd-paragraph.pa-open) { border-inline-start-color: \${({ theme }) => theme.link}; }
        .pd-book.pa-editing & .pd-section > :first-child:has(.pd-toggle[aria-expanded='false']) ~ * { display: none; }
        .pd-book.pa-editing & .pd-section.pa-open .pd-heading, .pd-book.pa-editing & .pd-section:not(:has(.pd-fold)) .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph.pa-open, .pd-book.pa-editing & .pd-leaf[aria-current='true'] { color: \${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-square { display: flex; align-items: center; justify-content: center; width: 16px; height: 22px; font-size: 0; color: color-mix(in srgb, \${({ theme }) => theme.ink} 45%, \${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & .pd-square::before { content: ''; box-sizing: border-box; width: 8px; height: 8px; border: 1px solid currentColor; }
        .pd-book.pa-editing & .pd-square:hover { color: \${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-folder > .pd-files { display: block; grid-column: 1 / -1; }
        .pd-book.pa-editing & .pd-folder > .pd-toggle[aria-expanded='false'] ~ .pd-files { display: none; }
        .pd-book.pa-editing & .pd-file { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; padding: 0 0 0 8px; }
        .pd-book.pa-editing & .pd-leaf { display: block; color: inherit; text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    \`;
    get parts(): $Section[] {
        return (this.chapter?.text.find($Section) ?? []).filter(section => section.text.find($Fold).length > 0);
    }
    get name(): string {
        const standing = this.chapter?.book?.bookmark?.annotations.expressed($Part)?.name ?? '';
        return standing === '' ? this.parts[0]?.text.find($Fold)[0]?.name ?? '' : standing;
    }
    get section(): $Section | undefined {
        return this.name === '' ? undefined : this.parts.find(section => section.text.find($Fold)[0]?.name === this.name);
    }
    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [head] = [...this.text];
        const Head = $(head);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                <Head />
                {children}
            </Style>
        );
    }

    protected override $Define(): void {
        super.$Define();
        const Head = $(partNavigation);
        this.text.add(this,
            <Head />
        );
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-content-tree');
        writing.containers.add(this, this.layer);
        const open = this.section;
        const opened = this.parts.find(section => [...section.classes].includes('pa-open'));
        if (opened === open) return;
        opened?.classes.revert(writing);
        open?.classes.add(writing, 'pa-open');
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }
}

export class ContentTreeSpecification extends AnnotationSpecification {
    @specify('a content tree is said of a table of contents')
    $saidOfATableOfContents(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($TableOfContents), 'a content tree is said of a table of contents, and this is not one');
    }
}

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
export const Leaf = $($Leaf);
export const PageLeaf = $($PageLeaf);
export const Branch = $($Branch);
export const Turn = $($Turn);
export const PartNavigation = $($PartNavigation);
export const ContentTree = $($ContentTree);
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
const leaf = Leaf;
const pageLeaf = PageLeaf;
const turn = Turn;
const partNavigation = PartNavigation;
`})]}),"chapter$2"),Re=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Form](/inexplicable-phenomena/public-reference-manual/#the-form)"}),t(o,{children:[e(r,{children:"1. What this chapter is for"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A chapter of a manual has a form, and until now it was only a habit. The chapter that held it was struck on 21 November 2026 to be specified again from nothing, and this is that specification."}),e(n,{children:`1.2 It is written as a refusal and not as advice, on my word of 6 December 2026: "we need to specify the reference manual more specifically, guess and check isn't working." A form that is only described is a form each writer guesses at and I correct; a form the binder holds is a form nobody has to remember.`}),e(n,{children:"1.3 The rules stand on the book and not on each chapter, because the book is the layout and because a rule said in every chapter is a rule its chapters can disagree about. Nothing is written in a chapter to opt in: standing in this manual is the opting in."}),t(n,{children:[`1.4 The class of a manual's book stands beside this chapter, in its code, and a manual registers it by exporting it from its own book file, as this one does, so a second manual extends it and does not write it again. It holds this form, and it holds what makes a manual special among the library's books, on my word of 7 December 2026: "Yes reference manuals are special. They get their own parts. Every other book is normal." It says the editor mode after the page mode the library says, so a manual opens in the editor, `,e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 4.4. At its bond it says the content tree of its table, where the table wears none, ",e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 5.1. And its start is its first chapter that is not a cover, a synopsis or a table of contents, here the cover of the first part, where a book's is its table, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"}),' 2.5, on my word the same day: "It should go to the wide screen first part!" Everything else a manual is, it is by being a book of the library, ',e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"}),", section 2."]})]})]}),t(o,{children:[e(r,{children:"2. The form, held by the binder"}),t(i,{children:[e(s,{}),t(n,{children:["2.1 Every chapter of a manual stands in a part. A chapter that wears none is refused, and the part it names must be one a section of the table is headed for, which ",e(a,{children:"[The Parts](/inexplicable-phenomena/public-reference-manual/#the-parts)"})," holds it to."]}),e(n,{children:'2.2 A manual numbers its sections from one, in order. The heading of the first section opens "1. ", the second "2. ", and a heading standing out of order is refused by its own number.'}),e(n,{children:'2.3 A manual numbers its clauses within their section. The first clause of section three opens "3.1 ", the next "3.2 ", counting across every paragraph of the section rather than within one, so a list broken by prose keeps counting.'}),e(n,{children:"2.4 A special chapter is exempt from the numbering. A cover, a synopsis, a table of contents and a part's cover are not written as specifications and hold no numbered sections, and the rule finds them by the word they wear rather than by a list of names."})]})]}),t(o,{children:[e(r,{children:"3. The form, followed by hand"}),t(i,{children:[e(s,{}),e(n,{children:"3.1 A clause states what the thing does. Where a ruling made it so, the clause carries whose words those were and on what day, in the clause and not in a comment beside the code."}),e(n,{children:"3.2 A clause cites rather than repeats. What another chapter states is named with a mention, so a change is made once."}),e(n,{children:"3.3 A paragraph that is not a clause stands only to introduce what follows it: a specimen, an example, or a list. Prose that states a rule belongs in a clause where it can be cited."}),t(n,{children:["3.4 The code a chapter governs stands beside it, named by an append and drawn by a listing. The code carries no comment the chapter could carry instead. The colours of a theme are the one exception, each carrying a comment on my word of 7 December 2026, ",e(a,{children:"[The Theme](/inexplicable-phenomena/public-reference-manual/#the-theme)"})," 1.9."]}),e(n,{children:"3.5 A name that is still a stand-in is marked PROXY where I will read it, so nothing settles by my not having objected."})]})]}),t(o,{children:[e(r,{children:"4. What is not held and why"}),t(i,{children:[e(s,{}),e(n,{children:"4.1 Section 3 is followed by hand because none of it can be checked by reading the writing: whether a clause states a rule or introduces a specimen is a judgement, and a checker that guessed at it would refuse good chapters."}),t(n,{children:["4.2 The register of a specification, which is to say the grammar and the worked examples that ",e(a,{children:"[The Chapter](/inexplicable-phenomena/public-reference-manual/#the-chapter)"})," is written in, is a form of its own and is that part's, not this one's. This chapter holds the shape a manual's chapter takes; that one holds what a specification says."]})]})]}),e(u,{identifier:"code",type:".tsx"}),e(h,{identifier:"code",type:".tsx",children:`import { $, $check } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Cover, $Heading, $Line, $Paragraph, $Part, $Section, $Synopsis, $TableOfContents, BookSpecification, html, specify } from '@dna-platform/public';
import { $TheLibrary } from './6-the-book~code.tsx';
import { $ContentTree, ContentTree as contentTree, EditorMode } from './12-the-reference-manual~code.tsx';

const chaptersOf = (book: $Book): $Chapter[] =>
    book.text.find($Chapter).filter(chapter => [...chapter.classes].includes('pd-canonical'));

const clausesOf = (section: $Section): $Line[] =>
    section.text.find($Paragraph).flatMap(paragraph => paragraph.text.find($Line));

const opening = (writing: $Heading | $Line): string => html.copy(writing.text).trim();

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

export class $TheManual extends $TheLibrary {
    override specification = new ManualSpecification();
    override get start(): $Chapter | undefined {
        return this.text.find($Chapter).find(chapter => !chapter.is($Cover) && !chapter.is($Synopsis) && !chapter.is($TableOfContents)) ?? super.start;
    }

    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <EditorMode />
        );
    }

    protected override $Bound(): void {
        const table = this.table;
        if (table !== undefined && table.annotations.expressed($ContentTree) === undefined) {
            const ContentTree = $(contentTree);
            table.annotations.add(this,
                <ContentTree />
            );
            table.annotations.define();
        }
        super.$Bound();
    }
}
`})]}),"chapter$1"),De=l(()=>t(c,{children:[e(b,{children:"The Tools"}),e(p,{children:"[The Books](/inexplicable-phenomena/public-reference-manual/#the-books)"}),t(i,{children:[`The kinds of book a subject keeps, and the idioms each follows. These stood in the first subject's own manual until my word of 21 November 2026: "Most of those things should be specified in the library manual because they are not specific to mathematics." They were right, every one of them named mathematics only as its first instance, and nothing in their idioms was mathematics', so they stand here by the first of the three shelves, `,e(a,{children:"[The Reference Manual](/inexplicable-phenomena/public-reference-manual/#the-reference-manual)"})," 2.1. What a subject makes different about a kind stays in that subject's manual, and the textbook is the standing case."]}),t(o,{children:[e(r,{children:"1. The kinds"}),t(i,{children:[e(s,{}),e(n,{children:"1.1 A subject keeps as many of these as its work asks for, and no subject is required to keep any: the notebook that takes the notes, the textbook that states the official results, the project that records the work, the library that holds the publications the work leans on, the design that holds the visual decisions, and the identity in which the subject speaks for itself."}),t(n,{children:["1.2 A kind is a shape, never a privilege: a book of a kind wears the same four faces as every other book and is reached the same way, ",e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 1.1."]}),e(n,{children:"1.3 The idioms below hold for every subject's book of that kind. A subject's manual adds only what its own subject makes different, and says so in a chapter of its own."}),e(n,{children:"1.4 Two idioms hold across all six and are not repeated under each: every chapter gets its row on the table of contents and its clause in the synopsis, written in the same act as the chapter; and a resource stands beside its chapter, named for it with a tilde, appended to it and drawing nothing of itself."})]})]}),t(o,{children:[e(r,{children:"2. The notebook"}),e(i,{children:"The notebook takes the notes. Nothing in it is official: it is where rulings, analogies and specifications live while the textbook is not ready to state them."}),t(i,{children:[e(s,{}),e(n,{children:"2.1 A chapter names its part with the part annotation and opens with one provenance paragraph: where the note came from and on whose word it stands."}),e(n,{children:"2.2 Only I am quoted. Everyone else, a paper, a session, a teammate, is paraphrased, with the source named."}),e(n,{children:"2.3 Titles are short names, and no heading on the page repeats a title or another heading."}),e(n,{children:"2.4 One idiom is enforced by code: every quoted span of four or more words must stand in a conversation's message or a sprint record, and a checker proves it, failing the loop until every span is found. That checker speaks no subject's language and is owed its place in this manual beside this chapter."})]})]}),t(o,{children:[e(r,{children:"3. The project"}),e(i,{children:"The project is the record of the work: what each sprint accomplished and what it leaves."}),t(i,{children:[e(s,{}),e(n,{children:"3.1 One entry per sprint, written at the close, in the form of the entries before it."}),e(n,{children:"3.2 An entry names what was built, refers into the notebook and the library where the work landed, and says what the sprint leaves."}),e(n,{children:"3.3 The sprint's full record lives in the branch library, not here; this book is the subject's own account of it."})]})]}),t(o,{children:[e(r,{children:"4. The library of publications"}),e(i,{children:"A subject's library holds the publications its work leans on."}),t(i,{children:[e(s,{}),e(n,{children:"4.1 A publication is a chapter, keyed by author and year in the form of Gödel 1931, and the table lists the rows alphabetically by key."}),t(n,{children:["4.2 A free text is held beside its chapter with its file and a plate of the first page, ",e(a,{children:"[The Paper](/inexplicable-phenomena/public-reference-manual/#the-paper)"}),"; a copyrighted one is cited by address."]}),e(n,{children:"4.3 The chapter carries the citation and the notes; the citing books refer in by the key, and the chapter's writeup refers back to them."}),e(n,{children:"4.4 Enforced by code: the prover in the branch library opens every row in a real browser, follows the plate to the held file or the address, and fails on a landing that does not answer. The keys and the rows are held by hand."})]})]}),t(o,{children:[e(r,{children:"5. The design"}),e(i,{children:"A design book holds visual decisions as sketches. The library keeps its own, and a subject keeps one for what its own pages need."}),t(i,{children:[e(s,{}),e(n,{children:"5.1 A sketch is an HTML page beside its chapter, its forms lettered, each photographed at a desk's width and a phone's."}),e(n,{children:"5.2 A sketch is drawn in the pages' own palette and never with the print's class names; the decided form is cited by its number when it is built."}),e(n,{children:"5.3 A built design refers to the chapters that exemplify it, and the photographs stand beside the chapter as its record."})]})]}),t(o,{children:[e(r,{children:"6. The identity"}),e(i,{children:"The identity is the book in which a subject speaks for itself, a blog the subject writes in its own voice, about its own formalization and about what has become possible in it, on my word of 21 November 2026."}),t(i,{children:[e(s,{}),e(n,{children:'6.1 A post is a blog post, and is built as one. On my word of 21 November 2026, when it was put to me as a question of styling: "But literally it will be on the web, with a link, writing my thoughts about a topic. It is MORE real as a blog post than anything else." A book here is a metaphor and a conversation is a transcript; a post is the thing itself, published at an address and read by whoever follows the link.'}),t(n,{children:["6.2 It is said of its chapter, as every special chapter is said of one, ",e(a,{children:"[The Book](/inexplicable-phenomena/public-reference-manual/#the-book)"})," 1.4, and the code beside this chapter says it. Two things follow from being a post. It is not counted, because a book numbers its chapters so a reader knows where they are in it and a reader arriving from a link is not anywhere in anything. And it carries the day it was published, drawn under the title in a time the machine can read, which is what a post has and a chapter does not."]}),t(n,{children:["6.3 A post is titled by what it is about and carries a subtitle saying what it is a reflection on, ",e(a,{children:"[The Faces](/inexplicable-phenomena/public-reference-manual/#the-faces)"})," 1.4."]}),e(n,{children:"6.4 A post is drafted in a markdown document appended beside its chapter, which is where the writing is done; the document is the draft and the chapter is the post. The document draws nothing of itself, 1.4 above, and is kept because a draft is a record."}),e(n,{children:"6.5 The draft is integrated into the chapter's own writing by hand, paragraphs, sections, mentions and annotations in the library's own words, and never rendered in place. A document rendered verbatim was the library's practice until my word of 21 November 2026 struck the whole apparatus that did it; what replaces it is a person reading a draft and writing the page. What the draft marks as an annotation becomes one of the package's own sorts, chosen by what the note does: a thought holds what its writing prompted, a question holds what its writing leaves open."}),e(n,{children:"6.6 A sentence I have braced in a draft is mine to write, and stands on the page as a question naming what it waits on, never as words put in my mouth."}),e(n,{children:"6.7 A draft that is rewritten keeps its versions beside the chapter, each appended under its own name, as the conversations of my own library keep theirs."}),e(n,{children:`6.8 The voice is the subject's, in the first person, and the posts carry the insights of whoever writes them. The switch of perspective between the subject's voice and the author's is not built, and stands open on my word of 21 November 2026: "It was always meant to be a blog, but one that mathematics itself writes in its voice. We can add that switch of perspective in later."`})]})]}),e(u,{}),e(h,{identifier:"code",type:".tsx",children:`import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const written = (at: string): string => {
    const [year, month, day] = at.split('-');
    const name = months[Number(month) - 1];
    return name === undefined || day === undefined ? at : \`\${Number(day)} \${name} \${year}\`;
};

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
`})]}),"chapter"),We=A(R),He=l(()=>t(We,{children:[ue(),pe(),ge(),we(),ke(),$e(),ve(),xe(),Te(),Ae(),Ne(),Ce(),Se(),Pe(),Le(),Re(),De()]}),"book");export{He as book};

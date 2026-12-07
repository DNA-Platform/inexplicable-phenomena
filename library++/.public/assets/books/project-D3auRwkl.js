var d=Object.defineProperty;var t=(c,l)=>d(c,"name",{value:l,configurable:!0});import{jsxs as n,jsx as e}from"react/jsx-runtime";import{$ as p}from"@dna-platform/chemistry";import{C as u,T as o,a as m,b as w,$ as b}from"./6-the-book~code-B3LRBha5.js";import{Chapter as h,Title as s,Author as y,Subject as f,Section as g,Heading as k,Paragraph as a,Content as i,Parenthetical as v,Word as r,Means as T,Append as x}from"@dna-platform/public";import{c as I}from"./.synopsis-JuR5wuJr.js";import"styled-components";const S=t(()=>n(h,{children:[e(u,{}),n(s,{children:["[The .Public Project](/inexplicable-phenomena/public-project/)",e(o,{children:"The"}),e(o,{children:".Public"}),e(o,{children:"Project"})]}),e(y,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(f,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e(m,{children:"The sprints of the library, one chapter each."})]}),"chapter$2"),C=t(()=>n(h,{children:[e(w,{}),e(s,{children:"[Table of Contents](/inexplicable-phenomena/public-project/#table-of-contents)"}),n(g,{children:[e(k,{children:"Contents"}),e(a,{children:e(i,{children:"[The Specification](/inexplicable-phenomena/public-project/#sprint-134)"})}),n(a,{children:[e(v,{}),e(r,{children:e(i,{children:"[Public Project](/inexplicable-phenomena/public-project/)"})}),e(r,{children:e(i,{children:"[Synopsis](/inexplicable-phenomena/public-project/#synopsis)"})}),e(r,{children:e(i,{children:"[Table of Contents](/inexplicable-phenomena/public-project/#table-of-contents)"})})]})]})]}),"chapter$1"),A=t(()=>n(h,{children:[e(s,{children:"[The Specification](/inexplicable-phenomena/public-project/#sprint-134)"}),n(a,{children:["The sprint that says what this library is made of. What a chapter is and how one is written; what a cover is; which words of ",e(T,{children:"[The .Public Reference Manual](/inexplicable-phenomena/public-reference-manual/)"})," draw each of them; and how every link in the library resolves. Said once, plainly, rather than derived again each time a book is written."]}),e(a,{children:"It is said twice over, because a thing said in one form only is a thing nobody can check. Every writing here draws two ways: the book, which is what you are reading, and the data, which is the same writing shown as the marks that make it. The second is what the specification is written against, and the first is what it is restyled into."}),e(a,{children:"The full record is kept in the branch library beside the code, and this chapter is the account of it. The document beside this chapter, draft.md, is where the sprint asks me what each feature is and I answer in my own words; it is integrated into the specification by hand and drawn nowhere."}),e(x,{identifier:"draft",type:".md",children:`# The Data View, feature by feature

Each item says what I would build and leaves you a line. Write on the \`Doug:\` line in your own words; I integrate it into the specification and into the code. Where I have no proposal I say so rather than guessing.

Your example, which the whole document is written against:

\`\`\`
We have some content in a chapter and we [[invent something like this]][0]

### Annotations
- [0]: Type: Comment
  - {structure of a comment}
\`\`\`

---

## 1. Where the numbers restart

A mark is \`[0]\`, \`[1]\`, and the Annotations block closes a section. So the numbers could run per section, per chapter, or per book.

**I would do:** per section, since that is where the block stands, and a reader never carries a number past the block that defines it.

**Doug:**

## 2. What a mark hangs on

Your example hangs \`[0]\` on a mention. An annotation can be said of any writing: a paragraph, a title, a whole section, a chapter.

**I would do:** the mark stands at the end of whatever carries the annotation, so a paragraph's mark is after its last word and a section's is after its heading.

**Doug:**

## 3. What the structure of an annotation shows

Your example says \`Type: Comment\` and then \`{structure of a comment}\`. A comment holds text. A reference holds a target. A part holds a name.

**I would do:** the type, then one line per thing that type holds, named by what it is. So a Comment shows its text, a Reference shows its target and the address it resolves to, a Part shows its name.

**Doug:**

## 4. What else gets a number

**Settled on your word, "let's make the metadata view more comprehensive": everything.** Every annotation, every reference's target, every resource's file, every format, the part a chapter is in. A dense chapter gets a long block and that is the feature, because a view that shows most of the model proves nothing about the model.

Left here only so you can say where it should stop, if anywhere.

**Doug:**

## 4a. The first thing the test caught, which you should know about

Your tree rows, \`0 - The First Chapter\`, looked like formatting. **They are not: a chapter's number does not exist in the model.** It is \`counter-increment: chapter\` in the theme, so the book view counts in CSS and the data view has nothing to print.

**I would do:** the chapter holds its index, the theme reads it instead of counting, and both views say the same number. This is a change to how every chapter is drawn, so it is yours.

**Doug:**

## 5. The header's field names

A cover says Title, Author, Subject, About, Tagline. Your own header says Title, Subtitle, Book, Author, Type, Subtype, Index. These have to become one vocabulary.

**I have no proposal.** This is the one I most need from you, because every book will wear it. Write the list you want, in the order you want it read.

**Doug:**

## 6. What a chapter shows at its own head

Below the cover, each chapter opens the data view with something. Your header has Type, Subtype and Index, which a chapter of this library does not say today.

**I would do:** the title, the part it is in, its index, and what it is (a cover, a table, a post, an ordinary chapter).

**Doug:**

## 7. Links

You said mostly rendered links, coloured like a markdown link, clickable.

**I would do:** the brackets stay visible and dimmed, the name inside them in the link colour, the whole thing clickable. So you can see it is a mention and still follow it.

**Doug:**

## 8. Code beside a chapter

A chapter can append a file. The book view draws a listing with a bar.

**I would do:** the data view names the file and does not draw it, since the file is already reachable. One line: \`![[ code.tsx ]]\`.

**Doug:**

## 9. Figures, pictures and typeset mathematics

The book view draws them. The data view could draw them, name them, or both.

**I would do:** name them and draw nothing, the way your Eirian document shows \`[svg]\` and then the markup.

**Doug:**

## 10. The theme

You said you want it to look like that VS Code theme pretty exactly. The library already owns one dark palette, the code listing's: pale ink on deep teal, keywords sky, strings amber, names mint, comments dimmed.

**I would do:** sample the real colours off the theme in your screenshot rather than approximate them, and use those. If you tell me which VS Code theme it is I will take the published values; otherwise I will read them off the picture.

**Doug:**

## 11. The switch

Reserved. You said you are writing this one separately.

**Doug:**
`})]}),"chapter"),D=p(b),B=t(()=>n(D,{children:[S(),I(),C(),A()]}),"book");export{B as book};

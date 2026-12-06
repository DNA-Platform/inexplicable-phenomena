# The Data View, feature by feature

Each item says what I would build and leaves you a line. Write on the `Doug:` line in your own words; I integrate it into the specification and into the code. Where I have no proposal I say so rather than guessing.

Your example, which the whole document is written against:

```
We have some content in a chapter and we [[invent something like this]][0]

### Annotations
- [0]: Type: Comment
  - {structure of a comment}
```

---

## 1. Where the numbers restart

A mark is `[0]`, `[1]`, and the Annotations block closes a section. So the numbers could run per section, per chapter, or per book.

**I would do:** per section, since that is where the block stands, and a reader never carries a number past the block that defines it.

**Doug:**

## 2. What a mark hangs on

Your example hangs `[0]` on a mention. An annotation can be said of any writing: a paragraph, a title, a whole section, a chapter.

**I would do:** the mark stands at the end of whatever carries the annotation, so a paragraph's mark is after its last word and a section's is after its heading.

**Doug:**

## 3. What the structure of an annotation shows

Your example says `Type: Comment` and then `{structure of a comment}`. A comment holds text. A reference holds a target. A part holds a name.

**I would do:** the type, then one line per thing that type holds, named by what it is. So a Comment shows its text, a Reference shows its target and the address it resolves to, a Part shows its name.

**Doug:**

## 4. What else gets a number

**Settled on your word, "let's make the metadata view more comprehensive": everything.** Every annotation, every reference's target, every resource's file, every format, the part a chapter is in. A dense chapter gets a long block and that is the feature, because a view that shows most of the model proves nothing about the model.

Left here only so you can say where it should stop, if anywhere.

**Doug:**

## 4a. The first thing the test caught, which you should know about

Your tree rows, `0 - The First Chapter`, looked like formatting. **They are not: a chapter's number does not exist in the model.** It is `counter-increment: chapter` in the theme, so the book view counts in CSS and the data view has nothing to print.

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

**I would do:** the data view names the file and does not draw it, since the file is already reachable. One line: `![[ code.tsx ]]`.

**Doug:**

## 9. Figures, pictures and typeset mathematics

The book view draws them. The data view could draw them, name them, or both.

**I would do:** name them and draw nothing, the way your Eirian document shows `[svg]` and then the markup.

**Doug:**

## 10. The theme

You said you want it to look like that VS Code theme pretty exactly. The library already owns one dark palette, the code listing's: pale ink on deep teal, keywords sky, strings amber, names mint, comments dimmed.

**I would do:** sample the real colours off the theme in your screenshot rather than approximate them, and use those. If you tell me which VS Code theme it is I will take the published values; otherwise I will read them off the picture.

**Doug:**

## 11. The switch

Reserved. You said you are writing this one separately.

**Doug:**

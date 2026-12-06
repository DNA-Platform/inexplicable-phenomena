import { Append, Chapter, Means, Paragraph, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Specification ]]( Sprint 134 )</Title>
        <Paragraph>
            The sprint that says what this library is made of. What a chapter is and how one is written; what a
            cover is; which words of <Means>$[[ The .Public Reference Manual ]]( Public Reference Manual )</Means>
            draw each of them; and how every link in the library resolves. Said once, plainly, rather than derived
            again each time a book is written.
        </Paragraph>
        <Paragraph>
            It is said twice over, because a thing said in one form only is a thing nobody can check. Every
            writing here draws two ways: the book, which is what you are reading, and the data, which is the same
            writing shown as the marks that make it. The second is what the specification is written against, and
            the first is what it is restyled into.
        </Paragraph>
        <Paragraph>
            The full record is kept in the branch library beside the code, and this chapter is the account of it.
            The document beside this chapter, draft.md, is where the sprint asks me what each feature is and I
            answer in my own words; it is integrated into the specification by hand and drawn nowhere.
        </Paragraph>
        <Append
            identifier="draft"
            type=".md"
        >
            ![[ draft.md ]]
        </Append>
    </Chapter>
);

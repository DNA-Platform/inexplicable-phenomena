import { Append, Chapter, Paragraph, Part, Title } from '@dna-platform/public';
import { PartCover } from './4-the-parts~code.tsx';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Tools</Part>
        <Title>[[ The Tools ]]</Title>
        <Paragraph>
            The words this library draws its books with, each documented beside the code that makes it: the class every book extends, the theme, the running head, the faces of the three special chapters, the paper a page is printed on, the editor, and the kinds of book a subject keeps.
        </Paragraph>
        <Paragraph>
            Where the first part says what a book is, this one says what builds one. A chapter here is read beside its file, which is why the manual opens in the editor and why every chapter of this part keeps its code where a reader can see it.
        </Paragraph>
        <Paragraph>
            Beside these words stands an example of the form a chapter of this part takes: numbered clauses, a file named and listed, and a citation rather than a repetition.
        </Paragraph>
        <Listing />
        <Append
            identifier="example"
            type=".md"
        >
            ![[ example.md ]]
        </Append>
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);

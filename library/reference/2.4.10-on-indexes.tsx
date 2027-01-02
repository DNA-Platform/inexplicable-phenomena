import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Indexes ]]
            <Subtitle>The Files and Classes of Each Chapter</Subtitle>
        </Title>
        <Paragraph>
            An Index is a type on a paragraph of a <Means>$[[ Table of Contents ]]( ./On Contents )</Means>. The paragraph follows the entry of a chapter and has one word for each file beside that chapter and one for each class that the chapter defines, and each word is a link to the chapter. No page shows the paragraph, and any <Means>$[[ Book ]]( ./On Books )</Means> can have one.
        </Paragraph>
        <Paragraph>
            A Book gives the index read from its Table of Contents: each name with the <Means>$[[ Chapter ]]( ./On Chapters )</Means> it belongs to. A Chapter reaches that index through its Book, so any chapter of a book can find the chapter a name belongs to without reading the others.
        </Paragraph>
        <Paragraph>
            A program beside this chapter reads the Tables of Contents of every book from a terminal, with no browser and no bind. Its argument is a path of names, as a file system has: a book, a part, a chapter, a file, a class, a member. The last name alone is enough when it occurs once in the library. The program turns every link of a Table of Contents into the path of a real file.
        </Paragraph>
        <Paragraph>
            It prints what stands at that path: the contents of a book, the files and the classes of a chapter, the members of a class with their lines and the classes it extends, or the code of one member. A word at the end of the path chooses another view: the source of a place, its documentation, its uses, the resources or the tests of a chapter, the references of a chapter in both directions, or every line of the library that has given words.
        </Paragraph>
        <Listing />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="contents"
            type=".mjs"
        >
            ![[ contents.mjs ]]
        </Append>
        <Append
            identifier="contents-check"
            type=".ts"
        >
            ![[ contents-check.ts ]]
        </Append>
        <Append
            identifier="declarations"
            type=".mjs"
        >
            ![[ declarations.mjs ]]
        </Append>
        <Append
            identifier="lookup"
            type=".mjs"
        >
            ![[ lookup.mjs ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
    </Chapter>
);

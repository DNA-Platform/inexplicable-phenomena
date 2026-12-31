import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Abstraction, Diagram } from './2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Abstractions ]]
            <Subtitle>Diagrams Made of Text Characters</Subtitle>
        </Title>
        <Abstraction
            identifier="example"
            type=".txt"
        />
        <Paragraph>
            An Abstraction is a diagram made of text characters, light on a dark background, from a file beside the chapter that it illustrates. Any book can have one. A file contains one or more abstractions, each under its name in brackets, and the Illustrator shows them in one column, each with its own border. A Diagram is the figure that renders one abstraction in the passage that discusses it, with a number and a caption, and the Illustrator shows the same number and caption below the abstraction. Clicking an abstraction in the Illustrator, its name, or a name in its first line scrolls the Page to its figure, so the Illustrator works as a list of the illustrations of the chapter. Clicking a figure scrolls the Illustrator to its abstraction. A <Means>$[[ Code Abstraction ]]( ./On Code Abstractions )</Means> is an Abstraction of the code of a design book.
        </Paragraph>
        <Diagram
            identifier="example"
            type=".txt"
            name="The Three Regions"
        >
            The three regions of a book, as an abstraction
        </Diagram>
        <Paragraph>
            An abstraction is in the file of the chapter that discusses its subject, under the name of that subject, and that chapter renders it as a figure. The library tests beside this chapter check that every file of abstractions in the library has a chapter beside it and a figure for each of its names.
        </Paragraph>
        <Paragraph>
            A Subject below the library draws its own kind of diagram by subclassing Abstraction. A subclass gives its own glossary, so that the names in its figures mean something; says which types of file it reads; and says what a name in a diagram adds to its element, which is how a reader follows a name to the thing it names. It inherits the bar of the file, the plates in the Illustrator, the light on a name under the pointer and the note on a name. A subclass that changes nothing draws the characters of its file and gives their names no meaning and nothing to follow.
        </Paragraph>
        <Paragraph>
            An Abstraction holds the file, and a Diagram shows one abstraction of that file in the passage that discusses it. The <Means>$[[ Object Model ]]( ./On Object Models )</Means> has the same pair: it holds the classes of a book, and its Hierarchy is the figure in the page. A Subject that illustrates anything else follows that pair rather than inventing a third arrangement.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Listing identifier="library-tests" />
        <Listing identifier="browser-tests" />
        <Append
            identifier="example"
            type=".txt"
        >
            ![[ example.txt ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="library-tests"
            type=".ts"
        >
            ![[ library-tests.ts ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);

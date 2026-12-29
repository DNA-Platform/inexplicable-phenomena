import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Abstraction, Drawing } from './2.3.3-on-abstractions~code.tsx';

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
            An Abstraction is a diagram made of text characters, light on a dark background, from a file beside the chapter that it illustrates. Any book can have one. A file contains one or more abstractions, each under its name in brackets, and the Illustrator shows them in one column, each with its own border. A Drawing is the figure that renders one abstraction in the passage that discusses it, with a number and a caption, and the Illustrator shows the same number and caption below the abstraction. Clicking an abstraction in the Illustrator, its name, or a name in its first line scrolls the Page to its figure, so the Illustrator works as a list of the illustrations of the chapter. Clicking a figure scrolls the Illustrator to its abstraction. A <Means>$[[ Code Abstraction ]]( ./On Code Abstractions )</Means> is an Abstraction of the code of a design book.
        </Paragraph>
        <Drawing
            identifier="example"
            type=".txt"
            name="The Three Regions"
        >
            The three regions of a book, as an abstraction
        </Drawing>
        <Paragraph>
            An abstraction is in the file of the chapter that discusses its subject, under the name of that subject, and that chapter renders it as a figure. The library tests beside this chapter check that every file of abstractions in the library has a chapter beside it and a figure for each of its names.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Listing identifier="library-tests" />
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
    </Chapter>
);

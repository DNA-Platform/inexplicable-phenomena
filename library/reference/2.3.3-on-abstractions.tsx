import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Abstraction, Drawing } from './2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Abstractions ]]
            <Subtitle>Illustrations Set in Characters</Subtitle>
        </Title>
        <Abstraction
            identifier="example"
            type=".txt"
        />
        <Paragraph>
            An Abstraction is an illustration set in characters, light on dark, from a file beside the chapter it illustrates, and any book may have one. A file has one abstraction or several, each under its name in brackets, and they go down the Illustrator one under another, each in a border of its own. A Drawing is the figure that renders one of them in the passage that discusses it, numbered and captioned, and the same number and caption are at its foot in the Illustrator. A press on one there, on its name or on a name in its first line scrolls the Page to its figure, so the Illustrator shows the chapter's illustrated contents, and a press on a figure brings its abstraction up. A <Means>$[[ Code Abstraction ]]( ./On Code Abstractions )</Means> is an Abstraction of a design book's code.
        </Paragraph>
        <Drawing
            identifier="example"
            type=".txt"
            name="The Three Regions"
        >
            The three regions of a book, set in characters
        </Drawing>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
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
    </Chapter>
);

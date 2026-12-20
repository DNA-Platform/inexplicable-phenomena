import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Abstraction, Drawing } from './2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Abstractions ]]
            <Subtitle>Illustrations Drawn in Characters</Subtitle>
        </Title>
        <Abstraction
            identifier="example"
            type=".txt"
        />
        <Paragraph>
            An Abstraction is an illustration drawn in characters, light on dark, from a file beside the chapter it illustrates, and any book may have one. A file holds one drawing or several, each under its name in brackets, and they go down the Illustrator one under another, each on a plate of its own. A Drawing is the figure that stands one of them in the passage that discusses it, numbered and captioned, and the same number and caption stand at the foot of its plate. A press on a plate, on its name or on a name in its first line takes the Page to that figure, so the plates are the chapter's illustrated contents, and a press on a figure brings its plate up. A <Means>$[[ Code Abstraction ]]( ./On Code Abstractions )</Means> is the kind a design book keeps of its code.
        </Paragraph>
        <Drawing
            identifier="example"
            type=".txt"
            name="The Three Regions"
        >
            The three regions of a book, drawn in characters
        </Drawing>
        <Listing identifier="code" />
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
    </Chapter>
);

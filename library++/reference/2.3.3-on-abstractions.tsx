import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Abstraction } from './2.3.3-on-abstractions~code.tsx';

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
            An Abstraction is an illustration drawn in characters, light on dark, from a file beside the chapter it illustrates, and any book may have one. A file holds one drawing or several, each under a line naming it in brackets and the section it illustrates, and they go down the Illustrator one under another, each a plate of its own. A press on a drawing takes the Page to its section, and a press on a name in its menu goes to that drawing. A <Means>$[[ Code Abstraction ]]( ./On Code Abstractions )</Means> is the kind a design book keeps of its code.
        </Paragraph>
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

import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Content Catalogues ]]
            <Subtitle>Which Show Where You Are</Subtitle>
        </Title>
        <Code
            identifier="part"
            type=".tsx"
        />
        <Paragraph>
            A Content Catalogue is a cross between a file tree and a <Means>$[[ Table of Contents ]]( ./On Contents )</Means>. Each <Means>$[[ Part ]]( ./On Parts )</Means> of it is written in the Table of Contents as a section headed by a Fold, as above, and each <Means>$[[ Chapter ]]( ./On Chapters )</Means> as an entry under it.
        </Paragraph>
        <Paragraph>
            Everything in it is collapsed but the Part the reader is in. A press on a Part, or on anything in it, opens that level and closes the other Parts. An arrow opens and closes its own level and nothing else, so a reader can move around freely. A Chapter with several files shows them while it is open.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="browser-tests" />
        <Append
            identifier="part"
            type=".tsx"
        >
            ![[ part.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);

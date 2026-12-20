import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Themes ]]
            <Subtitle>Which Give Every Book Its Look</Subtitle>
        </Title>
        <Code
            identifier="narrower"
            type=".tsx"
        />
        <Paragraph>
            A Theme is how every <Means>$[[ Book ]]( ./On Books )</Means> in the <Means>$[[ Library ]]( ./On Libraries )</Means> looks: one typeface, pencil-grey ink on white paper, and dark code. A Book that needs a look of its own <Mention>[[[ has a Theme of its own ]]]</Mention>, which changes only what differs, as above, and it is registered for the Book as <Means>$[[ On $Chemistry ]]( ./On Chemistry )</Means> shows.
        </Paragraph>
        <Paragraph>
            Every color in the Theme carries a line saying where it came from.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="narrower"
            type=".tsx"
        >
            ![[ narrower.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

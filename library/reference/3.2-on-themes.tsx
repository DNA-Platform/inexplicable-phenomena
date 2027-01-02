import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Themes ]]
            <Subtitle>The Look of Every Book</Subtitle>
        </Title>
        <Code
            identifier="narrower"
            type=".tsx"
        />
        <Paragraph>
            A Theme defines the look of every <Means>$[[ Book ]]( ./On Books )</Means> in the <Means>$[[ Library ]]( ./On Libraries )</Means>: one typeface, pencil-grey text on a white background, and code on a dark background. A Book that needs a different look <Mention>[[[ has a Theme of its own ]]]</Mention>, which changes only the values that differ, as shown above, and a registration applies it to the Book, as <Means>$[[ On $Chemistry ]]( ./On Chemistry )</Means> shows. The typefaces are files of the site, so a page asks no other server for anything.
        </Paragraph>
        <Paragraph>
            Every color in the Theme has a line that states its source.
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
        <Append
            identifier="latin"
            type=".woff2"
        >
            ![[ latin.woff2 ]]
        </Append>
        <Append
            identifier="regular"
            type=".woff2"
        >
            ![[ regular.woff2 ]]
        </Append>
        <Append
            identifier="bold"
            type=".woff2"
        >
            ![[ bold.woff2 ]]
        </Append>
        <Append
            identifier="italic"
            type=".woff2"
        >
            ![[ italic.woff2 ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);

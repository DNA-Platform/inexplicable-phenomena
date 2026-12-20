import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Running Heads ]]
            <Subtitle>Which Follow the Reader</Subtitle>
        </Title>
        <Code
            identifier="head"
            type=".tsx"
        />
        <Paragraph>
            A Running Head is the name of the <Means>$[[ Book ]]( ./On Books )</Means> at the top of every <Means>$[[ Chapter ]]( ./On Chapters )</Means>, with a square on either side. The name goes to where the Book starts, and the square after it goes to the <Means>$[[ Cover ]]( ./On Covers )</Means>. In a Book that reads in an <Means>$[[ Editor ]]( ./On Editors )</Means>, the square before the name turns book view on and off, and holds a second square while it is on.
        </Paragraph>
        <Paragraph>
            <Mention>[[[ A Book draws its Running Head itself ]]]</Mention>, as above, so a Chapter never writes one.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="head"
            type=".tsx"
        >
            ![[ head.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

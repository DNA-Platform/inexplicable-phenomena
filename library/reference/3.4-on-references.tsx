import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Cited, Glossed, Marked, Quiet, Silent } from './3.4-on-references~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On References ]]
            <Subtitle>As Salient as They Are Useful</Subtitle>
        </Title>
        <Paragraph>
            A reference links its text to the place that defines it, and the binder checks that every reference resolves to a place that exists, so a library can have as many references as it needs. Many visible references clutter a page, so a reference is as salient as it is useful. A reference has one color and one of five degrees of salience.
        </Paragraph>
        <Paragraph>
            A Silent reference has no visible sign. It is for self-references that are included for completeness and for easter eggs. A Quiet reference changes only the pointer. It is for technical or less useful references, and for a page that has many references. A Glossed reference shows an underline while the pointer is on it, and the underline fades after a delay, so exploring a page with the pointer reveals its references. A setting controls the delay. A Marked reference is one shade darker than the text: the pencil grey without the Tiffany Blue that the text color mixes in. It shows an underline under the pointer, as a Glossed reference does. A Cited reference has that grey and a permanent underline, and it is the most salient degree.
        </Paragraph>
        <Paragraph>
            A Means in a paragraph is Glossed unless another degree is set, and the references in a table, a running head or a figure are Quiet. In order, the five degrees look like this: <Means><Silent />$[[ silent ]]( ./On References )</Means>, <Means><Quiet />$[[ quiet ]]( ./On Interactives )</Means>, <Means><Glossed />$[[ glossed ]]( ./On Public )</Means>, <Means><Marked />$[[ marked ]]( ./On Themes )</Means> and <Means><Cited />$[[ cited ]]( ./On Books )</Means>. Choosing how to express a reference is an art.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);

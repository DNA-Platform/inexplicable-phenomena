import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Cited, Glossed, Marked, Quiet, Silent } from './3.5-on-references~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On References ]]
            <Subtitle>As Salient as They Are Useful</Subtitle>
        </Title>
        <Paragraph>
            A reference links its words to what they mean, and the binder checks that every one leads to a place that exists, so a library can have as many as it needs. What it cannot afford is clutter. So a reference is as salient as it is useful, in one colour and five degrees.
        </Paragraph>
        <Paragraph>
            A Silent reference leaves no evidence at all, for self-referential moments kept for their pedantry and for easter eggs. A Quiet one changes the pointer and nothing else, for technical and less useful references, or for a page that carries many. A Glossed one shows its line under the pointer and lets it linger before it fades, so a reader who explores discovers what is there; how long it lingers is a knob of its own. A Marked one is set a shade darker, the pencil grey without the Tiffany blue the ink mixes in, and a Cited one is that grey with its line always, the strongest.
        </Paragraph>
        <Paragraph>
            A Means in running prose is Glossed unless it is marked otherwise, and the references of a table, a running head or a figure are Quiet. In order, the five read <Means><Silent />$[[ silent ]]( ./On References )</Means>, <Means><Quiet />$[[ quiet ]]( ./On Interactives )</Means>, <Means><Glossed />$[[ glossed ]]( ./On Public )</Means>, <Means><Marked />$[[ marked ]]( ./On Themes )</Means> and <Means><Cited />$[[ cited ]]( ./On Books )</Means>. Choosing how to express a reference is an art.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

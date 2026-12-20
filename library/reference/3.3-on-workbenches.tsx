import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Workbenches ]]
            <Subtitle>Which Serve the Library While It Is Written</Subtitle>
        </Title>
        <Code
            identifier="run"
            type=".sh"
        />
        <Paragraph>
            A Workbench serves the <Means>$[[ Library ]]( ./On Libraries )</Means> live while it is written, from the command above. A change to a Chapter shows as soon as it is saved. A file beside a Chapter shows once its Chapter is touched, and a new Chapter once the Library is bound again.
        </Paragraph>
        <Listing identifier="workbench" />
        <Append
            identifier="run"
            type=".sh"
        >
            ![[ run.sh ]]
        </Append>
        <Append
            identifier="workbench"
            type=".mjs"
        >
            ![[ workbench.mjs ]]
        </Append>
    </Chapter>
);

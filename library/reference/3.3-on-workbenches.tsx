import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Workbenches ]]
            <Subtitle>A Live Server for a Library in Development</Subtitle>
        </Title>
        <Code
            identifier="run"
            type=".sh"
        />
        <Paragraph>
            A Workbench serves the <Means>$[[ Library ]]( ./On Libraries )</Means> live during development, with the command above. A saved change to a Chapter appears immediately. A change to a file beside a Chapter appears after its Chapter is saved again, and a new Chapter appears after the Library is bound again.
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

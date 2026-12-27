import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Journeys ]]
            <Subtitle>Which Remember the Way Back</Subtitle>
        </Title>
        <Code
            identifier="walk"
            type=".tsx"
        />
        <Paragraph>
            A Journey is the path a reader takes through the <Means>$[[ Library ]]( ./On Libraries )</Means> in a day. It is <Mention>[[[ kept in the browser ]]]</Mention>, so it survives a refresh, and it starts again each morning.
        </Paragraph>
        <Paragraph>
            The left and right arrow keys walk it back and forward wherever no Illustrator is open, and a press anywhere outside the words always does, to the left of the middle to go back and to the right to go forward. At either end it comes around again.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="walk"
            type=".tsx"
        >
            ![[ walk.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

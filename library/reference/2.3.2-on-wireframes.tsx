import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Wireframe } from './2.3.2-on-wireframes~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Wireframes ]]
            <Subtitle>The Regions of a Screen, Pressed One at a Time</Subtitle>
        </Title>
        <Wireframe
            identifier="manual"
            type=".json"
        />
        <Paragraph>
            A Wireframe draws the regions of a screen in a frame, one frame per device, from a file beside its chapter. A press on a device redraws the frame for it, and the regions move to their places. A press on a region says what it holds; a region with a second place on a device moves there, and the regions it covers fade.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="manual"
            type=".json"
        >
            ![[ manual.json ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

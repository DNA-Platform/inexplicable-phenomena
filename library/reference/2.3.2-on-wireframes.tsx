import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Wireframe } from './2.3.2-on-wireframes~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Wireframes ]]
            <Subtitle>The Regions of a Screen on Each Device</Subtitle>
        </Title>
        <Wireframe
            identifier="manual"
            type=".json"
        />
        <Paragraph>
            A Wireframe shows the regions of a screen in a frame, one frame per device, from a file beside its chapter. It first shows the device that matches the current screen, if the file defines a screen for that device, and otherwise the first device. Clicking a device renders the frame for that device, and the regions move to their positions on it. A region with no position on a device is omitted. Clicking a region shows its caption, or its caption for the current device if it has one. A region with a second position on a device moves to that position, and the regions that it covers fade. All captions occupy the same space and only the current caption is visible, so the figure has the same size in every state and at every width.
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

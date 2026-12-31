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
            A Wireframe shows the regions of a screen in a frame, one frame per device, from a file beside its chapter. A Wireframe with a device in its markup shows the frame for that device, with the regions at their positions on it. A Wireframe with no device shows the device that matches the current screen, if the file defines a screen for that device, and otherwise the first device. A region with no position on a device is omitted. Clicking a region shows its caption, or its caption for the current device if it has one. A region with a second position on a device moves to that position, and the regions that it covers fade. All captions occupy the same space and only the current caption is visible, so the figure has the same size in every state and at every width.
        </Paragraph>
        <Paragraph>
            An author shows a layout by writing a plan beside the chapter: a file that holds a title, the devices the layout is drawn for, each with a caption and a ratio, and the regions, each with its box on every device and the parts inside it. A region whose name is the subject of another frame becomes a link to that frame, and the Wireframe finds that frame once, when the book is bound. An engineer who draws other shapes, or who fills a region differently, subclasses Wireframe and changes that alone.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Listing identifier="browser-tests" />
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
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);

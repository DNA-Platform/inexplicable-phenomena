import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ The Tests of This Book ]]
            <Subtitle>Promises Read in a Browser</Subtitle>
        </Title>
        <Paragraph>
            Each test opens the Books chapter in a browser of its own, reads it the way a reader would, and keeps its promises in numbers, a promise being a sentence about what a reader sees beside what was measured. The Navigator, the Interactives, the catalogue of annotations, the reading, the highlights, the devices, the widths and the sketches each have a test. Reader opens the page, plants the annotations a test needs and keeps the count. The five that read a chapter are kept by its design too, which the same tests open in place of the chapter, so neither can lose what the other has. Run runs every test, one at a time, since a test sharing the machine with another misses its timings, and names each promise broken. The workbench must be running, and the photographs a test takes are left in the computer's temporary folder.
        </Paragraph>
        <Listing />
        <Append
            identifier="run"
            type=".mjs"
        >
            ![[ run.mjs ]]
        </Append>
        <Append
            identifier="reader"
            type=".mjs"
        >
            ![[ reader.mjs ]]
        </Append>
        <Append
            identifier="navigator"
            type=".mjs"
        >
            ![[ navigator.mjs ]]
        </Append>
        <Append
            identifier="interactives"
            type=".mjs"
        >
            ![[ interactives.mjs ]]
        </Append>
        <Append
            identifier="catalogue"
            type=".mjs"
        >
            ![[ catalogue.mjs ]]
        </Append>
        <Append
            identifier="reading"
            type=".mjs"
        >
            ![[ reading.mjs ]]
        </Append>
        <Append
            identifier="highlights"
            type=".mjs"
        >
            ![[ highlights.mjs ]]
        </Append>
        <Append
            identifier="devices"
            type=".mjs"
        >
            ![[ devices.mjs ]]
        </Append>
        <Append
            identifier="widths"
            type=".mjs"
        >
            ![[ widths.mjs ]]
        </Append>
        <Append
            identifier="sketches"
            type=".mjs"
        >
            ![[ sketches.mjs ]]
        </Append>
    </Chapter>
);

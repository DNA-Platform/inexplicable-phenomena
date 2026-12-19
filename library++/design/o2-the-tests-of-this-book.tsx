import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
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
            A promise is a sentence about what a reader sees, and what was measured stands beside it. The promises that matter most are said in the chapters themselves, each beside the thing it protects, in a paragraph marked <Means>$[[ Parenthetical ]]( Public Reference Manual / On Public )</Means>, which is read and never drawn. Promises reads them out of the chapters and keeps them, and it fails on a promise nobody checks and on a check nobody promised, so neither can go stale without the other. One that begins with the name of a design's file is kept by eye, since a design is a place to try things and only a book is tested. The Navigator, the Interactives, the catalogue of annotations, the reading, the highlights, the devices and the widths each have a test of their own. Tests runs them all, Promises first and one at a time. The binder runs any file whose name ends in tests, serving the library to it, whenever the book has changed since its promises were last kept; run by hand, it reads the workbench. The photographs are left in the computer's temporary folder.
        </Paragraph>
        <Listing />
        <Append
            identifier="tests"
            type=".mjs"
        >
            ![[ tests.mjs ]]
        </Append>
        <Append
            identifier="reader"
            type=".mjs"
        >
            ![[ reader.mjs ]]
        </Append>
        <Append
            identifier="promises"
            type=".mjs"
        >
            ![[ promises.mjs ]]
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
    </Chapter>
);

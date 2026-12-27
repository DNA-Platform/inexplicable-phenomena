import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Designs</Part>
        <Title>
            [[ On Designs ]]
            <Subtitle>Where the Look of a Book Is Tried</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A Design is a <Means>$[[ Book ]]( ./On Books )</Means> of the designs of Books, its own first. A chapter of it is one design, and beside the chapter stand its versions. It reads and looks as a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> does, with its chapters in a <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means>, and stands beside the manual rather than beneath it, since a design needs no <Means>$[[ Parts ]]( ./On Parts )</Means>.
        </Paragraph>
        <Paragraph>
            A Book is a Design by the one line above, which names its class.
        </Paragraph>
        <Paragraph>
            A chapter of a Design is written as any <Means>$[[ Chapter ]]( ./On Chapters )</Means> is. It has a Viewer where a Reference Manual has a <Means>$[[ Listing ]]( ./On Listings )</Means>, and its versions are the files appended beside it. The first Design is <Means>$[[ .Public Design ]]( Public Design )</Means>, and its first designs are of this manual, in <Means>$[[ Manuals ]]( Public Design / Manuals )</Means>.
        </Paragraph>
        <Code
            identifier="chapter"
            type=".tsx"
        />
        <Paragraph>
            A design starts from the Book as it is. Its first version is a snapshot of the Book, each version after it changes one thing, and the Book is updated from the version that is chosen.
        </Paragraph>
        <Paragraph>
            The Viewer shows a design on a desktop, and beneath it on a tablet and a phone, each shown on its device from the design's own address, the device named in it. Any other design of the chapter stands on a screen of its own beneath the phone. A press on one opens that address in a browser tab of its own, and each device has a square for a note on the version.
        </Paragraph>
        <Paragraph>
            A Device is what a design is shown on, <Mention>[[[ one at a time ]]]</Mention>. It is an annotation on the Book, set when a reader chooses it, and it puts a class on the Book that the theme reads. Whatever a reader presses is a <Means>$[[ Switch ]]( ./On Switches )</Means>, and a Switch sets an annotation. So a Design that needs another device declares one and lists it.
        </Paragraph>
        <Code
            identifier="device"
            type=".tsx"
        />
        <Paragraph>
            In the code, Design is the Book. Design Alone is what a reader has pressed, an annotation as a Device is. The Viewer is a Listing that shows a design where a Listing shows code: its previews when it stands in the Illustrator, and one device when the Illustrator stands alone. The Design Theme is the manual's <Means>$[[ Theme ]]( ./On Themes )</Means> with the Viewer's rules added, and it is the Theme of a Design by a registration, as <Means>$[[ On $Chemistry ]]( ./On Chemistry )</Means> shows.
        </Paragraph>
        <Paragraph>
            A design begins as a snapshot. A utility beside this chapter opens a Book in a browser and writes what is shown there, with its rules, into one file that the Viewer can show and a hand can change. A second captures a chapter again into its own design, replacing the page and the styles the page uses, and leaves every feature as it was. Each is given the place it captures and names no Book of its own.
        </Paragraph>
        <Listing />
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
        </Append>
        <Append
            identifier="chapter"
            type=".tsx"
        >
            ![[ chapter.tsx ]]
        </Append>
        <Append
            identifier="device"
            type=".tsx"
        >
            ![[ device.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="theme"
            type=".tsx"
        >
            ![[ theme.tsx ]]
        </Append>
        <Append
            identifier="snapshot"
            type=".mjs"
        >
            ![[ snapshot.mjs ]]
        </Append>
        <Append
            identifier="recapture"
            type=".mjs"
        >
            ![[ recapture.mjs ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);

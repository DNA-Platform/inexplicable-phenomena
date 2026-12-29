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
            <Subtitle>Books That Contain Designs</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A Design is a <Means>$[[ Book ]]( ./On Books )</Means> that contains the designs of Books, including its own design. Each chapter of a Design is one design, and the versions of that design are files beside the chapter. A Design has the layout of a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>, with its chapters in a <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means>. Design extends Book and does not extend Reference Manual, because a Design needs no <Means>$[[ Parts ]]( ./On Parts )</Means>.
        </Paragraph>
        <Paragraph>
            The line of code above declares a Design by naming its class.
        </Paragraph>
        <Paragraph>
            A chapter of a Design is written like any other <Means>$[[ Chapter ]]( ./On Chapters )</Means>. Where a chapter of a Reference Manual has a <Means>$[[ Listing ]]( ./On Listings )</Means>, a chapter of a Design has a Viewer, and its versions are the files appended to the chapter. The first Design is <Means>$[[ .Public Design ]]( Public Design )</Means>, and its first designs are of this manual, in <Means>$[[ Manuals ]]( Public Design / Manuals )</Means>.
        </Paragraph>
        <Code
            identifier="chapter"
            type=".tsx"
        />
        <Paragraph>
            A design starts from the Book as it is. The first version is a snapshot of the Book, each later version changes one feature, and the Book is updated from the selected version.
        </Paragraph>
        <Paragraph>
            The Viewer shows a design on a desktop, and below it on a tablet and a phone. Each device loads the design from its own address, and the address contains the name of the device. Any other design of the chapter is on a separate screen below the phone. Clicking a device opens its address in a new browser tab, and each device has a square for a note about the version.
        </Paragraph>
        <Paragraph>
            A Device is the screen on which a design is shown, <Mention>[[[ one at a time ]]]</Mention>. A Device is an Annotation on the Book. Selecting a Device sets it, and it adds a class to the Book that the theme reads. Every option of a Book is selected with a <Means>$[[ Switch ]]( ./On Switches )</Means>, and a Switch sets an Annotation. A Design that needs another device declares a Device and lists it.
        </Paragraph>
        <Code
            identifier="device"
            type=".tsx"
        />
        <Paragraph>
            In the code, Design is the Book. Design Alone is an Annotation that a Switch sets, as a Device is. The Viewer is a Listing that shows a design instead of code. It shows the previews when it is in the Illustrator, and one device when the Illustrator is shown without the Page. The Design Theme is the <Means>$[[ Theme ]]( ./On Themes )</Means> of the manual with the rules of the Viewer added, and a registration makes it the Theme of a Design, as <Means>$[[ On $Chemistry ]]( ./On Chemistry )</Means> shows.
        </Paragraph>
        <Paragraph>
            A design starts as a snapshot. A utility beside this chapter opens a Book in a browser and saves the rendered page and its styles to one HTML file. The Viewer displays that file, and a developer can edit it. A second utility captures a chapter again into its existing design: it replaces the page and the styles that the page uses, and it leaves every feature unchanged. Each utility takes the place to capture as an argument and contains the name of no Book.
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

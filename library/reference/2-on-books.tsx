import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Books</Part>
        <Title>
            [[ On Books ]]
            <Subtitle>Compositions of Chapters</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A <Means>$[[ Book ]]( ./On Books )</Means> is a composition of <Means>$[[ Chapters ]]( ./On Chapters )</Means> of different types. The line of code above declares a Book by naming its class. Book and Chapter are <Mention>[[[ subclassed once, at the base ]]]</Mention>, and every type of Chapter applies to the subclass.
        </Paragraph>
        <Paragraph>
            A Book opens at its first Chapter, which is the Chapter after its <Means>$[[ Cover ]]( ./On Covers )</Means>, its <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and its <Means>$[[ Table of Contents ]]( ./On Contents )</Means>. The <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> beside the Chapter shows the contents of the Book. On a phone the catalogue is hidden, and the square between the previous and next links opens the contents.
        </Paragraph>
        <Paragraph>
            A Book listens for key presses and clicks <Mention>[[[ once it is on the page ]]]</Mention>, and stops listening when it is removed from the page.
        </Paragraph>
        <Paragraph>
            The library prints a Book as one page that holds the words of every Chapter, whatever a reader has open. When a person opens the Book at its Cover, the browser draws the Cover and the contents first and each closed Chapter after them. When the address names a Chapter, the browser draws that Chapter and the contents and no other. No closed Chapter delays what a reader is looking at.
        </Paragraph>
        <Paragraph>
            The address of the page names the open Chapter and no place inside it. A Chapter opens at its beginning. A link to a section, a figure or a mention opens the Chapter at that place, and then the address is the address of the Chapter. Opening a section or a figure of the open Chapter adds nothing to the history of the browser, so the back and forward buttons go from one Chapter to another. A reader who wants to return to a figure bookmarks it.
        </Paragraph>
        <Paragraph>
            The arrow keys work the same way in every book. Left and right act where the reader is: over a <Means>$[[ Presentation ]]( ./On Presentations )</Means> they turn that one, and over the Illustrator they go through its tabs. The pointer and the keyboard focus both count, and whichever moved last decides. Anywhere else they turn the nearest Presentation on the screen; where a chapter has none they go through the tabs of an open Illustrator, and where there is no Illustrator either they step backward and forward through the <Means>$[[ Journey ]]( ./On Journeys )</Means>. Up and down scroll the Page, and not the Illustrator.
        </Paragraph>
        <Paragraph>
            A Book can have a type: an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means>, a <Means>$[[ Biography ]]( ./On Biographies )</Means>, a <Means>$[[ Design ]]( ./On Designs )</Means>, a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>, a <Means>$[[ Subject Catalogue ]]( ./On Subject Catalogues )</Means> or a <Means>$[[ Subject ]]( ./On Subjects )</Means>. Every other Book is normal.
        </Paragraph>
        <Paragraph>
            Each Book has an aesthetic of its own, to complement its meaning. A Book has a purpose in the library, and the way it presents knowledge, in all its forms, should reflect that purpose.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Listing identifier="browser-tests" />
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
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

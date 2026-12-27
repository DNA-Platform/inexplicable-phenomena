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
            <Subtitle>Which Are Made of Chapters</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A <Means>$[[ Book ]]( ./On Books )</Means> is a composition of different types of <Means>$[[ Chapters ]]( ./On Chapters )</Means>, and it is a Book by the one line above, which names its class. Book and Chapter are <Mention>[[[ subclassed once, at the base ]]]</Mention>, and every kind of chapter follows.
        </Paragraph>
        <Paragraph>
            A Book opens at its first Chapter, the one after its <Means>$[[ Cover ]]( ./On Covers )</Means>, its <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and its <Means>$[[ Table of Contents ]]( ./On Contents )</Means>, and the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> beside it shows the same contents. On a phone, where the catalogue is put away, the square between the turns goes to them.
        </Paragraph>
        <Paragraph>
            A Book listens for its reader's keys and presses <Mention>[[[ once it is on the page ]]]</Mention>, and stops when it leaves.
        </Paragraph>
        <Paragraph>
            Its arrow keys read alike in every book. Left and right go round the tabs of the Illustrator, and up and down go from figure to figure, stopping at the first and at the last, while the Illustrator stays where it was left. Where no Illustrator is open, left and right walk the <Means>$[[ Journey ]]( ./On Journeys )</Means>.
        </Paragraph>
        <Paragraph>
            A Book may be of a type: an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means>, a <Means>$[[ Biography ]]( ./On Biographies )</Means>, a <Means>$[[ Design ]]( ./On Designs )</Means>, a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>, a <Means>$[[ Subject Catalogue ]]( ./On Subject Catalogues )</Means> or a <Means>$[[ Subject ]]( ./On Subjects )</Means>. Every other Book is normal.
        </Paragraph>
        <Paragraph>
            Each Book has an aesthetic of its own, to complement its meaning. A Book has a purpose in the library, and the way it presents knowledge, in all its forms, should reflect that purpose.
        </Paragraph>
        <Listing identifier="code" />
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
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);

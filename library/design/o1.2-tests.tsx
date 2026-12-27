import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Tests ]]
            <Subtitle>Promises Read in a Browser</Subtitle>
        </Title>
        <Paragraph>
            A promise is a sentence about what a reader sees, and what was measured is beside it. The promises of this book are written in its chapters, each beside what it protects, in a paragraph marked <Means>$[[ Parenthetical ]]( Public Reference Manual / On Public )</Means>, which is read and never shown. Promises reads them out of the chapters and checks each, and it fails on a promise nobody checks and on a check nobody promised, so neither can go stale without the other. One that begins with the name of a design's file is kept by eye and listed as kept that way, since a design is where a look is tried and only a book is tested.
        </Paragraph>
        <Paragraph>
            Only this book's own promises are tested here. The Navigator, the Interactives, the catalogue of annotations and every other abstraction this book shows are tested beside the chapters of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Tests )</Means> that define them, and the views of the whole library are approved there too.
        </Paragraph>
        <Listing />
        <Append
            identifier="promises-tests"
            type=".mjs"
        >
            ![[ promises-tests.mjs ]]
        </Append>
    </Chapter>
);

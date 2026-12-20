import { Append, Code, Heading, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Manuals</Part>
        <Title>
            [[ On Manuals ]]
            <Subtitle>Where a Library Keeps Its Code</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A Reference Manual is special: it gets its own <Means>$[[ Parts ]]( ./On Parts )</Means>. Every other <Means>$[[ Book ]]( ./On Books )</Means> is normal.
        </Paragraph>
        <Paragraph>
            It is where the library keeps the code it uses across its Books, and every <Means>$[[ Subject ]]( ./On Subjects )</Means> has one of its own. Nothing a library is made of stands outside a Book, which is how the library stays closed under books. A Book is a Reference Manual by the one line above, which says its class.
        </Paragraph>
        <Paragraph>
            It reads in an <Means>$[[ editor ]]( ./On Editors )</Means>: the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> on the left, the words in the middle, and the files of the open Chapter on the right, in a <Means>$[[ Listing ]]( ./On Listings )</Means>. A <Means>$[[ Design ]]( ./On Designs )</Means> reads the same way, and shows designs where this shows code. A Chapter may open on a <Means>$[[ Specification ]]( ./On Specifications )</Means>, what a reader presses is a <Means>$[[ Switch ]]( ./On Switches )</Means>, and the tools of a Book will stand in an <Means>$[[ Appendix ]]( ./On Appendices )</Means>. These are the Chapters of this Part.
        </Paragraph>
        <Section>
            <Heading>How a Reference Manual Is Organized</Heading>
            <Paragraph>
                A <Means>$[[ Part ]]( ./On Parts )</Means> is a type, and its <Means>$[[ Chapters ]]( ./On Chapters )</Means> are the types of it. A type with types of its own is a Part inside its Part, and nothing nests deeper than that. Everything but the <Means>$[[ Cover ]]( ./On Covers )</Means>, the <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> stands in a Part, and wherever a Part holds Parts, everything beside them is a Part. A Part reads like a Chapter, with a catalogue of what it holds.
            </Paragraph>
            <Paragraph>
                Every Part and every Chapter is titled On and a plural. The Parts stand in an order set by hand, and the Chapters in each stand in alphabetical order. The Table of Contents says each Part and what stands in it.
            </Paragraph>
            <Code
                identifier="table"
                type=".tsx"
            />
            <Paragraph>
                A Chapter's file is its number and its title, and the binder orders the numbers one by one, so the second Chapter of the fifth Part inside the second is 2.5.2. The mover renames a Chapter with its files and rewrites everything that names it, so the order costs nothing to keep. It says what it would do before it does it.
            </Paragraph>
            <Code
                identifier="moves"
                type=".sh"
            />
            <Paragraph>
                An organization is tried first as a sketch in <Means>$[[ The .Public Designs ]]( Public Designs )</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a Chapter of It Is Written</Heading>
            <Paragraph>
                Every Part and every Chapter opens the same way: something code-like on the right, then its title, its subtitle and a code block. It is a design goal to satisfy, and it makes us ask of each one what there is to show.
            </Paragraph>
            <Paragraph>
                A Chapter says its Part, then its Specification where it has one, then its words. A type is capitalized, and it is a link the first time it is named. A type the package already holds keeps its code in the package, and its Chapter holds its Specification. A type of a type extends it, as an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means> is a type of <Means>$[[ Biography ]]( ./On Biographies )</Means>.
            </Paragraph>
            <Paragraph>
                A code block stands in the words, for the lines being spoken of, and the files themselves stand in the Listing. Every file beside a Chapter is appended to it, and a file a code block shows is not listed again. The languages a Chapter is written in are <Means>$[[ $Chemistry ]]( ./On Chemistry )</Means> and <Means>$[[ .Public ]]( ./On Public )</Means>.
            </Paragraph>
            <Code
                identifier="chapter"
                type=".tsx"
            />
        </Section>
        <Listing />
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
        </Append>
        <Append
            identifier="table"
            type=".tsx"
        >
            ![[ table.tsx ]]
        </Append>
        <Append
            identifier="moves"
            type=".sh"
        >
            ![[ moves.sh ]]
        </Append>
        <Append
            identifier="chapter"
            type=".tsx"
        >
            ![[ chapter.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="mover"
            type=".mjs"
        >
            ![[ mover.mjs ]]
        </Append>
    </Chapter>
);

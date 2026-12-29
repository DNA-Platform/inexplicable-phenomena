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
            <Subtitle>The Code of a Library</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A Reference Manual is a <Means>$[[ Book ]]( ./On Books )</Means> whose Chapters are grouped into <Means>$[[ Parts ]]( ./On Parts )</Means>. A Book of any other type has no Parts.
        </Paragraph>
        <Paragraph>
            A Reference Manual contains the code that the library uses in more than one Book, and every <Means>$[[ Subject ]]( ./On Subjects )</Means> has its own Reference Manual. Every part of a library, including its code, is in a Book, which is the meaning of closed under books. The line of code above declares a Reference Manual by naming its class.
        </Paragraph>
        <Paragraph>
            A Reference Manual has the layout of an <Means>$[[ editor ]]( ./On Editors )</Means>: the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> on the left, the text in the middle, and the files of the current Chapter on the right, in a <Means>$[[ Listing ]]( ./On Listings )</Means>. A <Means>$[[ Design ]]( ./On Designs )</Means> has the same layout and shows designs instead of code. A Chapter can start with a <Means>$[[ Specification ]]( ./On Specifications )</Means>, a <Means>$[[ Switch ]]( ./On Switches )</Means> selects an option, and code that only one Book uses is in an <Means>$[[ Appendix ]]( ./On Appendices )</Means>. These are the Chapters of this Part.
        </Paragraph>
        <Section>
            <Heading>Where Code Is Placed</Heading>
            <Paragraph>
                Where code is placed determines who may build on it. A Reference Manual is open: its code is there to be used by every Book of its Subject, and to be subclassed and changed by the manual of another. An Appendix is closed, as a private member of a class is: its code serves one Book, and nothing outside that Book uses it or subclasses it.
            </Paragraph>
            <Paragraph>
                Most types of Book occur in more than one Subject. Another Subject has its own Design and its own Reference Manual, so the question for any piece of code is whether the same type of Book in another Subject would use the code or change it. If so, the code belongs in a Reference Manual, beside the Chapter whose subject it supports, as the code, the tests or a utility of that Chapter. Code that has no use outside its Book, such as the tests of the chapters of that Book, belongs in the Appendix of the Book.
            </Paragraph>
            <Paragraph>
                Code in a Reference Manual contains the name of no Book. It receives what it needs from a Book as arguments, so it works for the next Book as it does for the first. Where a Subject needs different behavior, the Reference Manual of that Subject subclasses the code and overrides it, and the base code does not change. Code is never copied from an Appendix. When a second Book needs the code, the code moves to a Reference Manual.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a Reference Manual Is Organized</Heading>
            <Paragraph>
                Each <Means>$[[ Part ]]( ./On Parts )</Means> documents one type, and each of its <Means>$[[ Chapters ]]( ./On Chapters )</Means> documents a specific type of it. A type that has specific types of its own is a Part inside its Part, and that is the deepest level of nesting. Every Chapter except the <Means>$[[ Cover ]]( ./On Covers )</Means>, the <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> is in a Part, and where a Part contains Parts, every other item in it is also a Part. A Part has the layout of a Chapter, with a catalogue of its contents.
            </Paragraph>
            <Paragraph>
                The title of every Part and every Chapter is On followed by a plural noun. The author sets the order of the Parts, and the Chapters in each Part are in alphabetical order. The Table of Contents lists each Part and its contents.
            </Paragraph>
            <Code
                identifier="table"
                type=".tsx"
            />
            <Paragraph>
                The file name of a Chapter is its number and its title. The binder orders Chapters by number, one level at a time, so the second Chapter of the fifth Part inside the second Part is 2.5.2. The mover renames a Chapter together with its files and rewrites every reference to it, so reordering needs no manual edits. The mover prints its planned changes before it makes them.
            </Paragraph>
            <Code
                identifier="moves"
                type=".sh"
            />
            <Paragraph>
                A new organization is first tried as a sketch in <Means>$[[ .Public Design ]]( Public Design )</Means>.
            </Paragraph>
        </Section>
        <Section>
            <Heading>How a Chapter of It Is Written</Heading>
            <Paragraph>
                Every Part and every Chapter starts in the same way: code or a code-like illustration on the right, then the title, the subtitle and a code block. This is a design goal. It forces a decision, for each Chapter, about what to show.
            </Paragraph>
            <Paragraph>
                A Chapter starts with its Part, then its Specification if it has one, then its text. The name of a type is capitalized, and its first occurrence is a link. A type that is already in the package has its code in the package, and its Chapter has its Specification. A type of a type extends that type, as an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means> is a type of <Means>$[[ Biography ]]( ./On Biographies )</Means>.
            </Paragraph>
            <Paragraph>
                A code block appears in the text and shows the lines under discussion, and the Listing shows the complete files. Every file beside a Chapter is appended to the Chapter, and a file that a code block shows is not listed again. A Chapter is written in two languages, <Means>$[[ $Chemistry ]]( ./On Chemistry )</Means> and <Means>$[[ .Public ]]( ./On Public )</Means>.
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

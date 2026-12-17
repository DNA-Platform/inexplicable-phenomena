import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Squares ]]
            <Subtitle>The Mark a Reader Presses</Subtitle>
        </Title>
        <Paragraph>
            A Square is the mark a reader presses: an open square, and a second open square inside it while what it opens is open. It is a word drawn as a button that takes only its label and whether it is pressed; what a press does belongs to the writing that draws it. A <Means>$[[ Margin ]]( ./On Margins )</Means> draws one after its writing, and a card of an <Means>$[[ Object Model ]]( ./On Object Models )</Means> draws one after its row.
        </Paragraph>
        <Paragraph>
            The same sign stands wherever a book is moved through: beside a file in the <Means>$[[ Content Tree ]]( ./On Content Trees )</Means>, around the book's name in the <Means>$[[ Running Head ]]( ./On Running Heads )</Means>, and in the turns. A square asks to be tried, and one press does the most obvious thing.
        </Paragraph>
        <Paragraph>
            The Square is the library's canonical signifier, and where interaction is spoken of it is called the canonical. A signifier is a mark that shows where a press will do something; the canonical is the one this library repeats, so a reader who has learned it once knows it everywhere.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Interactives ]]
            <Subtitle>What a Reader Presses</Subtitle>
        </Title>
        <Paragraph>
            An Interactive is what a reader presses: a word drawn as a button, with a label for anyone who cannot see it. Every control of a book is one.
        </Paragraph>
        <Paragraph>
            The Canonical Interactive is the one this library repeats, its canonical signifier, and where interaction is spoken of it is called the canonical: an open square, and a second open square inside it while what it opens is open. A <Means>$[[ Margin ]]( ./On Margins )</Means> draws one after its writing and a card of an <Means>$[[ Object Model ]]( ./On Object Models )</Means> after its row, and the same sign stands beside a file in the <Means>$[[ Content Tree ]]( ./On Content Trees )</Means>, around the book's name in the <Means>$[[ Running Head ]]( ./On Running Heads )</Means>, and in the turns. What a press does belongs to the writing that draws it, so a reader who has learned the canonical once knows it everywhere, and one press does the most obvious thing.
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

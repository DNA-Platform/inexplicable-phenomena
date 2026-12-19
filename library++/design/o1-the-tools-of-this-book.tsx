import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ The Tools of This Book ]]
            <Subtitle>Capture, Recapture, Harvest and Answer</Subtitle>
        </Title>
        <Paragraph>
            Four tools serve this book and no other. Capture reads the code with the TypeScript parser and writes the model beside Books and each chapter of a type of book. Recapture draws a chapter again in its own design, replacing the page and the styles the page uses, and leaves every feature as it was. Harvest prints what was answered and chosen in the designs and the notes kept in the review browser, every note or those at the places it is given, with the tabs of the library open in it, and clears them, or moves them to the new name of a renamed chapter. Harvest and Answer first keep a note still being written, which a reload would throw away, and reload every tab of the library after they write, since each tab keeps its own copy of the notes and saves the whole of it whenever it writes. Answer writes a short reply into a note, on its own line after the sentence it answers, or asks a question where there is no note yet, and turns the notes on with every note it wrote expanded, so either is read without a press, and opens the page at a chapter when it is given one.
        </Paragraph>
        <Listing />
        <Append
            identifier="capture"
            type=".mjs"
        >
            ![[ capture.mjs ]]
        </Append>
        <Append
            identifier="recapture"
            type=".mjs"
        >
            ![[ recapture.mjs ]]
        </Append>
        <Append
            identifier="harvest"
            type=".mjs"
        >
            ![[ harvest.mjs ]]
        </Append>
        <Append
            identifier="answer"
            type=".mjs"
        >
            ![[ answer.mjs ]]
        </Append>
    </Chapter>
);

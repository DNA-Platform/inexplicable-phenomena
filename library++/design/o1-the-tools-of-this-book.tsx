import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ The Tools of This Book ]]
            <Subtitle>Capture, Harvest and Answer</Subtitle>
        </Title>
        <Paragraph>
            Three tools serve this book and no other. Capture reads the code with the TypeScript parser and writes the model beside each chapter of The Class Hierarchy. Harvest prints the notes kept in the review browser. Answer writes a short reply into a note, on its own line after the sentence it answers, and turns the notes on so the reply is seen.
        </Paragraph>
        <Listing />
        <Append
            identifier="capture"
            type=".mjs"
        >
            ![[ capture.mjs ]]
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

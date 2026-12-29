import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Tests ]]
            <Subtitle>Tests of the Promises in This Book</Subtitle>
        </Title>
        <Paragraph>
            A promise is a sentence that states what the rendered page shows, and its test reports what was measured. The promises of this book are in its chapters, each next to the content that it protects, in a paragraph marked <Means>$[[ Parenthetical ]]( Public Reference Manual / On Public )</Means>, which the binder reads and the page does not show. The Promises test reads the promises from the chapters and checks each one. It fails when a promise has no check and when a check has no promise, so the two cannot drift apart. A promise that starts with the file name of a design is verified by eye and reported as such, because a design is a trial of a look and only a book is tested.
        </Paragraph>
        <Paragraph>
            This page tests only the promises of this book. The Navigator, the Interactives, the Annotation Catalogue and every other abstraction that this book shows are tested beside the chapters of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Tests )</Means> that define them, and the views of the whole library are approved there.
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

import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Journeys ]]
            <Subtitle>Navigation History</Subtitle>
        </Title>
        <Code
            identifier="walk"
            type=".tsx"
        />
        <Paragraph>
            A Journey is the sequence of chapters that a person visits in the <Means>$[[ Library ]]( ./On Libraries )</Means> in one day. It is <Mention>[[[ kept in the browser ]]]</Mention>, so it survives a refresh, and a new Journey starts each day.
        </Paragraph>
        <Paragraph>
            The left and right arrow keys step backward and forward through the Journey when no Presentation is on the screen and no Illustrator is open. Clicking outside the text always does the same: a click to the left of the middle steps backward, and a click to the right steps forward. Stepping past either end wraps around to the other end.
        </Paragraph>
        <Paragraph>
            This chapter has two atoms, because where a person is and where that person has been change at different moments. The Whereabouts is the place where the person is inside the open chapter. It is empty at the beginning of the chapter, it changes when the person opens a section or a figure, and a <Means>$[[ Presentation ]]( ./On Presentations )</Means> reads it to choose its slide. Outside a tab that is editing, the browser does not store it, so after a refresh the chapter is at its beginning. The Journey is the chapters visited in a day, and it takes a chapter once the page has turned to it. Adding a question mark and the word edit to an address opens the book for editing in that tab of the browser, and the tab keeps that through clicks, a refresh and other books, until it closes or an address sets edit to off. A tab that is editing also keeps the place inside the open chapter, so a refresh or a change to the writing opens the chapter where the person was. An engineer who needs the place inside the open chapter reads the Whereabouts, and one who needs the chapters already visited reads the Journey.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Append
            identifier="walk"
            type=".tsx"
        >
            ![[ walk.tsx ]]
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
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);

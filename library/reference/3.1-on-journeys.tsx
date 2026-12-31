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
            A Journey is the sequence of places that a person visits in the <Means>$[[ Library ]]( ./On Libraries )</Means> in one day. It is <Mention>[[[ kept in the browser ]]]</Mention>, so it survives a refresh, and a new Journey starts each day.
        </Paragraph>
        <Paragraph>
            When no Illustrator is open, the left and right arrow keys step backward and forward through the Journey. Clicking outside the text always does the same: a click to the left of the middle steps backward, and a click to the right steps forward. Stepping past either end wraps around to the other end.
        </Paragraph>
        <Paragraph>
            This chapter has two atoms, because where a person is and where that person has been change at different moments. The Whereabouts is the place now: it is the address, it changes at every move, and a <Means>$[[ Presentation ]]( ./On Presentations )</Means> reads it to open the slide at that place. The Journey is the places visited in a day, and it takes a place once a turn has finished. An engineer who needs the place now reads the Whereabouts, and one who needs the places already visited reads the Journey.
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
    </Chapter>
);

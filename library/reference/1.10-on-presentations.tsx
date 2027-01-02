import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Presentations ]]
            <Subtitle>The Sections of a Chapter, One at a Time</Subtitle>
        </Title>
        <Paragraph>
            A Presentation is a type on a section. A section with this type shows the sections inside it one at a time. It shows its first section when the chapter opens, and another section when a reader opens that section or follows a link to a place inside it. A section inside it that has sections of its own shows them one at a time by the same rule. A <Means>$[[ Chapter ]]( ./On Chapters )</Means> with more than one Presentation shows one of them at a time, also by the same rule.
        </Paragraph>
        <Paragraph>
            A person changes the slide with the marks and the arrows at the head of the Presentation, with the left and right arrow keys or with the <Means>$[[ Section Catalogue ]]( ./On Section Catalogues )</Means>. The address names the chapter at every slide, so the back button of the browser goes to the chapter before. Pointing at a mark shows the name of its slide. The name of each Presentation of a chapter stands in small capitals on the line of the title, and the last of them ends where the column of the Page ends. The title of a slide is on one line in that head, and it ends before the arrows and the square that folds the figure. The arrow keys act on the Presentation that the pointer or the keyboard focus is over, and on the nearest one on the screen when the reader is over neither a Presentation nor the Illustrator. The figure of every slide has the same height, so the writing below it begins at the same place from one slide to the next. On a phone, the chapter shows every Presentation and every slide in order down the Page.
        </Paragraph>
        <Paragraph>
            An author writes one thing to make a Presentation: a Presentation in the section whose slides it shows. Nobody writes Presented or Slide: the Presentation gives Presented to its chapter and a Slide to each section inside it, so an author who wants two presentations in a chapter writes two of those sections and nothing more. A specification checks at bind time that a Presentation is on a section of its chapter and never on a section inside another, so an engineer who wants slides within slides writes a second chapter and presents that one. The one other thing an author writes is the mark of a slide, of a phone, a tablet or a desktop, and an engineer of another Subject adds a shape of its own by subclassing that mark, which the theme draws.
        </Paragraph>
        <Paragraph>
            A Presentation reads one thing from the stylesheet before it fades a turn: whether the heading of the slide that the link leads to is hidden by the visibility property. That answer belongs to the device and not to the model, which is why the Presentation reads it, and the property is part of the contract. A theme that hides a slide by any other means leaves that heading visible to this question, so the Presentation takes the slide for one that already shows and the reader arrives with no fade. The rest of the contract is the theme's: on a wide screen it hides every slide but the open one and fades a turn from one to the next, and on a narrow screen it shows them all, and a link to a slide scrolls as any other link does.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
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

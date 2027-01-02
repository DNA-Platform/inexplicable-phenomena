import { Append, Image, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Tests ]]
            <Subtitle>The Approved Views of This Book and the Assurances of Its Chapters</Subtitle>
        </Title>
        <Paragraph>
            Twenty views of this book are approved, at rest and in use, on a laptop, a tablet and a phone, and the approved photograph of each is below, at a quarter of its size. The steps of a view test are in <Means>$[[ On Tests ]]( Public Reference Manual / On Tests )</Means>. The <Means>$[[ assurances ]]( Public Reference Manual / On Assurances )</Means> here are the ones that go through several chapters of this book, and a behavior that one chapter specifies has its assurance beside that chapter.
        </Paragraph>
        <Paragraph>
            The promises of this book are in its chapters, each next to the content that it protects, in a paragraph marked <Means>$[[ Parenthetical ]]( Public Reference Manual / On Public )</Means>, which the page does not show, and each one is the specification that the assurances, the unit tests and the approved views check. The Navigator, the interactives, the Annotation Catalogue and every other abstraction that this book shows are tested beside the chapters of the Reference Manual that define them.
        </Paragraph>
        <Image
            identifier="approved"
            type=".png"
        />
        <Listing />
        <Append
            identifier="view-tests"
            type=".mjs"
        >
            ![[ view-tests.mjs ]]
        </Append>
        <Append
            identifier="approved"
            type=".json"
        >
            ![[ approved.json ]]
        </Append>
        <Append
            identifier="approved"
            type=".png"
        >
            ![[ approved.png ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);

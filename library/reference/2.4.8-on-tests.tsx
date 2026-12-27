import { Append, Image, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Tests ]]
            <Subtitle>Which Keep the Code Honest</Subtitle>
        </Title>
        <Paragraph>
            A test is a file beside the chapter whose code it tests, one file to a chapter, shown as the chapter's second tab after its code. Its name ends in tests, and the binder runs it, serving the library to it, whenever its book has changed since its tests last passed. So the code of this manual is tested beside the chapters that document it, and the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of a book has only the tests of that book's own chapters.
        </Paragraph>
        <Paragraph>
            Unit tests run the code itself, a class or a function made in memory with no browser, and are used wherever the logic can be tested that way; they are named unit tests and run first, in well under a second. Browser tests read the library as a reader does and check only what a browser alone can show. Each test checks one behaviour and is named as the sentence it checks; it arranges what it needs, acts once and asserts what it saw, and it is proved by breaking what it checks, once, and watching it fail.
        </Paragraph>
        <Paragraph>
            The reader opens the library in a browser, at the workbench or wherever the binder serves it, and records what a browser test promises, each sentence beside what was measured. The runner runs every test in the library, or those whose names it is given, unit tests first; the photographs are left in the computer's temporary folder.
        </Paragraph>
        <Paragraph>
            View is the test that outlives the code. It navigates as a reader does, by the words on the page and the accessible names of the controls, and nowhere does it name a class, an element or a file. It takes twenty seven views of the library, at rest and as it is used, on a laptop, a tablet and a phone, and compares each with the one that was approved. Where the words are the same the picture has to be the same, so every name in the code can change and every structure with it, and a reader would never know. Words that move by one pixel are caught, and what a browser paints a little differently each time is not. Where the words themselves have changed, the look is compared instead: its type, its colors, its lines and its columns. A view is approved by running the test with the word approve and the view's name, and only once the new look has been looked at. These are the approved ones, each at a quarter of its size.
        </Paragraph>
        <Image
            identifier="approved"
            type=".png"
        />
        <Listing />
        <Append
            identifier="reader"
            type=".mjs"
        >
            ![[ reader.mjs ]]
        </Append>
        <Append
            identifier="runner"
            type=".mjs"
        >
            ![[ runner.mjs ]]
        </Append>
        <Append
            identifier="view-tests"
            type=".mjs"
        >
            ![[ view-tests.mjs ]]
        </Append>
        <Append
            identifier="photographs"
            type=".mjs"
        >
            ![[ photographs.mjs ]]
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
    </Chapter>
);

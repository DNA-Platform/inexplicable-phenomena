import { Append, Image, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Tests ]]
            <Subtitle>Tests Beside the Code They Test</Subtitle>
        </Title>
        <Paragraph>
            A test is a file beside the chapter whose code it tests. A chapter has one test file, shown as its second tab, after its code. The name of a test file ends in tests. The binder runs a test file, and serves the library to it, whenever its book has changed since its tests last passed. The code of this manual is therefore tested beside the chapters that document it, and the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of a book contains only the tests of the chapters of that book.
        </Paragraph>
        <Paragraph>
            Unit tests run the code directly: they create a class or call a function in memory, without a browser. They are used wherever the logic can be tested that way, they are named unit tests, and they run first, in well under a second. Browser tests open the library in a browser and check only behavior that needs a browser. Each test checks one behavior, and its name is a sentence that states that behavior. A test arranges what it needs, acts once and asserts the result. A test is proved once by breaking the behavior that it checks and confirming that the test fails.
        </Paragraph>
        <Paragraph>
            The reader utility opens the library in a browser and records the result of each browser test: the sentence of the test and the measured value. The photographs are saved in the temporary folder of the computer. The workbench draws each page in the browser and prints none, so a test that looks for a fault of a printed page opens the pages that the last bind wrote.
        </Paragraph>
        <Paragraph>
            The Visit test goes through the library with a mouse, a keyboard and a touch screen, as a reader does. There are three visits: one on a laptop, from the cover of the library to a book and through its sections, its figures and its notes; one that begins at a link to a section; and one on a phone. A visit finds each link and each button by its text or its accessible name. After each step, the test checks what is on the screen and whether the page has moved, and it measures the time until the screen changes. To print the measurements, run the test with the word felt.
        </Paragraph>
        <Paragraph>
            The View test does not depend on the structure of the code. It navigates by the text on the page and the accessible names of the interactives, and it refers to no class, element or file. It photographs twenty six views of the library, at rest and in use, on a laptop, a tablet and a phone, and compares each photograph with the approved photograph of that view. Before a photograph, it waits until the chapter is open and every typeface on the page is loaded. If a typeface cannot be loaded, the test fails and gives its name. Where the text is the same, the photographs must match, so a refactor can change any name or structure in the code without changing the rendered page. The comparison detects text that moves by one pixel and ignores differences in how a browser renders the same content from one run to the next. Where the text has changed, the test compares the look instead: the typefaces, the colors, the lines and the columns. To approve a view, run the test with the word approve and the whole name of the view, after looking at the new photograph. The approved views are below, each at a quarter of its size.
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
            identifier="view-tests"
            type=".mjs"
        >
            ![[ view-tests.mjs ]]
        </Append>
        <Append
            identifier="visit-tests"
            type=".mjs"
        >
            ![[ visit-tests.mjs ]]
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

import { Append, Image, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Tests ]]
            <Subtitle>The Kinds of Test and the Steps They Share</Subtitle>
        </Title>
        <Paragraph>
            A test is a file beside the chapter whose code it tests. A book is checked in three ways: unit tests, the approved views of its pages, and the <Means>$[[ assurances ]]( ./On Assurances )</Means> of its chapters. Each file tests its own chapter, and the name of each ends in tests. The binder runs a file again when that file, something it imports, or its book has changed. The code of this manual is therefore tested beside the chapters that document it, and the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of a book holds what goes through several of its chapters.
        </Paragraph>
        <Paragraph>
            Unit tests draw a small book in memory with the real classes, on a simulated page: no browser and no layout. They run while a chapter is changed, and they hold every behavior that needs no browser. A test opens no second book, so a reference between two books is tested at each end by the book at that end, and the binder checks that the address exists. Each test checks one behavior, its name is a sentence that states that behavior, and it is proved once by breaking that behavior and confirming that the test fails.
        </Paragraph>
        <Paragraph>
            The view test does not depend on the structure of the code. It navigates by the text on the page and the accessible names of the interactives, and it refers to no class, element or file. Each book has its own views, and the approved photograph of each stands beside its tests; this manual has five, of its own pages. The test photographs each view at rest or in use, on a laptop, a tablet or a phone, and compares the photograph with the approved one. It uses a browser that is already open, in a session of its own, and starts one only when none is open, and the photographs are saved in the temporary folder of the computer. Before a photograph, it waits until the chapter is open and every typeface on the page is loaded. If a typeface cannot be loaded, the test fails and gives its name.
        </Paragraph>
        <Paragraph>
            Where the text is the same, the photographs must match, so a refactor can change any name or structure in the code without changing the rendered page. The comparison detects text that moves by one pixel and ignores differences in how a browser renders the same content from one run to the next. Where the text has changed, the test compares the look instead: the typefaces, the colors, the lines and the columns. To approve a view, run the test with the word approve and the whole name of the view, after looking at the new photograph. The approved views are below, each at a quarter of its size.
        </Paragraph>
        <Image
            identifier="approved"
            type=".png"
        />
        <Listing />
        <Append
            identifier="simulated-page"
            type=".ts"
        >
            ![[ simulated-page.ts ]]
        </Append>
        <Append
            identifier="simulated-window"
            type=".ts"
        >
            ![[ simulated-window.ts ]]
        </Append>
        <Append
            identifier="sample-book"
            type=".ts"
        >
            ![[ sample-book.ts ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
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

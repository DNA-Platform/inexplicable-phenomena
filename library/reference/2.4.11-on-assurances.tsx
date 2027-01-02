import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Assurances ]]
            <Subtitle>The Checks of a Book on the Running Site</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            An assurance describes how to confirm one behavior of a book on the running site: the steps that a reader takes, and what is then on the page. It takes the place of a test that a browser runs by itself, and nobody runs an assurance to build or publish a book. A person checks the assurances of a book at the beginning and at the end of the work on that book, and whenever something looks wrong.
        </Paragraph>
        <Paragraph>
            The assurances of a <Means>$[[ Chapter ]]( ./On Chapters )</Means> are in one file among its resources, and those that go through several chapters of a book are in the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of that book. Each one gives, on its line Specification, the chapter and the heading where the behavior is specified, so a behavior that no chapter specifies is written into a chapter before it is assured. The unit test of the Table of Contents of a book follows each of those names, and it fails when a chapter has been renamed. Exact behavior that needs no browser belongs in a unit test, as <Means>$[[ On Tests ]]( ./On Tests )</Means> describes, and an assurance covers the rest: the layout, the look, the time that a change takes, and what only a real device does.
        </Paragraph>
        <Paragraph>
            An assurance can have a check, and what that check records decides who judges the result. With no check, a reader takes the steps and compares the page with the expected result. With a check that records a photograph or a value, a program takes the steps and a person looks at what it recorded. With a check that compares a value, the program judges it. A person judges a look better and a program judges a number better, so the third kind is not the aim of every assurance, and a check is worth writing when a few lines do it.
        </Paragraph>
        <Paragraph>
            One page can be checked at more than one size, and an assurance can name a size of its own. An assurance of a page that is published is checked on the site that the last bind wrote, and not on the live one.
        </Paragraph>
        <Listing identifier="examples" />
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
        <Append
            identifier="examples"
            type=".md"
        >
            ![[ examples.md ]]
        </Append>
        <Append
            identifier="reading"
            type=".mjs"
        >
            ![[ reading.mjs ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
    </Chapter>
);

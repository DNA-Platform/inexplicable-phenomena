import { Append, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Libraries ]]
            <Subtitle>The Library Catalogue</Subtitle>
        </Title>
        <Drawing name="Levels">
            From a Letter to a Library
        </Drawing>
        <Paragraph>
            <Means>$[[ The canonical forms run from letters to libraries ]]( Public Identity / My Lexicon )</Means>, and there is a step in the middle. Up to the Book, each writing contains the one before it. Past the Book nothing is contained: a Subject refers to its Books and a Library to its Subjects, because a catalogue refers to its books and does not contain them.
        </Paragraph>
        <Drawing name="Library">
            The annotations on its Cover make a Book a Subject
        </Drawing>
        <Paragraph>
            So a Library is <Means>$[[ closed under books ]]( Public Identity / My Sense of Organization )</Means> without a class of its own. Every Cover has an Author and a Subject. A Book whose Cover also has an About is a Subject, and a Subject that catalogues itself is the Library. No level had to be added above the Book, because the annotations on its Cover are enough.
        </Paragraph>
        <Drawing name="Reference">
            A Word that refers, and a Word that can be referred to
        </Drawing>
        <Paragraph>
            The catalogue depends on one relation, between a reference and its referent. A <Means>$[[ Means ]]( Public Reference Manual / On References )</Means> is text that refers, a Mention is text that can be referred to, and the library checks that every reference resolves to a place that exists.
        </Paragraph>
        <Hierarchy root="planned/$LibraryTheme" />
        <Paragraph>
            <Means>$[[ The library's own book ]]( Public Library )</Means> is a <Means>$[[ Subject ]]( Public Reference Manual / On Subjects )</Means>: a Book that catalogues the other Books, with one chapter for each Book that contains the synopsis of that Book. It uses <Means>$[[ the Book ]]( ./Books )</Means> without a subclass. For each Book, its Illustrator shows the board from the cover of that Book with the title over it, so the catalogue looks like a shelf, and clicking a front opens the Book. The accent colors are not decided.
        </Paragraph>
        <CodeAbstraction />
        <ObjectModel />
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
    </Chapter>
);

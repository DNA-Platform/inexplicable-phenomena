import { Append, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Libraries ]]
            <Subtitle>The Catalogue, on the Base</Subtitle>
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
            So a Library is <Means>$[[ closed under books ]]( Public Identity / My Sense of Organization )</Means> without a class of its own. Every Cover carries an Author and a Subject. A Book whose Cover also has an About is a Subject, and a Subject that catalogues itself is the Library. No level had to be added above the Book, because the annotations on its Cover are enough.
        </Paragraph>
        <Drawing name="Reference">
            A Word that refers, and a Word that can be referred to
        </Drawing>
        <Paragraph>
            The whole of it rests on one relationship between a reference and its referent. A <Means>$[[ Means ]]( Public Reference Manual / On References )</Means> is words that refer, a Mention is words that can be referred to, and the library checks that every one of them leads to a place that exists.
        </Paragraph>
        <Hierarchy root="planned/$LibraryTheme" />
        <Paragraph>
            <Means>$[[ The library's own book ]]( Public Library )</Means> is a <Means>$[[ Subject ]]( Public Reference Manual / On Subjects )</Means>, a Book that catalogues the other Books, one chapter each with that Book's synopsis in it, and it uses <Means>$[[ the Book ]]( ./Books )</Means> as it is. Its Illustrator shows, for each Book, the board its cover shows, with the title set over its lines, so the catalogue reads as a shelf and a press on the front opens the Book. The accents are open.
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

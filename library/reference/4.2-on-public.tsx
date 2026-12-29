import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Languages</Part>
        <Title>
            [[ On .Public ]]( On Public )
            <Subtitle>The Language of Writings</Subtitle>
        </Title>
        <Specification identifier="folder" />
        <Paragraph>
            Every class of content in a library extends Writing: <Means>$[[ Book ]]( ./On Books )</Means>, <Means>$[[ Chapter ]]( ./On Chapters )</Means>, Section, Paragraph, Sentence, Word and Letter. A Writing has text and Annotations.
        </Paragraph>
        <Paragraph>
            A Book is a folder, and a Chapter is a file in that folder, ordered by its number. The files of a Chapter are beside it, and their names start with the name of the Chapter.
        </Paragraph>
        <Paragraph>
            A Chapter writes its references in the notation of the library. A name in double brackets is a place, and it renders as a link to that place.
        </Paragraph>
        <Specification identifier="notation" />
        <Paragraph>
            An Annotation gives a Writing its type. A Chapter is a <Means>$[[ Cover ]]( ./On Covers )</Means> because it has the Cover Annotation, and a Book is an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means> because its Cover carries the Autobiography Annotation.
        </Paragraph>
        <Code
            identifier="cover"
            type=".tsx"
        />
        <Paragraph>
            A type is therefore an Annotation, and a type of a type extends that type, as Autobiography extends <Means>$[[ Biography ]]( ./On Biographies )</Means>. An Annotation can add a class to its Writing, disable another Annotation, render a note, and specify conditions that the binder must reject.
        </Paragraph>
        <Paragraph>
            Book is layout, and Chapters are logical parts. The layout of a Book reads the type of each Chapter and renders the Chapter according to it. A <Means>$[[ Theme ]]( ./On Themes )</Means> defines the look by styling the classes on the Writings.
        </Paragraph>
        <Paragraph>
            The binder is the compiler of the library. It reads the files and the notation, assigns an address to every name, and rejects a library that is not well formed. Writing extends <Means>$[[ Chemical ]]( ./On Chemistry )</Means>.
        </Paragraph>
        <Paragraph>
            The folder is this manual's own, the cover is the one <Means>$[[ On Autobiographies ]]( ./On Autobiographies )</Means> specifies, and the chapter is written for this manual. The annotation is the package's own file, src/libraries/Biography.tsx, copied on 10 December 2026 with its imports written as they are in a library.
        </Paragraph>
        <Paragraph>
            .public has its own book, <Means>$[[ Inexplicable .Publication ]]( Public )</Means>, which documents its design strategy, the conventions for using it, and the gaps where a type cannot yet do what a subclass does.
        </Paragraph>
        <Listing />
        <Append
            identifier="folder"
            type=".md"
        >
            ![[ folder.md ]]
        </Append>
        <Append
            identifier="notation"
            type=".md"
        >
            ![[ notation.md ]]
        </Append>
        <Append
            identifier="cover"
            type=".tsx"
        >
            ![[ cover.tsx ]]
        </Append>
        <Append
            identifier="chapter"
            type=".tsx"
        >
            ![[ chapter.tsx ]]
        </Append>
        <Append
            identifier="annotation"
            type=".tsx"
        >
            ![[ annotation.tsx ]]
        </Append>
    </Chapter>
);

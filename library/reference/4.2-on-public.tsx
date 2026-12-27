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
            Everything in a library is a Writing: a <Means>$[[ Book ]]( ./On Books )</Means>, a <Means>$[[ Chapter ]]( ./On Chapters )</Means>, a section, a paragraph, a sentence, a word, a letter. A Writing has its text and its annotations.
        </Paragraph>
        <Paragraph>
            A Book is a folder, and a Chapter is a file in it, in the order of its number. Beside a Chapter stand its files, named for it.
        </Paragraph>
        <Paragraph>
            What a Chapter refers to is written in the library's notation. A name in double brackets is a place, and a reader can go there.
        </Paragraph>
        <Specification identifier="notation" />
        <Paragraph>
            An annotation makes a Writing what it is. A Chapter is a <Means>$[[ Cover ]]( ./On Covers )</Means> because it carries the Cover annotation, and a Book is an <Means>$[[ Autobiography ]]( ./On Autobiographies )</Means> because its Cover carries the Autobiography annotation.
        </Paragraph>
        <Code
            identifier="cover"
            type=".tsx"
        />
        <Paragraph>
            So a type is an annotation, and a type of a type extends it, as an Autobiography extends <Means>$[[ Biography ]]( ./On Biographies )</Means>. An annotation can put a class on its Writing, take another annotation out of force, render a note, and specify what the binder must refuse.
        </Paragraph>
        <Paragraph>
            Book is layout. Chapters are logical parts. A Chapter's type is what it is, and its Book's layout renders it by that type. How it looks is a <Means>$[[ Theme ]]( ./On Themes )</Means>, which styles the classes on the Writings.
        </Paragraph>
        <Paragraph>
            The binder is the library's compiler. It reads the files and the notation, gives every name an address, and refuses a library that is not well formed. A Writing is a <Means>$[[ Chemical ]]( ./On Chemistry )</Means>.
        </Paragraph>
        <Paragraph>
            The folder is this manual's own, the cover is the one <Means>$[[ On Autobiographies ]]( ./On Autobiographies )</Means> specifies, and the chapter is written for this manual. The annotation is the package's own file, src/libraries/Biography.tsx, copied on 10 December 2026 with its imports written as they are in a library.
        </Paragraph>
        <Paragraph>
            .public has a book of its own, <Means>$[[ Inexplicable .Publication ]]( Public )</Means>, with the strategy it is designed by, the conventions it is used by and the gaps where a type cannot yet do what a subclass would.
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

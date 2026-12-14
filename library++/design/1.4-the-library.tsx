import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Class Hierarchy</Part>
        <Title>
            [[ The Library ]]
            <Subtitle>The Catalogue, on the Base</Subtitle>
        </Title>
        <Hierarchy root="planned/$Frontispiece planned/$LibraryTheme" />
        <Paragraph>
            <Means>$[[ The library's own book ]]( Public Library )</Means> is a <Means>$[[ Subject ]]( Public Reference Manual / On Subjects )</Means>, a Book that catalogues the other Books, one chapter each with that Book's synopsis in it, and it uses <Means>$[[ The Book ]]( ./The Book )</Means> as it is. Its Illustrator shows each Book's front, the board the cover draws with the title set over its lines, so the catalogue reads as a shelf and a press on the front opens the Book. Frontispiece or Book Front, and the accents, are open.
        </Paragraph>
        <ObjectModel />
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
    </Chapter>
);

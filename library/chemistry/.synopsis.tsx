import { Means, Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            $Chemistry is the reactive framework .public is built on: a chemical is a class whose fields are its state, a dollar marks the fields a page may set, and a change to one renders again what read it. Its package is beside this book. The book is a reference manual of <Means>$[[ The Conventions ]]( ./The Conventions )</Means> it is used by and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> it leaves, each illustrated in characters and each linked to the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code shows it.
        </Paragraph>
    </Chapter>
);

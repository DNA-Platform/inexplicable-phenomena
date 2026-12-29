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
            $Chemistry is the reactive framework that .public is built on. A chemical is a class whose fields are its state. A dollar sign marks the fields that a page can set, and a change to a field renders again every view that read it. The package is beside this book. The book has two parts: <Means>$[[ The Conventions ]]( ./The Conventions )</Means> for using $Chemistry, and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> where it cannot yet do what the library needs. Each chapter has a text diagram and a link to the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code is an example.
        </Paragraph>
    </Chapter>
);

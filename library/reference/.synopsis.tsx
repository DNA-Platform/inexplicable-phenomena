import { Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Synopsis } from './1.6-on-synopses~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            Everything there is to know about this library is in one of its books, including the code that builds this site. This is the book that holds the code.
        </Paragraph>
    </Chapter>
);

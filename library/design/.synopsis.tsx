import { Paragraph, Parenthetical, Title } from '@dna-platform/public';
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
            This book contains the designs of the library. Each chapter designs one type of book, and Books designs the Book abstraction that every type shares. A design starts from a snapshot of a book as it is, and each version of the design changes one feature.
        </Paragraph>
    </Chapter>
);

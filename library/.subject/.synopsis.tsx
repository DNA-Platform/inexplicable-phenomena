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
            This book is the catalogue of the library. Its subject is the library, so the catalogue lists itself, and it catalogues every other book in the library, either directly or through another book.
        </Paragraph>
    </Chapter>
);

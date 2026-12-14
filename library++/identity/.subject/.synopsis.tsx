import { Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Chapter } from '../../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../../reference/1.6-on-synopses~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The people who work on inexplicable phenomena.
        </Paragraph>
    </Chapter>
);

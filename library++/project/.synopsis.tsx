import { Chapter, Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Synopsis } from '../reference/9-the-faces~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            The record of the work on this library: one chapter a sprint, naming what it built and what it
            leaves. The full record of a sprint lives in the branch library beside the code; this book is the
            library's own account of it.
        </Paragraph>
    </Chapter>
);

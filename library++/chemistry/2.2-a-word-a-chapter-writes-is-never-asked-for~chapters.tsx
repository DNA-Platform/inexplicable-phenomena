import { $ } from '@dna-platform/chemistry';
import { Chapter as PublicChapter, Paragraph, Title } from '@dna-platform/public';
import { Book } from '../reference/2-on-books~code.tsx';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

$(Book, PublicChapter)(Chapter);

export const unreached = (
    <PublicChapter>
        <Title>[[ Unreached ]]</Title>
        <Paragraph>The package's Chapter, made before anything asks.</Paragraph>
    </PublicChapter>
);

export const reached = (
    <Chapter>
        <Title>[[ Reached ]]</Title>
        <Paragraph>The library's Chapter, written by its own name.</Paragraph>
    </Chapter>
);

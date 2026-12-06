import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../.reference/4-the-faces~code.tsx';
import { chapter as DictionarySynopsis } from './dictionary/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Dictionary ]]</Title>
        <Synopsis>{DictionarySynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Dictionary ]]</Means>
        </Paragraph>
    </Chapter>
);

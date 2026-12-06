import { Chapter, Title } from '@dna-platform/public';
import { Synopsis } from '../manual/.book';
import { chapter as LibbySynopsis } from '../libby/.synopsis';

export const chapter = () => (
    <Chapter>
        <Title>[[ Of Libby ]]</Title>
        <Synopsis>{LibbySynopsis()}</Synopsis>
    </Chapter>
);

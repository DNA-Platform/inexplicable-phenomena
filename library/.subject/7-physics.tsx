import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';
import { Synopsis } from '../.reference/4-the-faces~code.tsx';
import { chapter as PhysicsSynopsis } from '../physics/.subject/.synopsis.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ Physics ]]</Title>
        <Synopsis>{PhysicsSynopsis()}</Synopsis>
        <Paragraph>
            <Means>$[[ Physics ]]</Means>
        </Paragraph>
    </Chapter>
);

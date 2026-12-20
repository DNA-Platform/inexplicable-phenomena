import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Viewer } from './2.3-on-designs~code.tsx';
import { Chapter } from './1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Covers</Part>
        <Title>[[ A Quieter Cover ]]</Title>
        <Paragraph>
            The cover as it is, and a version that changes one thing.
        </Paragraph>
        <Viewer />
        <Append
            identifier="1"
            type=".html"
        >
            ![[ 1.html ]]
        </Append>
    </Chapter>
);

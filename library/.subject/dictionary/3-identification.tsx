import { Chapter, Emphasis, Means, Paragraph, Title, Word } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Title>[[ Identification ]]</Title>
        <Paragraph>
            <Word>
                <Emphasis />
                Linguistic.
            </Word>{' '}
            Identification is the process of recognizing or establishing the identity of something.
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Semantic.
            </Word>{' '}
            Identification is the process by which a perspective assigns identity to a referent, enabling it to
            possess its own identity intrinsically. It is the first fundamental operation of a perspective.
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Formal.
            </Word>{' '}
            <Word>{'(i) =(o)> (o) |=identify> (o) =(o)> o'}</Word>
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Related.
            </Word>{' '}
            Perspective, qualification, relation, <Means>$[[ ./Identity ]]</Means>, transduction.
        </Paragraph>
    </Chapter>
);

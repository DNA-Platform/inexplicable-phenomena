import { Chapter, Emphasis, Means, Paragraph, Title, Word } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Title>[[ Identity ]]</Title>
        <Paragraph>
            <Word>
                <Emphasis />
                Linguistic.
            </Word>{' '}
            Identity is the fact of being who or what a person or thing is; the characteristics determining
            this.
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Semantic.
            </Word>{' '}
            Identity is the intrinsic quality that enables a referent to be itself and to be distinguishable from
            other referents. It is established through the process of <Means>$[[ ./Identification ]]</Means>{' '}
            within a perspective.
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Formal.
            </Word>{' '}
            <Word>{'(o) =(o)> o'}</Word>
        </Paragraph>
        <Paragraph>
            <Word>
                <Emphasis />
                Related.
            </Word>{' '}
            <Means>$[[ ./Identification ]]</Means>, self-reference, property, perspective.
        </Paragraph>
    </Chapter>
);

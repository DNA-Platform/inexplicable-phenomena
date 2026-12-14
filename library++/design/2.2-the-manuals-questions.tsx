import { Line, List, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Reference Manuals</Part>
        <Title>[[ The Manual's Questions ]]</Title>
        <Paragraph>
            <List />
            <Line>Are the parts in alphabetical order too, or only the chapters in each?</Line>
            <Line>On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it holds. Are they one chapter?</Line>
            <Line>Two classes are named $Turn: the package's annotation, and the word that turns a part in a content tree.</Line>
            <Line>$Leaf and $PageLeaf say a word that is struck. The rows they draw are files.</Line>
            <Line>Specification names two things: the figure a chapter opens with, and the clauses a type keeps. On Specifying takes the second.</Line>
            <Line>The package's collection, identifier, reflection and html are not a writer's, and have no chapter here.</Line>
            <Line>What the sign between two types means on a Type line, and what the comma means.</Line>
        </Paragraph>
    </Chapter>
);

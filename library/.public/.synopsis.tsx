import { Means, Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            .public is the framework the library is written in: a book is writing, made as one class and carrying any number of types said of it. Its package stands beside this book. It is kept as a reference manual of <Means>$[[ The Strategy ]]( ./The Strategy )</Means> it is designed by, <Means>$[[ The Conventions ]]( ./The Conventions )</Means> it is used by and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> where a type cannot yet do what a subclass would, each drawn in characters and each reaching the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code shows it.
        </Paragraph>
    </Chapter>
);

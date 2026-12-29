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
            .public is the framework that the library is written in. In .public, a Book is an instance of one class and can have any number of types. The package is beside this book. The book has three parts: <Means>$[[ The Strategy ]]( ./The Strategy )</Means> behind the design of .public, <Means>$[[ The Conventions ]]( ./The Conventions )</Means> for using it, and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> where a type cannot yet do what a subclass does. Each chapter has a text diagram and a link to the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code is an example.
        </Paragraph>
    </Chapter>
);

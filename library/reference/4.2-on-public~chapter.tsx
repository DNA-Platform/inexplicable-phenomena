import { Chapter, Means, Paragraph, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Chapter that Describes Itself ]]</Title>
        <Paragraph>
            A chapter is a part of <Means>$[[ a book ]]( The Book that Specifies Itself )</Means>, and its title is its name and its address.
        </Paragraph>
    </Chapter>
);

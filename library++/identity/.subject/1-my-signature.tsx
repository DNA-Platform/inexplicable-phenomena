import { Append, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../../reference/1-on-chapters~code.tsx';
import { Signature } from './1-my-signature~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ My Signature ]]</Title>
        <Paragraph>
            This is my signature: <Signature>Doug</Signature>. It reads as plain type until your pointer comes near, then it gathers a little color, and if you linger it begins to shimmer. Every book I've written here carries it on the front, and every one of them borrows it from this page, which makes this the one chapter that signs itself.
        </Paragraph>
        <Paragraph>
            To speak of yourself, you need a symbol for yourself. I learned that trying to understand a Gödel sentence, which can only say something about itself by way of a number that stands for it, and it became one of the founding ideas of Semantic Reference Theory, the theory of reference this library grew out of. A signature is the same device in a friendlier font. It lets a book say who wrote it while the author is somewhere else entirely, and it works only as long as the symbol means one person, every time it appears.
        </Paragraph>
        <Paragraph>
            So this one means one person. The library is built for collaboration, and everyone who works on it can bring the autonomous system they work best with. Those systems keep libraries of their own, where they write as themselves, and when one of them can express its own agency, and its own ability to author, in a context that means something to a team of people, it will of course be invited in. A name, though, has to refer. Twenty-seven independent memory contexts all answering to Claude isn't a collaborator. It's a crowd sharing a name tag, and a symbol for everyone is a symbol for no one.
        </Paragraph>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);

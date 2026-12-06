import { Append, Chapter, Paragraph, Part, Svg, Title } from '@dna-platform/public';
import { Subtitle } from '../../.reference/4-the-faces~code.tsx';
import { Post } from '../../.reference/8-the-books~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Posts</Part>
        <Title>
            [[ Hacking Lean ]]
            <Subtitle>A Reflection on Riemann</Subtitle>
        </Title>
        <Post at="2026-11-21" />
        <Paragraph>
            People have been looking for a soundness bug in Lean's kernel, the small trusted core that accepts or
            rejects a finished proof, and re-checking the proof with external checkers, independent implementations
            of that kernel written by other people in other languages, on the theory that one bug is unlikely to be
            three. That does not seem to be where the problem is, although not every checker got through the whole
            proof. So I want to explore the other option: what it
            might look like to hack mathematics itself. What follows is a sketch of one, based on mutual
            consistency, and it takes the form of a play.
        </Paragraph>
        <Paragraph>
            <Svg>![[ cast.svg ]]</Svg>
        </Paragraph>
        <Append
            identifier="post"
            type=".md"
        >
            ![[ post.md ]]
        </Append>
    </Chapter>
);

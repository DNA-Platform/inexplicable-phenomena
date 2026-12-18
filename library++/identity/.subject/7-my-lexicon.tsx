import { Append, Code, Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ My Lexicon ]]
            <Subtitle>The Words I Formalize With</Subtitle>
        </Title>
        <Paragraph>
            Most of the words I use are common ones. The less common ones are there because they matter to the meaning, and every word here is one I can see a way to formalize in terms of the others. That is what makes it a lexicon rather than a vocabulary, and it is why <Means>$[[ naming is the essence of code design ]]( ./My Semantics )</Means> in this library.
        </Paragraph>
        <Paragraph>
            The canonical forms come from the semantics of writing, from letters to libraries: a letter, a word, a sentence, a paragraph, a section, a chapter, a book, a library. Writing and books stand in the middle because they are the most relatable. A library is the space people live in, and it should be easy to find your way through.
        </Paragraph>
        <Code
            identifier="primitives"
            type=".txt"
        />
        <Paragraph>
            The primitives come first: subject and object, relationship, representation, reference and referent, identity and individuality. Each has its forms, the way a verb has its conjugations, and the forms belong to the word as much as its root does: relate, relative, relativity; refer, referential, referee; individual, individuate, individuation. Further from the roots stand type and property, class and character, universal and particular, general and specific, each with forms of its own.
        </Paragraph>
        <Paragraph>
            Some of the forms are mine rather than the dictionary's, but each one is justified. An adjectival form is the form a word takes when it is said of something, and I speak of the subjective, objective, relational and adjectival forms of a word because that is how a sentence chooses among them.
        </Paragraph>
        <Code
            identifier="writing"
            type=".txt"
        />
        <Paragraph>
            Semantic Reference Theory has library semantics, and language is its canonical representation, so the words of writing are mine too: definition and dictionary, the canonical and the canonicals, analogy and metaphor, the symbol and the literal, and the dichotomies between them. A lexicon like this one is full of dichotomies and relationships. I write catalogue with the ue. It matters in a library, and it matters to me.
        </Paragraph>
        <Code
            identifier="reasons"
            type=".txt"
        />
        <Paragraph>
            I like ontology and epistemology, logic, proof and consistency, and I like explanation, justification, reflection, conclusion and expression beside proof or in place of it. Composition, inclusion, collection and possession are how things hold one another, and equality, equivalence and difference are how they compare. Perspective may matter most, because the first-person perspective is where the definition of conscious experience lives. What I avoid are words more philosophical or mathematical than the idea needs. Explanandum hurts, and qualia I might reject on definitional grounds.
        </Paragraph>
        <Paragraph>
            The list is long and it is not finished. One day it will be a dictionary.
        </Paragraph>
        <Append
            identifier="primitives"
            type=".txt"
        >
            ![[ primitives.txt ]]
        </Append>
        <Append
            identifier="writing"
            type=".txt"
        >
            ![[ writing.txt ]]
        </Append>
        <Append
            identifier="reasons"
            type=".txt"
        >
            ![[ reasons.txt ]]
        </Append>
    </Chapter>
);

import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Abstraction } from '../reference/2.3.3-on-abstractions~code.tsx';
import { Listing } from '../reference/2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>Appendix</Part>
        <Title>
            [[ Files ]]
            <Subtitle>The Files the Illustrations Are Drawn From</Subtitle>
        </Title>
        <Paragraph>
            This chapter holds the files that the illustrations of this book are drawn from: the regions that the wireframes draw, the text of the abstractions of each chapter, and every class of the library, captured from the code by a utility of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Object Models )</Means> together with the classes that are planned and not yet built. A file that one chapter uses begins with the name of that chapter, and a file that the whole book shares does not. The sketch of <Means>$[[ Books ]]( ./Books )</Means> is here as well, the page from which that chapter was written, which is the design of that page and not of every book.
        </Paragraph>
        <Viewer />
        <Abstraction />
        <ObjectModel />
        <Listing
            identifier="books-regions"
            type=".json"
        />
        <Listing
            identifier="design"
            type=".ts"
        />
        <Append
            identifier="books-design"
            type=".html"
        >
            ![[ books-design.html ]]
        </Append>
        <Append
            identifier="books-interactives"
            type=".html"
        >
            ![[ books-interactives.html ]]
        </Append>
        <Append
            identifier="content"
            type=".html"
        >
            ![[ content.html ]]
        </Append>
        <Append
            identifier="books-abstraction"
            type=".txt"
        >
            ![[ books-abstraction.txt ]]
        </Append>
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="books-regions"
            type=".json"
        >
            ![[ books-regions.json ]]
        </Append>
        <Append
            identifier="design"
            type=".ts"
        >
            ![[ design.ts ]]
        </Append>
    </Chapter>
);

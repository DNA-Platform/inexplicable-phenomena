import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Final Draft ]]( Sprint 2 )</Title>
        <Paragraph>
            A design is judged by reading it. <Means>$[[ The first sprint ]]( ./Sprint 1 )</Means> designed how every book in this library is read and then built it, and <Means>$[[ Books ]]( Public Design / Books )</Means> is the chapter where that design is written down. This sprint finishes that chapter, its words and its illustrations, while the design it describes is reviewed.
        </Paragraph>
        <Paragraph>
            Three questions are asked of the design. Is what a reader sees and touches right? Is the code beneath it the right set of abstractions? Is it documented well? The third is asked first, because a design that is documented well can be judged from its chapter, and the answers to the other two are found there.
        </Paragraph>
        <Paragraph>
            The chapter documents three subjects at once: the book a reader holds, the classes and types it is made of, and the regions and interactives it is read through. Documentation asks for more structure than an essay does, and finding that structure is the first work of the sprint. What is promised about the design stays where it can be read, each promise a sentence about what a reader sees, with <Means>$[[ the tests ]]( Public Design / Tests )</Means> that hold the library to it in the book's appendix.
        </Paragraph>
        <Paragraph>
            One more part of the design is tried here. A word that names a part of a figure is set in a box of one pixel, the line every interactive in this library is made of, and a press on it turns the figure to that part, so the words and the figure a paragraph or two away never fall out of step. On a desktop the box appears when the pointer reaches its paragraph. A tablet or a phone has no pointer, so there a reader taps a paragraph or a figure to choose it, and its interactives appear. That is a proposal, and it is tried first on the three regions of Books and then in the figure that opens the design book's Introduction.
        </Paragraph>
        <Paragraph>
            The sprint ends when Books can be read from its title to its last paragraph by someone who has never seen the library, and each of the three questions can be answered from what is read there.
        </Paragraph>
    </Chapter>
);

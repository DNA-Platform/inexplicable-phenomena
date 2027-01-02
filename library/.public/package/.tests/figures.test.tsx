import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { $Book, Book, Chapter, Cover, Title, Author, Subject, Paragraph, Append, Code, Document, Image, Svg } from '@dna-platform/public';

const built = <T,>(element: React.ReactNode): T => $(element as never) as T;
const served = (book: $Book): string => { const Drawn = $(book); return renderToString(<Drawn />); };
const shout = (text: string): string => text.toUpperCase();

// THE THREE FIGURES .public SHIPS — Sprint 89, Doug, 2026-09-28: "Code, Image and SVG in .public, with appropriate
// configuration… all the symbols should all work with direct input or when configured for a resource so that the same
// tool can be used to express a literal in the code." Each from an append, and each from what the author wrote.
const shelf = (paragraph: React.ReactNode): $Book => built<$Book>(
    <Book>
        <Chapter>
            <Cover />
            <Title>[A Paper](/a-paper/)</Title>
            <Author>[A Persona](/a-persona/)</Author>
            <Subject>[The Library](/the-library/)</Subject>
        </Chapter>
        <Chapter>
            <Title>[The Plate](/a-paper/the-plate/)</Title>
            {paragraph}
            <Append type=".ts">{'export const field = 2;\nexport const wheel = 1;'}</Append>
            <Append type=".png">{'/assets/the-plate.png'}</Append>
            <Append type=".pdf">{'/assets/the-plate.pdf'}</Append>
            <Append
                identifier="mark"
                type=".svg"
            >
                {'<svg viewBox="0 0 2 2"><rect width="2" height="2" /></svg>'}
            </Append>
        </Chapter>
    </Book>
);

describe('the figures', () => {
    // CODE IS THE PRE since Sprint 97 — its own element, as a Date's is the time — holding the code element.
    it('Code prints an appended file as a listing, a pre wearing its marks and holding a code element, lit in the language of the file\'s type, and prints what it is given plain when it names no language', () => {
        const appended = served(shelf(
            <Paragraph>
                <Code type=".ts" />
            </Paragraph>
        ));
        expect(appended).toMatch(/<pre class="pd-letter pd-figure pd-code"><code class="language-ts"><span class="hljs-keyword">export<\/span> <span class="hljs-keyword">const<\/span> field = <span class="hljs-number">2<\/span>;\n/u);
        const given = served(shelf(
            <Paragraph>
                <Code>{'const x = 1;'}</Code>
            </Paragraph>
        ));
        expect(given).toContain('<pre class="pd-letter pd-figure pd-code"><code>const x = 1;</code></pre>');
    });

    // THE THREE PROPS — Doug, 2026-09-29: "Yes to the three props; highlight.js through its React wrapper, classes only"
    // and, on the grammars, "I want you to support the grammars of most, if not all code", which he changed on
    // 2027-01-02 to the languages that the library shows and a few more. A language given lights
    // what the author wrote; numbered, each line stands in a span the sheet counts, a token spanning lines carried
    // across them; a highlighter handed as a prop replaces highlight.js; a language nothing knows prints escaped.
    it('Code lights a language given as a prop, numbers its lines when asked, takes another highlighter, and escapes a language it does not know', () => {
        const lit = served(shelf(
            <Paragraph>
                <Code language="python">{'def f():\n    return 1'}</Code>
            </Paragraph>
        ));
        expect(lit).toContain('<code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title function_">f</span>');
        const numbered = served(shelf(
            <Paragraph>
                <Code
                    type=".ts"
                    numbered
                />
            </Paragraph>
        ));
        // THE LINE'S OWN CLASS since Sprint 95's U7, pd-code-line, Doug's name: pd-line is the Line's, a sentence on a
        // line of its own. THE NUMBER IS DATA since Sprint 97's policy — data-line on the span, drawn by nothing in the
        // base; a library shows it with ::before { content: attr(data-line) }.
        expect(numbered.match(/<span class="pd-code-line" data-line="\d+">/gu)).toHaveLength(2);
        expect(numbered).toContain('data-line="1"');
        expect(numbered).toContain('data-line="2"');
        expect(numbered).not.toContain('class="pd-line"');
        const carried = served(shelf(
            <Paragraph>
                <Code
                    language="ts"
                    numbered
                >
                    {'/* one\ntwo */ const x = 1;'}
                </Code>
            </Paragraph>
        ));
        expect(carried).toContain('<span class="pd-code-line" data-line="1"><span class="hljs-comment">/* one</span></span>\n<span class="pd-code-line" data-line="2"><span class="hljs-comment">two */</span> ');
        const shouted = served(shelf(
            <Paragraph>
                <Code highlighter={shout}>{'const x = 1;'}</Code>
            </Paragraph>
        ));
        expect(shouted).toContain('<pre class="pd-letter pd-figure pd-code"><code>CONST X = 1;</code></pre>');
        const unknown = served(shelf(
            <Paragraph>
                <Code language="no-such-language">{'a < b && c > d'}</Code>
            </Paragraph>
        ));
        expect(unknown).toContain('<code class="language-no-such-language">a &lt; b &amp;&amp; c &gt; d</code>');
    });

    it.each([
        ['tsx', 'const x = 1;'], ['ts', 'const x = 1;'], ['mjs', 'const x = 1;'], ['json', '{ "x": 1 }'], ['html', '<p>x</p>'], ['md', '# x'],
        ['css', 'p { color: red; }'], ['sh', 'echo "x"'], ['ps1', 'Write-Output "x"'], ['py', 'return 1'], ['r', 'x <- 1'], ['sql', 'select 1'],
        ['tex', '\\frac{1}{2}'], ['yaml', 'x: 1'], ['diff', '+ x']
    ])('Code lights %s', (language, text) => {
        const lit = served(shelf(
            <Paragraph>
                <Code language={language}>{text}</Code>
            </Paragraph>
        ));
        expect(lit).toContain('<span class="hljs-');
    });

    it('Image draws the picture an append holds by its address, fetched when it nears the screen and decoded off the main thread, and one whose address the author wrote', () => {
        const appended = served(shelf(
            <Paragraph>
                <Image type=".png" />
            </Paragraph>
        ));
        expect(appended).toMatch(/<span class="pd-letter pd-figure pd-image"><img src="\/assets\/the-plate\.png" alt="" loading="lazy" decoding="async"\/>/u);
        const given = served(shelf(
            <Paragraph>
                <Image>{'/elsewhere.jpg'}</Image>
            </Paragraph>
        ));
        expect(given).toContain('<img src="/elsewhere.jpg"');
    });

    // THE FOURTH FIGURE, Sprint 125 — Doug, 2026-11-10: "Yes we need the paper in the library. We need to be able to
    // read it." A document is drawn as an object at its address, the browser's own viewer showing it, and where no
    // viewer runs the object falls back to a link to the address, so the document is reached either way.
    it('Document draws the document an append holds by its address as an object the browser shows, falling back to a link to it, and one whose address the author wrote', () => {
        const appended = served(shelf(
            <Paragraph>
                <Document type=".pdf" />
            </Paragraph>
        ));
        expect(appended).toMatch(/<span class="pd-letter pd-figure pd-document"><object data="\/assets\/the-plate\.pdf" aria-label=""><a href="\/assets\/the-plate\.pdf">\/assets\/the-plate\.pdf<\/a><\/object>/u);
        const given = served(shelf(
            <Paragraph>
                <Document>{'/elsewhere.pdf'}</Document>
            </Paragraph>
        ));
        expect(given).toContain('<object data="/elsewhere.pdf"');
    });

    it('Svg draws an appended file\'s markup inline, and the author\'s own elements as written', () => {
        const appended = served(shelf(
            <Paragraph>
                <Svg identifier="mark" />
            </Paragraph>
        ));
        expect(appended).toContain('pd-svg"><span><svg viewBox="0 0 2 2"><rect width="2" height="2" /></svg></span>');
        const given = served(shelf(
            <Paragraph>
                <Svg>
                    <svg viewBox="0 0 1 1">
                        <circle r="1" />
                    </svg>
                </Svg>
            </Paragraph>
        ));
        expect(given).toContain('<svg viewBox="0 0 1 1"><circle r="1"></circle></svg>');
    });
});

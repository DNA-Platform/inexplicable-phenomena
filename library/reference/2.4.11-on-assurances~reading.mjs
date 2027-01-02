import { readFileSync } from 'node:fs';

const fieldOf = (text, name) => new RegExp(`^\\*\\*${name}\\.\\*\\*\\s+([\\s\\S]*?)(?=\\n\\n(?:\\d+\\. |\\*\\*\\w+\\.\\*\\*|\\[see: |\`\`\`)|\\n*$(?![\\s\\S]))`, 'mu').exec(text)?.[1].trim();

const pagesOf = (words = '') => {
    const address = /^`([^`]+)`/u.exec(words)?.[1];
    if (address === undefined) return [];
    const published = /, published\b/u.test(words);
    return [...words.matchAll(/(\d+) by (\d+)(, touch)?/gu)].map(([, width, height, touch]) => ({ address, width: Number(width), height: Number(height), touch: touch !== undefined, published }));
};

export const referencesIn = text => [...text.matchAll(/\[see: ([^\]]+)\]/gu)].flatMap(([, names]) => names.split(',')).map(name => name.trim());

export const readAssurances = file => {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/u);
    const starts = lines.flatMap((line, at) => line.startsWith('## ') ? [at] : []);
    const shared = pagesOf(fieldOf(lines.slice(0, starts[0]).join('\n'), 'Page'));
    return starts.map((at, next) => {
        const text = lines.slice(at + 1, starts[next + 1]).join('\n').trim();
        const own = pagesOf(fieldOf(text, 'Page'));
        return {
            line: at + 1,
            name: lines[at].slice(3).trim(),
            steps: text.match(/^\d+\. .*$/gmu) ?? [],
            pages: own.length > 0 ? own : shared,
            expected: fieldOf(text, 'Expected'),
            specification: fieldOf(text, 'Specification')?.replace(/\s+/gu, ' '),
            implementation: fieldOf(text, 'Implementation'),
            check: /^\*\*Check\.\*\*[^\n]*\n\n```js\n([\s\S]*?)\n```$/mu.exec(text)?.[1],
            see: referencesIn(text),
        };
    });
};

import type { Mode } from 'highlight.js';
import hljs from 'highlight.js/lib/core';
import { $ } from '@dna-platform/chemistry';
import { $Code, Highlighter, highlighting } from '@dna-platform/public';

hljs.registerLanguage('specification', () => {
    const link: Mode = {
        match: [/\[/, /[^\]\n]+/, /\]\(/, /[^)\n]*/, /\)/],
        scope: { 1: 'sign', 2: 'linked', 3: 'sign', 4: 'sign', 5: 'sign' },
    };
    const annotation: Mode = {
        scope: 'comment',
        match: /(?<= )\/\/.*/,
    };
    const names: Mode[] = [
        { scope: 'optional', match: /[A-Z][A-Za-z]*(?=\?)/ },
        { scope: 'field', match: /[A-Z][A-Za-z]*/ },
        { scope: 'sign', match: /[?,]/ },
    ];
    const title: Mode = {
        begin: /^#(?= Title:)/,
        beginScope: 'sign',
        end: /:/,
        endScope: 'sign',
        contains: names,
        starts: { scope: 'titled', end: /$/, contains: [link, annotation] },
    };
    const field: Mode = {
        begin: /^(?:#|-)(?= [A-Z][A-Za-z]*\??(?:, [A-Z][A-Za-z]*\??)*:)/,
        beginScope: 'sign',
        end: /:/,
        endScope: 'sign',
        contains: names,
        starts: { end: /$/, contains: [link, annotation] },
    };
    return { name: 'specification', contains: [title, field, link, annotation] };
});

export const specifying: Highlighter = (text, language) =>
    language === 'markdown' ? hljs.highlight(text, { language: 'specification', ignoreIllegals: true }).value : highlighting(text, language);

export class $Specification extends $Code {
    override $identifier = 'specification';
    override $type = '.md';
    override $language = 'markdown';
    override $highlighter: Highlighter = specifying;

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-specification');
    }
}

export const Specification = $($Specification);

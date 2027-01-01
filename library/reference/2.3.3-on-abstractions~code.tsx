import { CSSProperties, ElementType, Fragment, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { $, $Chemical, $check } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Figure, $Writing, AnnotationSpecification, FigureSpecification, Referent as referent, html, identifier, specify } from '@dna-platform/public';
import { chapterPlace } from './1-on-chapters~code.tsx';
import { appendixFile, fileName } from './2.4.1-on-appendices~code.tsx';
import { $Listing, ListingBar as listingBar } from './2.4.4-on-listings~code.tsx';
import { WordsAway } from './2.4.3-on-editors~code.tsx';
import { notes, writings } from './1.7-on-margins~code.tsx';
import type { $Book } from './2-on-books~code.tsx';

export type Tone = 'tw' | 'ty' | 'tm';

export interface Entry {
    name: string;
    where: string;
    chapter: string;
    typed: boolean;
    planned: boolean;
    says: string;
    reference: string;
}

export interface Gloss {
    name: string;
    tone: Tone;
    planned: boolean;
    says: string;
    address?: string;
}

export interface Plate {
    name: string;
    characters: string;
}

export interface Position {
    plate: number;
    row: number;
    column: number;
}

export interface LitName extends Position {
    name: string;
    over: boolean;
}

export interface Illustration {
    $lit: LitName;
    place(...names: string[]): string;
}

interface Cell {
    ch: string;
    mark: string;
    name?: string;
    box?: boolean;
    inside?: boolean;
    end?: number;
}

export interface Piece {
    text: string;
    mark: string;
    name?: string;
    end?: number;
    parts?: Piece[];
}

export interface Grid {
    rows: Piece[][];
    width: number;
}

const width = (pieces: Piece[]): number => pieces.reduce((cells, piece) => cells + [...piece.text].length, 0);

export class Glossary {
    protected glosses = new Map<string, Gloss>();

    constructor(entries: Entry[], address: (entry: Entry) => string | undefined = () => undefined) {
        const named = new Map<string, Entry[]>();
        for (const entry of entries) {
            const key = Glossary.words(entry.name).toLowerCase();
            named.set(key, [...(named.get(key) ?? []), entry]);
        }
        for (const [key, all] of named) {
            const first = all.find(entry => entry.where === 'manual') ?? all.find(entry => entry.where === 'planned') ?? all[0];
            const own = all.every(entry => entry.where !== 'package') && all.some(entry => entry.where === 'manual');
            const says = all.map(entry => entry.says).find(sentence => sentence !== '') ?? '';
            this.glosses.set(key, {
                name: Glossary.words(first.name),
                tone: own ? 'tm' : all.some(entry => entry.typed) ? 'ty' : 'tw',
                planned: all.every(entry => entry.planned),
                says: says === '' ? '' : `${says[0].toUpperCase()}${says.slice(1)}.`,
                address: address(first),
            });
        }
    }

    static words(name: string): string {
        return name.replace(/^\$/u, '').replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2');
    }

    get empty(): boolean { return this.glosses.size === 0; }

    find(word: string): Gloss | undefined {
        const key = word.toLowerCase();
        const exact = this.glosses.get(key);
        if (exact !== undefined) return exact;
        const ending = [...this.glosses.entries()].filter(([name]) => name.endsWith(` ${key}`));
        return ending.length === 1 ? ending[0][1] : undefined;
    }
}

export const parsePlates = (text: string): Plate[] => {
    const plates: Plate[] = [];
    for (const line of text.replace(/\r\n/gu, '\n').split('\n')) {
        const header = /^\[ (.+?) \]\s*$/u.exec(line);
        if (header !== null) {
            plates.push({ name: header[1].trim(), characters: '' });
            continue;
        }
        if (plates.length === 0) plates.push({ name: '', characters: '' });
        plates[plates.length - 1].characters += `${line}\n`;
    }
    return plates.filter(plate => plate.characters.trim() !== '');
};

export const chapterDiagrams = (chapter: $Writing | undefined): $Diagram[] =>
    chapter === undefined ? [] : writings(chapter).filter((writing): writing is $Diagram => writing instanceof $Diagram);

export class PlateGrid implements Grid {
    rows: Piece[][] = [];
    width = 0;
    protected cells: Cell[][];
    protected glossary: Glossary;

    constructor(art: string, glossary: Glossary) {
        this.glossary = glossary;
        const lines = art.replace(/^(?:[ \t]*\n)+/u, '').replace(/\s+$/u, '').split('\n');
        const width = Math.max(0, ...lines.map(line => [...line].length));
        this.width = width;
        this.cells = lines.map(line => {
            const chars = [...line];
            while (chars.length < width) chars.push(' ');
            return chars.map(ch => ({ ch, mark: PlateGrid.line(ch) || ch === '·' ? 'pd-l' : ch === ' ' ? '' : 'pd-c' }));
        });
        this.box();
        this.cells.forEach((row, y) => this.read(row, y));
        this.cells.forEach((row, y) => row.forEach((cell, x) => this.relate(cell, x, y)));
        this.rows = this.cells.map(row => {
            const pieces: Piece[] = [];
            for (const cell of row) {
                const box = cell.inside === true ? PlateGrid.inside(pieces) : undefined;
                if (box !== undefined) box.text += cell.ch;
                const into = box?.parts ?? pieces;
                const last = into[into.length - 1];
                if (last !== undefined && last.mark === cell.mark && last.name === cell.name && last.end === cell.end) last.text += cell.ch;
                else into.push({ text: cell.ch, mark: cell.mark, name: cell.name, end: cell.end });
            }
            return pieces;
        });
    }

    static inside(pieces: Piece[]): Piece {
        const last = pieces[pieces.length - 1];
        if (last?.parts !== undefined) return last;
        const box: Piece = { text: '', mark: 'pd-in', parts: [] };
        pieces.push(box);
        return box;
    }

    static line(ch: string): boolean {
        return /[─-╿]/u.test(ch);
    }

    tone(word: string, tagged: boolean): Tone {
        return this.glossary.find(word)?.tone ?? (tagged ? 'ty' : 'tw');
    }

    named(word: string, framed: boolean): boolean {
        return this.glossary.find(word) !== undefined || (this.glossary.empty && framed);
    }

    box(): void {
        const cells = this.cells;
        for (let y = 0; y < cells.length; y += 1)
            for (let x = 0; x < cells[y].length; x += 1) {
                const corner = cells[y][x].ch;
                if (!'╭┏┌'.includes(corner)) continue;
                let right = x + 1;
                while (right < cells[y].length && '─━┬┯┴┷'.includes(cells[y][right].ch)) right += 1;
                if (!'╮┓┐'.includes(cells[y][right]?.ch ?? ' ')) continue;
                let bottom = y + 1;
                while (bottom < cells.length && '│┃├┤'.includes(cells[bottom][x].ch)) bottom += 1;
                if (!'╰┗└'.includes(cells[bottom]?.[x]?.ch ?? ' ')) continue;
                const inside: string[] = [];
                for (let row = y + 1; row < bottom; row += 1) inside.push(cells[row].slice(x + 1, right).map(cell => cell.ch).join('').trim());
                const word = inside.join(' ').trim();
                const name = this.named(word, true) ? word : undefined;
                const tone = this.tone(word, false);
                const heavy = corner === '┏';
                for (let row = y; row <= bottom; row += 1)
                    for (let column = x; column <= right; column += 1) {
                        const cell = cells[row][column];
                        cell.box = true;
                        cell.name = name;
                        cell.end = right + 1;
                        if (row === y || row === bottom || column === x || column === right) cell.mark = `pd-f pd-${tone}${heavy ? ' pd-o' : ''}`;
                        else cell.inside = true;
                    }
            }
    }

    read(row: Cell[], y: number): void {
        const text = row.map(cell => cell.ch).join('');
        const at = (offset: number): number => [...text.slice(0, offset)].length;
        for (const match of text.matchAll(/‹([^›]+)›(¹?)/gu)) {
            const start = at(match.index ?? 0);
            const word = match[1];
            const gloss = this.glossary.find(word);
            const tone = gloss?.tone === 'tm' ? 'tm' : 'ty';
            const length = [...match[0]].length;
            for (let i = 0; i < length; i += 1) Object.assign(row[start + i], { mark: `pd-b pd-${tone} pd-chip`, name: gloss === undefined && !this.glossary.empty ? undefined : word, end: start + length });
            for (let i = 1; i <= [...word].length; i += 1) row[start + i].mark = `pd-t pd-${tone} pd-chip${gloss?.planned ? ' pd-p' : ''}`;
        }
        for (const match of text.matchAll(/\p{Lu}\p{L}*(?: \p{Lu}\p{L}*)*/gu)) {
            const start = at(match.index ?? 0);
            if (row[start].mark.includes('pd-chip')) continue;
            const words = match[0].split(' ');
            for (let from = 0; from < words.length;) {
                let to = words.length;
                while (to > from && !this.named(words.slice(from, to).join(' '), row[start].box === true)) to -= 1;
                if (to === from) {
                    from += 1;
                    continue;
                }
                const word = words.slice(from, to).join(' ');
                const offset = start + words.slice(0, from).join(' ').length + (from > 0 ? 1 : 0);
                const gloss = this.glossary.find(word);
                for (let i = 0; i < word.length; i += 1) Object.assign(row[offset + i], { mark: `pd-n pd-${this.tone(word, false)}${gloss?.planned ? ' pd-p' : ''}`, name: row[offset + i].name ?? word });
                from = to;
            }
        }
        for (const match of text.matchAll(/\b(?:has many|has one|is a type of|is a|is in it)\b/gu)) {
            const start = at(match.index ?? 0);
            if (row[start].name !== undefined) continue;
            const relation = this.near(y, start);
            for (let i = 0; i < [...match[0]].length; i += 1) if (row[start + i].ch !== ' ') row[start + i].mark = `pd-r pd-${relation}`;
            for (let x = start + [...match[0]].length + 1; row[x]?.ch === '─'; x += 1) row[x].mark = `pd-${relation}`;
        }
    }

    relate(cell: Cell, x: number, y: number): void {
        const row = this.cells[y];
        if (cell.ch === '◆' || cell.ch === '△') {
            const relation = cell.ch === '◆' ? 'd' : 'k';
            cell.mark = `pd-x pd-${relation}`;
            for (let i = x + 1; row[i]?.ch === '─'; i += 1) row[i].mark = `pd-${relation}`;
            const spine = [0, -1, -2, -3].map(dx => x + dx).find(column => this.among(row[column], '│┃') && row[column].box !== true);
            if (spine !== undefined) this.flood(spine, y, relation);
            else if (this.among(this.cells[y - 1]?.[x], '│┃┯┬') || this.among(this.cells[y + 1]?.[x], '│┃├')) this.flood(x, y, relation);
        }
        if (cell.ch === '▶') {
            const relation = this.near(y, x);
            cell.mark = `pd-x pd-${relation}`;
            for (let i = x - 1; row[i]?.ch === '─'; i -= 1) row[i].mark = `pd-${relation}`;
        }
    }

    among(cell: Cell | undefined, set: string): boolean {
        return cell !== undefined && cell.ch !== '' && set.includes(cell.ch);
    }

    near(y: number, x: number): string {
        for (let dy = 0; dy <= 1; dy += 1) {
            let best: string | undefined;
            let closest = Infinity;
            for (const row of [this.cells[y - dy], this.cells[y + dy]])
                row?.forEach((cell, column) => {
                    if ((cell.ch === '◆' || cell.ch === '△') && Math.abs(column - x) < closest) {
                        closest = Math.abs(column - x);
                        best = cell.ch === '◆' ? 'd' : 'k';
                    }
                });
            if (best !== undefined) return best;
        }
        return 'd';
    }

    flood(x: number, y: number, relation: string): void {
        const cells = this.cells;
        if (this.among(cells[y][x], '│┃')) cells[y][x].mark = `pd-${relation}`;
        for (const step of [-1, 1])
            for (let row = y + step; cells[row]?.[x] !== undefined; row += step) {
                const cell = cells[row][x];
                if ('│┃┼'.includes(cell.ch)) {
                    cell.mark = `pd-${relation}`;
                    continue;
                }
                if ('┬┴┯┷'.includes(cell.ch)) {
                    cell.mark = `pd-${relation}`;
                    break;
                }
                if ('├╰└'.includes(cell.ch)) {
                    cell.mark = `pd-${relation}`;
                    for (let column = x + 1; cells[row][column]?.ch === '─'; column += 1) cells[row][column].mark = `pd-${relation}`;
                    if (cell.ch === '├') continue;
                }
                break;
            }
    }
}

const unnamed = new Glossary([]);
const unlit: LitName = { name: '', plate: -1, row: 0, column: 0, over: false };

export class $Abstraction extends $Listing implements Illustration {
    override $identifier = 'abstraction';
    protected diagrams = ['.txt'];
    protected _chapterDiagrams?: $Diagram[];
    $lit: LitName = unlit;
    override get component(): ElementType { return Abstraction; }
    override get files() { return super.files.filter(file => this.diagrams.includes(file.$type)); }
    get glossary(): Glossary { return unnamed; }
    get plates(): Plate[] {
        const file = this.openFile;
        return file === undefined ? [] : parsePlates(html.copy(file.text));
    }
    get chapterDiagrams(): $Diagram[] { return this._chapterDiagrams ??= chapterDiagrams(this.chapter); }
    get principals(): $Diagram[] {
        const file = this.openFile;
        return this.chapterDiagrams.filter(diagram => diagram.append === file && diagram.annotations.contains($Principal));
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined || this.hidden) return null;
        const Bar = $(listingBar);
        const plates = this.plates;
        const principals = this.$illustrator === undefined ? [] : this.principals;
        return (
            <>
                {this.$illustrator === undefined ? <Bar listing={this} /> : this.options()}
                <div className="pd-plates">
                    {plates.map((plate, index) => principals.length === 0 || principals.some(diagram => diagram.$name === plate.name) ? this.plate(plate, index) : null)}
                </div>
            </>
        );
    }

    override options(): ReactNode {
        return null;
    }

    plateDiagram(plate: Plate): $Diagram | undefined {
        const file = this.openFile;
        return plate.name === '' ? undefined : this.chapterDiagrams.find(diagram => diagram.$name === plate.name && diagram.append === file);
    }

    address(plate: Plate): string {
        return `#${this.plateDiagram(plate)?.address ?? identifier.slug(this.chapter?.title?.name ?? '')}`;
    }

    lit(index: number, lit: LitName): string {
        return lit.plate === index ? lit.name : '';
    }

    plate(plate: Plate, index: number): ReactNode {
        const what = plate.name === '' ? 'this abstraction' : plate.name;
        const place = this.place(...(plate.name === '' ? [] : [`[ ${plate.name} ]`]));
        const lit = this.lit(index, this.$lit);
        const diagram = this.plateDiagram(plate);
        const art = new PlateGrid(plate.characters, this.glossary);
        return (
            <section
                key={index}
                className="pd-plate"
                data-diagram={plate.name}
                style={this.columns(art)}
                onClick={event => this.pressed(plate, event)}
            >
                <span className="pd-plate-note">
                    {this.square(place, what)}
                </span>
                {plate.name === '' ? null : this.heading(this.title(plate))}
                {this.art(art, index)}
                {diagram === undefined ? null : this.foot(plate, diagram)}
                {this.noting.includes(place) ? this.writing(place, what) : null}
                {lit !== '' && this.noting.includes(this.place(lit)) ? this.writing(this.place(lit), lit) : null}
            </section>
        );
    }

    figure(plate: Plate, diagram: $Diagram): ReactNode {
        const index = parsePlates(diagram.contents).findIndex(other => other.name === plate.name);
        const art = new PlateGrid(plate.characters, this.glossary);
        return (
            <section
                ref={element => diagram.listen(element)}
                className="pd-plate"
                data-diagram={plate.name}
                style={this.columns(art)}
            >
                {this.heading(this.bracketed(plate))}
                {this.art(art, index, diagram)}
                {this.caption(diagram)}
            </section>
        );
    }

    columns(art: Grid): CSSProperties {
        return { ['--columns']: Math.max(art.width, 62) } as CSSProperties;
    }

    art(art: Grid, index: number, diagram?: $Diagram): ReactNode {
        const illustration: Illustration = diagram ?? this;
        const lit = illustration.$lit;
        const name = this.lit(index, lit);
        return (
            <pre className="pd-art">
                {art.rows.map((row, line) => (
                    <Fragment key={line}>
                        {row.map((piece, key) => this.piece(piece, key, { plate: index, row: line, column: width(row.slice(0, key)) }, diagram))}
                        {'\n'}
                    </Fragment>
                ))}
                {name === '' ? null : this.spot(illustration, lit)}
            </pre>
        );
    }

    heading(name: ReactNode): ReactNode {
        return (
            <p className="pd-head">
                {name}
            </p>
        );
    }

    bracketed(plate: Plate): ReactNode {
        return (
            <span className="pd-on">
                {`[ ${plate.name} ]`}
            </span>
        );
    }

    caption(diagram: $Diagram): ReactNode {
        return (
            <p className="pd-caption">
                <span className="pd-label">
                    {`Figure ${diagram.number}`}
                </span>
                {diagram.caption}
            </p>
        );
    }

    foot(plate: Plate, diagram: $Diagram): ReactNode {
        return (
            <>
                <button
                    type="button"
                    className="pd-to-figure"
                    aria-label={`Figure ${diagram.number} in the chapter`}
                    onClick={() => this.turn(plate)}
                />
                {this.caption(diagram)}
            </>
        );
    }

    title(plate: Plate): ReactNode {
        return (
            <a
                className="pd-on"
                href={this.address(plate)}
            >
                {`[ ${plate.name} ]`}
            </a>
        );
    }

    piece(piece: Piece, key: number, at: Position, diagram?: $Diagram): ReactNode {
        const parts = piece.parts;
        if (parts !== undefined) return (
            <span
                key={key}
                className={piece.mark}
            >
                {parts.map((part, index) => this.piece(part, index, { ...at, column: at.column + width(parts.slice(0, index)) }, diagram))}
            </span>
        );
        const name = piece.name;
        if (name === undefined) return piece.mark === '' ? piece.text : (
            <span
                key={key}
                className={piece.mark}
            >
                {piece.text}
            </span>
        );
        const illustration: Illustration = diagram ?? this;
        const gloss = this.glossary.find(name);
        const noted = notes.shown && notes.of(illustration.place(name)) !== '';
        const lit = illustration.$lit;
        const className = [piece.mark, name === lit.name ? 'pa-lit' : '', lit.over && name === lit.name ? 'pa-over' : '', noted ? 'pa-noted' : ''].filter(Boolean).join(' ');
        const end = { ...at, column: piece.end ?? at.column + [...piece.text].length };
        if (gloss?.address === undefined) return (
            <span
                key={key}
                className={className}
                title={gloss?.says || undefined}
                onMouseEnter={() => this.light(illustration, name, end)}
                onMouseLeave={() => this.dim(illustration, name)}
                {...this.attributes(name, diagram, at)}
            >
                {piece.text}
            </span>
        );
        return (
            <a
                key={key}
                className={className}
                href={gloss.address}
                title={gloss.says || undefined}
                onMouseEnter={() => this.light(illustration, name, end)}
                onMouseLeave={() => this.dim(illustration, name)}
                {...this.attributes(name, diagram, at)}
            >
                {piece.text}
            </a>
        );
    }

    attributes(_name: string, _diagram?: $Diagram, _at?: Position): HTMLAttributes<HTMLElement> {
        return {};
    }

    declared(_text: string, _diagram: $Diagram): string | undefined {
        return undefined;
    }

    spot(illustration: Illustration, lit: LitName): ReactNode {
        return (
            <span
                key="spot"
                className="pd-class-note"
                style={{ left: `calc(${lit.column} * 1ch)`, top: `calc(${lit.row} * 1lh)` }}
            >
                {this.square(illustration.place(lit.name), lit.name)}
            </span>
        );
    }

    light(illustration: Illustration, name: string, at: Position): void {
        illustration.$lit = { ...at, name, over: true };
    }

    dim(illustration: Illustration, name?: string): void {
        const lit = illustration.$lit;
        if (name === undefined) illustration.$lit = unlit;
        else if (lit.over && lit.name === name) illustration.$lit = { ...lit, over: false };
    }

    pressed(plate: Plate, event: MouseEvent<HTMLElement>): void {
        if (event.target instanceof Element && event.target.closest('a, button, textarea') !== null) return;
        this.go(this.address(plate));
    }

    turn(plate: Plate): void {
        const book = this.book;
        const address = this.address(plate);
        const given = book === undefined ? [] : [book.$is].flat();
        if (book !== undefined && given.includes(WordsAway)) book.$is = given.filter(annotation => annotation !== WordsAway);
        this.goOnceStill(address, 60);
    }

    goOnceStill(address: string, frames: number): void {
        const place = document.getElementById(address.slice(1));
        const settled = place !== null && place.getClientRects().length > 0 && !this.moving(place);
        if (settled || frames === 0) this.go(address);
        else requestAnimationFrame(() => this.goOnceStill(address, frames - 1));
    }

    moving(place: Element): boolean {
        return document.getAnimations().some(animation => animation.effect instanceof KeyframeEffect
            && animation.effect.target?.contains(place) === true
            && !(animation instanceof CSSTransition && animation.transitionProperty === 'opacity'));
    }

    go(address: string): void {
        (this.book as $Book | undefined)?.go(address);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-abstraction', 'pd-illustration');
    }
}

const drawnDiagrams = new Set<$Diagram>();

const openedDiagrams = new Set<$Diagram>();

export const opensDiagram = (event: globalThis.MouseEvent): boolean => [...drawnDiagrams].some(diagram => diagram.declaredAt(event) !== undefined);

export const restDiagrams = (): void => {
    for (const diagram of [...openedDiagrams]) diagram.rest();
};

export class $Diagram extends $Figure implements Illustration {
    override specification = new DiagramSpecification();
    override $identifier = 'abstraction';
    override $type = '.txt';
    $name = '';
    $lit: LitName = unlit;
    protected sequence: string[] = [];
    protected showing: Record<string, number> = {};
    protected _place = '';
    protected _abstraction?: $Abstraction;
    protected _number?: number;
    protected _address?: string;
    protected _file?: $Append;
    protected _listening?: AbortController;
    override get append(): $Append | undefined { return this._file ??= super.append ?? appendixFile(this.chapter, this.$identifier, this.$type); }
    get opened(): string[] { return this.sequence; }
    get drawn(): Plate | undefined { return parsePlates(this.contents).find(plate => plate.name === this.$name); }
    get abstraction(): $Abstraction | undefined {
        const append = this.append;
        if (append === undefined) return undefined;
        return this._abstraction ??= this.chapter?.text.find($Abstraction).find(abstraction => abstraction.files.includes(append));
    }
    get number(): number { return this._number ??= chapterDiagrams(this.chapter).indexOf(this) + 1; }
    get address(): string { return this._address ??= `${identifier.slug(this.chapter?.title?.name ?? '')}--${identifier.slug(this.$name)}`; }
    get caption(): string { return html.copy(this.text).trim(); }

    $Diagram(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const drawn = this.drawn;
        const abstraction = this.abstraction;
        return drawn === undefined || abstraction === undefined ? null : abstraction.figure(drawn, this);
    }

    listen(element: HTMLElement | null): void {
        this._listening?.abort();
        this._listening = element === null ? undefined : new AbortController();
        const signal = this._listening?.signal;
        if (signal === undefined) {
            drawnDiagrams.delete(this);
            return;
        }
        drawnDiagrams.add(this);
        document.addEventListener('click', event => this.openAt(event), { capture: true, signal });
        document.addEventListener('keydown', event => this.closeAt(event), { signal });
    }

    declaredAt(event: globalThis.MouseEvent): string | undefined {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return undefined;
        const words = event.target instanceof Element ? event.target.closest('.pd-paragraph a[href]') : null;
        const section = document.getElementById(this.address)?.closest('.pd-section');
        if (words === null || section === undefined || section === null || words.closest('.pd-section') !== section) return undefined;
        return this.abstraction?.declared(words.textContent ?? '', this);
    }

    openAt(event: globalThis.MouseEvent): void {
        const name = this.declaredAt(event);
        if (name === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        this.open(name);
    }

    closeAt(event: globalThis.KeyboardEvent): void {
        if (event.key !== 'Escape' || event.defaultPrevented || this.opened.length === 0) return;
        if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]') !== null) return;
        const drawn = document.getElementById(this.address);
        const box = drawn?.getBoundingClientRect();
        if (box === undefined || drawn?.checkVisibility({ visibilityProperty: true }) !== true || box.bottom <= 0 || box.top >= innerHeight) return;
        event.preventDefault();
        this.back();
    }

    open(name: string): void {
        const opened = this.opened;
        const at = opened.indexOf(name);
        this.sequence = at === -1 ? [...opened, name] : opened.slice(0, at + 1);
        this.showing = {};
        openedDiagrams.add(this);
    }

    back(): void {
        const opened = this.opened.slice(0, -1);
        this.sequence = opened;
        this.showing = {};
        if (opened.length === 0) openedDiagrams.delete(this);
    }

    rest(): void {
        this.sequence = [];
        this.showing = {};
        openedDiagrams.delete(this);
    }

    show(list: string): void {
        this.showing = { ...this.showing, [list]: (this.showing[list] ?? 0) + 1 };
    }

    shown(list: string): number {
        return this.showing[list] ?? 0;
    }

    place(...names: string[]): string {
        return [this._place, ...names].join(' / ');
    }

    protected override $Bound(): void {
        const file = this.append;
        this._place = [chapterPlace(this.chapter), file === undefined ? '' : fileName(file)].join(' / ');
        const Referent = $(referent);
        const Openable = $($Openable);
        this.annotations.add(this,
            <Referent>
                {this.address}
            </Referent>,
            <Openable />
        );
        this.annotations.define();
        super.$Bound();
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-diagram', 'pd-abstraction');
    }
}

export class DiagramSpecification extends FigureSpecification {
    @specify('a diagram names an abstraction in its file')
    $namesAnAbstractionInItsFile(diagram: $Diagram): void {
        $check(diagram.drawn !== undefined,
            `a diagram names an abstraction in its file, and "${diagram.$name}" is not one of ${diagram.$identifier}${diagram.$type}`);
    }

    @specify('a diagram is beside the abstraction that shows its file')
    $besideItsAbstraction(diagram: $Diagram): void {
        $check(diagram.abstraction !== undefined,
            `a diagram is beside the abstraction that shows its file, and no abstraction of this chapter shows ${diagram.$identifier}${diagram.$type}`);
    }

    @specify('a diagram is once in its chapter')
    $isOnce(diagram: $Diagram): void {
        $check(chapterDiagrams(diagram.chapter).filter(other => other.$name === diagram.$name).length === 1,
            `a diagram is once in its chapter, and "${diagram.$name}" is there more than once`);
    }

    @specify('the diagrams of a chapter are in the order of their file')
    $inTheirOrder(diagram: $Diagram): void {
        const placed = chapterDiagrams(diagram.chapter).filter(other => other.append === diagram.append).map(other => other.$name);
        const filed = parsePlates(diagram.contents).map(plate => plate.name).filter(name => placed.includes(name));
        $check(placed.join('\n') === filed.join('\n'),
            `the diagrams of a chapter are in the order of their file, and this chapter shows ${placed.join(', ')} where the file has ${filed.join(', ')}`);
    }
}

export class $Principal extends $Annotation {
    specification = new PrincipalSpecification();

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-principal');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class PrincipalSpecification extends AnnotationSpecification {
    @specify('a principal is an annotation on a diagram')
    $isOnADiagram(writing: $Writing): void {
        $check(writing instanceof $Diagram, 'a principal is an annotation on a diagram, and this is not one');
    }
}

export class $Openable extends $Annotation {
    specification = new OpenableSpecification();

    override defines(writing: $Writing): void {
        if (writing instanceof $Diagram && writing.opened.length > 0) writing.classes.add(this, 'pa-opened');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class OpenableSpecification extends AnnotationSpecification {
    @specify('an openable is an annotation on a diagram')
    $isOnADiagram(writing: $Writing): void {
        $check(writing instanceof $Diagram, 'an openable is an annotation on a diagram, and this is not one');
    }
}

export const Abstraction = $($Abstraction);
export const Diagram = $($Diagram);
export const Principal = $($Principal);

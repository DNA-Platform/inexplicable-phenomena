import { CSSProperties, ElementType, Fragment, MouseEvent, ReactNode } from 'react';
import { $, $Chemical, $check } from '@dna-platform/chemistry';
import { $Figure, $Writing, FigureSpecification, Referent as referent, html, identifier, specify } from '@dna-platform/public';
import { $Listing, ListingBar as listingBar } from './2.4.4-on-listings~code.tsx';
import { $Editor, WordsAway } from './2.4.3-on-editors~code.tsx';
import { notes, writings } from './1.7-on-margins~code.tsx';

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

export interface Said {
    name: string;
    tone: Tone;
    planned: boolean;
    says: string;
    address?: string;
}

export interface Plate {
    name: string;
    art: string;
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

const width = (pieces: Piece[]): number => pieces.reduce((cells, one) => cells + [...one.text].length, 0);

export class Glossary {
    protected said = new Map<string, Said>();

    constructor(entries: Entry[], address: (entry: Entry) => string | undefined = () => undefined) {
        const named = new Map<string, Entry[]>();
        for (const one of entries) {
            const key = Glossary.words(one.name).toLowerCase();
            named.set(key, [...(named.get(key) ?? []), one]);
        }
        for (const [key, all] of named) {
            const first = all.find(one => one.where === 'manual') ?? all.find(one => one.where === 'planned') ?? all[0];
            const own = all.every(one => one.where !== 'package') && all.some(one => one.where === 'manual');
            const says = all.map(one => one.says).find(one => one !== '') ?? '';
            this.said.set(key, {
                name: Glossary.words(first.name),
                tone: own ? 'tm' : all.some(one => one.typed) ? 'ty' : 'tw',
                planned: all.every(one => one.planned),
                says: says === '' ? '' : `${says[0].toUpperCase()}${says.slice(1)}.`,
                address: address(first),
            });
        }
    }

    static words(name: string): string {
        return name.replace(/^\$/u, '').replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2');
    }

    get empty(): boolean { return this.said.size === 0; }

    find(word: string): Said | undefined {
        const key = word.toLowerCase();
        const exact = this.said.get(key);
        if (exact !== undefined) return exact;
        const ending = [...this.said.entries()].filter(([one]) => one.endsWith(` ${key}`));
        return ending.length === 1 ? ending[0][1] : undefined;
    }
}

export const platesOf = (text: string): Plate[] => {
    const plates: Plate[] = [];
    for (const line of text.replace(/\r\n/gu, '\n').split('\n')) {
        const header = /^\[ (.+?) \]\s*$/u.exec(line);
        if (header !== null) {
            plates.push({ name: header[1].trim(), art: '' });
            continue;
        }
        if (plates.length === 0) plates.push({ name: '', art: '' });
        plates[plates.length - 1].art += `${line}\n`;
    }
    return plates.filter(plate => plate.art.trim() !== '');
};

export const drawingsOf = (chapter: $Writing | undefined): $Drawing[] =>
    chapter === undefined ? [] : writings(chapter).filter((writing): writing is $Drawing => writing instanceof $Drawing);

export class Art {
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
            return chars.map(ch => ({ ch, mark: Art.line(ch) || ch === '·' ? 'pd-l' : ch === ' ' ? '' : 'pd-c' }));
        });
        this.box();
        this.cells.forEach((row, y) => this.read(row, y));
        this.cells.forEach((row, y) => row.forEach((cell, x) => this.relate(cell, x, y)));
        this.rows = this.cells.map(row => {
            const pieces: Piece[] = [];
            for (const cell of row) {
                const box = cell.inside === true ? Art.inside(pieces) : undefined;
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
            const said = this.glossary.find(word);
            const tone = said?.tone === 'tm' ? 'tm' : 'ty';
            const length = [...match[0]].length;
            for (let i = 0; i < length; i += 1) Object.assign(row[start + i], { mark: `pd-b pd-${tone} pd-chip`, name: said === undefined && !this.glossary.empty ? undefined : word });
            for (let i = 1; i <= [...word].length; i += 1) row[start + i].mark = `pd-t pd-${tone} pd-chip${said?.planned ? ' pd-p' : ''}`;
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
                const said = this.glossary.find(word);
                for (let i = 0; i < word.length; i += 1) Object.assign(row[offset + i], { mark: `pd-n pd-${this.tone(word, false)}${said?.planned ? ' pd-p' : ''}`, name: row[offset + i].name ?? word });
                from = to;
            }
        }
        for (const match of text.matchAll(/\b(?:holds many|has one|is a type of|is a|stands in it)\b/gu)) {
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

export class $Abstraction extends $Listing {
    override $identifier = 'abstraction';
    protected drawings = ['.txt'];
    $lit = '';
    $spot = '';
    $over = '';
    override get component(): ElementType { return Abstraction; }
    override get files() { return super.files.filter(file => this.drawings.includes(file.$type)); }
    get glossary(): Glossary { return unnamed; }
    get plates(): Plate[] {
        const file = this.openFile;
        return file === undefined ? [] : platesOf(html.copy(file.text));
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined || this.hidden) return null;
        const Bar = $(listingBar);
        const plates = this.plates;
        return (
            <>
                {this.$illustrator === undefined ? <Bar listing={this} /> : this.options()}
                <div className="pd-plates">
                    {plates.map((plate, index) => this.plate(plate, index))}
                </div>
            </>
        );
    }

    override options(): ReactNode {
        return null;
    }

    drawingOf(plate: Plate): $Drawing | undefined {
        const file = this.openFile;
        return plate.name === '' ? undefined : drawingsOf(this.chapter).find(drawing => drawing.$name === plate.name && drawing.append === file);
    }

    address(plate: Plate): string {
        return `#${this.drawingOf(plate)?.address ?? identifier.slug(this.chapter?.title?.name ?? '')}`;
    }

    lit(index: number): string {
        const [at] = this.$spot.split(':').map(Number);
        return this.$lit !== '' && at === index ? this.$lit : '';
    }

    plate(plate: Plate, index: number): ReactNode {
        const what = plate.name === '' ? 'this abstraction' : plate.name;
        const place = this.place(...(plate.name === '' ? [] : [`[ ${plate.name} ]`]));
        const lit = this.lit(index);
        const drawing = this.drawingOf(plate);
        const art = new Art(plate.art, this.glossary);
        return (
            <section
                key={index}
                className="pd-plate"
                data-drawing={plate.name}
                style={this.columns(art)}
                onClick={event => this.pressed(plate, event)}
            >
                <span className="pd-plate-note">
                    {this.square(place, what)}
                </span>
                {plate.name === '' ? null : this.heading(this.title(plate))}
                {this.art(art, index)}
                {drawing === undefined ? null : this.foot(plate, drawing)}
                {this.noting.includes(place) ? this.writing(place, what) : null}
                {lit !== '' && this.noting.includes(this.place(lit)) ? this.writing(this.place(lit), lit) : null}
            </section>
        );
    }

    figure(plate: Plate, drawing: $Drawing): ReactNode {
        const index = this.plates.findIndex(one => one.name === plate.name);
        const art = new Art(plate.art, this.glossary);
        return (
            <section
                className="pd-plate"
                data-drawing={plate.name}
                style={this.columns(art)}
                onClick={event => drawing.bring(event)}
            >
                {this.heading(this.bracketed(plate))}
                {this.art(art, index)}
                {this.caption(drawing)}
            </section>
        );
    }

    columns(art: Art): CSSProperties {
        return { ['--columns']: Math.max(art.width, 62) } as CSSProperties;
    }

    art(art: Art, index: number): ReactNode {
        const [, y, x] = this.$spot.split(':').map(Number);
        const lit = this.lit(index);
        return (
            <pre className="pd-art">
                {art.rows.map((row, line) => (
                    <Fragment key={line}>
                        {row.map((piece, column) => this.piece(piece, column, index, line, width(row.slice(0, column))))}
                        {'\n'}
                    </Fragment>
                ))}
                {lit === '' ? null : this.spot(lit, y, x)}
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

    caption(drawing: $Drawing): ReactNode {
        return (
            <p className="pd-caption">
                <span className="pd-label">
                    {`Figure ${drawing.number}`}
                </span>
                {drawing.caption}
            </p>
        );
    }

    foot(plate: Plate, drawing: $Drawing): ReactNode {
        return (
            <>
                <button
                    type="button"
                    className="pd-to-figure"
                    aria-label={`Figure ${drawing.number} in the chapter`}
                    onClick={() => this.turn(plate)}
                />
                {this.caption(drawing)}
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

    piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode {
        const parts = piece.parts;
        if (parts !== undefined) return (
            <span
                key={key}
                className={piece.mark}
            >
                {parts.map((part, at) => this.piece(part, at, plate, y, start + width(parts.slice(0, at))))}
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
        const said = this.glossary.find(name);
        const noted = notes.shown && notes.of(this.place(name)) !== '';
        const className = [piece.mark, name === this.$lit ? 'pa-lit' : '', name === this.$over ? 'pa-over' : '', noted ? 'pa-noted' : ''].filter(Boolean).join(' ');
        const spot = `${plate}:${y}:${piece.end ?? start + [...piece.text].length}`;
        if (said?.address === undefined) return (
            <span
                key={key}
                className={className}
                title={said?.says || undefined}
                onMouseEnter={() => this.light(name, spot)}
                onMouseLeave={() => this.dim(name)}
            >
                {piece.text}
            </span>
        );
        return (
            <a
                key={key}
                className={className}
                href={said.address}
                target="_blank"
                rel="noopener"
                title={said.says || undefined}
                onMouseEnter={() => this.light(name, spot)}
                onMouseLeave={() => this.dim(name)}
            >
                {piece.text}
            </a>
        );
    }

    spot(name: string, y: number, x: number): ReactNode {
        return (
            <span
                key="spot"
                className="pd-class-note"
                style={{ left: `calc(${x} * 1ch)`, top: `calc(${y} * 1lh)` }}
            >
                {this.square(this.place(name), name)}
            </span>
        );
    }

    light(name: string, spot: string): void {
        if (this.$lit !== name) this.$lit = name;
        if (this.$spot !== spot) this.$spot = spot;
        if (this.$over !== name) this.$over = name;
    }

    dim(name: string): void {
        if (this.$over === name) this.$over = '';
    }

    pressed(plate: Plate, event: MouseEvent<HTMLElement>): void {
        if (event.target instanceof Element && event.target.closest('a, button, textarea') !== null) return;
        this.go(this.address(plate));
    }

    turn(plate: Plate): void {
        const book = this.book;
        const address = this.address(plate);
        const said = book === undefined ? [] : [book.$is].flat();
        if (book !== undefined && said.includes(WordsAway)) book.$is = said.filter(annotation => annotation !== WordsAway);
        this.goOnceSettled(address, 60);
    }

    goOnceSettled(address: string, frames: number): void {
        const place = document.getElementById(address.slice(1));
        const settled = place !== null && place.getClientRects().length > 0 && !this.moving(place);
        if (settled || frames === 0) this.go(address);
        else requestAnimationFrame(() => this.goOnceSettled(address, frames - 1));
    }

    moving(place: Element): boolean {
        return document.getAnimations().some(animation => animation.effect instanceof KeyframeEffect
            && animation.effect.target?.contains(place) === true
            && !(animation instanceof CSSTransition && animation.transitionProperty === 'opacity'));
    }

    go(address: string): void {
        if (location.hash !== address) location.assign(address);
        else document.getElementById(address.slice(1))?.scrollIntoView();
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-abstraction', 'pd-illustration');
    }
}

export class $Drawing extends $Figure {
    override specification = new DrawingSpecification();
    override $identifier = 'abstraction';
    override $type = '.txt';
    $name = '';
    get drawn(): Plate | undefined { return platesOf(this.contents).find(plate => plate.name === this.$name); }
    get abstraction(): $Abstraction | undefined {
        const append = this.append;
        return append === undefined ? undefined : this.chapter?.text.find($Abstraction).find(abstraction => abstraction.files.includes(append));
    }
    get number(): number { return drawingsOf(this.chapter).indexOf(this) + 1; }
    get address(): string { return `${identifier.slug(this.chapter?.title?.name ?? '')}--${identifier.slug(this.$name)}`; }
    get caption(): string { return html.copy(this.text).trim(); }

    $Drawing(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const drawn = this.drawn;
        const abstraction = this.abstraction;
        return drawn === undefined || abstraction === undefined ? null : abstraction.figure(drawn, this);
    }

    bring(event: MouseEvent<HTMLElement>): void {
        if (event.target instanceof Element && event.target.closest('a, button, textarea') !== null) return;
        const editor = this.book?.annotations.expressed($Editor);
        const append = this.append;
        if (editor === undefined || append === undefined) return;
        if (editor.$openFile !== append) editor.$openFile = append;
        requestAnimationFrame(() => requestAnimationFrame(() => this.reveal()));
    }

    reveal(): void {
        const plate = [...document.querySelectorAll<HTMLElement>('.pd-illustrator .pd-plate')].find(one => one.dataset.drawing === this.$name && one.getClientRects().length > 0);
        const plates = plate?.closest<HTMLElement>('.pd-plates');
        if (plate === undefined || plates === null || plates === undefined) return;
        plates.scrollTop += plate.getBoundingClientRect().top - plates.getBoundingClientRect().top - 14;
    }

    protected override $Bound(): void {
        const Referent = $(referent);
        this.annotations.add(this,
            <Referent>
                {this.address}
            </Referent>
        );
        this.annotations.define();
        super.$Bound();
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-drawing', 'pd-abstraction');
    }
}

export class DrawingSpecification extends FigureSpecification {
    @specify('a drawing names one its file holds')
    $namesOneItsFileHolds(drawing: $Drawing): void {
        $check(drawing.drawn !== undefined,
            `a drawing names one its file holds, and "${drawing.$name}" is not one of ${drawing.$identifier}${drawing.$type}`);
    }

    @specify('a drawing stands beside the abstraction that shows its file')
    $besideItsAbstraction(drawing: $Drawing): void {
        $check(drawing.abstraction !== undefined,
            `a drawing stands beside the abstraction that shows its file, and no abstraction of this chapter shows ${drawing.$identifier}${drawing.$type}`);
    }

    @specify('a drawing stands once in its chapter')
    $standsOnce(drawing: $Drawing): void {
        $check(drawingsOf(drawing.chapter).filter(one => one.$name === drawing.$name).length === 1,
            `a drawing stands once in its chapter, and "${drawing.$name}" stands more than once`);
    }

    @specify('the drawings of a chapter stand in the order of their file')
    $inTheirOrder(drawing: $Drawing): void {
        const placed = drawingsOf(drawing.chapter).filter(one => one.append === drawing.append).map(one => one.$name);
        const filed = platesOf(drawing.contents).map(plate => plate.name).filter(name => placed.includes(name));
        $check(placed.join('\n') === filed.join('\n'),
            `the drawings of a chapter stand in the order of their file, and this chapter shows ${placed.join(', ')} where the file holds ${filed.join(', ')}`);
    }
}

export const Abstraction = $($Abstraction);
export const Drawing = $($Drawing);

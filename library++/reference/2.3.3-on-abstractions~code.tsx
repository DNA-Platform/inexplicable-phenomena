import { CSSProperties, ElementType, Fragment, MouseEvent, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { html, identifier } from '@dna-platform/public';
import { $Listing, ListingBar as listingBar } from './2.4.4-on-listings~code.tsx';
import { notes } from './1.7-on-margins~code.tsx';

export type Tone = 'tw' | 'ty' | 'tm';

export interface Entry {
    name: string;
    where: string;
    chapter: string;
    typed: boolean;
    planned: boolean;
    says: string;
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
    about: string;
    art: string;
}

interface Cell {
    ch: string;
    mark: string;
    name?: string;
    box?: boolean;
    inside?: boolean;
}

export interface Piece {
    text: string;
    mark: string;
    name?: string;
}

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
        const header = /^\[ (.+?) \](?: {2,}(.+?))?\s*$/u.exec(line);
        if (header !== null) {
            plates.push({ name: header[1].trim(), about: header[2]?.trim() ?? '', art: '' });
            continue;
        }
        if (plates.length === 0) plates.push({ name: '', about: '', art: '' });
        plates[plates.length - 1].art += `${line}\n`;
    }
    return plates.filter(plate => plate.art.trim() !== '');
};

export class Drawing {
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
            return chars.map(ch => ({ ch, mark: Drawing.line(ch) || ch === '·' ? 'pd-l' : ch === ' ' ? '' : 'pd-c' }));
        });
        this.box();
        this.cells.forEach((row, y) => this.read(row, y));
        this.cells.forEach((row, y) => row.forEach((cell, x) => this.relate(cell, x, y)));
        this.rows = this.cells.map(row => {
            const pieces: Piece[] = [];
            for (const cell of row) {
                const mark = cell.inside === true ? `${cell.mark} pd-in`.trim() : cell.mark;
                const last = pieces[pieces.length - 1];
                if (last !== undefined && last.mark === mark && last.name === cell.name) last.text += cell.ch;
                else pieces.push({ text: cell.ch, mark, name: cell.name });
            }
            return pieces;
        });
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
        for (const match of text.matchAll(/holds many|has one|is a(?! type)|is a type of|stands in it/gu)) {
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
    protected drawings = ['.txt'];
    $lit = '';
    $spot = '';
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
                    {plates.map((plate, index) => this.plate(plate, index, plates))}
                </div>
            </>
        );
    }

    override options(): ReactNode {
        return null;
    }

    plate(plate: Plate, index: number, plates: Plate[]): ReactNode {
        const drawing = new Drawing(plate.art, this.glossary);
        const menu = plates.length > 1;
        const what = plate.name === '' ? 'this abstraction' : plate.name;
        const place = this.place(...(plate.name === '' ? [] : [`[ ${plate.name} ]`]));
        const [at, y, x] = this.$spot.split(':').map(Number);
        const lit = this.$lit !== '' && at === index ? this.$lit : '';
        return (
            <section
                key={index}
                className="pd-plate"
                style={{ ['--columns']: Math.max(drawing.width, 62) } as CSSProperties}
                onClick={event => this.pressed(plate, event)}
            >
                <span className="pd-plate-note">
                    {this.square(place, what)}
                </span>
                <pre className="pd-art">
                    {menu ? this.menu(plate, plates) : null}
                    {drawing.rows.map((row, line) => (
                        <Fragment key={line}>
                            {row.map((piece, column) => this.piece(piece, column, index, line + (menu ? 2 : 0), row.slice(0, column).reduce((cells, one) => cells + [...one.text].length, 0)))}
                            {'\n'}
                        </Fragment>
                    ))}
                    {lit === '' ? null : this.spot(lit, y, x)}
                </pre>
                {this.noting.includes(place) ? this.writing(place, what) : null}
                {lit !== '' && this.noting.includes(this.place(lit)) ? this.writing(this.place(lit), lit) : null}
            </section>
        );
    }

    menu(plate: Plate, plates: Plate[]): ReactNode {
        return (
            <>
                {' '}
                {plates.map((one, at) => (
                    <Fragment key={at}>
                        {at === 0 ? null : '   '}
                        {one === plate ? this.title(one) : this.other(one, at)}
                    </Fragment>
                ))}
                {'\n\n'}
            </>
        );
    }

    about(plate: Plate): string {
        return plate.about !== '' ? plate.about : this.chapter?.title?.name ?? '';
    }

    title(plate: Plate): ReactNode {
        return (
            <a
                className="pd-on"
                href={`#${identifier.slug(this.about(plate))}`}
                onClick={event => this.turned(plate, event)}
            >
                {`[ ${plate.name} ]`}
            </a>
        );
    }

    other(plate: Plate, at: number): ReactNode {
        return (
            <button
                type="button"
                className="pd-m"
                onClick={event => this.show(at, event)}
            >
                {plate.name}
            </button>
        );
    }

    piece(piece: Piece, key: number, plate: number, y: number, start: number): ReactNode {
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
        const noted = notes.of(this.place(name)) !== '';
        const className = [piece.mark, name === this.$lit ? 'pa-lit' : '', noted ? 'pa-noted' : ''].filter(Boolean).join(' ');
        const spot = `${plate}:${y}:${start + [...piece.text].length}`;
        if (said?.address === undefined) return (
            <span
                key={key}
                className={className}
                title={said?.says || undefined}
                onMouseEnter={() => this.light(name, spot)}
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
    }

    pressed(plate: Plate, event: MouseEvent<HTMLElement>): void {
        if (event.target instanceof Element && event.target.closest('a, button, textarea') !== null) return;
        this.turn(plate);
    }

    turned(plate: Plate, event: MouseEvent<HTMLAnchorElement>): void {
        event.preventDefault();
        this.turn(plate);
    }

    turn(plate: Plate): void {
        const page = document.querySelector('.pa-page.pa-open');
        const about = plate.about.toLowerCase();
        const section = about === '' ? undefined : [...(page?.querySelectorAll('.pd-heading') ?? [])].find(heading => heading.textContent?.trim().toLowerCase() === about);
        (section ?? page?.querySelector('.pd-title'))?.scrollIntoView({ block: 'start' });
    }

    show(at: number, event: MouseEvent<HTMLButtonElement>): void {
        const plates = event.currentTarget.closest('.pd-plates');
        const plate = plates?.children[at];
        if (plates instanceof HTMLElement && plate instanceof HTMLElement) plates.scrollTop += plate.getBoundingClientRect().top - plates.getBoundingClientRect().top - 14;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-abstraction', 'pd-illustration');
    }
}

export const Abstraction = $($Abstraction);

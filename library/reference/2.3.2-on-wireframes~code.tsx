import { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Append, $Figure, $Writing, Reference as reference, Word as word } from '@dna-platform/public';
import { writings } from './1.7-on-margins~code.tsx';
import { enclosingPlace } from './2-on-books~code.tsx';
import { appendixFile } from './2.4.1-on-appendices~code.tsx';

export interface Part {
    name: string;
    kind: string;
    lines?: number;
    marks?: number;
    plates?: number[];
}

export interface Region extends Part {
    says: string;
    captions?: Record<string, string>;
    covered?: boolean;
    parts?: Part[];
    boxes: Record<string, number[]>;
}

export interface Plan {
    title: string;
    devices: Record<string, { caption: string; ratio: number; media?: string }>;
    regions: Region[];
}

export const planRegion = (plan: Plan, name: string): Region | undefined =>
    name === '' ? undefined : plan.regions.find(region => region.name === name || (region.parts ?? []).some(part => part.name === name));

export const planDevice = (plan: Plan, device: string, name: string): string => {
    const devices = Object.keys(plan.devices);
    if (devices.length === 0) return '';
    if (!devices.includes(device)) return planDevice(plan, devices[0], name);
    const region = planRegion(plan, name);
    const fits = (d: string): boolean => region === undefined || region.boxes[d] !== undefined;
    return fits(device) ? device : devices.find(fits) ?? device;
};

export const sliding = (plan: Plan, device: string): boolean => plan.regions.some(region => region.boxes[`${device} slid`] !== undefined);

export const chapterWireframes = (chapter: $Writing | undefined): $Wireframe[] =>
    chapter === undefined ? [] : writings(chapter).filter((writing): writing is $Wireframe => writing instanceof $Wireframe);

export class $Wireframe extends $Figure {
    $device = '';
    chosen = '';
    $lit = '';
    $slid = false;
    protected places: Record<string, string> = {};
    protected _file?: $Append;
    override get append(): $Append | undefined { return this._file ??= super.append ?? appendixFile(this.chapter, this.$identifier, this.$type); }
    get plan(): Plan {
        try {
            return JSON.parse(this.contents);
        } catch {
            return { title: '', devices: {}, regions: [] };
        }
    }

    get name(): string { return this.plan.title; }
    $Wireframe(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
        void this[next]('mount').then(() => {
            const fits = Object.entries(this.plan.devices).find(([, device]) => device.media !== undefined && matchMedia(device.media).matches);
            if (this.$device === '' && fits !== undefined) this.$device = fits[0];
        });
    }

    override write(): ReactNode {
        const plan = this.plan;
        const devices = Object.keys(plan.devices);
        const device = planDevice(plan, this.$device, this.$lit);
        const chosen = plan.regions.find(region => region.name === this.chosen);
        const told = chosen ?? planRegion(plan, this.$lit);
        const style = { '--ratio': plan.devices[device]?.ratio ?? 1 } as CSSProperties;
        const captions = [...devices.map(name => ({ says: plan.devices[name].caption, said: told === undefined && name === device })), ...plan.regions.flatMap(region => [{ says: region.says, said: region === told && region.captions?.[device] === undefined }, ...Object.entries(region.captions ?? {}).map(([name, says]) => ({ says, said: region === told && name === device }))])];
        return (
            <>
                <span className="pd-wireframe-head">
                    <span className="pd-wireframe-title">
                        {plan.title}
                    </span>
                </span>
                <span
                    className="pd-frame"
                    data-device={device}
                    style={style}
                >
                    {plan.regions.map(region => this.region(region, device, chosen))}
                </span>
                <span className="pd-caption">
                    {captions.map(({ says, said }, index) => (
                        <span
                            key={index}
                            aria-hidden={!said}
                        >
                            {says}
                        </span>
                    ))}
                </span>
            </>
        );
    }

    region(region: Region, device: string, chosen: Region | undefined): ReactNode {
        const slid = this.$slid && sliding(this.plan, device);
        const box = (slid ? region.boxes[`${device} slid`] : undefined) ?? region.boxes[device];
        if (box === undefined) return null;
        const [left, top, width, height] = box;
        const covered = slid && region.covered === true;
        const address = this.address(region.name);
        return (
            <span
                key={region.name}
                className={['pd-region', `pd-region-${region.kind}`, covered ? 'pd-covered' : '', region.name === this.$lit ? 'pd-lit' : '', region === chosen ? 'pd-chosen' : ''].filter(Boolean).join(' ')}
                data-region={region.name}
                style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                onKeyDown={event => this.key(event, region, device)}
            >
                {address === undefined ? (
                    <span
                        className="pd-region-name"
                        role="button"
                        tabIndex={0}
                        aria-pressed={region === chosen}
                        onClick={event => {
                            event.preventDefault();
                            this.press(region, device);
                        }}
                    >
                        {region.name}
                    </span>
                ) : (
                    <span className="pd-region-name">
                        {this.sectionReference(address, region.name)}
                    </span>
                )}
                {region.parts === undefined ? this.fill(region) : region.parts.map(part => (
                    <span
                        key={part.name}
                        className={['pd-part', `pd-part-${part.kind}`, part.name === this.$lit ? 'pd-lit' : ''].filter(Boolean).join(' ')}
                        data-part={part.name}
                    >
                        {this.fill(part)}
                        {this.sectionReference(this.address(part.name), part.name)}
                    </span>
                ))}
            </span>
        );
    }

    sectionReference(address: string | undefined, name: string): ReactNode {
        if (address === undefined) return null;
        const Word = $(word);
        const Reference = $(reference);
        return (
            <Word>
                <Reference>{address}</Reference>
                {name}
            </Word>
        );
    }

    fill(part: Part): ReactNode {
        return (
            <>
                {part.plates === undefined ? this.lines(part.lines ?? 0) : part.plates.map((lines, plate) => (
                    <span
                        key={plate}
                        className="pd-plate"
                    >
                        {this.lines(lines)}
                    </span>
                ))}
                {Array.from({ length: part.marks ?? 0 }, (_, index) => (
                    <span
                        key={index}
                        className="pd-part-mark"
                    />
                ))}
            </>
        );
    }

    lines(count: number): ReactNode {
        return Array.from({ length: count }, (_, index) => (
            <span
                key={index}
                className="pd-line"
            />
        ));
    }

    press(region: Region, device: string): void {
        const slides = region.boxes[`${device} slid`] !== undefined;
        this.$slid = slides ? !this.$slid : false;
        this.chosen = this.chosen === region.name && !slides ? '' : region.name;
    }

    key(event: KeyboardEvent, region: Region, device: string): void {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const target = event.target;
        if (!(target instanceof HTMLAnchorElement)) {
            event.preventDefault();
            this.press(region, device);
        } else if (event.key === ' ') {
            event.preventDefault();
            target.click();
        }
    }

    address(name: string): string | undefined {
        return this.places[name];
    }

    protected override $Bound(): void {
        const append = this.append;
        const others = chapterWireframes(this.chapter).filter(wireframe => wireframe !== this && wireframe.append === append);
        const names = this.plan.regions.flatMap(region => [region.name, ...(region.parts ?? []).map(part => part.name)]);
        const places: Record<string, string> = {};
        for (const name of names) {
            const wireframe = name === this.$lit ? undefined : others.find(other => other.$lit === name);
            const place = wireframe === undefined ? undefined : enclosingPlace(wireframe);
            if (place !== undefined) places[name] = place;
        }
        this.places = places;
        super.$Bound();
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-wireframe');
    }
}

export const Wireframe = $($Wireframe);

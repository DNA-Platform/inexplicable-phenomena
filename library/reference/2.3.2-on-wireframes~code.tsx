import { CSSProperties, ReactNode } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Figure } from '@dna-platform/public';

export interface Region {
    name: string;
    kind: string;
    says: string;
    captions?: Record<string, string>;
    lines: number;
    covered?: boolean;
    plates?: number[];
    boxes: Record<string, number[]>;
}

export interface Plan {
    title: string;
    devices: Record<string, { caption: string; ratio: number; media?: string }>;
    regions: Region[];
}

export class $Wireframe extends $Figure {
    $device = '';
    $chosen = '';
    $slid = false;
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
        const device = devices.includes(this.$device) ? this.$device : devices[0] ?? '';
        const chosen = plan.regions.find(region => region.name === this.$chosen);
        const style = { '--ratio': plan.devices[device]?.ratio ?? 1 } as CSSProperties;
        const captions = [...devices.map(name => ({ says: plan.devices[name].caption, said: chosen === undefined && name === device })), ...plan.regions.flatMap(region => [{ says: region.says, said: region === chosen && region.captions?.[device] === undefined }, ...Object.entries(region.captions ?? {}).map(([name, says]) => ({ says, said: region === chosen && name === device }))])];
        return (
            <>
                <span className="pd-wireframe-head">
                    <span className="pd-wireframe-title">
                        {plan.title}
                    </span>
                    <span className="pd-devices">
                        {devices.map(name => (
                            <button
                                key={name}
                                type="button"
                                className={`pd-device pd-${name}`}
                                aria-label={name}
                                aria-pressed={name === device}
                                onClick={() => this.show(name)}
                            />
                        ))}
                    </span>
                </span>
                <span
                    className="pd-frame"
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
        const box = (this.$slid ? region.boxes[`${device} slid`] : undefined) ?? region.boxes[device];
        if (box === undefined) return null;
        const [left, top, width, height] = box;
        const covered = this.$slid && region.covered === true;
        return (
            <button
                key={region.name}
                type="button"
                className={['pd-region', `pd-region-${region.kind}`, covered ? 'pd-covered' : ''].filter(Boolean).join(' ')}
                aria-pressed={region === chosen}
                style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                onClick={() => this.press(region, device)}
            >
                <span className="pd-region-name">
                    {region.name}
                </span>
                {region.plates === undefined ? this.lines(region.lines) : region.plates.map((lines, plate) => (
                    <span
                        key={plate}
                        className="pd-plate"
                    >
                        {this.lines(lines)}
                    </span>
                ))}
            </button>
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

    show(device: string): void {
        this.$device = device;
        this.$chosen = '';
        this.$slid = false;
    }

    press(region: Region, device: string): void {
        const slides = region.boxes[`${device} slid`] !== undefined;
        this.$slid = slides ? !this.$slid : false;
        this.$chosen = this.$chosen === region.name && !slides ? '' : region.name;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-wireframe');
    }
}

export const Wireframe = $($Wireframe);

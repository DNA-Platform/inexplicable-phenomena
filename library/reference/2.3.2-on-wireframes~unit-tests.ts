import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { $Wireframe, Plan, planDevice, planRegion, sliding } from './2.3.2-on-wireframes~code.tsx';

const plan: Plan = {
    title: 'The Three Regions',
    devices: {
        desktop: { caption: 'three columns', ratio: 1.75 },
        tablet: { caption: 'two columns', ratio: 0.7 },
        phone: { caption: 'one column', ratio: 0.5 },
    },
    regions: [
        {
            name: 'Navigator',
            kind: 'navigator',
            says: 'the navigator',
            parts: [{ name: 'Contents', kind: 'contents', lines: 5 }, { name: 'Annotations', kind: 'annotations', lines: 3 }],
            boxes: { desktop: [3, 5, 17, 90], tablet: [4, 3, 24, 94] },
        },
        {
            name: 'Page',
            kind: 'page',
            says: 'the page',
            lines: 14,
            boxes: { desktop: [22, 5, 44, 90], tablet: [30, 3, 66, 58], phone: [5, 4, 90, 60] },
        },
        {
            name: 'Illustrator',
            kind: 'illustrator',
            says: 'the illustrator',
            parts: [{ name: 'Tabs', kind: 'tabs', marks: 2 }],
            boxes: { desktop: [68, 5, 29, 90], phone: [5, 68, 90, 28], 'desktop slid': [22, 5, 75, 90] },
        },
    ],
};

describe('a name of a plan is a region or a part of a region', () => {
    it('finds the region of that name', () => {
        assert.equal(planRegion(plan, 'Page')?.name, 'Page');
    });

    it('finds the region that has the part of that name', () => {
        assert.equal(planRegion(plan, 'Annotations')?.name, 'Navigator');
        assert.equal(planRegion(plan, 'Tabs')?.name, 'Illustrator');
    });

    it('finds nothing for no name and for a name that the plan does not have', () => {
        assert.equal(planRegion(plan, ''), undefined);
        assert.equal(planRegion(plan, 'Footer'), undefined);
    });
});

describe('a wireframe shows a device on which its lit region has a place', () => {
    it('shows the device that was asked for when nothing is lit', () => {
        assert.equal(planDevice(plan, 'phone', ''), 'phone');
    });

    it('shows the first device when none was asked for, or one that the plan does not have', () => {
        assert.equal(planDevice(plan, '', ''), 'desktop');
        assert.equal(planDevice(plan, 'watch', 'Page'), 'desktop');
    });

    it('shows the device that was asked for when the lit region has a place on it', () => {
        assert.equal(planDevice(plan, 'tablet', 'Navigator'), 'tablet');
        assert.equal(planDevice(plan, 'phone', 'Tabs'), 'phone');
    });

    it('shows the first device that has the lit region when the device that was asked for does not', () => {
        assert.equal(planDevice(plan, 'phone', 'Navigator'), 'desktop');
        assert.equal(planDevice(plan, 'phone', 'Contents'), 'desktop');
        assert.equal(planDevice(plan, 'tablet', 'Illustrator'), 'desktop');
    });
});

describe('a wireframe with a device in its markup', () => {
    class $PlannedWireframe extends $Wireframe {
        override get plan(): Plan { return plan; }
    }
    const PlannedWireframe = $($PlannedWireframe);
    const frame = (device: string): { device?: string; regions: string[]; boxes: string[] } => {
        const drawn = renderToString(createElement(PlannedWireframe, { device } as never));
        return {
            device: /data-device="([^"]*)"/u.exec(drawn)?.[1],
            regions: [...drawn.matchAll(/data-region="([^"]*)"/gu)].map(([, name]) => name),
            boxes: [...drawn.matchAll(/left:([\d.]+)%;top:([\d.]+)%;width:([\d.]+)%;height:([\d.]+)%/gu)].map(([, ...box]) => box.join(' ')),
        };
    };

    it('shows the regions that have a place on that device, each at its place', () => {
        assert.deepEqual(frame('desktop'), { device: 'desktop', regions: ['Navigator', 'Page', 'Illustrator'], boxes: ['3 5 17 90', '22 5 44 90', '68 5 29 90'] });
        assert.deepEqual(frame('tablet'), { device: 'tablet', regions: ['Navigator', 'Page'], boxes: ['4 3 24 94', '30 3 66 58'] });
        assert.deepEqual(frame('phone'), { device: 'phone', regions: ['Page', 'Illustrator'], boxes: ['5 4 90 60', '5 68 90 28'] });
    });
});

describe('a region slides on a device that has a second place for it', () => {
    it('slides on the desktop and on no other device', () => {
        assert.equal(sliding(plan, 'desktop'), true);
        assert.equal(sliding(plan, 'tablet'), false);
        assert.equal(sliding(plan, 'phone'), false);
    });
});

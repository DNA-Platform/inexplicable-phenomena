import { boxes, errors, pointed, resize, simulated } from './2.4.8-on-tests~simulated-window.ts';
import { createRequire } from 'node:module';
import { mock } from 'node:test';
import { act, createElement, type ComponentType } from 'react';

type Target = Element | string;
type Held = { ctrlKey?: boolean; shiftKey?: boolean; metaKey?: boolean };
type Bookmarked = { $bookmark: string | undefined };
type Box = { left: number; top: number; width: number; height: number };
export type Place = { address?: string; width?: number; height?: number; boxes?: Record<string, Box> };

const { createRoot } = createRequire(import.meta.url)('react-dom/client') as typeof import('react-dom/client');
const frame = 16;
const immediate = setImmediate;
const resting = (): Promise<void> => new Promise(done => { immediate(done); });
const reported = (): Promise<void> => new Promise(done => { simulated.setTimeout(done, 1); });
const shared = { bubbles: true, cancelable: true, button: 0, clientX: 5, clientY: 5 };
const pointer = { ...shared, pointerType: 'mouse', isPrimary: true };
mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'], now: Date.now() });

const addressOf = ({ pathname, hash }: { pathname: string; hash: string }): string => `${decodeURIComponent(pathname)}${decodeURIComponent(hash)}`;
const elementOf = (target: Target): Element => typeof target === 'string' ? firstElement(target) : target;
const firstElement = (selector: string): Element => {
    const found = document.querySelector(selector);
    if (found === null) throw new Error(`nothing on the page is ${selector}`);
    return found;
};

export class SimulatedPage {
    protected static current?: SimulatedPage;
    protected root = createRoot(document.body.appendChild(document.createElement('div')));
    protected visit = (): void => { if (this.book.$bookmark !== addressOf(location)) this.book.$bookmark = addressOf(location); };

    protected constructor(protected book: Bookmarked) {}

    static async close(): Promise<void> {
        await SimulatedPage.unload();
        localStorage.clear();
        sessionStorage.clear();
    }

    static async unload(): Promise<void> {
        const page = SimulatedPage.current;
        SimulatedPage.current = undefined;
        if (page === undefined) return;
        removeEventListener('hashchange', page.visit);
        removeEventListener('popstate', page.visit);
        await act(async () => { page.root.unmount(); });
        document.body.replaceChildren();
        boxes.clear();
        errors.splice(0);
        Object.assign(pointed, { element: undefined, at: undefined });
        CSS.highlights.clear();
    }

    static async open(book: Bookmarked, component: ComponentType, { address = '/a-book/', width = 1540, height = 884, boxes: placed = {} }: Place): Promise<SimulatedPage> {
        resize(width, height);
        for (const [selector, box] of Object.entries(placed)) boxes.set(selector, box);
        history.replaceState(null, '', address);
        book.$bookmark = addressOf(location);
        const page = new SimulatedPage(book);
        SimulatedPage.current = page;
        addEventListener('hashchange', page.visit);
        addEventListener('popstate', page.visit);
        await page.act(() => page.root.render(createElement(component)));
        return page;
    }

    get address(): string { return addressOf(location); }

    element(selector: string): Element { return firstElement(selector); }
    all(selector: string): Element[] { return [...document.querySelectorAll(selector)]; }
    seen(selector: string): Element[] { return this.all(selector).filter(element => element.checkVisibility({ visibilityProperty: true })); }
    words(selector: string): string[] { return this.seen(selector).map(({ textContent }) => textContent.replace(/\s+/gu, ' ').trim()); }

    highlighted(name: string): string[] {
        return [...CSS.highlights.get(name) ?? []].map(({ startContainer, startOffset, endContainer, endOffset }) => {
            const range = document.createRange();
            range.setStart(startContainer, startOffset);
            range.setEnd(endContainer, endOffset);
            return range.toString();
        });
    }

    interactive(name: string, within = 'body'): Element {
        const found = this.seen(`${within} a[href], ${within} button, ${within} [role="button"]`).find(element => (element.getAttribute('aria-label') ?? element.textContent).trim() === name);
        if (found === undefined) throw new Error(`no link or button in ${within} is named ${name}`);
        return found;
    }

    async click(target: Target, held: Held = {}): Promise<void> { await this.hold(target, 0, held); }

    async clickWords(target: Target, words: string): Promise<void> { await this.hold(target, 0, {}, words); }

    async hold(target: Target, time: number, held: Held = {}, words = ''): Promise<void> {
        await this.down(target, time, words);
        await this.up(target, held);
    }

    async down(target: Target, time = 0, words = ''): Promise<void> {
        const element = elementOf(target);
        pointed.at = words === '' ? undefined : this.middleOf(element, words);
        await this.act(() => {
            this.point(element);
            const at = this.at(element);
            element.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, ...at, buttons: 1 }));
            if (!element.dispatchEvent(new MouseEvent('mousedown', { ...shared, ...at, buttons: 1 }))) return;
            const reached = element.closest<HTMLElement>('a[href], button, input, select, textarea, [tabindex]');
            if (reached === null) (document.activeElement as HTMLElement | null)?.blur();
            else reached.focus();
        }, time);
    }

    async up(target: Target, held: Held = {}): Promise<void> {
        const element = elementOf(target);
        await this.act(() => {
            const at = this.at(element);
            element.dispatchEvent(new PointerEvent('pointerup', { ...pointer, ...at }));
            element.dispatchEvent(new PointerEvent('lostpointercapture', { ...pointer, ...at }));
            element.dispatchEvent(new MouseEvent('mouseup', { ...shared, ...at }));
            const link = element.closest<HTMLAnchorElement>('a[href]');
            const isFollowed = element.dispatchEvent(new MouseEvent('click', { ...shared, ...at, ...held }));
            if (isFollowed && link !== null && link.target === '' && Object.keys(held).length === 0) simulated.open(link.href, '_self');
        });
    }

    async back(): Promise<void> { await this.act(() => history.back()); }

    async press(...keys: string[]): Promise<void> {
        for (const key of keys) await this.act(() => { (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })); });
    }

    async focus(target: Target): Promise<void> {
        const element = elementOf(target) as HTMLElement;
        await this.act(() => { element.focus(); });
    }

    async write(text: string): Promise<void> {
        await this.act(() => {
            const field = document.activeElement as HTMLTextAreaElement;
            const { set } = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value') ?? {};
            set?.call(field, `${field.value}${text}`);
            field.dispatchEvent(new Event('input', { bubbles: true }));
        });
    }

    async pointAt(target: Target, words = ''): Promise<void> {
        const element = elementOf(target);
        const at = element.textContent === '' ? undefined : this.middleOf(element, words);
        pointed.at = at;
        await this.act(() => this.point(at?.node.parentElement ?? element), 0);
    }

    async pointAway(): Promise<void> {
        pointed.at = undefined;
        await this.act(() => this.point(document.body), 0);
    }

    async select(target: Target, words: string): Promise<void> {
        const element = elementOf(target);
        const { node, offset } = this.textOf(element, words);
        const range = document.createRange();
        range.setStart(node, offset);
        range.setEnd(node, offset + words.length);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(range);
        await this.click(element);
    }

    async wait(milliseconds: number): Promise<void> {
        for (let left = milliseconds; left > 0; left -= frame) {
            await act(async () => {
                mock.timers.tick(Math.min(left, frame));
                await resting();
            });
        }
        const [error] = errors.splice(0);
        if (error !== undefined) throw error instanceof Error ? error : new Error(String(error));
    }

    async resize(width: number, height = 884): Promise<void> { await this.act(() => resize(width, height)); }

    place(selector: string, left: number, top: number, width: number, height: number): void { boxes.set(selector, { left, top, width, height }); }

    protected point(element: Element): void {
        const from = pointed.element ?? null;
        pointed.element = element;
        if (from !== null && from !== element) {
            from.dispatchEvent(new PointerEvent('pointerout', { ...pointer, relatedTarget: element }));
            from.dispatchEvent(new MouseEvent('mouseout', { ...shared, relatedTarget: element }));
        }
        if (from !== element) {
            element.dispatchEvent(new PointerEvent('pointerover', { ...pointer, relatedTarget: from }));
            element.dispatchEvent(new MouseEvent('mouseover', { ...shared, relatedTarget: from }));
        }
        const at = this.at(element);
        element.dispatchEvent(new PointerEvent('pointermove', { ...pointer, ...at }));
        element.dispatchEvent(new MouseEvent('mousemove', { ...shared, ...at }));
    }

    protected at(element: Element): { clientX: number; clientY: number } {
        const { left, top } = boxes.size === 0 ? { left: 0, top: 0 } : element.getBoundingClientRect();
        return { clientX: left + shared.clientX, clientY: top + shared.clientY };
    }

    protected middleOf(element: Element, words: string): { node: Node; offset: number } {
        const { node, offset } = this.textOf(element, words);
        return { node, offset: offset + Math.floor(words.length / 2) };
    }

    protected textOf(element: Element, words: string): { node: Node; offset: number } {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
            const offset = (node as Text).data.indexOf(words);
            if (offset !== -1) return { node, offset };
        }
        throw new Error(`the element has no words ${words}`);
    }

    protected async act(work: () => void, time = 10 * frame): Promise<void> {
        const { hash } = location;
        await act(async () => {
            work();
            await resting();
            if (location.hash !== hash) await reported();
        });
        await this.wait(time);
    }
}

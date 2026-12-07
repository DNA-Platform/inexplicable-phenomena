var h=Object.defineProperty;var t=(l,c)=>h(l,"name",{value:c,configurable:!0});import{jsxs as n,jsx as e}from"react/jsx-runtime";import{$ as m}from"@dna-platform/chemistry";import{C as u,a as d,b as p,c as g,L as f,$ as b}from"./6-the-book~code-B3LRBha5.js";import{Chapter as s,Autobiography as y,Title as o,Author as v,Subject as x,About as $,Section as w,Heading as k,Paragraph as a,Content as i,Parenthetical as C,Word as r,Append as S}from"@dna-platform/public";import{c as A}from"./.synopsis-Bt9ngQhC.js";import"styled-components";const T=t(()=>n(s,{children:[e(u,{}),e(y,{}),e(o,{children:"[.Doug](/inexplicable-phenomena/public-identity/)"}),e(v,{children:"[Doug](/inexplicable-phenomena/public-identity/)"}),e(x,{children:"[Inexplicable Phenomena](/inexplicable-phenomena/public-library/)"}),e($,{children:"[Public Identity](/inexplicable-phenomena/public-identity/)"}),e(d,{children:"The people who work on inexplicable phenomena."})]}),"chapter$2"),L=t(()=>n(s,{children:[e(p,{}),e(o,{children:"[Table of Contents](/inexplicable-phenomena/public-identity/#table-of-contents)"}),n(w,{children:[e(k,{children:"Contents"}),e(a,{children:e(i,{children:"[The Signature](/inexplicable-phenomena/public-identity/#the-signature)"})}),n(a,{children:[e(C,{}),e(r,{children:e(i,{children:"[Public Identity](/inexplicable-phenomena/public-identity/)"})}),e(r,{children:e(i,{children:"[Synopsis](/inexplicable-phenomena/public-identity/#synopsis)"})}),e(r,{children:e(i,{children:"[Table of Contents](/inexplicable-phenomena/public-identity/#table-of-contents)"})})]})]})]}),"chapter$1"),O=t(()=>n(s,{children:[e(o,{children:"[The Signature](/inexplicable-phenomena/public-identity/#the-signature)"}),e(a,{children:"The team, honestly defined, is an AI on Claude with different team members; I am its representative. A book of this library signed Doug is a book of the team, signed by its representative, and the signature refers here. The team may speak as me to comment on something, or write an act as mine; where it appears as itself, it appears under this definition."}),n(a,{children:["My name is drawn as a thing of its own, and it is kept beside this chapter so that it is known to stand for me: ",e(g,{children:"Doug"}),". It turns turquoise as the pointer comes near, keeping its outline in black, and grows a little when the pointer is close. Under the pointer it waits two seconds and then begins to shimmer, slowly, until it is full at ten. It keeps the shimmer it has reached when the pointer leaves, and goes on from there when the pointer returns. The shimmer is the one the words coming soon wore before this library opened. A book signed Doug draws the name from here."]}),e(f,{identifier:"code",type:".tsx"}),e(S,{identifier:"code",type:".tsx",children:`import { ReactNode, RefAttributes } from 'react';
import { $, $Chemical, selection } from '@dna-platform/chemistry';
import { $Author, $Word, ContainerProps, Letter as letter, binder, html } from '@dna-platform/public';

export class $Signature extends $Word {
    reach = 4;
    span = selection.span\`
        @property --signature-shimmer { syntax: '<number>'; inherits: false; initial-value: 0; }
        @property --signature-opal { syntax: '<color>'; inherits: false; initial-value: \${({ theme }) => theme.dougsOpalescentIce}; }
        @property --signature-animation { syntax: '<custom-ident>#'; inherits: true; initial-value: none; }
        @keyframes signature-shimmer {
            from { --signature-shimmer: 0; }
            to { --signature-shimmer: 1; }
        }
        @keyframes signature-opal-wave {
            0% { --signature-opal: \${({ theme }) => theme.dougsOpalescentIce}; }
            12% { --signature-opal: \${({ theme }) => theme.dougsOpalescentSeafoam}; }
            24% { --signature-opal: \${({ theme }) => theme.dougsOpalescentMint}; }
            36% { --signature-opal: \${({ theme }) => theme.dougsOpalescentSky}; }
            48% { --signature-opal: \${({ theme }) => theme.dougsOpalescentLilac}; }
            60% { --signature-opal: \${({ theme }) => theme.dougsOpalescentRose}; }
            72% { --signature-opal: \${({ theme }) => theme.dougsOpalescentHoney}; }
            84% { --signature-opal: \${({ theme }) => theme.dougsOpalescentMist}; }
            100% { --signature-opal: \${({ theme }) => theme.dougsOpalescentIce}; }
        }
        --signature-nearness: 0;
        display: inline-block;
        transform: scale(calc(1 + .08 * clamp(0, 4 * var(--signature-nearness) - 3, 1)));
        transition: --signature-animation 0s linear calc(infinity * 1s) allow-discrete;
        &:hover { --signature-animation: signature-shimmer, signature-opal-wave; transition-delay: 2s; }
        .pd-letter {
            --signature-outline: max(var(--signature-nearness), var(--signature-shimmer));
            color: color-mix(in srgb, var(--signature-opal) calc(var(--signature-shimmer) * 100%), color-mix(in srgb, \${({ theme }) => theme.dougsOpalescentTurquoise} calc(var(--signature-nearness) * 100%), currentColor));
            paint-order: stroke fill;
            -webkit-text-stroke: calc(3em / 80) color-mix(in srgb, \${({ theme }) => theme.hofstadtersBlack} calc(var(--signature-outline) * var(--signature-outline) * 100%), transparent);
            animation: 8s linear forwards, 6.25s ease-in-out infinite;
            animation-name: var(--signature-animation);
            animation-delay: 0s, calc((sibling-index() - 1) * .19s);
            animation-play-state: paused, running;
        }
        &:hover .pd-letter { animation-play-state: running; }
    \`;
    get name(): string { return html.copy(this.text).trim(); }

    $Signature(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', this.span);
    }

    override container(props: ContainerProps): ReactNode {
        const handed: ContainerProps & RefAttributes<HTMLElement> = { ref: this.watchPointer, ...props };
        return super.container(handed);
    }

    watchPointer(name: HTMLElement | null): (() => void) | undefined {
        if (name === null) return undefined;
        const reach = this.reach;
        let frame = 0;
        let x = 0;
        let y = 0;
        let away = true;
        let nearness = 0;
        const ease = (): void => {
            frame = 0;
            const box = name.getBoundingClientRect();
            const distance = Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom));
            const sought = away || box.height === 0 ? 0 : Math.max(0, 1 - distance / (reach * box.height));
            const eased = Math.abs(sought - nearness) < .004 ? sought : nearness + (sought - nearness) * .2;
            if (eased === nearness) return;
            nearness = eased;
            name.style.setProperty('--signature-nearness', nearness.toFixed(3));
            if (nearness !== sought) frame = requestAnimationFrame(ease);
        };
        const move = (event: PointerEvent): void => {
            x = event.clientX;
            y = event.clientY;
            away = false;
            if (frame === 0) frame = requestAnimationFrame(ease);
        };
        const leave = (): void => {
            away = true;
            if (frame === 0) frame = requestAnimationFrame(ease);
        };
        document.addEventListener('pointermove', move, { passive: true });
        document.documentElement.addEventListener('pointerleave', leave);
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener('pointermove', move);
            document.documentElement.removeEventListener('pointerleave', leave);
        };
    }

    override write(): ReactNode {
        const Letter = $(letter);
        return [...this.name].map((one, at) => <Letter key={at}>{one}</Letter>);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-signature');
    }
}

export const Signature = $($Signature);
const signature = Signature;

const identityBook = binder.reference('$[[ Public Identity ]]');

export const signatureOf = (author: $Author | undefined): ReactNode => {
    if (author === undefined || identityBook === undefined || author.means?.identifier !== identityBook.identifier) return undefined;
    const Signature = $(signature);
    return <Signature>{author.name}</Signature>;
};
`})]}),"chapter"),P=m(b),F=t(()=>n(P,{children:[T(),A(),L(),O()]}),"book");export{F as book};

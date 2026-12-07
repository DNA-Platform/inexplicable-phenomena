import { ReactNode, RefAttributes } from 'react';
import { $, $Chemical, selection } from '@dna-platform/chemistry';
import { $Author, $Word, ContainerProps, Letter as letter, binder, html } from '@dna-platform/public';

export class $Signature extends $Word {
    reach = 4;
    span = selection.span`
        @property --signature-shimmer { syntax: '<number>'; inherits: false; initial-value: 0; }
        @property --signature-opal { syntax: '<color>'; inherits: false; initial-value: ${({ theme }) => theme.dougsOpalescentIce}; }
        @property --signature-animation { syntax: '<custom-ident>#'; inherits: true; initial-value: none; }
        @keyframes signature-shimmer {
            from { --signature-shimmer: 0; }
            to { --signature-shimmer: 1; }
        }
        @keyframes signature-opal-wave {
            0% { --signature-opal: ${({ theme }) => theme.dougsOpalescentIce}; }
            12% { --signature-opal: ${({ theme }) => theme.dougsOpalescentSeafoam}; }
            24% { --signature-opal: ${({ theme }) => theme.dougsOpalescentMint}; }
            36% { --signature-opal: ${({ theme }) => theme.dougsOpalescentSky}; }
            48% { --signature-opal: ${({ theme }) => theme.dougsOpalescentLilac}; }
            60% { --signature-opal: ${({ theme }) => theme.dougsOpalescentRose}; }
            72% { --signature-opal: ${({ theme }) => theme.dougsOpalescentHoney}; }
            84% { --signature-opal: ${({ theme }) => theme.dougsOpalescentMist}; }
            100% { --signature-opal: ${({ theme }) => theme.dougsOpalescentIce}; }
        }
        --signature-nearness: 0;
        display: inline-block;
        transform: scale(calc(1 + .08 * clamp(0, 4 * var(--signature-nearness) - 3, 1)));
        transition: --signature-animation 0s linear calc(infinity * 1s) allow-discrete;
        &:hover { --signature-animation: signature-shimmer, signature-opal-wave; transition-delay: 2s; }
        .pd-letter {
            --signature-outline: max(var(--signature-nearness), var(--signature-shimmer));
            color: color-mix(in srgb, var(--signature-opal) calc(var(--signature-shimmer) * 100%), color-mix(in srgb, ${({ theme }) => theme.dougsOpalescentTurquoise} calc(var(--signature-nearness) * 100%), currentColor));
            paint-order: stroke fill;
            -webkit-text-stroke: calc(3em / 80) color-mix(in srgb, ${({ theme }) => theme.hofstadtersBlack} calc(var(--signature-outline) * var(--signature-outline) * 100%), transparent);
            animation: 8s linear forwards, 6.25s ease-in-out infinite;
            animation-name: var(--signature-animation);
            animation-delay: 0s, calc((sibling-index() - 1) * .19s);
            animation-play-state: paused, running;
        }
        &:hover .pd-letter { animation-play-state: running; }
    `;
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

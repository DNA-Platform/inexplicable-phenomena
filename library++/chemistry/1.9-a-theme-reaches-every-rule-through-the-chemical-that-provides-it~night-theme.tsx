import { $, $Chemical, selection } from '@dna-platform/chemistry';
import { $Theme } from '../reference/3.2-on-themes~code.tsx';

export class $NightTheme extends $Theme {
    override ink = '#e8eef2';

    dim() {
        this.ink = '#9aa7b0';
    }
}

const Glow = selection.span`
    color: ${({ theme }) => theme.ink};
`;

export class $Lamp extends $Chemical {
    $lit = false;

    view() {
        return (
            <Glow>
                {this.$lit ? 'lit' : 'dark'}
            </Glow>
        );
    }
}

export const NightTheme = $($NightTheme);
export const Lamp = $($Lamp);

export const study = (
    <NightTheme>
        <Lamp lit />
    </NightTheme>
);

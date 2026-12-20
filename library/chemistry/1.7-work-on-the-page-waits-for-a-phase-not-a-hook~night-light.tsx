import { $, $Chemical, next } from '@dna-platform/chemistry';

export class $NightLight extends $Chemical {
    $lit = false;

    $NightLight() {
        void this[next]('mount').then(() => this.listen());
    }

    listen() {
        const key = (event: KeyboardEvent) => {
            if (event.key === 'l') this.$lit = !this.$lit;
        };
        addEventListener('keydown', key);
        void this[next]('unmount').then(() => {
            removeEventListener('keydown', key);
        });
    }

    view() {
        return (
            <span>
                {this.$lit ? 'lit' : 'dark'}
            </span>
        );
    }
}

export const NightLight = $($NightLight);

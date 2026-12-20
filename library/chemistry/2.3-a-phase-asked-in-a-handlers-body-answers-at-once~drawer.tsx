import { $, $Chemical, next } from '@dna-platform/chemistry';

export class $Drawer extends $Chemical {
    $open = false;
    _element: HTMLElement | null = null;
    _before = 0;
    _after = 0;

    get height(): number {
        return this._element?.offsetHeight ?? 0;
    }

    async press() {
        this.$open = !this.$open;
        await this[next]('layout');
        this._before = this.height;
        await this[next]('layout');
        this._after = this.height;
    }

    view() {
        return (
            <div ref={element => { this._element = element; }}>
                <button onClick={this.press}>
                    {this.$open ? 'close' : 'open'}
                </button>
                {this.$open ? <p>the drawer's contents</p> : null}
            </div>
        );
    }
}

export const Drawer = $($Drawer);

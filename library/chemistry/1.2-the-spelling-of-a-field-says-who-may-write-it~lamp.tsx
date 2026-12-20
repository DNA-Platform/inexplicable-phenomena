import { $, $Chemical } from '@dna-platform/chemistry';

export class $Lamp extends $Chemical {
    $lit = false;
    warmth = 0;
    _presses = 0;
    $shade: string | undefined = undefined;

    press() {
        this._presses++;
        this.warmth = this.$lit ? 0 : 1;
        this.$lit = !this.$lit;
    }

    view() {
        return (
            <button onClick={this.press}>
                {this.$lit ? 'lit' : 'dark'}
            </button>
        );
    }
}

export const Lamp = $($Lamp);

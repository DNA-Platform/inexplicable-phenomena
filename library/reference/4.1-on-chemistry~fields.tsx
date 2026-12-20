import { $, $Chemical } from '@dna-platform/chemistry';

export class $Lamp extends $Chemical {
    $lit = false;
    warmth = 0;
    _presses = 0;

    press() {
        this._presses++;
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

import { $ } from '@dna-platform/chemistry';
import { $Lamp, Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';
import { Chandelier } from './1.4-what-is-written-inside-arrives-in-a-constructor-named-for-the-class~chandelier.tsx';

export class $Candle extends $Lamp {
    override view() {
        return (
            <button onClick={this.press}>
                {this.$lit ? 'burning' : 'snuffed'}
            </button>
        );
    }
}

export const Candle = $($Candle);

$(Chandelier, Lamp)(Candle);

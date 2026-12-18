import { $, $Chemical } from '@dna-platform/chemistry';

export class $Switchboard extends $Chemical {
    $lamps = ['hall', 'stair', 'study'];
    $lit: string[] = [];

    press(lamp: string) {
        this.$lit = this.$lit.includes(lamp)
            ? this.$lit.filter(one => one !== lamp)
            : [...this.$lit, lamp];
    }

    view() {
        return (
            <div>
                {this.$lamps.map(lamp => (
                    <button
                        key={lamp}
                        aria-pressed={this.$lit.includes(lamp)}
                        onClick={() => this.press(lamp)}
                    >
                        {lamp}
                    </button>
                ))}
            </div>
        );
    }
}

export const Switchboard = $($Switchboard);

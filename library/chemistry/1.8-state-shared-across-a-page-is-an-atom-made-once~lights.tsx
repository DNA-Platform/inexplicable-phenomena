import { $, $Atom, $Chemical } from '@dna-platform/chemistry';

export class $Lights extends $Atom {
    lit = 0;

    switchOn() {
        this.lit++;
    }
}

export const lights = new $Lights();

export class $Lamp extends $Chemical {
    view() {
        return (
            <button onClick={() => lights.switchOn()}>
                {lights.lit} lit in the house
            </button>
        );
    }
}

export const Lamp = $($Lamp);

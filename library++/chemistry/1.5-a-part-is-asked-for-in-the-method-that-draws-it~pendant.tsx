import { $, $Chemical, children } from '@dna-platform/chemistry';
import { $Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';

export class $Canopy extends $Chemical {
    view() {
        return (
            <div>
                {this[children]}
            </div>
        );
    }
}

const canopy = $($Canopy);

export class $Pendant extends $Chemical {
    lamps!: $Lamp[];

    $Pendant(...lamps: $Lamp[]) {
        this.lamps = lamps;
    }

    view() {
        const Canopy = $(canopy);
        return (
            <Canopy>
                {this.lamps.map((lamp, index) => {
                    const Lamp = $(lamp);
                    return (
                        <Lamp key={index} />
                    );
                })}
            </Canopy>
        );
    }
}

export const Pendant = $($Pendant);

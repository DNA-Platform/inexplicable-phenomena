import { $, $Chemical } from '@dna-platform/chemistry';
import { $Lamp, Lamp } from './1.2-the-spelling-of-a-field-says-who-may-write-it~lamp.tsx';

export class $Chandelier extends $Chemical {
    lamps!: $Lamp[];

    $Chandelier(...lamps: $Lamp[]) {
        this.lamps = lamps;
    }
}

export class $Candelabra extends $Chandelier {
    lit!: Set<$Lamp>;

    $Candelabra(...lamps: $Lamp[]) {
        this.$Chandelier(...lamps);
        this.lit = new Set(lamps.filter(lamp => lamp.$lit));
    }
}

export const Chandelier = $($Chandelier);
export const Candelabra = $($Candelabra);

export const hall = (
    <Candelabra>
        <Lamp lit />
        <Lamp />
    </Candelabra>
);

import { $, $Chemical } from '@dna-platform/chemistry';
import { $Lamp, Lamp } from './4.1-on-chemistry~fields.tsx';

export class $Chandelier extends $Chemical {
    lamps!: $Lamp[];

    $Chandelier(...lamps: $Lamp[]) {
        this.lamps = lamps;
    }
}

export const Chandelier = $($Chandelier);

export const hall = (
    <Chandelier>
        <Lamp lit />
        <Lamp />
    </Chandelier>
);

import { $ } from '@dna-platform/chemistry';
import { $Annotation, $Writing, Given } from '@dna-platform/public';
import { $Design, $Device, DesktopDevice, PhoneDevice, TabletDevice } from './2.3-on-designs~code.tsx';

export class $WatchDevice extends $Device {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-watch-device');
    }
}

export class $WristDesign extends $Design {
    override get devices(): Given<$Annotation>[] {
        return [WatchDevice, PhoneDevice, TabletDevice, DesktopDevice];
    }
}

export const WatchDevice = $($WatchDevice);

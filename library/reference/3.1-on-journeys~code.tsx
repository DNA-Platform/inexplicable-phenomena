import { $Atom } from '@dna-platform/chemistry';

export class $Journey extends $Atom {
    path = '';
    at = 0;
    day = '';
    opening = '';
    get places(): string[] { return this.path === '' ? [] : this.path.split('\n'); }

    arrive(place: string): void {
        const today = new Date().toDateString();
        const places = this.day === today ? this.places : [];
        if (places.length > 0 && places[this.at] === place) return;
        const taken = [...places.slice(0, this.at + 1), place];
        this.path = taken.join('\n');
        this.at = taken.length - 1;
        this.day = today;
    }

    back(): string | undefined {
        return this.step(-1);
    }

    forward(): string | undefined {
        return this.step(1);
    }

    protected step(by: number): string | undefined {
        const places = this.places;
        if (places.length < 2) return undefined;
        this.at = (this.at + by + places.length) % places.length;
        return places[this.at];
    }
}

export const journey = new $Journey();

export class $Whereabouts extends $Atom {
    address = '';
    get spot(): string | undefined {
        const [, spot] = this.address.split('#');
        return spot || undefined;
    }

    move(address: string): boolean {
        if (address === this.address) return false;
        this.address = address;
        return true;
    }
}

export const whereabouts = new $Whereabouts();

import { $Atom, persist } from '@dna-platform/chemistry';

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

export class Manuscript {
    protected readonly key = 'manuscript';
    get isOpen(): boolean { return this.record !== undefined; }
    get spot(): string { return this.record?.spot ?? ''; }
    set spot(spot: string) {
        if (this.isOpen) this.store?.setItem(this.key, JSON.stringify({ ...this.record, spot }));
    }
    protected get store(): Storage | undefined { return typeof sessionStorage === 'undefined' ? undefined : sessionStorage; }
    protected get record(): { spot?: string } | undefined { return JSON.parse(this.store?.getItem(this.key) ?? 'null') ?? undefined; }

    enter(search: string): boolean {
        const edit = new URLSearchParams(search).get('edit');
        if (edit === 'off') this.store?.removeItem(this.key);
        else if (edit !== null && !this.isOpen) this.store?.setItem(this.key, '{}');
        return edit !== null;
    }
}

export const manuscript = new Manuscript();

export class $Whereabouts extends $Atom {
    spot = '';

    move(spot: string): boolean {
        if (spot === this.spot) return false;
        this.spot = spot;
        manuscript.spot = spot;
        return true;
    }
}

export const whereabouts = new $Whereabouts();
whereabouts[persist] = false;

import { $, $Chemical } from '@dna-platform/chemistry';

export class $Counter extends $Chemical {
    $count = 0;

    increment() {
        this.$count++;
    }

    view() {
        return (
            <button onClick={this.increment}>
                {this.$count}
            </button>
        );
    }
}

export const Counter = $($Counter);

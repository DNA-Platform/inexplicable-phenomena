import { $, $Chemical } from '@dna-platform/chemistry';

export class $Chapter extends $Chemical {
    $name = '';

    view() {
        return (
            <li>
                {this.$name}
            </li>
        );
    }
}

export class $Book extends $Chemical {
    chapters!: $Chapter[];

    $Book(...chapters: $Chapter[]) {
        this.chapters = chapters;
    }

    view() {
        return (
            <ol>
                {this.chapters.map((chapter, index) => {
                    const Chapter = $(chapter);
                    return (
                        <Chapter key={index} />
                    );
                })}
            </ol>
        );
    }
}

export const Chapter = $($Chapter);
export const Book = $($Book);

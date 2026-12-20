import { $Chapter } from './1-on-chapters~code.tsx';
import { RunningHead } from './1.5-on-running-heads~code.tsx';

export const head = (cover: $Chapter, start: $Chapter) => (
    <RunningHead
        chapter={cover}
        start={start}
    />
);

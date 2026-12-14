import { journey } from './3.1-on-journeys~code.tsx';

journey.arrive('#on-books');
journey.arrive('#on-chapters');

export const behind = journey.back();
export const ahead = journey.forward();

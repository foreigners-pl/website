import LocalTrcPage from '../local-trc-page';
import { locations, localMetadata } from '../local-content';

export const metadata = localMetadata(locations.katowice);
export default function Page() { return <LocalTrcPage location={locations.katowice} />; }

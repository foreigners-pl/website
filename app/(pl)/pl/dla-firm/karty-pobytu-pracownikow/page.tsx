import { employerMetadata, EmployerService } from '../service';
const slug = 'karty-pobytu-pracownikow';
export const metadata = employerMetadata(slug);
export default function Page() { return <EmployerService slug={slug} />; }

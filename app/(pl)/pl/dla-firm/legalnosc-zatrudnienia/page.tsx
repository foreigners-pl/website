import { employerMetadata, EmployerService } from '../service';
const slug = 'legalnosc-zatrudnienia';
export const metadata = employerMetadata(slug);
export default function Page() { return <EmployerService slug={slug} />; }

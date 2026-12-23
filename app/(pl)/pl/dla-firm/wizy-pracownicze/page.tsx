import { employerMetadata, EmployerService } from '../service';
const slug = 'wizy-pracownicze';
export const metadata = employerMetadata(slug);
export default function Page() { return <EmployerService slug={slug} />; }

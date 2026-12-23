import { theme } from '@/lib/theme';
import Card from './Card';
import { IconWrapper } from '../icons';
import { Tilt3D } from '../animated';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  link: string;
  marker?: string;
}

export default function ServiceCard({ icon, title, subtitle, description, link, marker }: ServiceCardProps) {
  return (
    <Tilt3D className="h-full">
      <Card glass className="group h-full flex flex-col active:scale-[0.98] motion-reduce:active:scale-100">
        <div className="mb-5 flex items-start justify-between gap-3">
          <IconWrapper variant="outline" size="md">
            {icon}
          </IconWrapper>
          {marker && (
            <span className="font-display text-sm tracking-[0.16em] text-slate-400">{marker}</span>
          )}
        </div>

        <h3 className={`font-display text-service-title font-semibold text-gray-900 mb-2`}>
          {title}
        </h3>

        <p className={`text-primary ${theme.fontWeight.medium} mb-4`}>
          {subtitle}
        </p>

        <p className="text-gray-600 mb-6 leading-relaxed">
          {description}
        </p>

        <a
          href={link}
          aria-label={`View ${title} services`}
          className={`mt-auto inline-flex items-center gap-2 text-primary ${theme.fontWeight.semibold} ${theme.transition.all}`}
        >
          View Services
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </Card>
    </Tilt3D>
  );
}

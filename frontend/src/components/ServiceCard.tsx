import { MapPin, Wrench, Zap, Sparkles, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Service } from '../backend';

const SERVICE_ICONS: Record<string, LucideIcon> = {
  Plumbing: Wrench,
  Electrician: Zap,
  Cleaning: Sparkles,
};

const SERVICE_COLORS: Record<string, string> = {
  Plumbing: 'bg-blue-50 text-blue-700 border-blue-100',
  Electrician: 'bg-amber-50 text-amber-700 border-amber-100',
  Cleaning: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

const ICON_BG: Record<string, string> = {
  Plumbing: 'bg-blue-100 text-blue-600',
  Electrician: 'bg-amber-100 text-amber-600',
  Cleaning: 'bg-emerald-100 text-emerald-600',
};

interface ServiceCardProps {
  service: Service;
  onSelect?: (service: Service) => void;
  selected?: boolean;
  selectable?: boolean;
}

export function ServiceCard({ service, onSelect, selected, selectable }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.name] ?? Wrench;
  const colorClass = SERVICE_COLORS[service.name] ?? 'bg-primary/10 text-primary border-primary/20';
  const iconBg = ICON_BG[service.name] ?? 'bg-primary/10 text-primary';

  return (
    <Card
      className={`
        group transition-all duration-200 border
        ${selectable ? 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5' : ''}
        ${selected
          ? 'border-primary shadow-teal ring-2 ring-primary/20'
          : 'border-border shadow-card hover:border-primary/40'
        }
      `}
      onClick={() => onSelect?.(service)}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="font-semibold text-foreground font-display text-base leading-tight">
                {service.name}
              </h3>
              {selected && (
                <Badge className="text-xs bg-primary text-primary-foreground border-0 flex-shrink-0">
                  Selected
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${colorClass}`}>
                {service.location}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

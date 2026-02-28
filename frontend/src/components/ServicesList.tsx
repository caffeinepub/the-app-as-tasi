import { ArrowRight, RefreshCw, ServerCrash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ServiceCard } from './ServiceCard';
import { useGetServices } from '../hooks/useQueries';
import type { Service } from '../backend';

interface ServicesListProps {
  onProceed: () => void;
}

export function ServicesList({ onProceed }: ServicesListProps) {
  const { data: services, isLoading, isError, refetch } = useGetServices();

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-bold font-display text-foreground mb-1">Available Services</h2>
        <p className="text-sm text-muted-foreground">
          Explore our trusted local service providers in your area
        </p>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-start gap-4 p-5 rounded-xl border border-border">
              <Skeleton className="w-12 h-12 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <ServerCrash className="w-10 h-10 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Failed to load services.</p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="w-3.5 h-3.5 mr-2" />
            Retry
          </Button>
        </div>
      )}

      {!isLoading && !isError && services && (
        <>
          <div className="space-y-3 mb-6">
            {services.map((service: Service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <Button
            className="w-full h-11 font-semibold shadow-teal"
            onClick={onProceed}
          >
            Book a Service
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </>
      )}
    </div>
  );
}

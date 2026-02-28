import { useState } from 'react';
import { CalendarCheck, ArrowRight, AlertCircle, Loader2, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { ServiceCard } from './ServiceCard';
import { useGetServices, useBookService } from '../hooks/useQueries';
import type { Service } from '../backend';

interface BookingFormProps {
  prefillEmail?: string;
  onSuccess: (email: string, otp: string) => void;
}

export function BookingForm({ prefillEmail, onSuccess }: BookingFormProps) {
  const [email, setEmail] = useState(prefillEmail ?? '');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [otp, setOtp] = useState('');

  const { data: services, isLoading: servicesLoading } = useGetServices();
  const bookMutation = useBookService();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    try {
      const result = await bookMutation.mutateAsync({
        email: email.trim().toLowerCase(),
        serviceId: selectedService.id,
      });
      setOtp(result);
    } catch {
      // error handled via mutation state
    }
  };

  const handleContinue = () => {
    onSuccess(email.trim().toLowerCase(), otp);
  };

  const isSuccess = bookMutation.isSuccess && !!otp;
  const errorMessage = bookMutation.error
    ? String(bookMutation.error).replace(/^Error:\s*/, '').replace(/.*Reject text: /, '')
    : null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <CalendarCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Book a Service</h2>
          <p className="text-sm text-muted-foreground">Select a service and confirm your booking</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="booking-email" className="text-sm font-medium">
            Your Email
          </Label>
          <Input
            id="booking-email"
            type="email"
            placeholder="jane@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={bookMutation.isPending || isSuccess}
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Select a Service</Label>
          {servicesLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {(services ?? []).map((service: Service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  selectable
                  selected={selectedService?.id === service.id}
                  onSelect={(s) => !isSuccess && setSelectedService(s)}
                />
              ))}
            </div>
          )}
        </div>

        {errorMessage && (
          <Alert variant="destructive" className="py-3">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">{errorMessage}</AlertDescription>
          </Alert>
        )}

        {isSuccess && (
          <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <KeyRound className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">Your Verification Code</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              In a real scenario, this OTP would be sent to your email. Use it to verify your booking.
            </p>
            <div className="flex items-center justify-center bg-card rounded-lg border border-primary/20 py-4 px-6">
              <span className="text-3xl font-bold font-display tracking-[0.3em] text-primary">
                {otp}
              </span>
            </div>
          </div>
        )}

        {!isSuccess ? (
          <Button
            type="submit"
            className="w-full h-11 font-semibold shadow-teal"
            disabled={bookMutation.isPending || !email.trim() || !selectedService}
          >
            {bookMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Booking…
              </>
            ) : (
              <>
                Confirm Booking
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full h-11 font-semibold shadow-teal"
            onClick={handleContinue}
          >
            Verify OTP
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </form>
    </div>
  );
}

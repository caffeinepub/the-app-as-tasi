import { useState } from 'react';
import { MapPin, Heart } from 'lucide-react';
import { StepIndicator } from './components/StepIndicator';
import { RegistrationForm } from './components/RegistrationForm';
import { ServicesList } from './components/ServicesList';
import { BookingForm } from './components/BookingForm';
import { OTPVerification } from './components/OTPVerification';

type Step = 1 | 2 | 3 | 4;

interface UserSession {
  name: string;
  email: string;
  otp: string;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [session, setSession] = useState<UserSession>({ name: '', email: '', otp: '' });

  const handleRegistrationSuccess = (name: string, email: string) => {
    setSession((prev) => ({ ...prev, name, email }));
    setCurrentStep(2);
  };

  const handleBrowseProceed = () => {
    setCurrentStep(3);
  };

  const handleBookingSuccess = (email: string, otp: string) => {
    setSession((prev) => ({ ...prev, email, otp }));
    setCurrentStep(4);
  };

  const handleRestart = () => {
    setSession({ name: '', email: '', otp: '' });
    setCurrentStep(1);
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'local-services-booking'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-card/90 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-teal">
              <MapPin className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-bold font-display text-foreground text-base leading-none block">
                LocalServe
              </span>
              <span className="text-xs text-muted-foreground leading-none">
                Book trusted local services
              </span>
            </div>
          </div>

          {session.name && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">
                  {session.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="font-medium text-foreground">{session.name}</span>
            </div>
          )}
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <div className="relative w-full overflow-hidden bg-card border-b border-border">
        <img
          src="/assets/generated/services-hero.dim_800x400.png"
          alt="Local services illustration"
          className="w-full max-h-56 object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/40 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center px-6 sm:px-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white drop-shadow-md leading-tight">
              Your Neighbourhood,<br />
              <span className="text-primary-foreground/90">At Your Service</span>
            </h1>
            <p className="text-sm text-white/80 mt-1 drop-shadow-sm max-w-xs">
              Plumbing, electrical, cleaning — booked in minutes.
            </p>
          </div>
        </div>
      </div>

      {/* ── Main ───────────────────────────────────────────────────── */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6">
        {/* Step Indicator */}
        <div className="bg-card rounded-2xl border border-border shadow-card mb-6 overflow-hidden">
          <StepIndicator currentStep={currentStep} />
        </div>

        {/* Step Content */}
        <div className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-8">
          {currentStep === 1 && (
            <RegistrationForm onSuccess={handleRegistrationSuccess} />
          )}
          {currentStep === 2 && (
            <ServicesList onProceed={handleBrowseProceed} />
          )}
          {currentStep === 3 && (
            <BookingForm
              prefillEmail={session.email}
              onSuccess={handleBookingSuccess}
            />
          )}
          {currentStep === 4 && (
            <OTPVerification
              prefillEmail={session.email}
              prefillOtp={session.otp}
              onRestart={handleRestart}
            />
          )}
        </div>

        {/* Step navigation hint */}
        {currentStep > 1 && currentStep < 4 && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setCurrentStep((prev) => (prev - 1) as Step)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
            >
              ← Go back
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span className="font-medium text-foreground">LocalServe</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="w-3 h-3 text-primary fill-primary mx-0.5" />
            <span>using</span>
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline underline-offset-2 ml-0.5"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

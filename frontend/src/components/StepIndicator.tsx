import React from 'react';
import { Check } from 'lucide-react';

export type Step = {
  id: number;
  label: string;
  shortLabel: string;
};

export const STEPS: Step[] = [
  { id: 1, label: 'Register', shortLabel: 'Register' },
  { id: 2, label: 'Browse Services', shortLabel: 'Browse' },
  { id: 3, label: 'Book Service', shortLabel: 'Book' },
  { id: 4, label: 'Verify OTP', shortLabel: 'Verify' },
];

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full py-6 px-4">
      <div className="flex items-center justify-center gap-0 max-w-2xl mx-auto">
        {STEPS.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          const isUpcoming = currentStep < step.id;

          return (
            <React.Fragment key={step.id}>
              {/* Step circle + label */}
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                <div
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold
                    transition-all duration-300 border-2
                    ${isCompleted
                      ? 'bg-primary border-primary text-primary-foreground shadow-teal'
                      : isActive
                      ? 'bg-primary border-primary text-primary-foreground shadow-teal scale-110'
                      : 'bg-card border-border text-muted-foreground'
                    }
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <span
                  className={`
                    text-xs font-medium hidden sm:block transition-colors duration-200
                    ${isActive ? 'text-primary' : isCompleted ? 'text-primary/70' : 'text-muted-foreground'}
                  `}
                >
                  {step.shortLabel}
                </span>
              </div>

              {/* Connector line */}
              {index < STEPS.length - 1 && (
                <div
                  className={`
                    h-0.5 flex-1 mx-2 mt-[-18px] sm:mt-[-18px] rounded-full transition-all duration-500
                    ${currentStep > step.id ? 'bg-primary' : 'bg-border'}
                  `}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

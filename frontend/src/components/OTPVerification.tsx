import { useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useVerifyOTP } from '../hooks/useQueries';

interface OTPVerificationProps {
  prefillEmail?: string;
  prefillOtp?: string;
  onRestart: () => void;
}

export function OTPVerification({ prefillEmail, prefillOtp, onRestart }: OTPVerificationProps) {
  const [email, setEmail] = useState(prefillEmail ?? '');
  const [otp, setOtp] = useState(prefillOtp ?? '');
  const [successMsg, setSuccessMsg] = useState('');

  const verifyMutation = useVerifyOTP();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');

    try {
      const result = await verifyMutation.mutateAsync({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      });
      setSuccessMsg(result);
    } catch {
      // error handled via mutation state
    }
  };

  const isSuccess = verifyMutation.isSuccess && !!successMsg;
  const errorMessage = verifyMutation.error
    ? String(verifyMutation.error).replace(/^Error:\s*/, '').replace(/.*Reject text: /, '')
    : null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Verify Your OTP</h2>
          <p className="text-sm text-muted-foreground">Enter the 6-digit code to confirm your booking</p>
        </div>
      </div>

      {isSuccess ? (
        <div className="text-center py-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h3 className="text-lg font-bold font-display text-foreground mb-2">Booking Confirmed!</h3>
          <p className="text-sm text-muted-foreground mb-6">
            {successMsg} Your service has been successfully booked.
          </p>
          <Button
            className="w-full h-11 font-semibold shadow-teal"
            onClick={onRestart}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Book Another Service
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="verify-email" className="text-sm font-medium">
              Email Address
            </Label>
            <Input
              id="verify-email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={verifyMutation.isPending}
              className="h-11"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="otp-code" className="text-sm font-medium">
              OTP Code
            </Label>
            <Input
              id="otp-code"
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
              maxLength={6}
              disabled={verifyMutation.isPending}
              className="h-11 text-center text-xl font-bold tracking-[0.3em] font-display"
            />
            <p className="text-xs text-muted-foreground">
              Enter the 6-digit code displayed after booking
            </p>
          </div>

          {errorMessage && (
            <Alert variant="destructive" className="py-3">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">{errorMessage}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full h-11 font-semibold shadow-teal"
            disabled={verifyMutation.isPending || !email.trim() || otp.length !== 6}
          >
            {verifyMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Verifying…
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 mr-2" />
                Verify OTP
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}

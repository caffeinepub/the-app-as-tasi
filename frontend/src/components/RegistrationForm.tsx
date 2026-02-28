import { useState } from 'react';
import { UserPlus, ArrowRight, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useRegisterUser } from '../hooks/useQueries';

interface RegistrationFormProps {
  onSuccess: (name: string, email: string) => void;
}

export function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const registerMutation = useRegisterUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');

    try {
      const result = await registerMutation.mutateAsync({ name: name.trim(), email: email.trim().toLowerCase() });
      setSuccessMsg(result);
    } catch (err) {
      // error handled via mutation state
    }
  };

  const handleContinue = () => {
    onSuccess(name.trim(), email.trim().toLowerCase());
  };

  const isSuccess = registerMutation.isSuccess;
  const errorMessage = registerMutation.error
    ? String(registerMutation.error).replace(/^Error:\s*/, '').replace(/.*Reject text: /, '')
    : null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Create your account</h2>
          <p className="text-sm text-muted-foreground">Register to start booking local services</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-sm font-medium">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Jane Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={registerMutation.isPending || isSuccess}
            className="h-11"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={registerMutation.isPending || isSuccess}
            className="h-11"
          />
        </div>

        {errorMessage && (
          <Alert variant="destructive" className="py-3">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">{errorMessage}</AlertDescription>
          </Alert>
        )}

        {isSuccess && successMsg && (
          <Alert className="py-3 border-success/30 bg-success/10">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertDescription className="text-sm text-success-foreground font-medium">
              {successMsg}
            </AlertDescription>
          </Alert>
        )}

        {!isSuccess ? (
          <Button
            type="submit"
            className="w-full h-11 font-semibold shadow-teal"
            disabled={registerMutation.isPending || !name.trim() || !email.trim()}
          >
            {registerMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Registering…
              </>
            ) : (
              <>
                Create Account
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
            Browse Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </form>
    </div>
  );
}

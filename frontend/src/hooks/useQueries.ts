import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Service } from '../backend';

// ─── Query: Get all services ───────────────────────────────────────────────
export function useGetServices() {
  const { actor, isFetching } = useActor();

  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Mutation: Register user ───────────────────────────────────────────────
export function useRegisterUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, email }: { name: string; email: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.registerUser(name, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

// ─── Mutation: Book a service ──────────────────────────────────────────────
export function useBookService() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ email, serviceId }: { email: string; serviceId: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.bookService(email, serviceId);
    },
  });
}

// ─── Mutation: Verify OTP ─────────────────────────────────────────────────
export function useVerifyOTP() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ email, otp }: { email: string; otp: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.verifyOTP(email, otp);
    },
  });
}

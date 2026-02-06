import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { Violation } from '@/backend';

export function useActiveViolations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Violation[]>({
    queryKey: ['violations', 'active'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveViolations();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function usePendingInvestigations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Violation[]>({
    queryKey: ['violations', 'pending'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingInvestigations();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useResolvedViolations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Violation[]>({
    queryKey: ['violations', 'resolved'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getResolvedViolations();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAllViolations() {
  const active = useActiveViolations();
  const pending = usePendingInvestigations();
  const resolved = useResolvedViolations();

  return {
    data: [
      ...(active.data || []),
      ...(pending.data || []),
      ...(resolved.data || []),
    ],
    isLoading: active.isLoading || pending.isLoading || resolved.isLoading,
    error: active.error || pending.error || resolved.error,
    refetch: () => {
      active.refetch();
      pending.refetch();
      resolved.refetch();
    },
  };
}

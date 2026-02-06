import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { Region } from '@/backend';

export function useRegions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Region[]>({
    queryKey: ['regions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRegions();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

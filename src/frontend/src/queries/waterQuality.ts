import { useQuery } from '@tanstack/react-query';
import { useActor } from '@/hooks/useActor';
import type { WaterQualityScore } from '@/backend';

export function useWaterQualityScores() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<WaterQualityScore[]>({
    queryKey: ['waterQualityScores'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWaterQualityScores();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

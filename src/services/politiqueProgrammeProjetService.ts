import { useQuery } from '@tanstack/react-query'
import { axiosInstance } from '@/constant/axiosInstance'
import type { Politique, ProgrammeProjet } from '@/types/politiqueProgrammeProjet'

export const useGetPolitiques = () => {
  return useQuery({
    queryKey: ['politiques'],
    queryFn: async () => {
      const { data } = await axiosInstance.get<Politique[]>('/programmes/')
      return data
    },
  })
}

export const useGetProgrammesProjetsByPolitique = (politiqueId?: number | null) => {
  return useQuery({
    queryKey: ['programmes-projets', politiqueId],
    queryFn: async () => {
      if (!politiqueId) return []
      const { data } = await axiosInstance.get<ProgrammeProjet[]>('/projets/', {
        params: { programme_projet: politiqueId },
      })
      return data
    },
    enabled: Boolean(politiqueId),
  })
}

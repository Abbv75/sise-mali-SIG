import { useQuery } from '@tanstack/react-query'
import { axiosInstance } from '@/constant/axiosInstance'
import type { Infrastructure, TypeInfrastructure } from '@/types'

export const useGetInfrastructures = () => {
  return useQuery({
    queryKey: ['infrastructures'],
    queryFn: async () => {
      const { data } = await axiosInstance.get<Infrastructure[]>('/infrastructures/')
      return data
    },
  })
}

export const useGetTypesInfrastructures = () => {
  return useQuery({
    queryKey: ['types-infrastructures'],
    queryFn: async () => {
      const { data } = await axiosInstance.get<TypeInfrastructure[]>(
        '/types-infrastructures/'
      )
      return data
    },
  })
}

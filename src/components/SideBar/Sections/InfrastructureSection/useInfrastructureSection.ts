import { useState, useMemo } from 'react'
import { useGetInfrastructures } from '@/services/infrastructureService'
import { useInfrastructureStore } from '@/stores/infrastructure/useInfrastructureStore'

export function useInfrastructureSection() {
  const { data: infrastructuresRaw = [], isLoading: infrastructuresLoading } =
    useGetInfrastructures()

  const selectedInfrastructureIds = useInfrastructureStore(
    (state) => state.selectedInfrastructureIds
  )
  const toggleInfrastructure = useInfrastructureStore(
    (state) => state.toggleInfrastructure
  )
  const toggleAllInfrastructures = useInfrastructureStore(
    (state) => state.toggleAllInfrastructures
  )

  const [searchTerm, setSearchTerm] = useState('')

  const filteredInfrastructures = useMemo(() => {
    if (!searchTerm.trim()) return infrastructuresRaw
    const lower = searchTerm.toLowerCase()
    return infrastructuresRaw.filter(
      (i) =>
        i.nom_infrastructure?.toLowerCase().includes(lower) ||
        i.code_infrastructure?.toLowerCase().includes(lower) ||
        i.maitre_ouvrage?.toLowerCase().includes(lower) ||
        i.type_infrastructure?.intitule_type_infrastructure?.toLowerCase().includes(lower) ||
        i.localite?.intitule_loca?.toLowerCase().includes(lower)
    )
  }, [infrastructuresRaw, searchTerm])

  const selectedCount = useMemo(
    () =>
      infrastructuresRaw.filter((i) =>
        selectedInfrastructureIds.has(i.id_infrastructure)
      ).length,
    [infrastructuresRaw, selectedInfrastructureIds]
  )

  const allInfrastructuresSelected =
    filteredInfrastructures.length > 0 &&
    filteredInfrastructures.every((i) =>
      selectedInfrastructureIds.has(i.id_infrastructure)
    )

  const hasValidInfrastructures = filteredInfrastructures.length > 0

  const handleToggleAll = () => {
    const ids = filteredInfrastructures.map((i) => i.id_infrastructure)
    toggleAllInfrastructures(ids, !allInfrastructuresSelected)
  }

  return {
    projectInfrastructures: infrastructuresRaw,
    selectedCount,
    selectedInfrastructureIds,
    toggleInfrastructure,
    infrastructuresLoading,
    searchTerm,
    setSearchTerm,
    filteredInfrastructures,
    allInfrastructuresSelected,
    handleToggleAll,
    hasValidInfrastructures,
  }
}

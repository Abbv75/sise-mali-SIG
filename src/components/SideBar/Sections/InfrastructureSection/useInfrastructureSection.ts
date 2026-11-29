import { useState, useMemo } from 'react'
import {
  useGetInfrastructures,
  useGetTypesInfrastructures,
} from '@/services/infrastructureService'
import { useInfrastructureStore } from '@/stores/infrastructure/useInfrastructureStore'
import { usePolitiqueProgrammeProjetStore } from '@/stores/politiqueProgrammeProjet/usePolitiqueProgrammeProjetStore'

export function useInfrastructureSection() {
  const { data: infrastructuresRaw = [], isLoading: infrastructuresLoading } =
    useGetInfrastructures()
  const { data: typesInfrastructures = [] } = useGetTypesInfrastructures()
  const selectedProgrammeProjet = usePolitiqueProgrammeProjetStore(
    (state) => state.selectedProgrammeProjet
  )

  const selectedInfrastructureIds = useInfrastructureStore(
    (state) => state.selectedInfrastructureIds
  )
  const selectedTypeIds = useInfrastructureStore((state) => state.selectedTypeIds)
  const toggleTypeFilter = useInfrastructureStore((state) => state.toggleTypeFilter)
  const clearTypeFilters = useInfrastructureStore((state) => state.clearTypeFilters)
  const toggleInfrastructure = useInfrastructureStore(
    (state) => state.toggleInfrastructure
  )
  const toggleAllInfrastructures = useInfrastructureStore(
    (state) => state.toggleAllInfrastructures
  )

  const [searchTerm, setSearchTerm] = useState('')

  const projectInfrastructures = useMemo(() => {
    if (!selectedProgrammeProjet) return []
    return infrastructuresRaw.filter(
      (i) => Number(i.projet) === Number(selectedProgrammeProjet.id_projet)
    )
  }, [infrastructuresRaw, selectedProgrammeProjet])

  const filteredInfrastructures = useMemo(() => {
    let list = projectInfrastructures

    if (selectedTypeIds.size > 0) {
      list = list.filter(
        (i) =>
          i.type_infrastructure?.id_type_infrastructure != null &&
          selectedTypeIds.has(i.type_infrastructure.id_type_infrastructure)
      )
    }

    if (!searchTerm.trim()) return list
    const lower = searchTerm.toLowerCase()
    return list.filter(
      (i) =>
        i.nom_infrastructure?.toLowerCase().includes(lower) ||
        i.code_infrastructure?.toLowerCase().includes(lower) ||
        i.maitre_ouvrage?.toLowerCase().includes(lower) ||
        i.type_infrastructure?.intitule_type_infrastructure?.toLowerCase().includes(lower) ||
        i.localite?.intitule_loca?.toLowerCase().includes(lower)
    )
  }, [projectInfrastructures, selectedTypeIds, searchTerm])

  const selectedCount = useMemo(
    () =>
      projectInfrastructures.filter((i) =>
        selectedInfrastructureIds.has(i.id_infrastructure)
      ).length,
    [projectInfrastructures, selectedInfrastructureIds]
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
    projectInfrastructures,
    typesInfrastructures,
    selectedTypeIds,
    toggleTypeFilter,
    clearTypeFilters,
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

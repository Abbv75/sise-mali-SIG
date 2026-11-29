import { memo, useMemo } from 'react'
import { ElementContainer } from '@/components/Cartographie/ElementContainer'
import { useInfrastructureStore } from '@/stores/infrastructure/useInfrastructureStore'
import { useGetInfrastructures } from '@/services/infrastructureService'
import { usePolitiqueProgrammeProjetStore } from '@/stores/politiqueProgrammeProjet/usePolitiqueProgrammeProjetStore'
import { useIconStore } from '@/stores/iconMap/useIconMapStore'
import { useMapStore } from '@/stores/map/useMapStore'
import { INFRASTRUCTURE_FIELD_KEYS } from '@/types'

/**
 * Feature autonome — Affichage des infrastructures sur la carte.
 * Délègue le traitement des points et popups au Web Worker via ElementContainer.
 */
function InfrastructureElementComponent() {
  const selectedInfrastructureIds = useInfrastructureStore(
    (state) => state.selectedInfrastructureIds
  )
  const selectedProgrammeProjet = usePolitiqueProgrammeProjetStore(
    (state) => state.selectedProgrammeProjet
  )
  const { data: infrastructuresRaw = [] } = useGetInfrastructures()

  const layerStyle = useIconStore((state) => state.layerStyles.infrastructures)
  const elementStyles = useIconStore((state) => state.elementStyles)
  const elementOrder = useMapStore((state) => state.elementOrder)

  const activeInfrastructures = useMemo(
    () =>
      infrastructuresRaw.filter(
        (infra) =>
          Boolean(selectedProgrammeProjet) &&
          Number(infra.projet) === Number(selectedProgrammeProjet?.id_projet) &&
          selectedInfrastructureIds.has(infra.id_infrastructure) &&
          infra.latitude != null &&
          infra.longitude != null
      ),
    [infrastructuresRaw, selectedInfrastructureIds, selectedProgrammeProjet]
  )

  if (activeInfrastructures.length === 0) return null

  return (
    <ElementContainer
      data={activeInfrastructures}
      fieldKeyListe={INFRASTRUCTURE_FIELD_KEYS}
      show={activeInfrastructures.length > 0}
      layerStyle={layerStyle}
      elementStylesMap={elementStyles}
      elementOrder={elementOrder}
      idField="id_infrastructure"
      layerKey="infra"
      tooltipField="nom_infrastructure"
    />
  )
}

export const InfrastructureElement = memo(InfrastructureElementComponent)

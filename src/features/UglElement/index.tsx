import { memo, useMemo } from 'react'
import { Pane, Tooltip } from 'react-leaflet'
import { useUglStore } from '@/stores/ugl/useUglStore'
import { useGetUgl } from '@/services/uglService'
import { useGetLocalites } from '@/services/localiteService'
import { useIconStore } from '@/stores/iconMap/useIconMapStore'
import { useMapStore } from '@/stores/map/useMapStore'
import { createCustomMapIcon } from '@/components/CustomMapIcon'
import { AsyncShapefileLayer } from '@/components/Cartographie/AsyncShapefileLayer'
import { UglCenterMarker } from './UglCenterMarker'
import type { Localite } from '@/types'

function UglElementComponent() {
  const selectedUglIds = useUglStore((state) => state.selectedUglIds)
  const { data: uglsRaw = [] } = useGetUgl()
  const { data: localitesRaw = [] } = useGetLocalites()

  useIconStore((state) => state.layerStyles.ugls)
  useIconStore((state) => state.elementStyles)
  const resolveStyle = useIconStore((state) => state.resolveStyle)

  const localiteMap = useMemo(() => {
    const map = new Map<number, Localite>()
    localitesRaw.forEach((loc) => map.set(loc.id_loca, loc))
    return map
  }, [localitesRaw])

  const elementOrder = useMapStore((state) => state.elementOrder)

  const selectedUgls = useMemo(() => {
    if (selectedUglIds.size === 0) return []
    const ugls = uglsRaw.filter((ugl) => selectedUglIds.has(ugl.id_ugl))

    return ugls.sort((a, b) => {
      let idxA = elementOrder.indexOf(`ugl-${a.id_ugl}`)
      let idxB = elementOrder.indexOf(`ugl-${b.id_ugl}`)
      if (idxA === -1) idxA = 9999
      if (idxB === -1) idxB = 9999
      return idxB - idxA
    })
  }, [selectedUglIds, uglsRaw, elementOrder])

  return (
    <>
      {selectedUgls.map((ugl) => {
        const elementId = `ugl-${ugl.id_ugl}`
        const style = resolveStyle('ugls', elementId)
        const bgColor = style.bgColor || ugl.couleur_ugl || '#25a80b'

        let orderIndex = elementOrder.indexOf(elementId)
        if (orderIndex === -1) orderIndex = 99
        const zIndex = 950 - orderIndex * 10

        const customIcon = createCustomMapIcon(
          style.iconName || 'building',
          style.color || '#ffffff',
          bgColor,
          style.size || 28
        )

        const chefLieu =
          ugl.chef_lieu_ugl != null
            ? typeof ugl.chef_lieu_ugl === 'object'
              ? ugl.chef_lieu_ugl
              : localiteMap.get(ugl.chef_lieu_ugl)
            : undefined

        const resolvedRegions = (ugl.region_concerne_ugl || [])
          .map((region) =>
            typeof region === 'number' ? localiteMap.get(region) : region
          )
          .filter((r): r is Localite => Boolean(r))

        return (
          <div key={`ugl-group-${ugl.id_ugl}`}>
            {/* Localités d'intervention (shapefiles) */}
            {resolvedRegions
              .filter(
                (region) =>
                  region.shape_file &&
                  region.shape_file !== 'null' &&
                  String(region.shape_file).trim() !== ''
              )
              .map((region) => (
                <Pane
                  key={`ugl-${ugl.id_ugl}-shape-${region.id_loca}`}
                  name={`ugl-${ugl.id_ugl}-region-${region.id_loca}`}
                  style={{ zIndex }}
                >
                  <AsyncShapefileLayer
                    shapeFile={region.shape_file!}
                    style={{
                      fillColor: style.fillColor || bgColor,
                      fillOpacity: style.fillOpacity ?? 0.35,
                      color: style.borderColor || bgColor,
                      weight: style.borderWeight ?? 2,
                    }}
                  >
                    <Tooltip sticky>
                      <div className="text-xs font-semibold">
                        {ugl.abrege_ugl || ugl.nom_ugl} — {region.intitule_loca}
                      </div>
                    </Tooltip>
                  </AsyncShapefileLayer>
                </Pane>
              ))}

            {/* Marqueur central de l'UGL (Chef-lieu > Coords localité > Centre shapefile) */}
            <UglCenterMarker
              ugl={ugl}
              chefLieu={chefLieu}
              regions={resolvedRegions}
              icon={customIcon}
              zIndexOffset={1000 - orderIndex * 10}
            />
          </div>
        )
      })}
    </>
  )
}

export const UglElement = memo(UglElementComponent)

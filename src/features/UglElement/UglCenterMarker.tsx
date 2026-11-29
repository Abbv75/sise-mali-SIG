import { useEffect, useMemo, useState } from 'react'
import { Marker, Popup } from 'react-leaflet'
import type L from 'leaflet'
import type { Localite, Ugl } from '@/types'
import { loadShapefile } from '@/lib/shapefile-loader'
import { getGeoJSONCenter } from '@/lib/geo-utils'

interface UglCenterMarkerProps {
  ugl: Ugl
  chefLieu?: Localite
  regions: Localite[]
  icon: L.DivIcon
  zIndexOffset: number
}

function getValidCoords(loc?: Localite): [number, number] | null {
  if (!loc) return null
  if (
    loc.latitude_loca != null &&
    loc.longitude_loca != null &&
    !isNaN(Number(loc.latitude_loca)) &&
    !isNaN(Number(loc.longitude_loca))
  ) {
    return [Number(loc.latitude_loca), Number(loc.longitude_loca)]
  }
  return null
}

function hasValidShape(loc?: Localite): boolean {
  return Boolean(
    loc?.shape_file && loc.shape_file !== 'null' && String(loc.shape_file).trim() !== ''
  )
}

export function UglCenterMarker({
  ugl,
  chefLieu,
  regions,
  icon,
  zIndexOffset,
}: UglCenterMarkerProps) {
  const directCenter = useMemo(() => {
    const chefCoords = getValidCoords(chefLieu)
    if (chefCoords) return chefCoords

    for (const region of regions) {
      const regCoords = getValidCoords(region)
      if (regCoords) return regCoords
    }
    return null
  }, [chefLieu, regions])

  const shapeFallbackSource = useMemo(() => {
    if (directCenter) return null
    if (hasValidShape(chefLieu)) return chefLieu!.shape_file!
    const regionWithShape = regions.find((r) => hasValidShape(r))
    return regionWithShape?.shape_file ?? null
  }, [directCenter, chefLieu, regions])

  const [shapeCenter, setShapeCenter] = useState<[number, number] | null>(null)

  useEffect(() => {
    if (!shapeFallbackSource) return
    let active = true
    loadShapefile(shapeFallbackSource)
      .then((geojson) => {
        if (active) setShapeCenter(getGeoJSONCenter(geojson))
      })
      .catch(() => {
        if (active) setShapeCenter(null)
      })
    return () => {
      active = false
    }
  }, [shapeFallbackSource])

  const center = directCenter ?? shapeCenter
  if (!center) return null

  return (
    <Marker position={center} zIndexOffset={zIndexOffset} icon={icon}>
      <Popup>
        <div className="text-sm space-y-1">
          <strong className="block">
            {ugl.nom_ugl} ({ugl.abrege_ugl})
          </strong>
          {chefLieu && (
            <div className="text-xs">
              <span className="font-semibold">Chef-lieu :</span> {chefLieu.intitule_loca}
            </div>
          )}
          {regions.length > 0 && (
            <div className="text-xs">
              <span className="font-semibold">Localité(s) :</span>{' '}
              {regions.map((r) => r.intitule_loca).join(', ')}
            </div>
          )}
        </div>
      </Popup>
    </Marker>
  )
}

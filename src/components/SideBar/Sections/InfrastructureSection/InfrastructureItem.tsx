import { Eye, Settings2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Infrastructure } from '@/types'
import { useIconStore } from '@/stores/iconMap/useIconMapStore'
import { ICON_OPTIONS } from '@/components/CustomMapIcon'

interface InfrastructureItemProps {
  infrastructure: Infrastructure
  isSelected: boolean
  toggleInfrastructure: (id: number) => void
}

export function InfrastructureItem({
  infrastructure,
  isSelected,
  toggleInfrastructure,
}: InfrastructureItemProps) {
  const elementId = `infra-${infrastructure.id_infrastructure}`
  useIconStore((state) => state.layerStyles.infrastructures)
  useIconStore((state) => state.elementStyles[elementId])
  const resolveStyle = useIconStore((state) => state.resolveStyle)
  const setEditingId = useIconStore((state) => state.setEditingId)

  const style = resolveStyle('infrastructures', elementId)

  const PreviewIcon =
    ICON_OPTIONS[style.iconName as keyof typeof ICON_OPTIONS] ||
    ICON_OPTIONS['hard-hat']

  const displayColor = style.bgColor || '#0284c7'

  const hasCoords =
    infrastructure.latitude != null &&
    infrastructure.longitude != null &&
    !isNaN(Number(infrastructure.latitude)) &&
    !isNaN(Number(infrastructure.longitude))

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setEditingId(elementId)
  }

  return (
    <div className="flex items-center justify-between p-1 hover:bg-white/5 rounded group transition-colors">
      <div
        className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
        onClick={() => toggleInfrastructure(infrastructure.id_infrastructure)}
      >
        <button
          type="button"
          className={cn(
            'w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors',
            isSelected
              ? 'border-[#FCD116] bg-[#FCD116]'
              : 'border-white/40 hover:border-white/60'
          )}
        >
          {isSelected && <Eye className="w-3 h-3 text-black" />}
        </button>

        <div
          className="flex items-center justify-center shrink-0 w-5 h-5 rounded"
          style={{ backgroundColor: displayColor }}
        >
          <PreviewIcon
            className="w-3.5 h-3.5"
            style={{ color: style.color || '#ffffff' }}
          />
        </div>

        <div className="flex flex-col min-w-0">
          <span
            className={cn(
              'text-[11px] truncate transition-colors',
              isSelected ? 'text-white font-medium' : 'text-white/70'
            )}
            title={infrastructure.nom_infrastructure}
          >
            {infrastructure.nom_infrastructure}
          </span>
          <span className="text-[9px] text-white/40 truncate">
            {infrastructure.type_infrastructure?.intitule_type_infrastructure ||
              infrastructure.code_infrastructure ||
              'Sans type'}
            {infrastructure.localite?.intitule_loca &&
              ` • ${infrastructure.localite.intitule_loca}`}
            {!hasCoords && ' • Sans coord.'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleEditClick}
        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded shrink-0 transition-all"
        title="Personnaliser"
      >
        <Settings2 className="w-3.5 h-3.5 text-white/60 hover:text-white" />
      </button>
    </div>
  )
}

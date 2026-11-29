import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TypeInfrastructure } from '@/types'

interface TypeFilterMultiSelectProps {
  types: TypeInfrastructure[]
  selectedTypeIds: Set<number>
  totalCount: number
  onToggleType: (id: number) => void
  onClear: () => void
}

export function TypeFilterMultiSelect({
  types,
  selectedTypeIds,
  totalCount,
  onToggleType,
  onClear,
}: TypeFilterMultiSelectProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const selectedLabel =
    selectedTypeIds.size === 0
      ? `Tous les types (${totalCount})`
      : selectedTypeIds.size === 1
        ? types.find((t) => selectedTypeIds.has(t.id_type_infrastructure))
            ?.intitule_type_infrastructure || '1 type sélectionné'
        : `${selectedTypeIds.size} types sélectionnés`

  return (
    <div ref={containerRef} className="relative">
      <div
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-1.5 bg-[#00734a] border border-white/15 rounded-md px-2.5 py-1.5 text-xs text-white cursor-pointer hover:bg-[#006a44] transition-colors"
      >
        <span className="truncate">{selectedLabel}</span>
        <div className="flex items-center gap-1 shrink-0">
          {selectedTypeIds.size > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onClear()
              }}
              className="p-0.5 rounded hover:bg-white/15 text-white/70 hover:text-white"
              title="Réinitialiser le filtre"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          <ChevronDown
            className={cn(
              'w-3.5 h-3.5 text-white/60 transition-transform duration-150',
              open && 'rotate-180'
            )}
          />
        </div>
      </div>

      {open && (
        <div className="absolute left-0 right-0 mt-1 z-30 bg-[#006a44] border border-white/20 rounded-md shadow-xl max-h-48 overflow-y-auto carto-panel-scroll py-1">
          <div
            onClick={() => {
              onClear()
              setOpen(false)
            }}
            className={cn(
              'flex items-center justify-between px-2.5 py-1.5 text-xs cursor-pointer transition-colors',
              selectedTypeIds.size === 0
                ? 'bg-white/15 text-[#FCD116] font-semibold'
                : 'text-white/85 hover:bg-white/10'
            )}
          >
            <span>Tous les types ({totalCount})</span>
            {selectedTypeIds.size === 0 && <Check className="w-3.5 h-3.5 text-[#FCD116]" />}
          </div>

          {types.map((type) => {
            const isChecked = selectedTypeIds.has(type.id_type_infrastructure)
            return (
              <div
                key={type.id_type_infrastructure}
                onClick={() => onToggleType(type.id_type_infrastructure)}
                className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-white/90 hover:bg-white/10 cursor-pointer transition-colors"
              >
                <span
                  className={cn(
                    'w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-colors',
                    isChecked
                      ? 'bg-[#FCD116] border-[#FCD116]'
                      : 'border-white/40 bg-transparent'
                  )}
                >
                  {isChecked && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                </span>
                <span className="truncate">{type.intitule_type_infrastructure}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

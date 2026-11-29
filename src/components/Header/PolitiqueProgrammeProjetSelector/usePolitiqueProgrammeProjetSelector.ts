import { useState, useRef, useEffect, useMemo } from 'react'
import {
  useGetPolitiques,
  useGetProgrammesProjetsByPolitique,
} from '@/services/politiqueProgrammeProjetService'
import { usePolitiqueProgrammeProjetStore } from '@/stores/politiqueProgrammeProjet/usePolitiqueProgrammeProjetStore'
import type { ProgrammeProjet } from '@/types/politiqueProgrammeProjet'

export function usePolitiqueProgrammeProjetSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [politiqueSearch, setPolitiqueSearch] = useState('')
  const [programmeProjetSearch, setProgrammeProjetSearch] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  // Données API
  const { data: politiques = [], isLoading: politiquesLoading } = useGetPolitiques()

  // Store Zustand
  const selectedPolitique = usePolitiqueProgrammeProjetStore((s) => s.selectedPolitique)
  const selectedProgrammeProjet = usePolitiqueProgrammeProjetStore((s) => s.selectedProgrammeProjet)
  const viewedPolitiqueId = usePolitiqueProgrammeProjetStore((s) => s.viewedPolitiqueId)
  const setSelectedPolitique = usePolitiqueProgrammeProjetStore((s) => s.setSelectedPolitique)
  const setSelectedProgrammeProjet = usePolitiqueProgrammeProjetStore(
    (s) => s.setSelectedProgrammeProjet
  )
  const setViewedPolitiqueId = usePolitiqueProgrammeProjetStore((s) => s.setViewedPolitiqueId)
  const setPolitiqueAndProgrammeProjet = usePolitiqueProgrammeProjetStore(
    (s) => s.setPolitiqueAndProgrammeProjet
  )

  // ID de la politique visualisée dans le volet droit
  const effectivePolitiqueId = viewedPolitiqueId ?? selectedPolitique?.id_programme ?? null
  const { data: programmesProjets = [], isLoading: programmesProjetsLoading } =
    useGetProgrammesProjetsByPolitique(effectivePolitiqueId)

  // ── Sélection automatique initiale de la 1ère politique & 1er programme/projet ──
  useEffect(() => {
    if (!selectedPolitique && politiques.length > 0) {
      const firstPolitique = politiques[0]
      setSelectedPolitique(firstPolitique)
    }
  }, [politiques, selectedPolitique, setSelectedPolitique])

  useEffect(() => {
    if (selectedPolitique && !selectedProgrammeProjet && programmesProjets.length > 0) {
      const firstProgrammeProjet = programmesProjets[0]
      setSelectedProgrammeProjet(firstProgrammeProjet)
    }
  }, [selectedPolitique, selectedProgrammeProjet, programmesProjets, setSelectedProgrammeProjet])

  // ── Fermeture avec la touche Échap ─────────────────────────────────────────
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  // ── Filtrage Politiques ───────────────────────────────────────────────────
  const filteredPolitiques = useMemo(() => {
    if (!politiqueSearch.trim()) return politiques
    const query = politiqueSearch.toLowerCase()
    return politiques.filter(
      (p) =>
        p.nom_programme?.toLowerCase().includes(query) ||
        p.sigle_programme?.toLowerCase().includes(query) ||
        p.code_programme?.toLowerCase().includes(query)
    )
  }, [politiques, politiqueSearch])

  // ── Filtrage Programmes/Projets ───────────────────────────────────────────
  const filteredProgrammesProjets = useMemo(() => {
    if (!programmeProjetSearch.trim()) return programmesProjets
    const query = programmeProjetSearch.toLowerCase()
    return programmesProjets.filter(
      (p) =>
        p.intitule_projet?.toLowerCase().includes(query) ||
        p.sigle_projet?.toLowerCase().includes(query) ||
        p.code_projet?.toLowerCase().includes(query)
    )
  }, [programmesProjets, programmeProjetSearch])

  const viewedPolitique = useMemo(() => {
    return politiques.find((p) => p.id_programme === effectivePolitiqueId) || selectedPolitique
  }, [politiques, effectivePolitiqueId, selectedPolitique])

  const hasSplitPane = Boolean(effectivePolitiqueId && politiques.length > 0)

  const handleSelectProgrammeProjet = (programmeProjet: ProgrammeProjet) => {
    if (viewedPolitique) {
      setPolitiqueAndProgrammeProjet(viewedPolitique, programmeProjet)
    } else {
      setSelectedProgrammeProjet(programmeProjet)
    }
    setIsOpen(false)
  }

  const toggleOpen = () => {
    if (!isOpen && selectedPolitique) {
      setViewedPolitiqueId(selectedPolitique.id_programme)
    }
    setIsOpen((prev) => !prev)
  }

  return {
    isOpen,
    setIsOpen,
    toggleOpen,
    containerRef,
    politiques,
    politiquesLoading,
    filteredPolitiques,
    politiqueSearch,
    setPolitiqueSearch,
    programmesProjets,
    programmesProjetsLoading,
    filteredProgrammesProjets,
    programmeProjetSearch,
    setProgrammeProjetSearch,
    selectedPolitique,
    selectedProgrammeProjet,
    viewedPolitique,
    effectivePolitiqueId,
    setViewedPolitiqueId,
    hasSplitPane,
    handleSelectProgrammeProjet,
  }
}

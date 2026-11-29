import { create } from 'zustand'
import type { Politique, ProgrammeProjet } from '@/types/politiqueProgrammeProjet'

interface PolitiqueProgrammeProjetStoreState {
  // Politique et Programme/Projet actifs dans l'application
  selectedPolitique: Politique | null
  selectedProgrammeProjet: ProgrammeProjet | null

  // Politique en cours d'exploration dans le volet gauche (permet d'afficher ses programmes/projets à droite)
  viewedPolitiqueId: number | null

  // Actions
  setSelectedPolitique: (politique: Politique | null) => void
  setSelectedProgrammeProjet: (programmeProjet: ProgrammeProjet | null) => void
  setViewedPolitiqueId: (id: number | null) => void
  setPolitiqueAndProgrammeProjet: (
    politique: Politique | null,
    programmeProjet: ProgrammeProjet | null
  ) => void
}

export const usePolitiqueProgrammeProjetStore = create<PolitiqueProgrammeProjetStoreState>((set) => ({
  selectedPolitique: null,
  selectedProgrammeProjet: null,
  viewedPolitiqueId: null,

  setSelectedPolitique: (politique) =>
    set({
      selectedPolitique: politique,
      viewedPolitiqueId: politique?.id_programme ?? null,
    }),

  setSelectedProgrammeProjet: (programmeProjet) =>
    set({
      selectedProgrammeProjet: programmeProjet,
    }),

  setViewedPolitiqueId: (id) =>
    set({
      viewedPolitiqueId: id,
    }),

  setPolitiqueAndProgrammeProjet: (politique, programmeProjet) =>
    set({
      selectedPolitique: politique,
      selectedProgrammeProjet: programmeProjet,
      viewedPolitiqueId: politique?.id_programme ?? null,
    }),
}))

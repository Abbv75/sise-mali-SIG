export interface TypeInfrastructure {
  id_type_infrastructure: number
  code_type_infrastructure: string
  intitule_type_infrastructure: string
  description_type_infrastructure?: string | null
}

export interface BureauControle {
  id_bureau: number
  code_bureau: string
  intitule_bureau: string
  description_bureau?: string | null
}

export interface EntrepriseTravaux {
  id_entreprise: number
  code_entreprise: string
  intitule_entreprise: string
  description_entreprise?: string | null
}

export interface InfrastructureLocalite {
  id_loca: number
  code_loca?: string
  intitule_loca: string
  code_national_loca?: string
  shape_file?: string | null
  longitude_loca?: number | null
  latitude_loca?: number | null
  parent_loca?: number | null
  niveau_loca?: number | null
}

export interface Infrastructure {
  id_infrastructure: number
  code_infrastructure: string
  nom_infrastructure: string
  maitre_ouvrage: string | null
  cout_infrastructure: number | null
  date_debut_prevue: string | null
  date_fin_prevue: string | null
  delai_consomme: number | null
  logo: string | null
  latitude: number | null
  longitude: number | null
  projet: number
  type_infrastructure: TypeInfrastructure | null
  bureau_controle: BureauControle | null
  entreprise_travaux: EntrepriseTravaux | null
  secteur: unknown | null
  sous_secteur: unknown | null
  localite: InfrastructureLocalite | null
}

import type { Plant } from '@/types/plant.types'

/** Stable, public shape of a plant for the catalog API. Keeps only what a client needs. */
export interface PlantSummary {
  id: number
  slug: string
  commonName: string
  scientificName: string
  family: string
  genus: string
  imageUrl: string
}

export function toPlantSummary(plant: Plant): PlantSummary {
  return {
    id: plant.id,
    slug: plant.slug,
    commonName: plant.common_name ?? plant.scientific_name,
    scientificName: plant.scientific_name,
    family: plant.family,
    genus: plant.genus,
    imageUrl: plant.image_url,
  }
}

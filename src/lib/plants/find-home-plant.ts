import { homePlants } from '@/data/homePlants'
import type { Plant } from '@/types/plant.types'

/** Plants that have a detail page. Only data already in the repo (`homePlants`) is used. */
export function findHomePlantBySlug(slug: string): Plant | undefined {
  return homePlants.find((plant) => plant.slug === slug)
}

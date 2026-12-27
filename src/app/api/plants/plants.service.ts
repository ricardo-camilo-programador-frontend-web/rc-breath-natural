import { PlantApiResponse } from '@/types/plant.types';

/** Upstream Data Cache window, aligned with the catalog endpoint's 1-day s-maxage. */
const PLANTS_REVALIDATE_SECONDS = 86400

export class PlantsService {
  private readonly apiUrl = process.env.TREFLE_API_KEY;

  async getPlants(): Promise<PlantApiResponse> {
    try {
      const response = await fetch(
        `https://trefle.io/api/v1/plants?token=${this.apiUrl}`,
        {
          cache: 'force-cache',
          next: { tags: ['plants'], revalidate: PLANTS_REVALIDATE_SECONDS }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data as PlantApiResponse;
    } catch (error) {
      console.error('Error fetching plants:', error);
      throw error;
    }
  }
}

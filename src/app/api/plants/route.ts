import { PlantsService } from '@/app/api/plants/plants.service'
import { toPlantSummary } from '@/lib/plants/plant-summary'

const CACHE_CONTROL = 'public, s-maxage=86400, stale-while-revalidate=604800'

export async function GET() {
  try {
    const { data } = await new PlantsService().getPlants()
    if (!Array.isArray(data)) {
      return Response.json({ error: 'Invalid plants payload' }, { status: 502 })
    }
    return Response.json(
      { data: data.map(toPlantSummary), total: data.length },
      { headers: { 'Cache-Control': CACHE_CONTROL } },
    )
  } catch (error) {
    console.error('GET /api/plants failed:', error)
    return Response.json({ error: 'Plants unavailable' }, { status: 502 })
  }
}

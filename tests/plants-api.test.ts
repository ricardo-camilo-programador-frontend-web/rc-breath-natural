import { describe, expect, it, vi, beforeEach } from 'vitest'
import type { Plant } from '../src/types/plant.types'

const getPlants = vi.fn()
vi.mock('../src/app/api/plants/plants.service', () => ({
  PlantsService: class {
    getPlants = getPlants
  },
}))

const { GET } = await import('../src/app/api/plants/route')
const { toPlantSummary } = await import('../src/lib/plants/plant-summary')

// Mock: a Trefle-shaped record. Real Trefle data was not used in these tests.
const mockPlant = (overrides: Partial<Plant> = {}): Plant => ({
  id: 1,
  common_name: 'Dieffenbachia',
  slug: 'dieffenbachia-amoena',
  scientific_name: 'Dieffenbachia amoena',
  year: 1977,
  bibliography: '',
  author: 'Schott',
  status: 'accepted',
  rank: 'species',
  family_common_name: null,
  genus_id: 3275,
  image_url: 'https://example.com/d.jpg',
  synonyms: [],
  genus: 'Dieffenbachia',
  family: 'Araceae',
  links: { self: '', plant: '', genus: '' },
  ...overrides,
})

describe('toPlantSummary', () => {
  it('usa o nome científico quando não há nome comum', () => {
    expect(toPlantSummary(mockPlant({ common_name: null })).commonName).toBe('Dieffenbachia amoena')
  })

  it('expõe só os campos públicos', () => {
    expect(Object.keys(toPlantSummary(mockPlant())).sort()).toEqual(
      ['commonName', 'family', 'genus', 'id', 'imageUrl', 'scientificName', 'slug'],
    )
  })
})

describe('GET /api/plants', () => {
  beforeEach(() => getPlants.mockReset())

  it('responde com resumos e cache público', async () => {
    getPlants.mockResolvedValue({ data: [mockPlant()] })
    const res = await GET()
    expect(res.status).toBe(200)
    expect(res.headers.get('Cache-Control')).toContain('s-maxage')
    const body = await res.json()
    expect(body.total).toBe(1)
    expect(body.data[0].slug).toBe('dieffenbachia-amoena')
  })

  it('responde 502 quando a fonte falha, sem vazar detalhes', async () => {
    getPlants.mockImplementationOnce(() => Promise.reject(new Error('HTTP error! status: 401')))
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await GET()
    expect(res.status).toBe(502)
    expect(await res.json()).toEqual({ error: 'Plants unavailable' })
    spy.mockRestore()
  })

  it('responde 502 quando o payload não tem lista', async () => {
    getPlants.mockResolvedValue({ data: null })
    const res = await GET()
    expect(res.status).toBe(502)
  })
})

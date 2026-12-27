import { describe, expect, it } from 'vitest'
import { findHomePlantBySlug } from '../src/lib/plants/find-home-plant'

describe('findHomePlantBySlug', () => {
  it('encontra uma planta existente pelo slug', () => {
    expect(findHomePlantBySlug('dieffenbachia-amoena')?.scientific_name).toBe('Dieffenbachia amoena')
  })
  it('retorna undefined para slug desconhecido', () => {
    expect(findHomePlantBySlug('nao-existe')).toBeUndefined()
  })
})

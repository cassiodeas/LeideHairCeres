import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { textos } from './textos'

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome)
    return statSync(caminho).isDirectory() ? arquivos(caminho) : [caminho]
  })
}

describe('textos', () => {
  it('tem o nome do salão', () => {
    expect(textos.salao.nome).toBe('Leide Hair')
    expect(textos.salao.nomeCompleto).toBe('Leide Hair Salão de Beleza')
  })

  it('nunca cita a palavra proibida em nenhum arquivo do app', () => {
    const proibida = ['for', 'mol'].join('')
    const achados = [...arquivos('src'), 'index.html']
      .filter((f) => !f.endsWith('.test.ts'))
      .filter((f) => readFileSync(f, 'utf8').toLowerCase().includes(proibida))
    expect(achados).toEqual([])
  })
})

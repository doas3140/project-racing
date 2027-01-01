import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import test from 'node:test'

const DOMAIN = resolve(import.meta.dirname, '..'), GAMES = ['formula', 'nascar', 'dakar']
const top = (path: string) => relative(DOMAIN, path).split(/[\\/]/)[0]
const files = readdirSync(DOMAIN, { recursive: true, encoding: 'utf8' }).filter(name => name.endsWith('.ts')).map(name => join(DOMAIN, name))
const imports = files.flatMap(file => [...readFileSync(file, 'utf8').matchAll(/from '(\.[^']+)'/g)].map(match => ({ file, from: top(file), to: top(resolve(dirname(file), match[1])), text: relative(DOMAIN, file) + ' -> ' + match[1] })))

test('formula, nascar and dakar never import from each other', () => {
  assert.deepEqual(imports.filter(({ from, to }) => GAMES.includes(from) && GAMES.includes(to) && from !== to).map(({ text }) => text), [])
})

test('only the games directory knows the three games', () => {
  assert.deepEqual(imports.filter(({ file, from, to }) => !GAMES.includes(from) && from !== 'games' && GAMES.includes(to) && !file.endsWith('.test.ts')).map(({ text }) => text), [])
})

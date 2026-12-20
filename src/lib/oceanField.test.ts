import test from 'node:test'
import assert from 'node:assert/strict'
import { sampleOceanLight } from './oceanField.ts'

test('sampleOceanLight produces balanced sculpted troughs, shoulders, and specular crests', () => {
  let dotCount = 0
  let tildeCount = 0
  let crestCount = 0
  const cols = 48
  const rows = 28
  const total = cols * rows

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c / cols) * 4.2
      const y = (r / rows) * 2.4
      const sample = sampleOceanLight(x, y, 0)

      assert.ok(sample.light >= 0 && sample.light <= 1)
      assert.ok(sample.alpha > 0 && sample.alpha <= 1)

      if (sample.glyph === '·') dotCount++
      else if (sample.glyph === '~') tildeCount++
      else if (sample.glyph === '≈') crestCount++
    }
  }

  const dotRatio = dotCount / total
  const tildeRatio = tildeCount / total
  const crestRatio = crestCount / total

  // Generous quiet negative space (`·`), coherent wave shoulders (`~`), and sculpted crests (`≈`)
  assert.ok(dotRatio >= 0.4 && dotRatio <= 0.78, `unexpected dot ratio: ${dotRatio}`)
  assert.ok(tildeRatio >= 0.15 && tildeRatio <= 0.48, `unexpected tilde ratio: ${tildeRatio}`)
  assert.ok(crestRatio >= 0.02 && crestRatio <= 0.22, `unexpected crest ratio: ${crestRatio}`)
})

test('sampleOceanLight evolves smoothly over time without NaN or static lock', () => {
  let changed = 0
  for (let i = 0; i < 20; i++) {
    const a = sampleOceanLight(i * 0.22, 1.1, 0)
    const b = sampleOceanLight(i * 0.22, 1.1, 2.5)
    assert.ok(Number.isFinite(a.light) && Number.isFinite(b.light))
    if (Math.abs(a.light - b.light) > 0.02) changed++
  }
  assert.ok(changed >= 10, `expected wave illumination to animate across samples, changed=${changed}`)
})

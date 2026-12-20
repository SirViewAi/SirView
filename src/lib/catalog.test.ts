import test from 'node:test'
import assert from 'node:assert/strict'
import {
  AMP_MAX,
  AMP_MIN,
  NAV_ORDER,
  PTY_SLIDES,
  SLASH_COMMANDS,
  clampAmplitude,
  filterSlashCommands,
  getVoiceShortcut,
  isDarkSection,
} from './catalog.ts'

test('navigation order matches true page vertical section order', () => {
  assert.deepEqual([...NAV_ORDER], ['akis', 'ses', 'olnoz', 'atolye'])
})

test('dark section detection identifies dark surfaces accurately', () => {
  assert.equal(isDarkSection('ses'), true)
  assert.equal(isDarkSection('atolye'), true)
  assert.equal(isDarkSection('akis'), false)
  assert.equal(isDarkSection('olnoz'), false)
  assert.equal(isDarkSection(''), false)
})

test('clampAmplitude keeps values within hardware fader bounds', () => {
  assert.equal(clampAmplitude(10), AMP_MIN)
  assert.equal(clampAmplitude(200), AMP_MAX)
  assert.equal(clampAmplitude(100.4), 100)
  assert.equal(clampAmplitude(Number.NaN), 100)
})

test('filterSlashCommands filters by command, alias, description, and category', () => {
  assert.equal(filterSlashCommands('').length, SLASH_COMMANDS.length)
  assert.equal(
    filterSlashCommands('/rewind').some((c) => c.command === '/rewind'),
    true,
  )
  assert.equal(
    filterSlashCommands('yolo').some((c) => c.command === '/auto'),
    true,
  )
  const voiceOnly = filterSlashCommands('', 'voice')
  assert.equal(voiceOnly.length, 3)
  assert.equal(
    voiceOnly.every((c) => c.category === 'voice'),
    true,
  )
})

test('voice shortcuts and PTY slides are populated and valid', () => {
  const preset = getVoiceShortcut('effort')
  assert.equal(preset.keyLabel, 'Ctrl+E')
  assert.ok(preset.amplitude >= AMP_MIN && preset.amplitude <= AMP_MAX)
  assert.equal(PTY_SLIDES.length, 4)
})

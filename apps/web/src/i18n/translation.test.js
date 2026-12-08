import test from 'node:test';
import assert from 'node:assert/strict';
import translations from './translations.json' with { type: 'json' };
import { createTranslator, normalizeLanguage, readStoredLanguage } from './translation.js';

test('all dictionary entries have Ukrainian text and an explicit Russian value or gap', () => {
  for (const [component, entries] of Object.entries(translations)) {
    for (const [name, entry] of Object.entries(entries)) {
      assert.equal(typeof entry.uk, 'string', `${component}.${name}`);
      assert(entry.uk.length > 0);
      assert(entry.ru === null || typeof entry.ru === 'string', `${component}.${name}`);
      assert.deepEqual(Object.keys(entry).sort(), ['ru', 'uk']);
    }
  }
});

test('each key resolves both languages without exposing keys or losing source text', () => {
  for (const language of ['uk', 'ru']) {
    const t = createTranslator(language, { warn: false });
    for (const [component, entries] of Object.entries(translations)) {
      for (const [name, entry] of Object.entries(entries)) {
        assert.equal(t(`${component}.${name}`), entry[language] ?? entry.uk);
      }
    }
  }
});

test('legacy Ukrainian preference and unsupported values normalize safely', () => {
  assert.equal(normalizeLanguage('ua'), 'uk');
  assert.equal(normalizeLanguage('uk'), 'uk');
  assert.equal(normalizeLanguage('ru'), 'ru');
  for (const input of ['en', '', null, undefined]) assert.equal(normalizeLanguage(input), 'uk');
});

test('missing keys are visible and prototype names never resolve dictionary properties', () => {
  const t = createTranslator('ru', { warn: false });
  assert.equal(t('missing.key'), 'missing.key');
  assert.equal(t('common.constructor'), 'common.constructor');
  assert.equal(t('constructor.name'), 'constructor.name');
  assert.equal(t(undefined), '');
});

test('missing Russian translations fall back to Ukrainian and warn once per key', () => {
  const pair = Object.entries(translations).flatMap(([group, entries]) =>
    Object.entries(entries).map(([name, entry]) => [`${group}.${name}`, entry]))
    .find(([, entry]) => entry.ru === null);
  assert(pair);
  const warnings = [];
  const previous = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    const t = createTranslator('ru', { warn: true });
    assert.equal(t(pair[0]), pair[1].uk);
    assert.equal(t(pair[0]), pair[1].uk);
    assert.equal(warnings.length, 1);
    assert(warnings[0].includes(pair[0]));
  } finally { console.warn = previous; }
});

test('saved language remains usable if localStorage is missing or blocked', () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => 'ua' } });
    assert.equal(readStoredLanguage(), 'uk');
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => 'ru' } });
    assert.equal(readStoredLanguage(), 'ru');
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get: () => { throw new Error('blocked'); } });
    assert.equal(readStoredLanguage(), 'uk');
  } finally {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  }
});

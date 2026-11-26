import { normalizeSerial, sameSerial, serialIncludes } from '../serialNumber';

test('velika i mala slova su isti uređaj', () => {
  expect(normalizeSerial('48575443E47945B9')).toBe('48575443e47945b9');
  expect(sameSerial('48575443E47945B9', '48575443e47945b9')).toBe(true);
});

test('razmaci i nevidljivi znakovi ne prave razliku', () => {
  expect(normalizeSerial('  TSR2025 0301\t\n')).toBe('tsr20250301');
  expect(normalizeSerial('00242134929240 ')).toBe('00242134929240');
  expect(normalizeSerial('​ztegc81f3d6d﻿')).toBe('ztegc81f3d6d');
  expect(sameSerial(' 00242125518248', '00242125518248 ')).toBe(true);
});

test('broj, null i prazan unos', () => {
  expect(normalizeSerial(550571516)).toBe('550571516');
  expect(normalizeSerial(null)).toBe('');
  expect(normalizeSerial(undefined)).toBe('');
  expect(sameSerial('', '')).toBe(false);
  expect(sameSerial('   ', null)).toBe(false);
});

test('različiti uređaji ostaju različiti', () => {
  expect(sameSerial('48575443e47945b9', '48575443e47a37b9')).toBe(false);
});

test('pretraga nalazi deo broja bez obzira na slova i razmake', () => {
  expect(serialIncludes('48575443e47945b9', 'E47945B9 ')).toBe(true);
  expect(serialIncludes('TSR202501012222', 'tsr2025')).toBe(true);
  expect(serialIncludes('48575443e47945b9', 'zte')).toBe(false);
  expect(serialIncludes('48575443e47945b9', '   ')).toBe(false);
});

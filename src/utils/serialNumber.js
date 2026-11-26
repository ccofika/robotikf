// Jedno pravilo za serijske brojeve (isto kao robotikb/utils/serialNumber.js).
//
// Isti uređaj je isti bez obzira na velika/mala slova i razmake (razmak se često provuče
// pri kopiranju iz Excel-a). Serijski broj se zato poredi i šalje u kanonskom obliku:
// bez belina, malim slovima. Koristiti ove funkcije umesto sopstvenog .toLowerCase().

// Beline i nevidljivi znakovi koji stignu kopiranjem (razmak, tvrdi razmak, tab, novi red, zero-width, BOM)
const WHITESPACE = /[\s​-‍⁠﻿]+/g;

// Kanonski oblik: "  TSR2025 0301\t" -> "tsr20250301". Prazan unos daje ''.
export const normalizeSerial = (value) => {
  if (value === null || value === undefined) return '';
  return String(value).replace(WHITESPACE, '').toLowerCase();
};

// Da li dva unosa označavaju isti uređaj. Prazan serijski broj nije jednak ničemu.
export const sameSerial = (a, b) => {
  const left = normalizeSerial(a);
  return left !== '' && left === normalizeSerial(b);
};

// Pretraga: da li serijski broj sadrži traženi tekst (npr. nalepljen sa razmakom ili velikim slovima).
export const serialIncludes = (serialNumber, searchTerm) => {
  const needle = normalizeSerial(searchTerm);
  return needle !== '' && normalizeSerial(serialNumber).includes(needle);
};

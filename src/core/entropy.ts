/**
 * Bir metnin Shannon Entropisini hesaplar.
 * Y\u00fcksek entropi (rastgelelik), metnin bir anahtar veya token olma ihtimalini art\u0131r\u0131r.
 */
export function calculateEntropy(str: string): number {
  const len = str.length;
  if (len === 0) return 0;

  const frequencies: Record<string, number> = {};
  for (const char of str) {
    frequencies[char] = (frequencies[char] || 0) + 1;
  }

  let entropy = 0;
  for (const char in frequencies) {
    const p = frequencies[char] / len;
    entropy -= p * Math.log2(p);
  }

  return entropy;
}

/**
 * Metnin s\u0131z\u0131nt\u0131 olup olmad\u0131\u011f\u0131na karar veren e\u015fik de\u011feri kontrol\u00fc.
 */
export function isHighEntropy(str: string, threshold = 3.5): boolean {
  // \u00c7ok k\u0131sa metinler genellikle anahtar de\u011fildir
  if (str.length < 8) return false;
  
  const entropy = calculateEntropy(str);
  return entropy > threshold;
}

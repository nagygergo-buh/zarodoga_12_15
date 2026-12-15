// A kibővített SQL-adatbázis országazonosítóihoz tartozó ISO országkódok.
// A FlagCDN ezek alapján jeleníti meg a zászlókat.
const FLAG_CODES = {
  1: 'hu', 2: 'jp', 3: 'eg', 4: 'ca', 5: 'br', 6: 'au', 7: 'nz', 8: 'at', 9: 'de', 10: 'fr',
  11: 'it', 12: 'es', 13: 'pt', 14: 'pl', 15: 'cz', 16: 'sk', 17: 'ro', 18: 'bg', 19: 'gr', 20: 'hr',
  21: 'rs', 22: 'si', 23: 'ba', 24: 'me', 25: 'al', 26: 'mk', 27: 'be', 28: 'nl', 29: 'lu', 30: 'ch',
  31: 'gb', 32: 'ie', 33: 'no', 34: 'se', 35: 'fi', 36: 'dk', 37: 'is', 38: 'ua', 39: 'by', 40: 'ru',
  41: 'md', 42: 'cn', 43: 'in', 44: 'pk', 45: 'bd', 46: 'id', 47: 'vn', 48: 'th', 49: 'my', 50: 'sg',
  51: 'ph', 52: 'kr', 53: 'kp', 54: 'mn', 55: 'np', 56: 'lk', 57: 'mm', 58: 'kh', 59: 'la', 60: 'af',
  61: 'ir', 62: 'iq', 63: 'sa', 64: 'ae', 65: 'il', 66: 'jo', 67: 'lb', 68: 'om', 69: 'qa', 70: 'kw',
  71: 'ye', 72: 'kz', 73: 'uz', 74: 'tm', 75: 'kg', 76: 'tj', 77: 'am', 78: 'ge', 79: 'az', 80: 'za',
  81: 'ng', 82: 'et', 83: 'ke', 84: 'tz', 85: 'ug', 86: 'gh', 87: 'sn', 88: 'ci', 89: 'cm', 90: 'dz',
  91: 'ma', 92: 'tn', 93: 'ly', 94: 'sd', 95: 'cd', 96: 'ao', 97: 'mz', 98: 'zw', 99: 'zm', 100: 'bw',
  101: 'na', 102: 'mg', 103: 'rw', 104: 'so', 105: 'us', 106: 'mx', 107: 'gt', 108: 'bz', 109: 'hn', 110: 'sv',
  111: 'ni', 112: 'cr', 113: 'pa', 114: 'cu', 115: 'ht', 116: 'do', 117: 'jm', 118: 'bs', 119: 'tt',
  120: 'ar', 121: 'cl', 122: 'co', 123: 'pe', 124: 've', 125: 'ec', 126: 'bo', 127: 'py', 128: 'uy',
  129: 'gy', 130: 'sr', 131: 'fj', 132: 'pg', 133: 'ws', 134: 'to', 135: 'vu', 136: 'sb', 137: 'fm',
  138: 'pw', 139: 'ki', 140: 'mh', 141: 'tv'
};

export function flagUrl(countryId, size = 'w160') {
  const code = FLAG_CODES[countryId];
  return code ? `https://flagcdn.com/${size}/${code}.png` : '';
}

export function formatNumber(number) {
  return new Intl.NumberFormat('hu-HU').format(number);
}

export const MAX_ATTEMPTS = 12;

function splitColors(value) {
  return String(value || '')
    .split(',')
    .map((color) => color.trim().toLocaleLowerCase('hu-HU'))
    .filter(Boolean);
}

function compareNumber(guessValue, answerValue) {
  const guess = Number(guessValue);
  const answer = Number(answerValue);

  if (guess === answer) return { status: 'correct', direction: 'equal' };
  return {
    status: 'wrong',
    direction: answer > guess ? 'up' : 'down'
  };
}

export function compareCountry(guess, answer) {
  const guessedColors = splitColors(guess.flagColors);
  const answerColors = splitColors(answer.flagColors);
  const matchedColors = guessedColors.filter((color) => answerColors.includes(color));
  const allColorsMatch = guessedColors.length === answerColors.length && matchedColors.length === answerColors.length;

  let colorStatus = 'wrong';
  if (allColorsMatch) colorStatus = 'correct';
  else if (matchedColors.length > 0) colorStatus = 'partial';

  return {
    correct: guess.id === answer.id,
    guess: {
      id: guess.id,
      name: guess.name
    },
    feedback: {
      region: {
        status: guess.region === answer.region ? 'correct' : 'wrong',
        value: guess.region || 'Ismeretlen'
      },
      population: {
        ...compareNumber(guess.population, answer.population),
        value: Number(guess.population)
      },
      area: {
        ...compareNumber(guess.area, answer.area),
        value: Number(guess.area)
      },
      flagColors: {
        status: colorStatus,
        value: guessedColors,
        matched: matchedColors
      }
    }
  };
}

export function publicCountry(country) {
  return {
    id: country.id,
    name: country.name,
    region: country.region
  };
}

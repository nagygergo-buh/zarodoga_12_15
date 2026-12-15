import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { randomInt, randomUUID } from 'node:crypto';
import { getCountries, pool } from './db.js';
import { compareCountry, MAX_ATTEMPTS, publicCountry } from './game.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3001);
const games = new Map();
const GAME_TTL_MS = 24 * 60 * 60 * 1000;

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT COUNT(*) AS count FROM country');
    res.json({ ok: true, database: 'connected', countries: Number(rows[0].count) });
  } catch (error) {
    res.status(503).json({ ok: false, database: 'disconnected', message: 'Nem érhető el az adatbázis.' });
  }
});

function removeExpiredGames() {
  const now = Date.now();
  for (const [gameId, game] of games) {
    if (now - game.createdAt > GAME_TTL_MS) games.delete(gameId);
  }
}

// Minden új kör saját, véletlenszerűen kiválasztott országot kap.
app.post('/api/game/new', async (_req, res, next) => {
  try {
    const countries = await getCountries();
    if (countries.length === 0) {
      return res.status(503).json({ message: 'Az adatbázisban nem található ország.' });
    }

    removeExpiredGames();
    const gameId = randomUUID();
    const answer = countries[randomInt(countries.length)];
    games.set(gameId, {
      answer,
      createdAt: Date.now(),
      guessedIds: new Set(),
      hintsUsed: new Set(),
      finished: false
    });

    res.status(201).json({ gameId, maxAttempts: MAX_ATTEMPTS, mode: 'random' });
  } catch (error) {
    next(error);
  }
});

// A kereső csak az országok nevét és földrészét kapja meg, a megoldás tulajdonságait nem.
app.get('/api/countries', async (_req, res, next) => {
  try {
    const countries = await getCountries();
    res.json(countries.map(publicCountry));
  } catch (error) {
    next(error);
  }
});

const HINT_TYPES = {
  region: { label: 'Földrész', getValue: (country) => country.region || 'Nincs megadva' },
  population: { label: 'Népesség', getValue: (country) => Number(country.population) },
  area: { label: 'Terület', getValue: (country) => Number(country.area) },
  flagColors: { label: 'Zászló színei', getValue: (country) => country.flagColors || 'Nincs megadva' }
};

// A 3., 6. és 9. tipp után mérföldkövenként egy segítség használható fel.
app.post('/api/game/hint', (req, res) => {
  const gameId = String(req.body?.gameId || '');
  const type = String(req.body?.type || '');

  if (!gameId) {
    return res.status(400).json({ message: 'Hiányzik a játék azonosítója. Indíts új játékot!' });
  }

  removeExpiredGames();
  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ message: 'Ez a játékkör már nem aktív. Indíts új játékot!' });
  }
  if (game.finished) {
    return res.status(409).json({ message: 'A játék már véget ért, segítség nem kérhető.' });
  }

  const hintLevel = Math.floor(game.guessedIds.size / 3);
  if (hintLevel < 1 || hintLevel > 3) {
    return res.status(409).json({ message: 'Segítség a 3., 6. és 9. tipp után érhető el.' });
  }
  if (game.hintsUsed.has(hintLevel)) {
    return res.status(409).json({ message: 'Erre a hárompróbás szakaszra már felhasználtad a segítséget.' });
  }

  const hint = HINT_TYPES[type];
  if (!hint) {
    return res.status(400).json({ message: 'Ismeretlen segítségtípus.' });
  }

  game.hintsUsed.add(hintLevel);
  res.json({
    level: hintLevel,
    type,
    label: hint.label,
    value: hint.getValue(game.answer)
  });
});

app.post('/api/game/guess', async (req, res, next) => {
  try {
    const gameId = String(req.body?.gameId || '');
    const countryId = Number(req.body?.countryId);

    if (!gameId) {
      return res.status(400).json({ message: 'Hiányzik a játék azonosítója. Indíts új játékot!' });
    }

    removeExpiredGames();
    const game = games.get(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Ez a játékkör már nem aktív. Indíts új játékot!' });
    }
    if (game.finished) {
      return res.status(409).json({ message: 'Ez a kör már véget ért. Indíts új játékot!' });
    }

    if (!Number.isInteger(countryId) || countryId <= 0) {
      return res.status(400).json({ message: 'Válassz ki egy országot a listából!' });
    }

    const countries = await getCountries();
    if (countries.length === 0) {
      return res.status(503).json({ message: 'Az adatbázisban nem található ország.' });
    }

    const guess = countries.find((country) => Number(country.id) === countryId);
    if (!guess) {
      return res.status(404).json({ message: 'Ez az ország nem található az adatbázisban.' });
    }
    if (game.guessedIds.has(countryId)) {
      return res.status(409).json({ message: 'Ezt az országot ebben a körben már megpróbáltad.' });
    }
    if (game.guessedIds.size >= MAX_ATTEMPTS) {
      game.finished = true;
      return res.status(409).json({ message: 'Elfogytak a próbálkozások. Indíts új játékot!' });
    }

    game.guessedIds.add(countryId);
    const result = compareCountry(guess, game.answer);
    const isLastGuess = game.guessedIds.size >= MAX_ATTEMPTS;
    if (result.correct || isLastGuess) game.finished = true;

    res.json({
      ...result,
      answer: result.correct || isLastGuess ? game.answer.name : undefined,
      maxAttempts: MAX_ATTEMPTS
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Szerverhiba történt. Ellenőrizd a backend és az adatbázis kapcsolatát.' });
});

app.listen(port, () => {
  console.log(`OrszágTipp API fut: http://localhost:${port}`);
});

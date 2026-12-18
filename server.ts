import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ArabicAnalysisPayload {
  lemma: string;
  root: string;
  clitics: { ar: string; labelEn: string; labelUr: string }[];
  posAr: string;
  posEn: string;
  posUr: string;
  irabAr: string;
  irabEn: string;
  irabUr: string;
  sarfPatternEn: string;
  sarfPatternUr: string;
  meaningEn: string;
  meaningUr: string;
  nuanceEn: string;
  nuanceUr: string;
}

const analysisCache = new Map<string, ArabicAnalysisPayload>();
const ttsCache = new Map<string, string>();

const ENV_API_KEY = process.env.GEMINI_API_KEY?.trim();
const HAS_API_KEY = Boolean(ENV_API_KEY && ENV_API_KEY !== 'MY_GEMINI_API_KEY');

const ai = HAS_API_KEY
  ? new GoogleGenAI({
      apiKey: ENV_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

// Audio TTS requires v1beta
const audioAi = HAS_API_KEY
  ? new GoogleGenAI({
      apiKey: ENV_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const ANALYSIS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    lemma: {
      type: 'string',
      description: 'Vocalized dictionary citation form of the core Arabic word (with full tashkeel).'
    },
    root: {
      type: 'string',
      description: 'Classical root letters separated by hyphens (e.g. ع-د-ل or — if indeclinable particle).'
    },
    clitics: {
      type: 'array',
      description: 'Ordered morphological decomposition of attached prefixes, core stem, and attached suffixes.',
      items: {
        type: 'object',
        properties: {
          ar: { type: 'string', description: 'Arabic morpheme with tashkeel (e.g. وَ / الـ / ـكَ)' },
          labelEn: { type: 'string', description: 'Concise grammatical label in English' },
          labelUr: { type: 'string', description: 'Concise grammatical label in Urdu' }
        },
        required: ['ar', 'labelEn', 'labelUr']
      }
    },
    posAr: {
      type: 'string',
      description: 'Classical Arabic part of speech and form label with tashkeel (e.g. فِعْلُ أَمْرٍ مَبْنِيٌّ).'
    },
    posEn: {
      type: 'string',
      description: 'Part of speech and verb/noun form in English.'
    },
    posUr: {
      type: 'string',
      description: 'Part of speech and verb/noun form in Urdu.'
    },
    irabAr: {
      type: 'string',
      description: 'Exact contextual syntactic case/mood/I‘rab standing in Arabic with tashkeel.'
    },
    irabEn: {
      type: 'string',
      description: 'Clear English explanation of why this word has this exact I‘rab/syntactic role in this sentence.'
    },
    irabUr: {
      type: 'string',
      description: 'Clear Urdu explanation of its exact I‘rab and syntactic role in this sentence.'
    },
    sarfPatternEn: {
      type: 'string',
      description: 'Sarf morphological pattern / Wazan in English (e.g. Form IV Af‘ala, Broken Plural Fa‘ā’il).'
    },
    sarfPatternUr: {
      type: 'string',
      description: 'Sarf morphological pattern / Wazan in Urdu (e.g. باب افعال / جمع مکسر).'
    },
    meaningEn: {
      type: 'string',
      description: 'Precise contextual Mufradat meaning of this word in English for Imam Ali Letter 53.'
    },
    meaningUr: {
      type: 'string',
      description: 'Precise contextual Mufradat meaning of this word in natural Urdu.'
    },
    nuanceEn: {
      type: 'string',
      description: '1-2 sentences explaining the classical rhetorical/balaghah or governance nuance of this word in context.'
    },
    nuanceUr: {
      type: 'string',
      description: '1-2 sentences in natural Urdu explaining the rhetorical/governance nuance of this word.'
    }
  },
  required: [
    'lemma',
    'root',
    'clitics',
    'posAr',
    'posEn',
    'posUr',
    'irabAr',
    'irabEn',
    'irabUr',
    'sarfPatternEn',
    'sarfPatternUr',
    'meaningEn',
    'meaningUr',
    'nuanceEn',
    'nuanceUr'
  ]
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/arabic/analyze', async (req, res) => {
    const word = typeof req.body?.word === 'string' ? req.body.word.trim() : '';
    const sentenceContext =
      typeof req.body?.sentenceContext === 'string' ? req.body.sentenceContext.trim().slice(0, 1500) : '';
    const sectionTitle =
      typeof req.body?.sectionTitle === 'string' ? req.body.sectionTitle.trim().slice(0, 160) : '';

    if (!word || word.length > 80) {
      res.status(400).json({ error: 'Please provide a valid Arabic word (1–80 characters).' });
      return;
    }

    const cacheKey = `${word}::${sentenceContext.slice(0, 220)}`;
    const cached = analysisCache.get(cacheKey);
    if (cached) {
      res.json({ analysis: cached, cached: true });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets.'
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        store: false,
        system_instruction:
          'You are an authoritative scholar of classical Arabic lexicography (Mufradat, Lisan al-Arab, Raghib al-Isfahani), syntax (Nahw / I‘rab), morphology (Sarf), and Nahj al-Balagha Letter 53 (Imam Ali to Malik al-Ashtar). Analyze the target Arabic word strictly in the given sentence context. Provide accurate root letters, clitic breakdown, exact syntactic standing (I‘rab / Bina‘), Sarf wazan, and concise, accurate English and Urdu Nastaleeq meanings and rhetorical nuance.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: ANALYSIS_RESPONSE_SCHEMA,
        },
        input: [
          `Target Arabic word: ${word}`,
          sectionTitle ? `Letter 53 section: ${sectionTitle}` : '',
          sentenceContext ? `Full Arabic paragraph/context: ${sentenceContext}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty response received from the Arabic analysis model.' });
        return;
      }

      const parsed = JSON.parse(rawText) as ArabicAnalysisPayload;
      if (analysisCache.size > 600) {
        const firstKey = analysisCache.keys().next().value;
        if (firstKey) analysisCache.delete(firstKey);
      }
      analysisCache.set(cacheKey, parsed);

      res.json({ analysis: parsed, cached: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to complete contextual Arabic analysis.';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tts', async (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim().slice(0, 2600) : '';
    const lang = req.body?.lang === 'ar' || req.body?.lang === 'ur' ? req.body.lang : 'en';

    if (!text) {
      res.status(400).json({ error: 'Please provide text to synthesize.' });
      return;
    }

    const cacheKey = `${lang}::${text}`;
    const cachedWav = ttsCache.get(cacheKey);
    if (cachedWav) {
      res.json({ audioBase64: cachedWav, mimeType: 'audio/wav', cached: true });
      return;
    }

    if (!audioAi) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured for Studio Voice synthesis.' });
      return;
    }

    const langCode = lang === 'ar' ? 'ar-EG' : lang === 'ur' ? 'ur-PK' : 'en-US';
    const voiceName = lang === 'ur' ? 'Kore' : 'Charon';
    const styleNote =
      lang === 'ar'
        ? 'Clear, reverent, measured Classical Arabic recitation'
        : lang === 'ur'
          ? 'Warm, articulate, dignified Urdu literary narration'
          : 'Measured, calm, authoritative scholarly reading';

    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text,
            annotations: [
              {
                type: 'speech_metadata',
                style: styleNote,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: langCode,
              voice: voiceName,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        res.status(502).json({ error: 'Studio Voice returned no audio data.' });
        return;
      }

      if (ttsCache.size > 90) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(cacheKey, audio.data);

      res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
        cached: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate Studio Voice audio.';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Production build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

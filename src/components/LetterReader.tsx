import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Languages,
  Loader2,
  Pause,
  Play,
  Search,
  Sparkles,
  Square,
  Upload,
  Volume2,
  X
} from 'lucide-react';
import { HISTORICAL_PREFACE, LETTER_SECTIONS } from '../data/letter53Data';
import { HISTORICAL_PREFACE_UR, LETTER_SECTIONS_UR } from '../data/letter53Urdu';
import {
  ARABIC_EDITION_META,
  ARABIC_ROOT_GLOSSARY,
  ARABIC_SECTIONS
} from '../data/letter53Arabic';
import { AGE_LENSES } from '../data/pedagogyOverviewData';
import {
  AlIslamArabicEdition,
  loadAlIslamArabicEdition
} from '../utils/alIslamArabicLoader';
import {
  ContextualGrammarAnalysis,
  WordGrammarAnalysis,
  analyzeArabicWord
} from '../utils/arabicGrammar';
import { AgeLensLevel, Language } from '../types/letter';

interface LetterReaderProps {
  language: Language;
  activeSectionId: string;
  onSelectSection: (id: string) => void;
  highlightQuery: string;
  onChangeHighlightQuery: (q: string) => void;
}

type ScriptMode = 'current' | 'bilingual-ar' | 'trilingual';
type AudioTrackLang = 'en' | 'ur' | 'ar';
type VoiceEngine = 'studio' | 'browser';
type ArabicEditionChoice = 'al-islam' | 'subhi';

function splitIntoSpeechChunks(text: string, maxLen = 150): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  const sentences = normalized.split(/(?<=[.!?،؛؟۔:])\s+/);
  const chunks: string[] = [];
  let buffer = '';

  const pushBuffer = () => {
    const trimmed = buffer.trim();
    if (trimmed) chunks.push(trimmed);
    buffer = '';
  };

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      pushBuffer();
      const words = sentence.split(' ');
      for (const word of words) {
        if ((buffer + ' ' + word).trim().length > maxLen && buffer) {
          pushBuffer();
        }
        buffer = buffer ? `${buffer} ${word}` : word;
      }
      pushBuffer();
    } else if ((buffer + ' ' + sentence).trim().length > maxLen && buffer) {
      pushBuffer();
      buffer = sentence;
    } else {
      buffer = buffer ? `${buffer} ${sentence}` : sentence;
    }
  }
  pushBuffer();
  return chunks;
}

function base64ToBlobUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

const BOOKMARKS_KEY = 'treasure_bookmarked_sections_v1';
const NOTES_KEY = 'treasure_section_notes_v1';
const CUSTOM_ARABIC_KEY = 'treasure_custom_arabic_sections_v1';
const CONTEXTUAL_GRAMMAR_KEY = 'treasure_contextual_arabic_v1';

const QUICK_HIGHLIGHTS_EN = [
  'justice',
  'people',
  'good',
  'poor',
  'truth',
  'mercy',
  'promise',
  'revenue',
  'funds',
  'suspicions',
  'answerable'
];

const QUICK_HIGHLIGHTS_UR = [
  'عدل',
  'انصاف',
  'عوام',
  'خزانہ',
  'ٹیکس',
  'خراج',
  'بیت المال',
  'شکوک',
  'جوابدہ',
  'سچائی',
  'وعدہ'
];

function renderHighlightedText(text: string, query: string): React.ReactNode {
  const clean = query.trim();
  if (!clean || clean.length < 2) return text;

  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const splitRegex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(splitRegex);
  const lowerClean = clean.toLowerCase();

  return parts.map((part, idx) =>
    part.toLowerCase() === lowerClean ? (
      <mark
        key={idx}
        className="rounded-xs bg-amber-200/80 px-0.5 text-zinc-950"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const LetterReader: React.FC<LetterReaderProps> = ({
  language,
  activeSectionId,
  onSelectSection,
  highlightQuery,
  onChangeHighlightQuery
}) => {
  const isUrdu = language === 'ur';
  const sections = isUrdu ? LETTER_SECTIONS_UR : LETTER_SECTIONS;
  const preface = isUrdu ? HISTORICAL_PREFACE_UR : HISTORICAL_PREFACE;
  const quickHighlights = isUrdu ? QUICK_HIGHLIGHTS_UR : QUICK_HIGHLIGHTS_EN;

  const [readAllMode, setReadAllMode] = useState(false);
  const [scriptMode, setScriptMode] = useState<ScriptMode>('current');
  const [arabicEditionChoice, setArabicEditionChoice] = useState<ArabicEditionChoice>('al-islam');
  const [alIslamEdition, setAlIslamEdition] = useState<AlIslamArabicEdition | null>(null);
  const [wordInspectorEnabled, setWordInspectorEnabled] = useState(true);
  const [selectedWordState, setSelectedWordState] = useState<{
    tokenKey: string;
    paragraphText: string;
    sectionTitle: string;
    analysis: WordGrammarAnalysis;
  } | null>(null);
  const [contextualCache, setContextualCache] = useState<Record<string, ContextualGrammarAnalysis>>(() => {
    try {
      const raw = localStorage.getItem(CONTEXTUAL_GRAMMAR_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [contextualLoadingKey, setContextualLoadingKey] = useState<string | null>(null);
  const [contextualError, setContextualError] = useState<string | null>(null);
  const [ageLens, setAgeLens] = useState<AgeLensLevel>('builder');
  const [showAllRoots, setShowAllRoots] = useState(false);
  const [showCustomImport, setShowCustomImport] = useState(false);

  // Audio synthesis state (Dual-engine: Studio WAV primary + Fixed Browser Voice fallback)
  const [audioLang, setAudioLang] = useState<AudioTrackLang>(isUrdu ? 'ur' : 'en');
  const [voiceEngine, setVoiceEngine] = useState<VoiceEngine>('studio');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [speechState, setSpeechState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [audioLoading, setAudioLoading] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [speakingIndex, setSpeakingIndex] = useState<number>(-1);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const speechSessionRef = useRef(0);
  const speechRateRef = useRef(speechRate);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speechTimeoutRef = useRef<number | null>(null);
  const ttsObjectUrlCacheRef = useRef<Map<string, string>>(new Map());

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [sectionNotes, setSectionNotes] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [customArabic, setCustomArabic] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_ARABIC_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(sectionNotes));
    } catch {
      // Ignore storage errors
    }
  }, [sectionNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_ARABIC_KEY, JSON.stringify(customArabic));
    } catch {
      // Ignore storage errors
    }
  }, [customArabic]);

  // Keep speechRateRef synced and update active Studio <audio> playbackRate immediately
  useEffect(() => {
    speechRateRef.current = speechRate;
    if (audioRef.current) {
      audioRef.current.playbackRate = speechRate;
    }
  }, [speechRate]);

  // Keep audio default synced when user switches primary UI language unless Arabic is chosen
  useEffect(() => {
    setAudioLang((prev) => (prev === 'ar' ? 'ar' : isUrdu ? 'ur' : 'en'));
  }, [isUrdu]);

  // Load speech synthesis voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) setAvailableVoices(voices);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const stopSpeech = () => {
    speechSessionRef.current += 1;
    if (speechTimeoutRef.current !== null) {
      window.clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending || synth.paused) {
        synth.cancel();
      }
    }
    setSpeechState('idle');
    setSpeakingIndex(-1);
    setAudioLoading(false);
  };

  // Revoke cached Blob URLs on unmount
  useEffect(() => {
    const cache = ttsObjectUrlCacheRef.current;
    return () => {
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  // Load complete al-islam.org Arabic edition attached by user
  useEffect(() => {
    let active = true;
    loadAlIslamArabicEdition().then((loaded) => {
      if (active && loaded) {
        setAlIslamEdition(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Cleanly stop audio and clear selected word whenever changing section or unmounting
  useEffect(() => {
    stopSpeech();
    setAudioError(null);
    setSelectedWordState(null);
    setContextualError(null);
    setContextualLoadingKey(null);
    return () => {
      if (speechTimeoutRef.current !== null) {
        window.clearTimeout(speechTimeoutRef.current);
        speechTimeoutRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending || synth.paused) {
          synth.cancel();
        }
      }
    };
  }, [activeSectionId]);

  const buildContextKey = (word: string, paragraph: string) =>
    `${word}::${paragraph.slice(0, 180)}`;

  const fetchContextualGrammar = async (
    word: string,
    paragraphText: string,
    sectionTitle: string
  ) => {
    const cacheKey = buildContextKey(word, paragraphText);
    if (contextualCache[cacheKey]) return;

    setContextualLoadingKey(cacheKey);
    setContextualError(null);
    try {
      const response = await fetch('/api/arabic/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word,
          sentenceContext: paragraphText,
          sectionTitle
        })
      });
      const data = await response.json();
      if (!response.ok || !data?.analysis) {
        throw new Error(data?.error || 'Could not retrieve contextual Arabic analysis.');
      }
      setContextualCache((prev) => {
        const next = { ...prev, [cacheKey]: data.analysis as ContextualGrammarAnalysis };
        try {
          localStorage.setItem(CONTEXTUAL_GRAMMAR_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    } catch (err: unknown) {
      setContextualError(
        err instanceof Error ? err.message : 'Unable to fetch contextual Nahw & Sarf analysis.'
      );
    } finally {
      setContextualLoadingKey((prev) => (prev === cacheKey ? null : prev));
    }
  };

  const currentIdx = useMemo(() => {
    const idx = sections.findIndex((s) => s.id === activeSectionId);
    return idx >= 0 ? idx : 0;
  }, [sections, activeSectionId]);

  const currentSection = sections[currentIdx];
  const currentEnSection = LETTER_SECTIONS.find((s) => s.id === currentSection.id) || LETTER_SECTIONS[0];
  const currentUrSection = LETTER_SECTIONS_UR.find((s) => s.id === currentSection.id) || LETTER_SECTIONS_UR[0];
  const currentArSection = ARABIC_SECTIONS[currentSection.id];
  const currentLenses = AGE_LENSES[currentSection.id];

  const getArabicParagraphsForSection = (sectionId: string): string[] => {
    const custom = customArabic[sectionId]?.trim();
    if (custom) {
      return custom.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    }
    if (
      arabicEditionChoice === 'al-islam' &&
      alIslamEdition &&
      alIslamEdition.sections[sectionId]?.length
    ) {
      return alIslamEdition.sections[sectionId];
    }
    return ARABIC_SECTIONS[sectionId]?.arabicParagraphs || [];
  };

  const sectionRoots = useMemo(
    () => ARABIC_ROOT_GLOSSARY.filter((r) => r.sectionId === currentSection.id),
    [currentSection.id]
  );

  const displayedRoots = showAllRoots
    ? ARABIC_ROOT_GLOSSARY
    : sectionRoots.length > 0
      ? sectionRoots
      : ARABIC_ROOT_GLOSSARY.slice(0, 4);

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const matchingVoice = useMemo(() => {
    if (availableVoices.length === 0) return null;
    const prefix = audioLang === 'ar' ? 'ar' : audioLang === 'ur' ? 'ur' : 'en';
    return (
      availableVoices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }, [availableVoices, audioLang]);

  const audioParagraphs = useMemo(() => {
    if (audioLang === 'ar') {
      const paras = getArabicParagraphsForSection(currentSection.id);
      if (arabicEditionChoice === 'subhi' && currentSection.id === 'sec-01' && currentArSection?.arabicPreamble) {
        return [currentArSection.arabicPreamble, ...paras];
      }
      return paras;
    }
    if (audioLang === 'ur') {
      return currentUrSection.paragraphs;
    }
    return currentEnSection.paragraphs;
  }, [audioLang, currentSection.id, currentEnSection, currentUrSection, customArabic, arabicEditionChoice, alIslamEdition, currentArSection]);

  const fetchStudioAudioUrl = async (text: string, lang: AudioTrackLang): Promise<string> => {
    const cacheKey = `${lang}::${text}`;
    const existing = ttsObjectUrlCacheRef.current.get(cacheKey);
    if (existing) return existing;

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.audioBase64) {
      throw new Error(data?.error || 'Studio Voice audio generation failed.');
    }

    const blobUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
    const cache = ttsObjectUrlCacheRef.current;
    if (cache.size >= 60) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey) {
        const oldestUrl = cache.get(oldestKey);
        if (oldestUrl) URL.revokeObjectURL(oldestUrl);
        cache.delete(oldestKey);
      }
    }
    cache.set(cacheKey, blobUrl);
    return blobUrl;
  };

  const playBrowserParagraphs = (startIdx: number, sessionId: number) => {
    if (!speechSupported) {
      setAudioError(
        isUrdu
          ? 'اس براؤزر میں آواز کی سہولت دستیاب نہیں۔'
          : 'Browser speech synthesis is unavailable in this environment.'
      );
      setSpeechState('idle');
      setSpeakingIndex(-1);
      return;
    }

    const synth = window.speechSynthesis;
    const needsCancel = synth.speaking || synth.pending || synth.paused;
    if (needsCancel) {
      synth.cancel();
    }

    const speakParagraph = (idx: number) => {
      if (speechSessionRef.current !== sessionId || idx >= audioParagraphs.length) {
        if (speechSessionRef.current === sessionId) {
          setSpeechState('idle');
          setSpeakingIndex(-1);
        }
        return;
      }

      setSpeakingIndex(idx);
      const chunks = splitIntoSpeechChunks(audioParagraphs[idx], 150);

      const speakChunk = (chunkIdx: number) => {
        if (speechSessionRef.current !== sessionId) return;
        if (chunkIdx >= chunks.length) {
          speakParagraph(idx + 1);
          return;
        }

        const utterance = new SpeechSynthesisUtterance(chunks[chunkIdx]);
        utterance.lang =
          audioLang === 'ar' ? 'ar-SA' : audioLang === 'ur' ? 'ur-PK' : 'en-US';
        if (matchingVoice) {
          utterance.voice = matchingVoice;
        }
        utterance.rate = speechRateRef.current;
        utterance.onend = () => {
          if (speechSessionRef.current === sessionId) {
            speakChunk(chunkIdx + 1);
          }
        };
        utterance.onerror = (event) => {
          if (speechSessionRef.current !== sessionId) return;
          if (event.error === 'interrupted' || event.error === 'canceled') return;
          setSpeechState('idle');
          setSpeakingIndex(-1);
          setAudioError(
            isUrdu
              ? `براؤزر آواز چلانے میں ناکام (${event.error})۔ براہِ کرم "اسٹوڈیو آواز" منتخب کریں۔`
              : `Browser voice failed (${event.error}). Switch to Studio Voice for reliable playback.`
          );
        };
        synth.speak(utterance);
      };

      speakChunk(0);
    };

    const delayMs = needsCancel ? 90 : 0;
    if (delayMs > 0) {
      speechTimeoutRef.current = window.setTimeout(() => {
        speechTimeoutRef.current = null;
        if (speechSessionRef.current === sessionId) {
          speakParagraph(startIdx);
        }
      }, delayMs);
    } else {
      speakParagraph(startIdx);
    }
  };

  const playStudioParagraph = async (idx: number, sessionId: number) => {
    if (speechSessionRef.current !== sessionId || idx >= audioParagraphs.length) {
      if (speechSessionRef.current === sessionId) {
        setSpeechState('idle');
        setSpeakingIndex(-1);
        setAudioLoading(false);
      }
      return;
    }

    setSpeakingIndex(idx);
    setAudioLoading(true);
    setAudioError(null);

    try {
      const blobUrl = await fetchStudioAudioUrl(audioParagraphs[idx], audioLang);
      if (speechSessionRef.current !== sessionId) return;

      // Background-prefetch the next paragraph for seamless transitions
      if (idx + 1 < audioParagraphs.length) {
        void fetchStudioAudioUrl(audioParagraphs[idx + 1], audioLang).catch(() => {});
      }

      const audio = new Audio(blobUrl);
      audio.playbackRate = speechRateRef.current;
      audioRef.current = audio;

      audio.onended = () => {
        if (speechSessionRef.current === sessionId) {
          audioRef.current = null;
          void playStudioParagraph(idx + 1, sessionId);
        }
      };

      audio.onerror = () => {
        if (speechSessionRef.current === sessionId) {
          audioRef.current = null;
          setAudioLoading(false);
          setSpeechState('idle');
          setSpeakingIndex(-1);
          setAudioError(
            isUrdu
              ? 'آڈیو چلانے میں خرابی پیش آئی۔'
              : 'Audio playback encountered an error.'
          );
        }
      };

      await audio.play();
      if (speechSessionRef.current === sessionId) {
        setAudioLoading(false);
      }
    } catch (err: unknown) {
      if (speechSessionRef.current !== sessionId) return;
      setAudioLoading(false);

      const errMsg = err instanceof Error ? err.message : 'Studio Voice failed.';
      if (speechSupported && matchingVoice) {
        setAudioError(
          isUrdu
            ? 'اسٹوڈیو آواز عارضی طور پر دستیاب نہیں، براؤزر کی آواز چلائی جا رہی ہے۔'
            : 'Studio Voice unavailable right now — using native browser voice.'
        );
        playBrowserParagraphs(idx, sessionId);
      } else if (speechSupported && audioLang === 'en') {
        setAudioError(
          isUrdu
            ? 'اسٹوڈیو آواز دستیاب نہیں، براؤزر کی آواز چلائی جا رہی ہے۔'
            : 'Studio Voice unavailable — using browser voice.'
        );
        playBrowserParagraphs(idx, sessionId);
      } else {
        setSpeechState('idle');
        setSpeakingIndex(-1);
        setAudioError(
          isUrdu
            ? `اسٹوڈیو آواز دستیاب نہیں (${errMsg}) اور اس براؤزر میں ${audioLang === 'ar' ? 'عربی' : 'اردو'} وائس پیک موجود نہیں۔`
            : `Studio Voice unavailable (${errMsg}) and no native ${audioLang === 'ar' ? 'Arabic' : audioLang === 'ur' ? 'Urdu' : 'English'} OS voice is installed.`
        );
      }
    }
  };

  const handlePlayOrResume = () => {
    if (audioParagraphs.length === 0) return;

    if (speechState === 'paused') {
      if (audioRef.current) {
        void audioRef.current.play();
        setSpeechState('playing');
        return;
      }
      if (speechSupported) {
        window.speechSynthesis.resume();
        setSpeechState('playing');
        return;
      }
    }

    stopSpeech();
    setAudioError(null);
    const sessionId = speechSessionRef.current;
    setSpeechState('playing');

    if (voiceEngine === 'studio') {
      void playStudioParagraph(0, sessionId);
    } else {
      playBrowserParagraphs(0, sessionId);
    }
  };

  const handlePauseSpeech = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setSpeechState('paused');
      return;
    }
    if (!speechSupported) return;
    window.speechSynthesis.pause();
    setSpeechState('paused');
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const matchCountsBySection = useMemo(() => {
    const q = highlightQuery.trim();
    if (!q || q.length < 2) return {};
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    const counts: Record<string, number> = {};
    sections.forEach((sec) => {
      const matches = sec.paragraphs.join(' ').match(regex);
      counts[sec.id] = matches ? matches.length : 0;
    });
    return counts;
  }, [sections, highlightQuery]);

  const totalMatches = useMemo(
    () => Object.values(matchCountsBySection).reduce((a, b) => a + b, 0),
    [matchCountsBySection]
  );

  const displayedSections = readAllMode ? sections : [currentSection];
  const PrevIcon = isUrdu ? ChevronRight : ChevronLeft;
  const NextIcon = isUrdu ? ChevronLeft : ChevronRight;

  const lensButtons: { id: AgeLensLevel; labelEn: string; labelUr: string; subEn: string; subUr: string }[] = [
    { id: 'kids', labelEn: 'Kids (8–13)', labelUr: 'بچے (۸ تا ۱۳ سال)', subEn: 'Everyday story', subUr: 'آسان مثال' },
    { id: 'youth', labelEn: 'Youth (14–22)', labelUr: 'نوجوان (۱۴ تا ۲۲)', subEn: 'Peer & self-check', subUr: 'عملی رہنمائی' },
    { id: 'builder', labelEn: 'Builders & Managers', labelUr: 'منتظمین و قائدین', subEn: 'Systems & teams', subUr: 'ادارہ جاتی اصول' },
    { id: 'scholar', labelEn: 'Scholars & Policy', labelUr: 'محققین و پالیسی', subEn: 'Jurisprudence & ethics', subUr: 'علمی و فقہی گہرائی' }
  ];

  const getLensContent = () => {
    if (!currentLenses) return '';
    switch (ageLens) {
      case 'kids':
        return isUrdu ? currentLenses.kidsUr : currentLenses.kidsEn;
      case 'youth':
        return isUrdu ? currentLenses.youthUr : currentLenses.youthEn;
      case 'builder':
        return isUrdu ? currentLenses.builderUr : currentLenses.builderEn;
      case 'scholar':
        return isUrdu ? currentLenses.scholarUr : currentLenses.scholarEn;
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-8 lg:px-8 2xl:px-10">
      {/* Reader Control, Script Mode & Concept Search Bar */}
      <div
        className="rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)'
        }}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-zinc-400" aria-hidden="true" />
              <input
                type="text"
                value={highlightQuery}
                onChange={(e) => onChangeHighlightQuery(e.target.value)}
                placeholder={isUrdu ? 'متن میں لفظ یا موضوع تلاش کریں...' : 'Highlight keyword or concept in text...'}
                aria-label={isUrdu ? 'خط ۵۳ میں الفاظ تلاش کریں' : 'Search and highlight keywords in Letter 53'}
                className="min-h-[42px] w-full rounded-lg border ps-9 pe-9 py-1.5 text-sm focus:border-blue-800 focus:outline-none sm:w-72"
                style={{ borderColor: 'var(--border-hairline)' }}
              />
              {highlightQuery && (
                <button
                  type="button"
                  onClick={() => onChangeHighlightQuery('')}
                  aria-label="Clear highlight search"
                  className="absolute top-3 end-2.5 flex h-5 w-5 items-center justify-center rounded text-zinc-400 hover:text-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {highlightQuery.trim().length >= 2 && (
              <span className="font-mono-tabular text-xs font-medium text-blue-900">
                {isUrdu ? `مکمل خط میں ${totalMatches} مقامات` : `${totalMatches} matches across letter`}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Script Comparison Mode Switcher */}
            <div
              className="inline-flex flex-wrap items-center rounded-lg border p-0.5"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
              role="group"
              aria-label={isUrdu ? 'زبان و رسم الخط کا انتخاب' : 'Script comparison layout'}
            >
              <button
                type="button"
                onClick={() => setScriptMode('current')}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  scriptMode === 'current' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
                }`}
              >
                {isUrdu ? 'اردو مطالعہ' : 'English Only'}
              </button>
              <button
                type="button"
                onClick={() => setScriptMode('bilingual-ar')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  scriptMode === 'bilingual-ar' ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600'
                }`}
              >
                <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isUrdu ? 'عربی + اردو' : 'Arabic + English'}</span>
              </button>
              <button
                type="button"
                onClick={() => setScriptMode('trilingual')}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  scriptMode === 'trilingual' ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600'
                }`}
              >
                {isUrdu ? 'سہ لسانی (عربی · انگریزی · اردو)' : 'Tri-Lingual (AR · EN · UR)'}
              </button>
            </div>

            {/* Chapter vs Continuous Switcher */}
            <div className="inline-flex rounded-lg border p-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}>
              <button
                type="button"
                onClick={() => setReadAllMode(false)}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  !readAllMode ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
                }`}
              >
                {isUrdu ? 'باب وار' : 'Chapter'}
              </button>
              <button
                type="button"
                onClick={() => setReadAllMode(true)}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  readAllMode ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
                }`}
              >
                {isUrdu ? 'مکمل خط' : 'Full Text'}
              </button>
            </div>

            <a
              href={preface.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-blue-900 hover:bg-zinc-50"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span>{isUrdu ? 'اصل پی ڈی ایف' : 'Original PDF'}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Dual-Engine Read-Aloud Narration Bar */}
        <div
          className="mt-3 flex flex-col gap-2.5 border-t pt-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-950">
                <Volume2 className="h-4 w-4 shrink-0 text-blue-900" aria-hidden="true" />
                <span>{isUrdu ? 'سن کر مطالعہ (آواز):' : 'Read Aloud:'}</span>
              </span>

              <div className="inline-flex rounded-lg border p-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}>
                {(
                  [
                    { id: 'ar', label: 'العربية' },
                    { id: 'en', label: 'English' },
                    { id: 'ur', label: 'اردو' }
                  ] as const
                ).map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setAudioError(null);
                      setAudioLang(track.id);
                    }}
                    className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      audioLang === track.id ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600'
                    }`}
                  >
                    {track.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-lg border p-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAudioError(null);
                    setVoiceEngine('studio');
                  }}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    voiceEngine === 'studio' ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600'
                  }`}
                >
                  {isUrdu ? 'اسٹوڈیو آواز' : 'Studio Voice'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAudioError(null);
                    setVoiceEngine('browser');
                  }}
                  className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    voiceEngine === 'browser' ? 'bg-white text-blue-950 shadow-xs' : 'text-zinc-600'
                  }`}
                >
                  {isUrdu ? 'براؤزر آواز' : 'Browser Voice'}
                </button>
              </div>

              <div className="inline-flex items-center gap-1">
                {[0.8, 1.0, 1.2].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => {
                      if (voiceEngine === 'browser' && speechState !== 'idle') {
                        stopSpeech();
                      }
                      setSpeechRate(spd);
                    }}
                    className={`font-mono-tabular min-h-[34px] rounded-md border px-2 py-1 text-xs ${
                      speechRate === spd
                        ? 'border-blue-900 bg-blue-50 font-semibold text-blue-950'
                        : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>

              {voiceEngine === 'studio' || speechSupported ? (
                <div className="flex items-center gap-1.5">
                  {speechState === 'playing' ? (
                    <button
                      type="button"
                      onClick={handlePauseSpeech}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      {audioLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {audioLoading
                          ? isUrdu ? 'آواز تیار ہو رہی ہے...' : 'Loading audio...'
                          : isUrdu ? 'روکیں' : 'Pause'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePlayOrResume}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                    >
                      <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {speechState === 'paused'
                          ? isUrdu ? 'جاری رکھیں' : 'Resume'
                          : isUrdu ? `باب ${currentSection.order} سنیں` : `Listen Sec ${currentSection.order}`}
                      </span>
                    </button>
                  )}

                  {speechState !== 'idle' && (
                    <button
                      type="button"
                      onClick={stopSpeech}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <Square className="h-3 w-3 shrink-0 fill-current" aria-hidden="true" />
                      <span>{isUrdu ? 'بند کریں' : 'Stop'}</span>
                    </button>
                  )}

                  {speakingIndex >= 0 && (
                    <span className="font-mono-tabular text-xs font-medium text-blue-900">
                      {speakingIndex + 1} / {audioParagraphs.length}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-xs text-amber-800">
                  {isUrdu
                    ? 'اس براؤزر میں مقامی آواز کی سہولت دستیاب نہیں۔ براہِ کرم "اسٹوڈیو آواز" استعمال کریں۔'
                    : 'Browser speech synthesis is unavailable here. Use Studio Voice.'}
                </span>
              )}
            </div>

            {voiceEngine === 'browser' && speechSupported && availableVoices.length > 0 && !matchingVoice && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {isUrdu
                  ? `نوٹ: آپ کے سسٹم میں ${audioLang === 'ar' ? 'عربی' : audioLang === 'ur' ? 'اردو' : 'انگریزی'} وائس پیک انسٹال نہیں — بہتر تلفظ کے لیے "اسٹوڈیو آواز" استعمال کریں۔`
                  : `No native ${audioLang === 'ar' ? 'Arabic' : audioLang === 'ur' ? 'Urdu' : 'English'} OS voice detected — use Studio Voice for authentic pronunciation.`}
              </span>
            )}
          </div>

          {audioError && (
            <div
              role="status"
              className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950"
            >
              {audioError}
            </div>
          )}
        </div>

        {/* Quick Concept Highlight Filters */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
          <span className="me-1 font-medium" style={{ color: 'var(--text-muted)' }}>
            {isUrdu ? 'فوری تلاش:' : 'Quick Track:'}
          </span>
          {quickHighlights.map((term) => {
            const active = highlightQuery.toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                onClick={() => onChangeHighlightQuery(active ? '' : term)}
                className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-blue-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Asymmetric Reading Canvas */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left/Start Chapter Index Rail */}
        <aside className="lg:col-span-3">
          <div
            className="rounded-2xl border p-4 lg:sticky lg:top-28"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex items-center justify-between border-b pb-3 text-xs font-semibold" style={{ borderColor: 'var(--border-hairline)' }}>
              <span>{isUrdu ? 'ابواب (۰۱ تا ۱۴)' : 'Chapters (01–14)'}</span>
              {bookmarks.length > 0 && (
                <span className="font-mono-tabular text-blue-900">
                  {isUrdu ? `${bookmarks.length} محفوظ` : `${bookmarks.length} saved`}
                </span>
              )}
            </div>

            <nav aria-label="Letter chapters" className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto pe-1">
              {sections.map((sec) => {
                const isSelected = !readAllMode && sec.id === currentSection.id;
                const isBookmarked = bookmarks.includes(sec.id);
                const matchCount = matchCountsBySection[sec.id] || 0;

                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setReadAllMode(false);
                      onSelectSection(sec.id);
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-start text-xs transition-colors ${
                      isSelected
                        ? 'bg-blue-50 font-semibold text-blue-950'
                        : 'text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <span>
                      <span className="font-mono-tabular me-1.5 text-zinc-400">
                        {String(sec.order).padStart(2, '0')}
                      </span>
                      {sec.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-1 pt-0.5">
                      {matchCount > 0 && (
                        <span className="font-mono-tabular rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                          {matchCount}
                        </span>
                      )}
                      {isBookmarked && (
                        <Bookmark className="h-3.5 w-3.5 fill-blue-900 text-blue-900" aria-label="Bookmarked" />
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Center Prose + Age Lens + Root Glossary Column */}
        <main className="space-y-8 lg:col-span-6">
          {displayedSections.map((sec) => {
            const isBookmarked = bookmarks.includes(sec.id);
            const arSec = ARABIC_SECTIONS[sec.id];
            const enSec = LETTER_SECTIONS.find((s) => s.id === sec.id) || sec;
            const urSec = LETTER_SECTIONS_UR.find((s) => s.id === sec.id) || sec;
            const customText = customArabic[sec.id]?.trim();
            const activeArParagraphs = getArabicParagraphsForSection(sec.id);

            const renderArabicParagraphsInteractive = (paragraphs: string[]) => (
              <div dir="rtl" lang="ar" className="font-arabic space-y-5 text-xl text-zinc-900">
                {paragraphs.map((arPara, pIdx) => {
                  const tokens = arPara
                    .replace(/([،؛؟.!:\)»])(?=[\u0600-\u06FF])/g, '$1 ')
                    .replace(/([\u0600-\u06FF])(\()/g, '$1 $2')
                    .split(/\s+/)
                    .filter(Boolean);
                  const isSpeaking = !readAllMode && speechState !== 'idle' && speakingIndex === pIdx && audioLang === 'ar';
                  return (
                    <p
                      key={pIdx}
                      className={isSpeaking ? 'rounded-lg bg-amber-50/80 p-2 ring-1 ring-amber-300/60' : ''}
                    >
                      {wordInspectorEnabled ? (
                        tokens.map((tok, wIdx) => {
                          const hasArabicLetters = /[\u0621-\u063A\u0641-\u064A\u0671-\u06D3]/.test(tok);
                          if (!hasArabicLetters) {
                            return <React.Fragment key={`${sec.id}-${pIdx}-${wIdx}`}>{tok} </React.Fragment>;
                          }
                          const tokenKey = `${sec.id}-${pIdx}-${wIdx}`;
                          const isActive = selectedWordState?.tokenKey === tokenKey;
                          const prevTok = wIdx > 0 ? tokens[wIdx - 1] : undefined;
                          return (
                            <React.Fragment key={tokenKey}>
                              <button
                                type="button"
                                onClick={() => {
                                  if (isActive) {
                                    setSelectedWordState(null);
                                    setContextualError(null);
                                    return;
                                  }
                                  const quickAnalysis = analyzeArabicWord(tok, prevTok);
                                  setContextualError(null);
                                  setSelectedWordState({
                                    tokenKey,
                                    paragraphText: arPara,
                                    sectionTitle: sec.title,
                                    analysis: quickAnalysis
                                  });
                                }}
                                className={`inline rounded px-1 py-0.5 transition-colors ${
                                  isActive
                                    ? 'bg-blue-900 text-white'
                                    : 'hover:bg-amber-200/70 hover:text-blue-950'
                                }`}
                              >
                                {tok}
                              </button>{' '}
                            </React.Fragment>
                          );
                        })
                      ) : (
                        arPara
                      )}
                    </p>
                  );
                })}
              </div>
            );

            const renderSelectedWordPanel = () => {
              if (!selectedWordState || !selectedWordState.tokenKey.startsWith(`${sec.id}-`)) {
                return null;
              }
              const { analysis, paragraphText, sectionTitle } = selectedWordState;
              const cacheKey = buildContextKey(analysis.rawWord, paragraphText);
              const contextual = contextualCache[cacheKey] || null;
              const isFetchingContext = contextualLoadingKey === cacheKey;

              const activeLemma = contextual?.lemma || analysis.lexicon?.lemma;
              const activeRoot = contextual?.root || analysis.lexicon?.root;
              const activeMeaningEn = contextual?.meaningEn || analysis.lexicon?.meaningEn;
              const activeMeaningUr = contextual?.meaningUr || analysis.lexicon?.meaningUr;
              const activeNuanceEn = contextual?.nuanceEn || analysis.lexicon?.nuanceEn;
              const activeNuanceUr = contextual?.nuanceUr || analysis.lexicon?.nuanceUr;

              const activePosAr = contextual?.posAr || analysis.posBadgeAr;
              const activePosDesc = isUrdu
                ? contextual?.posUr || analysis.posSummaryUr
                : contextual?.posEn || analysis.posSummaryEn;
              const activeIrabAr = contextual?.irabAr || analysis.irabTitleAr;
              const activeIrabDesc = isUrdu
                ? contextual?.irabUr || analysis.irabReasonUr
                : contextual?.irabEn || analysis.irabReasonEn;
              const activeSarf = isUrdu
                ? contextual?.sarfPatternUr || analysis.sarfPatternUr
                : contextual?.sarfPatternEn || analysis.sarfPatternEn;

              return (
                <div
                  className="mt-5 rounded-xl border p-5"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent-primary)' }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-900">
                        <span>
                          {isUrdu ? 'لفظ بہ لفظ مفردات اور نحوی و صرفی تجزیہ' : 'Word-by-Word Mufradat & Grammar Standing'}
                        </span>
                        {contextual && (
                          <span className="rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-900">
                            {isUrdu ? 'سیاق و سباق کے ساتھ مکمل تجزیہ' : 'Sentence-Contextual Analysis'}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-baseline gap-3">
                        <span dir="rtl" lang="ar" className="font-arabic text-3xl font-bold text-zinc-950">
                          {analysis.cleanVocalized}
                        </span>
                        {(activeLemma || activeRoot) && (
                          <span dir="rtl" lang="ar" className="font-arabic text-base text-amber-900">
                            ({activeLemma || analysis.cleanVocalized} · {activeRoot})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!contextual && !isFetchingContext && (
                        <button
                          type="button"
                          onClick={() => void fetchContextualGrammar(analysis.rawWord, paragraphText, sectionTitle)}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-950 hover:bg-blue-100"
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {isUrdu ? 'جملے کا گہرا نحوی تجزیہ' : 'Contextual I‘rab & Nuance'}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedWordState(null);
                          setContextualError(null);
                        }}
                        aria-label="Close word grammar card"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Anatomy: Prefixes + Core Stem + Suffixes */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    {contextual?.clitics?.length ? (
                      contextual.clitics.map((item, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border px-2.5 py-1 text-blue-950"
                          style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}
                        >
                          <strong dir="rtl" lang="ar" className="font-arabic text-sm">{item.ar}</strong> · {isUrdu ? item.labelUr : item.labelEn}
                        </span>
                      ))
                    ) : (
                      <>
                        {analysis.proclitics.map((pre, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border px-2.5 py-1 text-emerald-950"
                            style={{ backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }}
                          >
                            <strong className="font-arabic text-sm">{pre.ar}</strong> · {isUrdu ? pre.labelUr : pre.labelEn}
                          </span>
                        ))}
                        <span
                          className="rounded-lg border px-2.5 py-1 font-semibold text-blue-950"
                          style={{ backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }}
                        >
                          {isUrdu ? 'اصل مادہ / کلمہ: ' : 'Core Stem: '}
                          <span dir="rtl" lang="ar" className="font-arabic text-sm">
                            {analysis.stemUnvocalized || analysis.normalizedFull}
                          </span>
                        </span>
                        {analysis.enclitics.map((suf, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border px-2.5 py-1 text-amber-950"
                            style={{ backgroundColor: '#fffbeb', borderColor: '#fde68a' }}
                          >
                            <strong className="font-arabic text-sm">{suf.ar}</strong> · {isUrdu ? suf.labelUr : suf.labelEn}
                          </span>
                        ))}
                      </>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {/* Mufradat Meaning */}
                    <div
                      className="rounded-lg border p-3.5"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                        {isUrdu ? 'مفردات اور معنی (Mufradat)' : 'Lexical Meaning (Mufradat)'}
                      </div>
                      {activeMeaningEn || activeMeaningUr ? (
                        <>
                          <p className="mt-1.5 text-sm font-semibold text-zinc-900" dir="ltr">
                            {activeMeaningEn}
                          </p>
                          <p className="mt-1 text-base font-semibold text-emerald-900" dir="rtl" lang="ur" style={{ fontFamily: 'var(--font-urdu)', lineHeight: '2.15' }}>
                            {activeMeaningUr}
                          </p>
                          {(activeNuanceEn || activeNuanceUr) && (
                            <p className="mt-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                              {isUrdu ? activeNuanceUr : activeNuanceEn}
                            </p>
                          )}
                        </>
                      ) : isFetchingContext ? (
                        <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-blue-900">
                          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>
                            {isUrdu ? 'مفردات اور جملے کے مطابق معنی اخذ کیے جا رہے ہیں...' : 'Analyzing word stem & sentence context...'}
                          </span>
                        </div>
                      ) : (
                        <div className="mt-1.5 space-y-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {contextualError ? (
                            <p className="text-amber-900">{contextualError}</p>
                          ) : (
                            <p>
                              {isUrdu
                                ? `بنیادی مادہ (${analysis.stemUnvocalized}) نکال لیا گیا ہے۔ سیاق و سباق کے مطابق مفردات کے لیے "جملے کا گہرا نحوی تجزیہ" دبائیں۔`
                                : `Clitic-stripped stem (${analysis.stemUnvocalized}) parsed locally. Click "Contextual I‘rab & Nuance" above for full contextual Mufradat.`}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Nahw & Sarf Standing */}
                    <div
                      className="rounded-lg border p-3.5"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-900">
                        {isUrdu ? 'صرف و نحو (Grammar Standing · I‘rab)' : 'Grammar Standing (Nahw & Sarf · I‘rab)'}
                      </div>
                      <p dir="rtl" lang="ar" className="font-arabic mt-1 text-base font-bold text-blue-950">
                        {activePosAr}
                      </p>
                      <p className="text-xs font-medium text-zinc-700">
                        {activePosDesc}
                      </p>
                      <p dir="rtl" lang="ar" className="font-arabic mt-2 text-sm font-semibold text-amber-900">
                        {activeIrabAr}
                      </p>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {activeIrabDesc}
                      </p>
                      <p className="mt-1.5 border-t pt-1.5 text-[11px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                        {isUrdu ? `وزنِ صرفی: ${activeSarf}` : `Morphology: ${activeSarf}`}
                      </p>
                    </div>
                  </div>
                </div>
              );
            };

            return (
              <article
                key={sec.id}
                className="rounded-2xl border p-6 sm:p-9"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)'
                }}
              >
                <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div>
                    <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {isUrdu
                        ? `باب ${sec.order} · ${sec.kicker} · ${sec.pdfPages}`
                        : `Section ${String(sec.order).padStart(2, '0')} · ${sec.kicker} · ${sec.pdfPages}`}
                    </div>
                    <h2 className="font-display headline-balance mt-2 text-2xl font-semibold sm:text-3xl">
                      {sec.title}
                    </h2>
                    {scriptMode !== 'current' && arSec && (
                      <p
                        dir="rtl"
                        lang="ar"
                        className="font-arabic mt-2 text-xl font-bold text-blue-950"
                      >
                        {arSec.arabicTitle}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(sec.id)}
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark section'}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isBookmarked ? 'border-blue-900 bg-blue-50 text-blue-900' : 'hover:bg-zinc-50'
                    }`}
                    style={{ borderColor: isBookmarked ? undefined : 'var(--border-hairline)' }}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Arabic Header & Edition Switcher on Arabic Modes */}
                {scriptMode !== 'current' && (
                  <div
                    className="mt-5 flex flex-col gap-3 rounded-xl border p-4 text-xs"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex flex-wrap rounded-lg border p-0.5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedWordState(null);
                            setArabicEditionChoice('al-islam');
                          }}
                          className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            arabicEditionChoice === 'al-islam'
                              ? 'bg-white text-blue-950 shadow-xs'
                              : 'text-zinc-600'
                          }`}
                        >
                          {isUrdu ? 'مکمل عربی متن (al-Islam · ۵۹ پیراگراف)' : 'Complete Arabic (al-Islam · 59 Para)'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedWordState(null);
                            setArabicEditionChoice('subhi');
                          }}
                          className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            arabicEditionChoice === 'subhi'
                              ? 'bg-white text-blue-950 shadow-xs'
                              : 'text-zinc-600'
                          }`}
                        >
                          {isUrdu ? 'منتخب متن (صبحی الصالح)' : 'Curated Core (Subhi al-Salih)'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setWordInspectorEnabled((prev) => !prev);
                          if (wordInspectorEnabled) setSelectedWordState(null);
                        }}
                        className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          wordInspectorEnabled
                            ? 'border-blue-900 bg-blue-50 text-blue-950'
                            : 'text-zinc-600 hover:bg-white'
                        }`}
                        style={{ borderColor: wordInspectorEnabled ? undefined : 'var(--border-hairline)' }}
                      >
                        {isUrdu
                          ? wordInspectorEnabled ? 'لفظی تجزیہ فعال (کسی لفظ پر کلک کریں)' : 'لفظی تجزیہ بند'
                          : wordInspectorEnabled ? 'Word Grammar Tap: ON' : 'Word Grammar Tap: OFF'}
                      </button>
                    </div>

                    {sec.id === 'sec-01' && (
                      <div className="border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
                        {arabicEditionChoice === 'al-islam' && alIslamEdition?.headerLines.length ? (
                          <div dir="rtl" lang="ar" className="font-arabic space-y-2 text-lg text-zinc-900">
                            {alIslamEdition.headerLines.map((hdr, hIdx) => (
                              <p key={hIdx} className={hIdx === alIslamEdition.headerLines.length - 1 ? 'font-bold text-blue-950' : ''}>
                                {hdr}
                              </p>
                            ))}
                          </div>
                        ) : (
                          arSec?.arabicPreamble && (
                            <p dir="rtl" lang="ar" className="font-arabic text-xl text-zinc-900">
                              {arSec.arabicPreamble}
                            </p>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Main Reading Text Modes */}
                {scriptMode === 'current' && (
                  <div className="font-reading mt-6 max-w-prose space-y-6">
                    {sec.paragraphs.map((para, pIdx) => {
                      const isSpeaking = !readAllMode && speechState !== 'idle' && speakingIndex === pIdx && audioLang !== 'ar';
                      return (
                        <p
                          key={pIdx}
                          className={`${
                            !isUrdu && pIdx === 0
                              ? 'first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:leading-none'
                              : ''
                          } ${isSpeaking ? 'rounded-lg bg-amber-50/80 p-2 ring-1 ring-amber-300/60' : ''}`}
                        >
                          {renderHighlightedText(para, highlightQuery)}
                        </p>
                      );
                    })}
                  </div>
                )}

                {scriptMode === 'bilingual-ar' && (
                  <div className="mt-6 space-y-7">
                    {/* Classical Arabic Block */}
                    {(activeArParagraphs.length > 0 || arSec) && (
                      <section
                        className="rounded-xl border p-5"
                        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                      >
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2 text-xs" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                          <span className="font-semibold text-blue-950">
                            {arabicEditionChoice === 'al-islam' && alIslamEdition
                              ? isUrdu ? 'مکمل عربی متن (al-islam.org · مکمل خط)' : 'Complete Classical Arabic (al-Islam Edition)'
                              : isUrdu ? 'اصل عربی متن (نہج البلاغہ · تحقیقِ صبحی الصالح)' : 'Classical Arabic · Subhi al-Salih Vocalized Core'}
                          </span>
                          <span>
                            {wordInspectorEnabled
                              ? isUrdu ? 'معنی اور گرامر کے لیے کسی بھی عربی لفظ کو چھوئیں' : 'Tap any Arabic word for Mufradat & Grammar'
                              : isUrdu ? arSec?.editionNoteUr : arSec?.editionNoteEn}
                          </span>
                        </div>
                        {renderArabicParagraphsInteractive(activeArParagraphs)}
                        {renderSelectedWordPanel()}
                      </section>
                    )}

                    {/* Translation Block (EN or UR) */}
                    <section className="font-reading max-w-prose space-y-5">
                      <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        {isUrdu ? 'اردو نستعلیق ترجمہ' : 'Rasheed Turabi English Translation'}
                      </div>
                      {sec.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{renderHighlightedText(para, highlightQuery)}</p>
                      ))}
                    </section>
                  </div>
                )}

                {scriptMode === 'trilingual' && (
                  <div className="mt-6 space-y-6">
                    {/* 1. Classical Arabic */}
                    {(activeArParagraphs.length > 0 || arSec) && (
                      <section
                        className="rounded-xl border p-5"
                        style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-950">
                          <span>
                            {arabicEditionChoice === 'al-islam' && alIslamEdition
                              ? 'العربية الكاملة · Complete al-Islam Edition'
                              : 'العربية (مع التشكيل) · Subhi al-Salih Alignment'}
                          </span>
                          {wordInspectorEnabled && (
                            <span className="font-normal text-zinc-500">
                              {isUrdu ? 'لفظی تجزیہ: کسی لفظ پر کلک کریں' : 'Tap any word for Mufradat & Grammar'}
                            </span>
                          )}
                        </div>
                        {renderArabicParagraphsInteractive(activeArParagraphs)}
                        {renderSelectedWordPanel()}
                      </section>
                    )}

                    {/* 2. English */}
                    <section
                      className="rounded-xl border p-5"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="mb-2 text-xs font-semibold text-emerald-900" dir="ltr" lang="en">
                        English · Rasheed Turabi Translation
                      </div>
                      <div dir="ltr" lang="en" className="space-y-4 text-base leading-relaxed text-zinc-800" style={{ fontFamily: 'var(--font-reading)' }}>
                        {enSec.paragraphs.map((p, idx) => (
                          <p key={idx}>{renderHighlightedText(p, language === 'en' ? highlightQuery : '')}</p>
                        ))}
                      </div>
                    </section>

                    {/* 3. Urdu Nastaleeq */}
                    <section
                      className="rounded-xl border p-5"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="mb-2 text-xs font-semibold text-amber-900" dir="rtl" lang="ur">
                        اردو ترجمہ (نستعلیق)
                      </div>
                      <div
                        dir="rtl"
                        lang="ur"
                        className="space-y-5 text-lg text-zinc-800"
                        style={{ fontFamily: 'var(--font-urdu)', lineHeight: '2.45' }}
                      >
                        {urSec.paragraphs.map((p, idx) => (
                          <p key={idx}>{renderHighlightedText(p, language === 'ur' ? highlightQuery : '')}</p>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {!readAllMode && (
                  <div
                    className="mt-8 flex items-center justify-between border-t pt-5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => onSelectSection(sections[currentIdx - 1].id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-zinc-50 disabled:opacity-40"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <PrevIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{isUrdu ? 'پچھلا باب' : 'Previous'}</span>
                    </button>

                    <span className="font-mono-tabular text-xs" style={{ color: 'var(--text-muted)' }}>
                      {currentIdx + 1} / {sections.length}
                    </span>

                    <button
                      type="button"
                      disabled={currentIdx === sections.length - 1}
                      onClick={() => onSelectSection(sections[currentIdx + 1].id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-zinc-50 disabled:opacity-40"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <span>{isUrdu ? 'اگلا باب' : 'Next'}</span>
                      <NextIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}

          {/* 4-Depth Age-Tiered Explanation Lens */}
          {currentLenses && (
            <section
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isUrdu
                        ? `عمر اور تجربے کے لحاظ سے تفہیم · باب ${currentSection.order}`
                        : `4-Depth Age & Role Explanation Lens · Sec ${String(currentSection.order).padStart(2, '0')}`}
                    </span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-semibold">
                    {isUrdu ? 'ہر عمر اور ذمہ داری کے لیے آسان سے تحقیقی تشریح' : 'Translate This Chapter Across Four Reading Depths'}
                  </h3>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {lensButtons.map((btn) => {
                  const selected = ageLens === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setAgeLens(btn.id)}
                      className={`rounded-xl border p-3 text-start transition-colors ${
                        selected
                          ? 'border-blue-900 bg-blue-900 text-white'
                          : 'bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                      }`}
                      style={{ borderColor: selected ? undefined : 'var(--border-hairline)' }}
                    >
                      <div className="text-xs font-semibold">
                        {isUrdu ? btn.labelUr : btn.labelEn}
                      </div>
                      <div className={`mt-0.5 text-[11px] ${selected ? 'text-blue-100' : 'text-zinc-500'}`}>
                        {isUrdu ? btn.subUr : btn.subEn}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-4 rounded-xl border p-5"
                style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
              >
                <p className="font-reading text-base" style={{ color: 'var(--text-primary)' }}>
                  {getLensContent()}
                </p>
              </div>
            </section>
          )}

          {/* Key Classical Arabic Root Glossary Cards */}
          <section
            className="rounded-2xl border p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isUrdu
                      ? showAllRoots
                        ? `تمام ${ARABIC_ROOT_GLOSSARY.length} بنیادی عربی اصطلاحات`
                        : `باب ${currentSection.order} کے کلیدی عربی الفاظ و جڑیں`
                      : showAllRoots
                        ? `All ${ARABIC_ROOT_GLOSSARY.length} Classical Arabic Roots`
                        : `Arabic Root Glossary · Sec ${String(currentSection.order).padStart(2, '0')}`}
                  </span>
                </div>
                <h3 className="font-display mt-1 text-xl font-semibold">
                  {isUrdu ? 'قرآنی و کلاسیکی عربی اصطلاحات کا مفہوم' : 'Why Imam Ali Chose These Exact Arabic Words'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowAllRoots((prev) => !prev)}
                className="min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold text-blue-900 hover:bg-blue-50"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {showAllRoots
                  ? isUrdu ? 'صرف اس باب کے الفاظ' : 'Current Chapter Only'
                  : isUrdu ? `تمام ${ARABIC_ROOT_GLOSSARY.length} اصطلاحات دیکھیں` : `Browse All ${ARABIC_ROOT_GLOSSARY.length} Roots`}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {displayedRoots.map((root) => (
                <div
                  key={root.id}
                  className="flex flex-col justify-between rounded-xl border p-4"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-blue-950">
                        {root.arabic}
                      </p>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="rounded border px-2 py-0.5 text-xs font-medium text-amber-900"
                        style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
                      >
                        {root.rootLetters}
                      </span>
                    </div>

                    <div className="mt-1 text-xs font-semibold text-zinc-700" dir="ltr">
                      {root.transliteration} · {root.englishTranslation}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-emerald-900" dir="rtl" lang="ur">
                      {root.urduMeaning}
                    </div>

                    <p className="font-reading mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {isUrdu ? root.nuanceUr : root.nuanceEn}
                    </p>
                  </div>

                  {showAllRoots && root.sectionId !== currentSection.id && (
                    <button
                      type="button"
                      onClick={() => {
                        setReadAllMode(false);
                        onSelectSection(root.sectionId);
                      }}
                      className="mt-3 self-start text-xs font-semibold text-blue-900 hover:underline"
                    >
                      {isUrdu ? 'متعلقہ باب پر جائیں ←' : 'Jump to section →'}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Authentic Arabic Source Attribution & Optional Full-Edition Local Paste */}
            <div
              className="mt-5 rounded-xl border p-4 text-xs"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p style={{ color: 'var(--text-secondary)' }}>
                  {isUrdu ? ARABIC_EDITION_META.noteUr : ARABIC_EDITION_META.noteEn}
                </p>
                <button
                  type="button"
                  onClick={() => setShowCustomImport((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold text-blue-900 hover:bg-white"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isUrdu
                      ? showCustomImport ? 'بند کریں' : `باب ${currentSection.order} کا مکمل عربی متن محفوظ کریں`
                      : showCustomImport ? 'Close' : `Import Full Arabic Text (Sec ${currentSection.order})`}
                  </span>
                </button>
              </div>

              <div className="mt-2 flex flex-wrap gap-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                <span>
                  {isUrdu ? 'مستند عربی ماخذ:' : 'Verified Arabic Editions:'}
                </span>
                <a href="https://balaghah.net" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 hover:underline">
                  balaghah.net
                </a>
                <a href="https://imamali.net" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 hover:underline">
                  imamali.net
                </a>
                <a href="https://www.al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-53-order-malik-al-ashtar" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 hover:underline">
                  al-islam.org (Letter 53)
                </a>
              </div>

              {showCustomImport && (
                <div className="mt-3 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
                  <label htmlFor="custom-arabic-input" className="block font-semibold text-zinc-800">
                    {isUrdu
                      ? `باب ${currentSection.order} کے لیے اپنا مکمل عربی نسخہ پیسٹ کریں (صرف آپ کے براؤزر میں محفوظ رہے گا):`
                      : `Paste custom full Subhi al-Salih Arabic text for Section ${currentSection.order} (saved privately in your browser):`}
                  </label>
                  <textarea
                    id="custom-arabic-input"
                    dir="rtl"
                    lang="ar"
                    rows={4}
                    value={customArabic[currentSection.id] || ''}
                    onChange={(e) =>
                      setCustomArabic((prev) => ({
                        ...prev,
                        [currentSection.id]: e.target.value
                      }))
                    }
                    placeholder="أَلْصِقِ النَّصَّ الْعَرَبِيَّ هُنَا..."
                    className="font-arabic mt-2 w-full rounded-lg border p-3 text-base focus:border-blue-800 focus:outline-none"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
                  />
                  {customArabic[currentSection.id] && (
                    <button
                      type="button"
                      onClick={() =>
                        setCustomArabic((prev) => {
                          const next = { ...prev };
                          delete next[currentSection.id];
                          return next;
                        })
                      }
                      className="mt-2 text-xs font-semibold text-red-700 hover:underline"
                    >
                      {isUrdu ? 'ڈیفالٹ عربی اقتباس بحال کریں' : 'Restore default curated Arabic text'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        </main>

        {/* Right/End Analytical Margin Notes Sidebar */}
        <aside className="lg:col-span-3">
          <div className="space-y-5 lg:sticky lg:top-28">
            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isUrdu ? `حاشیہ تجزیہ · باب ${currentSection.order}` : `Margin Analysis · Sec ${String(currentSection.order).padStart(2, '0')}`}
              </div>
              <h3 className="mt-1 text-sm font-semibold text-blue-900">
                {currentSection.sentiment.dominantTone}
              </h3>

              <div className="mt-4 space-y-2.5 text-xs">
                {[
                  { label: isUrdu ? 'شفقت' : 'Compassion', val: currentSection.sentiment.compassion, color: '#047857' },
                  { label: isUrdu ? 'جوابدہی' : 'Accountability', val: currentSection.sentiment.accountability, color: '#1e3a8a' },
                  { label: isUrdu ? 'حکمتِ عملی' : 'Pragmatism', val: currentSection.sentiment.pragmatism, color: '#b45309' },
                  { label: isUrdu ? 'عاجزی' : 'Humility', val: currentSection.sentiment.humility, color: '#0f766e' },
                  { label: isUrdu ? 'بیداری' : 'Vigilance', val: currentSection.sentiment.vigilance, color: '#b91c1c' }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between">
                      <span>{item.label}</span>
                      <span className="font-mono-tabular font-semibold">{item.val}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.val}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t pt-3.5 text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="font-semibold text-zinc-800">
                  {isUrdu ? 'موضوعات اور کردار' : 'Themes & Stakeholders'}
                </div>
                <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {currentSection.themes.join(' · ')}
                </p>
                <p className="mt-1" style={{ color: 'var(--text-muted)' }}>
                  {isUrdu ? 'متعلقہ افراد: ' : 'Actors: '}
                  {currentSection.stakeholders.join(isUrdu ? '، ' : ', ')}
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <h3 className="text-xs font-semibold text-emerald-800">
                {isUrdu ? `جدید تناظر · ${currentSection.modernContext.domain}` : `Modern Insight · ${currentSection.modernContext.domain}`}
              </h3>
              <p className="mt-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {currentSection.modernContext.insight}
              </p>

              <div className="mt-4 border-t pt-3.5" style={{ borderColor: 'var(--border-hairline)' }}>
                <h4 className="text-xs font-semibold text-blue-900">
                  {isUrdu ? `روزمرہ عمل: ${currentSection.dailyApplication.title}` : `Daily Routine: ${currentSection.dailyApplication.title}`}
                </h4>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {currentSection.dailyApplication.action}
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)'
              }}
            >
              <label htmlFor="section-margin-note" className="block text-xs font-semibold">
                {isUrdu
                  ? `آپ کا ذاتی نوٹ (باب ${currentSection.order})`
                  : `Your Margin Note (Sec ${String(currentSection.order).padStart(2, '0')})`}
              </label>
              <textarea
                id="section-margin-note"
                rows={4}
                value={sectionNotes[currentSection.id] || ''}
                onChange={(e) =>
                  setSectionNotes((prev) => ({
                    ...prev,
                    [currentSection.id]: e.target.value
                  }))
                }
                placeholder={isUrdu ? 'اپنے نکات یا عملی خیالات یہاں لکھیں...' : 'Jot down takeaways or modern parallels...'}
                className="mt-2 w-full rounded-lg border p-2.5 text-xs focus:border-blue-800 focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)'
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

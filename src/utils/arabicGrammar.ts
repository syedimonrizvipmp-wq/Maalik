import { CompactLexiconTuple, LETTER53_LEXICON_PART1 } from '../data/letter53LexiconPart1';
import { LETTER53_LEXICON_PART2 } from '../data/letter53LexiconPart2';

export interface LexiconEntry {
  lemma: string;
  root: string;
  posEn: string;
  posUr: string;
  posAr: string;
  meaningEn: string;
  meaningUr: string;
  nuanceEn?: string;
  nuanceUr?: string;
}

export interface WordGrammarAnalysis {
  rawWord: string;
  cleanVocalized: string;
  normalizedFull: string;
  stemUnvocalized: string;
  proclitics: { ar: string; labelEn: string; labelUr: string }[];
  enclitics: { ar: string; labelEn: string; labelUr: string }[];
  lexicon: LexiconEntry | null;
  posBadgeAr: string;
  posSummaryEn: string;
  posSummaryUr: string;
  irabTitleAr: string;
  irabReasonEn: string;
  irabReasonUr: string;
  sarfPatternEn: string;
  sarfPatternUr: string;
}

export interface ContextualGrammarAnalysis {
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

const STRIP_DIACRITICS_REGEX = /[\u064B-\u065F\u0670\u0640\u0610-\u061A\u06D6-\u06ED]/g;
const STRIP_PUNCT_REGEX = /^[«»"'()[\]،؛؟.!:\s]+|[«»"'()[\]،؛؟.!:\s]+$/g;

export function stripArabicPunctuation(word: string): string {
  return word.replace(STRIP_PUNCT_REGEX, '').replace(/\u0640/g, '').trim();
}

export function normalizeArabic(word: string): string {
  return stripArabicPunctuation(word)
    .replace(STRIP_DIACRITICS_REGEX, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .trim();
}

const POS_LABELS: Record<string, { posAr: string; posEn: string; posUr: string }> = {
  'v.perf': { posAr: 'فِعْلٌ مَاضٍ', posEn: 'Perfect Verb (Past)', posUr: 'فعلِ ماضی' },
  'v.imperf': { posAr: 'فِعْلٌ مُضَارِعٌ', posEn: 'Imperfect Verb (Present/Subjunctive/Jussive)', posUr: 'فعلِ مضارع' },
  'v.imp': { posAr: 'فِعْلُ أَمْرٍ', posEn: 'Imperative Verb (Command)', posUr: 'فعلِ امر' },
  'v.emph': { posAr: 'فِعْلٌ مُؤَكَّدٌ بِالنُّونِ', posEn: 'Emphatic Verb with Nun al-Tawkid', posUr: 'فعلِ مؤکد بنونِ تاکید' },
  'n': { posAr: 'اسْمٌ مُفْرَدٌ', posEn: 'Noun (Singular)', posUr: 'اسمِ مفرد' },
  'n.pl': { posAr: 'جَمْعٌ (تَكْسِيرٌ / سَالِمٌ)', posEn: 'Plural Noun', posUr: 'اسمِ جمع' },
  'n.prop': { posAr: 'اسْمُ عَلَمٍ', posEn: 'Proper Noun / Name', posUr: 'اسمِ علم' },
  'masdar': { posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun (Masdar)', posUr: 'مصدر' },
  'adj': { posAr: 'صِفَةٌ / نَعْتٌ', posEn: 'Adjective / Attribute', posUr: 'صفت / نعت' },
  'elative': { posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ)', posEn: 'Elative / Comparative-Superlative', posUr: 'اسمِ تفضیل' },
  'part.act': { posAr: 'اسْمُ فَاعِلٍ', posEn: 'Active Participle', posUr: 'اسمِ فاعل' },
  'part.pass': { posAr: 'اسْمُ مَفْعُولٍ', posEn: 'Passive Participle', posUr: 'اسمِ مفعول' },
  'prep': { posAr: 'جَارٌّ وَمَجْرُورٌ / حَرْفُ جَرٍّ', posEn: 'Preposition / Prepositional Phrase', posUr: 'حرفِ جار / جار مجرور' },
  'part': { posAr: 'حَرْفٌ / أَدَاةٌ', posEn: 'Particle / Grammatical Function Word', posUr: 'حرف / ربط' },
  'pron': { posAr: 'ضَمِيرٌ / اسْمُ إِشَارَةٍ', posEn: 'Pronoun / Demonstrative', posUr: 'ضمیر / اسمِ اشارہ' },
  'adv': { posAr: 'ظَرْفٌ / حَالٌ', posEn: 'Adverbial Noun', posUr: 'ظرف / حال' }
};

function tupleToEntry([lemma, root, posCode, meaningEn, meaningUr]: CompactLexiconTuple): LexiconEntry {
  const posMeta = POS_LABELS[posCode] || POS_LABELS['n'];
  return {
    lemma,
    root,
    posAr: posMeta.posAr,
    posEn: posMeta.posEn,
    posUr: posMeta.posUr,
    meaningEn,
    meaningUr
  };
}

const PREPOSITIONS_TRIGGER = new Set([
  'في', 'من', 'الي', 'علي', 'عن', 'مع', 'بين', 'عند', 'قبل', 'بعد', 'دون', 'فوق', 'تحت', 'حتي', 'لدي'
]);

const JUS_NEG_TRIGGER = new Set(['لم', 'لا', 'ولا', 'فلا', 'لما']);
const SUBJ_TRIGGER = new Set(['ان', 'لن', 'كي', 'حتي', 'لكي', 'كيلا', 'الا', 'لكيلا']);
const INNA_SISTERS = new Set(['ان', 'فان', 'وان', 'بان', 'لان', 'كان', 'لكن', 'ولكن', 'لعل']);

// Verified classical Mufradat entries across particles, pronouns, key verbs & nouns of Letter 53
const LETTER53_LEXICON: Record<string, LexiconEntry> = {
  // Divine Names & Sacred Terms
  'الله': {
    lemma: 'اللَّهُ',
    root: 'أ-ل-ه',
    posAr: 'لَفْظُ الْجَلَالَةِ (اسْمُ عَلَمٍ)',
    posEn: 'Proper Divine Name',
    posUr: 'لفظِ جلالت (اسمِ ذات)',
    meaningEn: 'Allah (The One True God)',
    meaningUr: 'اللہ تعالیٰ',
    nuanceEn: 'Often appears in construct (mudaf ilayh) or as the ultimate witness and arbitrator of ruler conduct.',
    nuanceUr: 'خط میں اللہ کا نام بار بار احتساب، تقویٰ اور مظلوموں کی دعا سننے والے حاکمِ اعلیٰ کے طور پر آتا ہے۔'
  },
  'لله': {
    lemma: 'لِلَّهِ',
    root: 'أ-ل-ه',
    posAr: 'جَارٌّ وَمَجْرُورٌ',
    posEn: 'Preposition + Divine Name',
    posUr: 'حرفِ جار (لِ) + لفظِ جلالت',
    meaningEn: 'For Allah / Belonging to Allah',
    meaningUr: 'اللہ کے لیے',
  },
  'بسم': {
    lemma: 'بِسْمِ',
    root: 'س-م-و',
    posAr: 'جَارٌّ وَمَجْرُورٌ (مُضَافٌ)',
    posEn: 'Prepositional Phrase (Construct)',
    posUr: 'جار مجرور اور مضاف',
    meaningEn: 'In the Name of',
    meaningUr: 'کے نام سے',
  },
  'الرحمن': {
    lemma: 'الرَّحْمَٰنُ',
    root: 'ر-ح-م',
    posAr: 'صِفَةٌ مُشَبَّهَةٌ / نَعْتٌ مَجْرُورٌ',
    posEn: 'Intensive Attribute (Genitive)',
    posUr: 'صفتِ مشبہ (مجرور)',
    meaningEn: 'The All-Compassionate (universal mercy to all creation)',
    meaningUr: 'بے حد مہربان (تمام مخلوق پر عام رحمت والا)'
  },
  'الرحيم': {
    lemma: 'الرَّحِيمُ',
    root: 'ر-ح-م',
    posAr: 'صِفَةٌ مُشَبَّهَةٌ / نَعْتٌ مَجْرُورٌ',
    posEn: 'Intensive Attribute (Genitive)',
    posUr: 'صفتِ مشبہ (مجرور)',
    meaningEn: 'The Ever-Merciful (special enduring mercy)',
    meaningUr: 'نہایت رحم فرمانے والا (دائمی رحمت والا)'
  },
  'سبحانه': {
    lemma: 'سُبْحَانَهُ',
    root: 'س-ب-ح',
    posAr: 'مَفْعُولٌ مُطْلَقٌ مَنْصُوبٌ + ضَمِيرٌ',
    posEn: 'Cognate Accusative + Pronoun',
    posUr: 'مفعول مطلق منصوب + ضمیر',
    meaningEn: 'Glorified & far above all imperfection is He',
    meaningUr: 'وہ تمام نقائص سے پاک ہے'
  },
  'تعالي': {
    lemma: 'تَعَالَىٰ',
    root: 'ع-ل-و',
    posAr: 'فِعْلٌ مَاضٍ (دُعَائِيٌّ / تَنْزِيهِيٌّ)',
    posEn: 'Perfect Verb (Exaltation)',
    posUr: 'فعل ماضی (تعظیمی)',
    meaningEn: 'Exalted is He',
    meaningUr: 'بلند و برتر ہے'
  },

  // Pronouns, Demonstratives & Particles
  'هذا': { lemma: 'هَٰذَا', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ مَبْنِيٌّ', posEn: 'Demonstrative Pronoun (m.sg.)', posUr: 'اسمِ اشارہ (مبنی)', meaningEn: 'This', meaningUr: 'یہ' },
  'هذه': { lemma: 'هَٰذِهِ', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ مَبْنِيٌّ', posEn: 'Demonstrative Pronoun (f.sg.)', posUr: 'اسمِ اشارہ مؤنث', meaningEn: 'This', meaningUr: 'یہ' },
  'ذلك': { lemma: 'ذَٰلِكَ', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ لِلْبَعِيدِ', posEn: 'Demonstrative Pronoun (that)', posUr: 'اسمِ اشارہ بعید', meaningEn: 'That / Such', meaningUr: 'وہ / یہ امر' },
  'تلك': { lemma: 'تِلْكَ', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ لِلْمُؤَنَّثِ', posEn: 'Demonstrative Pronoun (f.)', posUr: 'اسمِ اشارہ بعید مؤنث', meaningEn: 'Those / That (fem.)', meaningUr: 'وہ' },
  'اولئك': { lemma: 'أُولَٰئِكَ', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ لِلْجَمْعِ', posEn: 'Demonstrative Pronoun (pl.)', posUr: 'اسمِ اشارہ جمع', meaningEn: 'Those people', meaningUr: 'وہ لوگ' },
  'هولاء': { lemma: 'هَٰؤُلَاءِ', root: '— (مَبْنِيٌّ)', posAr: 'اسْمُ إِشَارَةٍ لِلْجَمْعِ', posEn: 'Demonstrative Pronoun (these)', posUr: 'اسمِ اشارہ جمع قریب', meaningEn: 'These people', meaningUr: 'یہ لوگ' },
  'ما': { lemma: 'مَا', root: '— (مَبْنِيٌّ)', posAr: 'اسْمٌ مَوْصُولٌ / حَرْفُ نَفْيٍ', posEn: 'Relative Pronoun ("what/that which") or Negation', posUr: 'اسمِ موصول (جو کچھ) یا حرفِ نفی', meaningEn: 'What / That which / Not', meaningUr: 'جو کچھ / نہیں' },
  'من': { lemma: 'مِنْ / مَنْ', root: '— (مَبْنِيٌّ)', posAr: 'حَرْفُ جَرٍّ (مِنْ) أَوِ اسْمٌ مَوْصُولٌ (مَنْ)', posEn: 'Preposition (min: from/of) or Relative (man: whoever)', posUr: 'حرفِ جار (مِن: سے) یا اسمِ موصول (مَن: جو کوئی)', meaningEn: 'From / Of (min) · Whoever / He who (man)', meaningUr: 'سے (مِن) · جو شخص (مَن)' },
  'في': { lemma: 'فِي', root: '— (حَرْفٌ)', posAr: 'حَرْفُ جَرٍّ', posEn: 'Preposition (governs Genitive)', posUr: 'حرفِ جار (مجرور کرنے والا)', meaningEn: 'In / Concerning / Within', meaningUr: 'میں / کے بارے میں' },
  'الي': { lemma: 'إِلَىٰ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ جَرٍّ', posEn: 'Preposition (direction/limit)', posUr: 'حرفِ جار', meaningEn: 'To / Toward', meaningUr: 'کی طرف / تک' },
  'علي': { lemma: 'عَلَىٰ / عَلِيٌّ', root: 'ع-ل-و', posAr: 'حَرْفُ جَرٍّ / عَلَمٌ (عَلِيٌّ)', posEn: 'Preposition ("upon/against") or Proper Name Ali', posUr: 'حرفِ جار (پر) یا اسمِ علم (حضرت علیؑ)', meaningEn: 'Upon / Over / Against (or Ali)', meaningUr: 'پر / کے ذمے (یا علیؑ)' },
  'عن': { lemma: 'عَنْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ جَرٍّ', posEn: 'Preposition (away from/about)', posUr: 'حرفِ جار', meaningEn: 'From / Away from / About', meaningUr: 'سے / سے دوری / کے متعلق' },
  'مع': { lemma: 'مَعَ', root: '— (ظَرْفٌ)', posAr: 'ظَرْفُ مَكَانٍ أَوْ زَمَانٍ مُضَافٌ', posEn: 'Adverbial Preposition (with)', posUr: 'ظرف (ساتھ)', meaningEn: 'With / Alongside', meaningUr: 'کے ساتھ' },
  'ان': { lemma: 'إِنَّ / أَنَّ / إِنْ / أَنْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ تَوْكِيدٍ / نَصْبٍ / شَرْطٍ', posEn: 'Emphatic "Indeed" (inna), Subordinator "that" (anna/an), or Conditional "if" (in)', posUr: 'حرفِ تاکید (بے شک) / مصدریہ (کہ) / شرطیہ (اگر)', meaningEn: 'Indeed / That / If / To', meaningUr: 'بے شک / کہ / اگر' },
  'لا': { lemma: 'لَا', root: '— (حَرْفٌ)', posAr: 'حَرْفُ نَهْيٍ وَجَزْمٍ أَوْ نَفْيٍ', posEn: 'Prohibitive "Do not!" (jussive) or Negation "No/Not"', posUr: 'حرفِ نہی (مت کرو) یا حرفِ نفی (نہیں)', meaningEn: 'Do not / No / Not', meaningUr: 'ہرگز نہیں / مت' },
  'ولا': { lemma: 'وَلَا', root: '—', posAr: 'حَرْفُ عَطْفٍ + نَهْيٍ / نَفْيٍ', posEn: 'And do not / Nor', posUr: 'اور مت / اور نہ', meaningEn: 'And do not / Neither / Nor', meaningUr: 'اور مت / اور نہ' },
  'فلا': { lemma: 'فَلَا', root: '—', posAr: 'فَاءُ التَّفْرِيعِ + نَهْيٍ / نَفْيٍ', posEn: 'So do not / Therefore never', posUr: 'پس مت / لہٰذا ہرگز نہیں', meaningEn: 'So do not / Therefore do not', meaningUr: 'پس ہرگز مت' },
  'الا': { lemma: 'إِلَّا / أَلَّا', root: '— (حَرْفٌ)', posAr: 'أَدَاةُ اسْتِثْنَاءٍ (إِلَّا) أَوْ نَصْبٍ وَنَفْيٍ (أَلَّا)', posEn: 'Except / Unless (illā) · That not (allā)', posUr: 'حرفِ استثناء (سوائے / مگر) یا ان+لا', meaningEn: 'Except / Unless / Only', meaningUr: 'سوائے / مگر / صرف' },
  'ثم': { lemma: 'ثُمَّ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ عَطْفٍ لِلتَّرْتِيبِ وَالتَّرَاخِي', posEn: 'Sequential Conjunction (then / moreover)', posUr: 'حرفِ عطف (پھر / اس کے بعد)', meaningEn: 'Then / Next / Furthermore', meaningUr: 'پھر / مزید یہ کہ' },
  'قد': { lemma: 'قَدْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ تَحْقِيقٍ أَوْ تَقْلِيلٍ', posEn: 'Particle of Certainty ("indeed/already") before past; "may" before present', posUr: 'حرفِ تحقیق (یقیناً) یا احتمال (بسا اوقات)', meaningEn: 'Indeed / Already / Sometimes', meaningUr: 'بے شک / یقیناً / کبھی' },
  'لم': { lemma: 'لَمْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ نَفْيٍ وَجَزْمٍ وَقَلْبٍ', posEn: 'Jussive Past Negation ("did not")', posUr: 'حرفِ نفی و جزم (ماضی)', meaningEn: 'Did not / Has not', meaningUr: 'نہیں (ماضی)' },
  'لن': { lemma: 'لَنْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ نَفْيٍ وَنَصْبٍ وَاسْتِقْبَالٍ', posEn: 'Emphatic Future Negation ("will never")', posUr: 'حرفِ نفی و نصب (مستقبل)', meaningEn: 'Will never / Shall by no means', meaningUr: 'ہرگز نہیں (آئندہ)' },
  'حتي': { lemma: 'حَتَّىٰ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ غَايَةٍ وَجَرٍّ / نَصْبٍ', posEn: 'Preposition / Conjunction ("until / so that")', posUr: 'حرفِ غایت (یہاں تک کہ / تاکہ)', meaningEn: 'Until / So that / Even', meaningUr: 'یہاں تک کہ / تاکہ' },
  'يا': { lemma: 'يَا', root: '— (حَرْفٌ)', posAr: 'حَرْفُ نِدَاءٍ', posEn: 'Vocative Particle (O!)', posUr: 'حرفِ ندا', meaningEn: 'O (direct address)', meaningUr: 'اے' },
  'اما': { lemma: 'إِمَّا / أَمَّا', root: '— (حَرْفٌ)', posAr: 'حَرْفُ تَفْصِيلٍ وَتَخْيِيرٍ / شَرْطٍ', posEn: 'Either (immā) / As for (ammā)', posUr: 'یا تو (اِمّا) / بہرحال (اَمّا)', meaningEn: 'Either / As for', meaningUr: 'یا تو / بہرحال' },
  'او': { lemma: 'أَوْ', root: '— (حَرْفٌ)', posAr: 'حَرْفُ عَطْفٍ لِلتَّخْيِيرِ', posEn: 'Disjunctive Conjunction (or)', posUr: 'حرفِ تردید', meaningEn: 'Or', meaningUr: 'یا' },
  'اياك': { lemma: 'إِيَّاكَ', root: '— (ضَمِيرٌ)', posAr: 'ضَمِيرُ نَصْبٍ مُنْفَصِلٌ لِلتَّحْذِيرِ', posEn: 'Detached Accusative Pronoun (Warning: Beware!)', posUr: 'ضمیرِ منصوب منفصل (برائے تنبیہ)', meaningEn: 'Beware! Guard yourself rigorously against', meaningUr: 'خبردار! ہرگز بچو' },
  'الذي': { lemma: 'الَّذِي', root: '— (مَوْصُولٌ)', posAr: 'اسْمٌ مَوْصُولٌ (مُفْرَدٌ مُذَكَّرٌ)', posEn: 'Relative Pronoun (m.sg.)', posUr: 'اسمِ موصول (جو)', meaningEn: 'Who / Which / That', meaningUr: 'وہ جو' },
  'التي': { lemma: 'الَّتِي', root: '— (مَوْصُولٌ)', posAr: 'اسْمٌ مَوْصُولٌ (مُفْرَدٌ مُؤَنَّثٌ)', posEn: 'Relative Pronoun (f.sg.)', posUr: 'اسمِ موصول مؤنث', meaningEn: 'Which / That (fem.)', meaningUr: 'وہ جو' },
  'الذين': { lemma: 'الَّذِينَ', root: '— (مَوْصُولٌ)', posAr: 'اسْمٌ مَوْصُولٌ (جَمْعٌ مُذَكَّرٌ)', posEn: 'Relative Pronoun (m.pl.)', posUr: 'اسمِ موصول جمع', meaningEn: 'Those who', meaningUr: 'وہ لوگ جو' },
  'كل': { lemma: 'كُلٌّ', root: 'ك-ل-ل', posAr: 'اسْمٌ مُفِيدٌ لِلْعُمُومِ', posEn: 'Quantifier Noun (every / all)', posUr: 'اسمِ عموم (ہر / سب)', meaningEn: 'Every / Each / All', meaningUr: 'ہر ایک / تمام' },
  'بعض': { lemma: 'بَعْضٌ', root: 'ب-ع-ض', posAr: 'اسْمٌ مُفِيدٌ لِلتَّبْعِيضِ', posEn: 'Partitive Noun (some)', posUr: 'اسمِ بعض', meaningEn: 'Some / Part of / One another', meaningUr: 'بعض / ایک دوسرے' },
  'غير': { lemma: 'غَيْرُ', root: 'غ-ي-ر', posAr: 'اسْمُ اسْتِثْنَاءٍ / نَفْيٍ', posEn: 'Noun of Exception / Negation', posUr: 'اسمِ استثناء / نفی', meaningEn: 'Other than / Without / Not', meaningUr: 'علاوہ / بغیر / دوسرا' },
  'مثل': { lemma: 'مِثْلُ', root: 'م-ث-ل', posAr: 'اسْمٌ مُشَبَّهٌ (مُضَافٌ)', posEn: 'Noun of Likeness / Equivalence', posUr: 'اسم (مانند / برابر)', meaningEn: 'Like / Similar to / Same measure', meaningUr: 'جیسا / مثل / برابر' },
  'بين': { lemma: 'بَيْنَ', root: 'ب-ي-ن', posAr: 'ظَرْفُ مَكَانٍ / زَمَانٍ مَنْصُوبٌ', posEn: 'Spatial/Relational Adverb (between / among)', posUr: 'ظرف (درمیان)', meaningEn: 'Between / Among', meaningUr: 'کے درمیان' },
  'عند': { lemma: 'عِنْدَ', root: 'ع-ن-د', posAr: 'ظَرْفُ مَكَانٍ / زَمَانٍ مَنْصُوبٌ', posEn: 'Adverb (in the presence/view of; at the time of)', posUr: 'ظرف (پاس / نزدیک / وقت)', meaningEn: 'With / In the sight of / At the time of', meaningUr: 'کے نزدیک / کے وقت' },
  'قبل': { lemma: 'قَبْلَ', root: 'ق-ب-ل', posAr: 'ظَرْفُ زَمَانٍ مَنْصُوبٌ', posEn: 'Temporal Adverb (before)', posUr: 'ظرفِ زمان', meaningEn: 'Before', meaningUr: 'سے پہلے' },
  'بعد': { lemma: 'بَعْدَ', root: 'ب-ع-د', posAr: 'ظَرْفُ زَمَانٍ مَنْصُوبٌ', posEn: 'Temporal Adverb (after)', posUr: 'ظرفِ زمان', meaningEn: 'After', meaningUr: 'کے بعد' },
  'فوق': { lemma: 'فَوْقَ', root: 'ف-و-ق', posAr: 'ظَرْفُ مَكَانٍ مَنْصُوبٌ', posEn: 'Spatial/Hierarchy Adverb (above)', posUr: 'ظرفِ مکان (اوپر / بالا)', meaningEn: 'Above / Over', meaningUr: 'کے اوپر / سے بلند' },
  'تحت': { lemma: 'تَحْتَ', root: 'ت-ح-ت', posAr: 'ظَرْفُ مَكَانٍ مَنْصُوبٌ', posEn: 'Spatial Adverb (under / in custody of)', posUr: 'ظرفِ مکان (نیچے)', meaningEn: 'Beneath / Under', meaningUr: 'کے نیچے / ماتحت' },
  'دون': { lemma: 'دُونَ', root: 'د-و-ن', posAr: 'ظَرْفٌ مَنْصُوبٌ', posEn: 'Adverb (short of / besides / to the exclusion of)', posUr: 'ظرف (کم / علاوہ / بغیر)', meaningEn: 'Without / Below / Besides / Shielding', meaningUr: 'سے کم / کے علاوہ / ڈھال بن کر' },
  'انما': { lemma: 'إِنَّمَا', root: '—', posAr: 'أَدَاةُ حَصْرٍ وَقَصْرٍ', posEn: 'Restrictive Particle ("only / verily only")', posUr: 'اداةِ حصر (صرف / بلاشبہ)', meaningEn: 'Only / Verily nothing except', meaningUr: 'صرف / یقیناً صرف یہی' },
  'ليس': { lemma: 'لَيْسَ', root: 'ل-ي-س', posAr: 'فِعْلٌ مَاضٍ نَاقِصٌ جَامِدٌ', posEn: 'Defective Negative Verb (is not)', posUr: 'فعلِ ناقص (نہیں ہے)', meaningEn: 'Is not / There is not', meaningUr: 'نہیں ہے' },
  'كان': { lemma: 'كَانَ', root: 'ك-و-ن', posAr: 'فِعْلٌ مَاضٍ نَاقِصٌ', posEn: 'Defective Verb (was / became)', posUr: 'فعلِ ناقص', meaningEn: 'Was / Happened to be', meaningUr: 'تھا / ہوا' },
  'يكون': { lemma: 'يَكُونُ', root: 'ك-و-ن', posAr: 'فِعْلٌ مُضَارِعٌ نَاقِصٌ', posEn: 'Imperfect Verb (is / becomes)', posUr: 'فعلِ مضارع ناقص', meaningEn: 'Is / May be / Becomes', meaningUr: 'ہوتا ہے / ہو' },
  'يكونن': { lemma: 'يَكُونَنَّ', root: 'ك-و-ن', posAr: 'مُضَارِعٌ نَاقِصٌ مُؤَكَّدٌ بِالنُّونِ', posEn: 'Emphatic Imperfect Verb', posUr: 'فعل مضارع مؤكد بنون التوكيد', meaningEn: 'Must definitely (not) be', meaningUr: 'ہرگز (نہ) ہو' },
  'تكونن': { lemma: 'تَكُونَنَّ', root: 'ك-و-ن', posAr: 'مُضَارِعٌ نَاقِصٌ مُؤَكَّدٌ بِالنُّونِ', posEn: 'Emphatic 2nd Person Verb', posUr: 'فعل مضارع مؤكد (حاضر)', meaningEn: 'You must (never) become', meaningUr: 'تم ہرگز (نہ) بننا' },
  'كن': { lemma: 'كُنْ', root: 'ك-و-ن', posAr: 'فِعْلُ أَمْرٍ نَاقِصٌ', posEn: 'Imperative Verb (Be!)', posUr: 'فعلِ امر', meaningEn: 'Be!', meaningUr: 'رہو / بنو' },
  'ليكن': { lemma: 'لِيَكُنْ / لْيَكُنْ', root: 'ك-و-ن', posAr: 'لَامُ الْأَمْرِ + مُضَارِعٌ مَجْزُومٌ', posEn: 'Jussive Command ("Let it be!")', posUr: 'لامِ امر + مضارع مجزوم', meaningEn: 'Let it be / Must be', meaningUr: 'چاہیے کہ ہو' },
  'يوم': { lemma: 'يَوْمَ / يَوْمٌ', root: 'ي-و-م', posAr: 'اسْمٌ / ظَرْفُ زَمَانٍ', posEn: 'Noun / Temporal Adverb (day)', posUr: 'اسم / ظرفِ زمان', meaningEn: 'Day / On the day when', meaningUr: 'دن / جس دن' },

  // Key People, Governance & Letter 53 Core Vocabulary
  'عهد': { lemma: 'عَهْدٌ', root: 'ع-ه-د', posAr: 'اسْمٌ مُفْرَدٌ (مَصْدَرٌ)', posEn: 'Verbal Noun (Masdar)', posUr: 'مصدر / اسم', meaningEn: 'Charter / Mandate / Binding Covenant', meaningUr: 'عہد نامہ / منشور / وعدہ' },
  'مالك': { lemma: 'مَالِكُ / مَالُكَ', root: 'م-ل-ك / م-و-ل', posAr: 'اسْمُ عَلَمٍ (مَالِكُ) أَوِ اسْمٌ + ضَمِيرٌ (مَالُكَ)', posEn: 'Proper Name (Malik al-Ashtar) or Noun + Pronoun ("your wealth/treasury")', posUr: 'اسمِ علم (مالک اشتر) یا تمہارا مالی خزانہ (مَالِکَ)', meaningEn: 'Malik (ibn al-Harith al-Ashtar) · or Your Wealth/Treasury (māl)', meaningUr: 'مالک (ابنِ حارث اشتر) · یا تمہارا مال (بیت المال)' },
  'مصر': { lemma: 'مِصْرَ', root: 'م-ص-ر', posAr: 'اسْمُ مَكَانٍ مَمْنُوعٌ مِنَ الصَّرْفِ', posEn: 'Proper Place Name (Diptote)', posUr: 'اسمِ مکان (غیر منصرف)', meaningEn: 'Egypt (Province)', meaningUr: 'مصر' },
  'امر': { lemma: 'أَمَرَ / أَمْرٌ', root: 'أ-م-ر', posAr: 'فِعْلٌ مَاضٍ أَوْ اسْمٌ (أَمْرٌ)', posEn: 'Verb ("commanded") or Noun ("affair/order")', posUr: 'فعل ماضی (حکم دیا) یا اسم (معاملہ / حکم)', meaningEn: 'Commanded (amara) · Matter / Authority (amr)', meaningUr: 'حکم دیا (اَمَرَ) · معاملہ / حکم (اَمر)' },
  'امور': { lemma: 'أُمُورٌ', root: 'أ-م-ر', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun', posUr: 'جمع مکسر', meaningEn: 'Affairs / Matters / Administrations', meaningUr: 'معاملات / امور' },
  'عبد': { lemma: 'عَبْدٌ', root: 'ع-ب-د', posAr: 'اسْمٌ (فَاعِلٌ مَرْفُوعٌ)', posEn: 'Noun (Servant)', posUr: 'اسم (بندہ)', meaningEn: 'Servant / Devotee', meaningUr: 'بندہ' },
  'عباد': { lemma: 'عِبَادٌ', root: 'ع-ب-د', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun', posUr: 'جمع مکسر', meaningEn: 'Servants / Creatures (of God)', meaningUr: 'بندے / مخلوق' },
  'امير': { lemma: 'أَمِيرُ', root: 'أ-م-ر', posAr: 'صِفَةٌ مُشَبَّهَةٌ / بَدَلٌ', posEn: 'Title Noun (Commander)', posUr: 'اسمِ صفت / لقب', meaningEn: 'Commander / Leader', meaningUr: 'امیر / سربراہ' },
  'المومنين': { lemma: 'الْمُؤْمِنِينَ', root: 'أ-م-ن', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ (مُضَافٌ إِلَيْهِ)', posEn: 'Active Participle Plural (Genitive)', posUr: 'اسمِ فاعل جمع (مضاف الیہ)', meaningEn: 'The Believers / Faithful', meaningUr: 'مومنین' },
  'جبوة': { lemma: 'جِبْوَةُ', root: 'ج-ب-ي', posAr: 'مَصْدَرٌ (مَفْعُولٌ لِأَجْلِهِ / بَدَلٌ)', posEn: 'Verbal Noun (al-Islam edition variant of jibāyah)', posUr: 'مصدر (وصول کرنا)', meaningEn: 'Collection / Gathering (of land revenue)', meaningUr: 'وصولی (خراج جمع کرنا)' },
  'جباية': { lemma: 'جِبَايَةُ', root: 'ج-ب-ي', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun (Subhi al-Salih variant)', posUr: 'مصدر (وصولی)', meaningEn: 'Collection (of revenue)', meaningUr: 'وصول کرنا' },
  'خراج': { lemma: 'خَرَاجٌ', root: 'خ-ر-ج', posAr: 'اسْمٌ', posEn: 'Fiscal Noun', posUr: 'اسم (محصول / ٹیکس)', meaningEn: 'Land revenue / Public tax yield', meaningUr: 'خراج / زرعی و ملکی ٹیکس' },
  'جهاد': { lemma: 'جِهَادٌ', root: 'ج-ه-د', posAr: 'مَصْدَرُ بَابِ الْمُفَاعَلَةِ (Form III)', posEn: 'Form III Verbal Noun', posUr: 'مصدر باب مفاعلہ', meaningEn: 'Defensive struggle / Striving against', meaningUr: 'دفاعی جہاد / بھرپور جدوجہد' },
  'عدو': { lemma: 'عَدُوٌّ', root: 'ع-د-و', posAr: 'اسْمٌ (صِفَةٌ)', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Enemy / Adversary', meaningUr: 'دشمن' },
  'استصلاح': { lemma: 'اسْتِصْلَاحٌ', root: 'ص-ل-ح', posAr: 'مَصْدَرُ بَابِ الِاسْتِفْعَالِ (Form X)', posEn: 'Form X Verbal Noun', posUr: 'مصدر باب استفعال', meaningEn: 'Cultivating wellbeing, peace & civic soundness', meaningUr: 'عوام کی اصلاح، بہتری اور فلاح کی کوشش', nuanceEn: 'Form X signifies actively working to make people and institutions healthy and just.', nuanceUr: 'باب استفعال سماج کی اجتماعی بہتری اور امن کی فعال تعمیر پر دلالت کرتا ہے۔' },
  'اهل': { lemma: 'أَهْلٌ', root: 'أ-ه-ل', posAr: 'اسْمٌ مُفْرَدٌ (يُضَافُ)', posEn: 'Collective Noun', posUr: 'اسم', meaningEn: 'People / Residents / Folk / Qualified ones', meaningUr: 'اہلِ علاقہ / لوگ / مستحق افراد' },
  'عمارة': { lemma: 'عِمَارَةٌ', root: 'ع-م-ر', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Building up / Making prosperous & habitable', meaningUr: 'آبادی، تعمیر اور پیداواری خوشحالی' },
  'بلاد': { lemma: 'بِلَادٌ', root: 'ب-ل-د', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun', posUr: 'جمع مکسر', meaningEn: 'Lands / Provinces / Cities', meaningUr: 'شہر / ملک / علاقے' },
  'تقوي': { lemma: 'تَقْوَىٰ', root: 'و-ق-ي', posAr: 'مَصْدَرٌ / اسْمٌ مَقْصُورٌ', posEn: 'Verbal Noun (Abbreviated alif)', posUr: 'مصدر / اسمِ مقصور', meaningEn: 'God-consciousness / Moral self-guarding', meaningUr: 'تقویٰ / خدا ترسی اور اخلاقی احتیاط' },
  'طاعة': { lemma: 'طَاعَةٌ', root: 'ط-و-ع', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Willing obedience / Alignment', meaningUr: 'اطاعت / فرمانبرداری' },
  'اتباع': { lemma: 'اتِّبَاعٌ', root: 'ت-ب-ع', posAr: 'مَصْدَرُ بَابِ الِافْتِعَالِ (Form VIII)', posEn: 'Form VIII Verbal Noun', posUr: 'مصدر باب افتعال', meaningEn: 'Careful following / Adherence', meaningUr: 'پیروی کرنا' },
  'كتاب': { lemma: 'كِتَابٌ / كُتَّابٌ', root: 'ك-ت-ب', posAr: 'اسْمٌ مُفْرَدٌ (كِتَابٌ) أَوْ جَمْعُ تَكْسِيرٍ (كُتَّابٌ)', posEn: 'Singular "Book/Scripture" (kitāb) or Plural "Scribes/Secretaries" (kuttāb)', posUr: 'مفرد (کتاب/قرآن) یا جمع مکسر (محررین و کاتبین)', meaningEn: 'Book / Scripture (kitāb) · Secretaries / Clerks (kuttāb)', meaningUr: 'کتاب (قرآن مجید) · سرکاری کاتبین (کُتّاب)' },
  'فرائض': { lemma: 'فَرَائِضُ', root: 'ف-ر-ض', posAr: 'جَمْعُ تَكْسِيرٍ (صِيغَةُ مُنْتَهَى الْجُمُوعِ)', posEn: 'Broken Plural (Diptote)', posUr: 'جمع مکسر', meaningEn: 'Obligatory duties / Mandates', meaningUr: 'فرائض / لازمی احکام' },
  'سنن': { lemma: 'سُنَنٌ', root: 'س-ن-ن', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Recommended ways / Established good paths', meaningUr: 'مسنون طریقے / اچھی روایات' },
  'نفس': { lemma: 'نَفْسٌ', root: 'ن-ف-س', posAr: 'اسْمٌ مُؤَنَّثٌ', posEn: 'Noun (Feminine)', posUr: 'اسم (نفس / ذات)', meaningEn: 'Self / Soul / Ego', meaningUr: 'نفس / خود اپنی ذات / دل' },
  'الشهوات': { lemma: 'الشَّهَوَاتُ', root: 'ش-ه-و', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Selfish appetites / Desires', meaningUr: 'نفسانی خواہشات' },
  'الجمحات': { lemma: 'الْجَمَحَاتُ', root: 'ج-م-ح', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Unruly bolts / Surges (like a runaway horse)', meaningUr: 'نفس کی سرکشیاں اور بے قابو جوش' },
  'اعلم': { lemma: 'اعْلَمْ', root: 'ع-ل-م', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb (2nd m.sg.)', posUr: 'فعلِ امر', meaningEn: 'Know! / Understand deeply', meaningUr: 'جان لو / خوب سمجھ لو' },
  'علم': { lemma: 'عِلْمٌ', root: 'ع-ل-م', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Knowledge / Awareness', meaningUr: 'علم / آگہی' },
  'الناس': { lemma: 'النَّاسُ', root: 'أ-ن-س', posAr: 'اسْمُ جَمْعٍ', posEn: 'Collective Noun', posUr: 'اسمِ جمع', meaningEn: 'The people / Public / Humanity', meaningUr: 'عام لوگ / عوام / انسان' },
  'دول': { lemma: 'دُوَلٌ', root: 'د-و-ل', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Successive governments / Regimes / Turns of rule', meaningUr: 'سابقہ حکومتیں / ادوارِ اقتدار' },
  'عدل': { lemma: 'عَدْلٌ', root: 'ع-د-ل', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun', posUr: 'اسم / مصدر', meaningEn: 'Justice / Structural balance / Equity', meaningUr: 'عدل و انصاف / توازن' },
  'جور': { lemma: 'جَوْرٌ', root: 'ج-و-ر', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun', posUr: 'اسم / مصدر', meaningEn: 'Tyranny / Deviation from right', meaningUr: 'ظلم و جور / ناانصافی' },
  'الولاة': { lemma: 'الْوُلاَةُ', root: 'و-ل-ي', posAr: 'جَمْعُ تَكْسِيرٍ (اسْمُ فَاعِلٍ)', posEn: 'Broken Plural (Active Noun)', posUr: 'جمع مکسر (والی کی جمع)', meaningEn: 'Governors / Rulers', meaningUr: 'حکمران / گورنر' },
  'الوالي': { lemma: 'الْوَالِي', root: 'و-ل-ي', posAr: 'اسْمُ فَاعِلٍ مَنْقُوصٌ', posEn: 'Defective Active Participle', posUr: 'اسمِ فاعل منقوص', meaningEn: 'The Governor / Responsible leader', meaningUr: 'حاکم / والی' },
  'الصالحين': { lemma: 'الصَّالِحِينَ', root: 'ص-ل-ح', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ', posEn: 'Sound Masculine Plural Participle', posUr: 'اسمِ فاعل جمع', meaningEn: 'The righteous / Soundly acting', meaningUr: 'صالحین / نیکوکار لوگ' },
  'ذخيرة': { lemma: 'ذَخِيرَةُ', root: 'ذ-خ-ر', posAr: 'اسْمٌ (فَعِيلَةٌ)', posEn: 'Noun (f.sg.)', posUr: 'اسم (قیمتی اثاثہ)', meaningEn: 'Treasure / Stored reserve', meaningUr: 'ذخیرہ / سب سے قیمتی اثاثہ' },
  'الذخائر': { lemma: 'الذَّخَائِرُ', root: 'ذ-خ-ر', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Treasures / Assets', meaningUr: 'خزانے / اثاثے' },
  'العمل': { lemma: 'الْعَمَلُ', root: 'ع-م-ل', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Deed / Work / Conduct', meaningUr: 'عمل / کردار / کام' },
  'الصالح': { lemma: 'الصَّالِحُ', root: 'ص-ل-ح', posAr: 'اسْمُ فَاعِلٍ (صِفَةٌ)', posEn: 'Active Participle / Adjective', posUr: 'اسمِ فاعل / صفت', meaningEn: 'Righteous / Wholesome / Constructive', meaningUr: 'نیک / اصلاحی / درست' },
  'هوي': { lemma: 'هَوًى', root: 'ه-و-ي', posAr: 'اسْمٌ مَقْصُورٌ', posEn: 'Abbreviated Noun', posUr: 'اسمِ مقصور', meaningEn: 'Whim / Selfish passion / Inclination', meaningUr: 'خواہشِ نفس / ذاتی پسند' },
  'اشعر': { lemma: 'أَشْعِرْ', root: 'ش-ع-ر', posAr: 'فِعْلُ أَمْرٍ مِنْ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Imperative', posUr: 'فعلِ امر باب افعال', meaningEn: 'Clothe / Infuse deeply (as an inner garment)', meaningUr: 'شعار بنا لو / دل میں رچا بسا لو', nuanceEn: 'From shiʿār (the innermost garment touching the skin)—make mercy your constant inner clothing.', nuanceUr: '"شعار" اس لباس کو کہتے ہیں جو جسم سے ملا ہو؛ یعنی رحمت کو دل کا اندرونی لباس بنا لو۔' },
  'قلب': { lemma: 'قَلْبٌ', root: 'ق-ل-ب', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Heart / Seat of conscience', meaningUr: 'دل / باطن' },
  'الرحمة': { lemma: 'الرَّحْمَةُ', root: 'ر-ح-م', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Compassion / Mercy', meaningUr: 'رحمت و شفقت' },
  'الرعية': { lemma: 'الرَّعِيَّةُ', root: 'ر-ع-ي', posAr: 'اسْمٌ (فَعِيلَةٌ بِمَعْنَى مَفْعُولَةٍ)', posEn: 'Passive-sense Noun (Those tended)', posUr: 'اسم (رعایا / عوام)', meaningEn: 'Subjects / Citizens entrusted to care', meaningUr: 'رعایا / وہ عوام جن کی حفاظت سپرد ہے' },
  'المحبة': { lemma: 'الْمَحَبَّةُ', root: 'ح-ب-ب', posAr: 'مَصْدَرٌ مِيمِيٌّ', posEn: 'Mimi Verbal Noun', posUr: 'مصدرِ میمی', meaningEn: 'Affection / Love', meaningUr: 'محبت' },
  'اللطف': { lemma: 'اللُّطْفُ', root: 'ل-ط-ف', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Gentleness / Kindness', meaningUr: 'نرمی اور لطف' },
  'سبعا': { lemma: 'سَبُعاً', root: 'س-ب-ع', posAr: 'اسْمٌ مَنْصُوبٌ (خَبَرُ تَكُونَنَّ)', posEn: 'Predicate Noun (Accusative)', posUr: 'خبرِ کن منصوب', meaningEn: 'A predatory beast / Lion', meaningUr: 'پھاڑ کھانے والا درندہ' },
  'ضاريا': { lemma: 'ضَارِياً', root: 'ض-ر-و', posAr: 'اسْمُ فَاعِلٍ مَنْصُوبٌ (نَعْتٌ)', posEn: 'Active Participle Adjective (Accusative)', posUr: 'اسمِ فاعل / نعت منصوب', meaningEn: 'Ravenous / Fierce predator', meaningUr: 'خونخوار / شکار کا عادی' },
  'صنفان': { lemma: 'صِنْفَانِ', root: 'ص-ن-ف', posAr: 'مُثَنًّى مَرْفُوعٌ بِالْأَلِفِ', posEn: 'Dual Nominative Noun', posUr: 'تثنیہ مرفوع', meaningEn: 'Two categories', meaningUr: 'دو قسمیں' },
  'اخ': { lemma: 'أَخٌ', root: 'أ-خ-و', posAr: 'اسْمٌ مُفْرَدٌ (مِنَ الْأَسْمَاءِ الْخَمْسَةِ)', posEn: 'Noun (One of the Five Nouns)', posUr: 'اسمِ مفرد', meaningEn: 'Brother / Fellow', meaningUr: 'بھائی' },
  'الدين': { lemma: 'الدِّينُ', root: 'د-ي-ن', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Religion / Faith / Moral order', meaningUr: 'دین / مذہب' },
  'نظير': { lemma: 'نَظِيرٌ', root: 'ن-ظ-ر', posAr: 'صِفَةٌ مُشَبَّهَةٌ (فَعِيلٌ)', posEn: 'Adjective/Noun (Equal peer)', posUr: 'صفتِ مشبہ', meaningEn: 'Equal / Counterpart / Peer', meaningUr: 'ہم پلہ / برابر کا شریک' },
  'الخلق': { lemma: 'الْخَلْقُ', root: 'خ-ل-ق', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun', posUr: 'اسم / مصدر', meaningEn: 'Creation / Humanity', meaningUr: 'تخلیق / انسانیت' },
  'الزلل': { lemma: 'الزَّلَلُ', root: 'ز-ل-ل', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Slips / Stumbles', meaningUr: 'لغزشیں / کوتاہیاں' },
  'العلل': { lemma: 'الْعِلَلُ', root: 'ع-ل-ل', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Ailments / Excuses / Flaws', meaningUr: 'بیماریاں / عذر / کمزوریاں' },
  'عفو': { lemma: 'عَفْوٌ', root: 'ع-ف-و', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Pardon / Forgiveness', meaningUr: 'معافی / درگزر' },
  'صفح': { lemma: 'صَفْحٌ', root: 'ص-ف-ح', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Turning the page / Magnanimous overlooking', meaningUr: 'صفحہ پلٹ دینا / فراخدلی سے معاف کرنا' },
  'ادغال': { lemma: 'إِدْغَالٌ', root: 'د-غ-ل', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Hidden rot / Internal corruption', meaningUr: 'دل کا خفیہ بگاڑ اور فساد' },
  'منهكة': { lemma: 'مَنْهَكَةٌ', root: 'ن-ه-ك', posAr: 'مَصْدَرٌ مِيمِيٌّ (مَفْعَلَةٌ)', posEn: 'Noun of Causation', posUr: 'مصدرِ میمی', meaningEn: 'Exhaustion / Draining ruin', meaningUr: 'تباہی اور کمزور کر دینے والی شے' },
  'سلطان': { lemma: 'سُلْطَانٌ', root: 'س-ل-ط', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Power / Governing authority', meaningUr: 'اقتدار / حکومت' },
  'ابهه': { lemma: 'أُبَّهَةً', root: 'أ-ب-ه', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Pomp / Self-important pride', meaningUr: 'تکبر اور جھوٹی شان' },
  'عظمة': { lemma: 'عَظَمَةٌ', root: 'ع-ظ-م', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Greatness / Majesty', meaningUr: 'عظمت اور بزرگی' },
  'جبروت': { lemma: 'جَبَرُوتٌ', root: 'ج-ب-ر', posAr: 'اسْمُ مُبَالَغَةٍ (فَعَلُوتٌ)', posEn: 'Intensive Noun', posUr: 'اسم مبالغہ', meaningEn: 'Absolute omnipotence / Might', meaningUr: 'جبروت / مطلق اقتدار' },
  'جبار': { lemma: 'جَبَّارٌ', root: 'ج-ب-ر', posAr: 'صِيغَةُ مُبَالَغَةٍ (فَعَّالٌ)', posEn: 'Intensive Noun', posUr: 'صیغہ مبالغہ', meaningEn: 'Tyrant / Arrogant dominator', meaningUr: 'جابر و متکبر' },
  'مختال': { lemma: 'مُخْتَالٌ', root: 'خ-ي-ل', posAr: 'اسْمُ فَاعِلٍ (Form VIII)', posEn: 'Form VIII Active Participle', posUr: 'اسمِ فاعل', meaningEn: 'Vain boaster / Conceited', meaningUr: 'خود پسند اور مغرور' },
  'انصف': { lemma: 'أَنْصِفْ', root: 'ن-ص-ف', posAr: 'فِعْلُ أَمْرٍ (Form IV)', posEn: 'Form IV Imperative', posUr: 'فعلِ امر باب افعال', meaningEn: 'Render strict justice / Give half (equal share)', meaningUr: 'پورا انصاف کرو' },
  'الانصاف': { lemma: 'الْإِنْصَافُ', root: 'ن-ص-ف', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Equitable fairness / Treating others as your equal half', meaningUr: 'انصاف اور برابری' },
  'ظلم': { lemma: 'ظُلْمٌ', root: 'ظ-ل-م', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Oppression / Putting something out of its rightful place', meaningUr: 'ظلم / حق تلفی' },
  'المظلومين': { lemma: 'الْمَظْلُومِينَ', root: 'ظ-ل-م', posAr: 'اسْمُ مَفْعُولٍ جَمْعٌ', posEn: 'Passive Participle Plural', posUr: 'اسمِ مفعول جمع', meaningEn: 'The oppressed / Wronged', meaningUr: 'مظلوم لوگ' },
  'الظالمين': { lemma: 'الظَّالِمِينَ', root: 'ظ-ل-م', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ', posEn: 'Active Participle Plural', posUr: 'اسمِ فاعل جمع', meaningEn: 'The oppressors', meaningUr: 'ظالم لوگ' },
  'بالمرصاد': { lemma: 'بِالْمِرْصَادِ', root: 'ر-ص-د', posAr: 'جَارٌّ وَمَجْرُورٌ (اسْمُ مَكَانٍ / آلَةٍ)', posEn: 'Preposition + Watchtower Noun', posUr: 'جار مجرور (اسمِ ظرف / آلہ)', meaningEn: 'Ever-watchful on the lookout', meaningUr: 'تاک میں / مکمل نگرانی میں' },
  'اوسطها': { lemma: 'أَوْسَطُهَا', root: 'و-س-ط', posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ) + ضَمِيرٌ', posEn: 'Superlative / Elative + Pronoun', posUr: 'اسمِ تفضیل + ضمیر', meaningEn: 'The most balanced / centered of them', meaningUr: 'ان میں سب سے معتدل اور متوازن' },
  'الحق': { lemma: 'الْحَقُّ', root: 'ح-ق-ق', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Truth / Right / Justice', meaningUr: 'حق اور سچائی' },
  'اعمها': { lemma: 'أَعَمُّهَا', root: 'ع-م-م', posAr: 'اسْمُ تَفْضِيلٍ + ضَمِيرٌ', posEn: 'Elative + Pronoun', posUr: 'اسمِ تفضیل + ضمیر', meaningEn: 'The most universal / inclusive of them', meaningUr: 'سب سے زیادہ ہمہ گیر اور عام' },
  'اجمعها': { lemma: 'أَجْمَعُهَا', root: 'ج-م-ع', posAr: 'اسْمُ تَفْضِيلٍ + ضَمِيرٌ', posEn: 'Elative + Pronoun', posUr: 'اسمِ تفضیل + ضمیر', meaningEn: 'Most uniting / comprehensive of them', meaningUr: 'سب سے زیادہ جامع' },
  'لرضي': { lemma: 'لِرِضَى', root: 'ر-ض-و', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition + Noun', posUr: 'جار مجرور', meaningEn: 'For the satisfaction / consent of', meaningUr: 'کی رضا مندی کے لیے' },
  'رضي': { lemma: 'رِضَى', root: 'ر-ض-و', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Contentment / Consent / Approval', meaningUr: 'رضا / خوشنودی' },
  'سخط': { lemma: 'سُخْطُ', root: 'س-خ-ط', posAr: 'مَصْدَرٌ / مُبْتَدَأٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Discontent / Outrage', meaningUr: 'ناراضی / غصہ' },
  'العامة': { lemma: 'الْعَامَّةُ', root: 'ع-م-م', posAr: 'اسْمٌ (صِفَةٌ غَالِبَةٌ)', posEn: 'Collective Noun', posUr: 'اسم (عام عوام)', meaningEn: 'The general public / Common citizens', meaningUr: 'عام عوام' },
  'الخاصة': { lemma: 'الْخَاصَّةُ', root: 'خ-ص-ص', posAr: 'اسْمٌ (صِفَةٌ غَالِبَةٌ)', posEn: 'Collective Noun', posUr: 'اسم (خواص / اشرافیہ)', meaningEn: 'The privileged elite / Inner few', meaningUr: 'خواص / مراعات یافتہ طبقہ' },
  'يجحف': { lemma: 'يُجْحِفُ', root: 'ج-ح-ف', posAr: 'فِعْلٌ مُضَارِعٌ (Form IV)', posEn: 'Form IV Imperfect Verb', posUr: 'فعل مضارع باب افعال', meaningEn: 'Sweeps away / Nullifies completely', meaningUr: 'بہا لے جاتی ہے / بے اثر کر دیتی ہے' },
  'يغتفر': { lemma: 'يُغْتَفَرُ', root: 'غ-ف-ر', posAr: 'فِعْلٌ مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُولِ (Form VIII)', posEn: 'Form VIII Passive Imperfect', posUr: 'فعل مضارع مجہول', meaningEn: 'Is forgiven / outweighed / absorbed', meaningUr: 'معاف / نظرانداز ہو جاتی ہے' },
  'عيوبا': { lemma: 'عُيُوباً', root: 'ع-ي-ب', posAr: 'جَمْعُ تَكْسِيرٍ مَنْصُوبٌ', posEn: 'Broken Plural (Accusative)', posUr: 'جمع مکسر منصوب', meaningEn: 'Shortcomings / Private faults', meaningUr: 'عیوب / خامیاں' },
  'معائب': { lemma: 'مَعَائِبُ', root: 'ع-ي-ب', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Faults / Weaknesses', meaningUr: 'عیب / کمزوریاں' },
  'استر': { lemma: 'اسْتُرِ', root: 'س-ت-ر', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb', posUr: 'فعلِ امر', meaningEn: 'Cover / Shield from exposure', meaningUr: 'پردہ ڈالو / چھپاؤ' },
  'العورة': { lemma: 'الْعَوْرَةُ', root: 'ع-و-ر', posAr: 'اسْمٌ مَنْصُوبٌ (مَفْعُولٌ بِهِ)', posEn: 'Noun (Direct Object)', posUr: 'اسم مفعول بہ', meaningEn: 'Private vulnerability / Exposed flaw', meaningUr: 'پوشیدہ کمزوری / عیب' },
  'ساع': { lemma: 'سَاعٍ', root: 'س-ع-ي', posAr: 'اسْمُ فَاعِلٍ مَنْقُوصٌ', posEn: 'Active Participle (Defective)', posUr: 'اسمِ فاعل منقوص', meaningEn: 'Slanderer / Gossip / Tale-bearer', meaningUr: 'چغل خور / مخبر' },
  'غاش': { lemma: 'غَاشٌّ', root: 'غ-ش-ش', posAr: 'اسْمُ فَاعِلٍ (خَبَرُ إِنَّ)', posEn: 'Active Participle (Predicate)', posUr: 'اسمِ فاعل (خبرِ اِنّ)', meaningEn: 'Deceiver / Adulterator', meaningUr: 'دھوکے باز / مکار' },
  'الناصحين': { lemma: 'النَّاصِحِينَ', root: 'ن-ص-ح', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ', posEn: 'Active Participle Plural', posUr: 'اسمِ فاعل جمع', meaningEn: 'Sincere well-wishers', meaningUr: 'سچے خیرخواہ' },
  'مشورتك': { lemma: 'مَشُورَتِكَ', root: 'ش-و-ر', posAr: 'مَصْدَرٌ / اسْمٌ + ضَمِيرٌ', posEn: 'Noun + Your', posUr: 'اسم + ضمیر', meaningEn: 'Your counsel / Advisory circle', meaningUr: 'تمہارا مشورہ / مجلسِ مشاورت' },
  'بخيلا': { lemma: 'بَخِيلاً', root: 'ب-خ-ل', posAr: 'صِفَةٌ مُشَبَّهَةٌ مَنْصُوبَةٌ', posEn: 'Adjective/Noun (Accusative)', posUr: 'صفتِ مشبہ منصوب', meaningEn: 'A miser / Stingy person', meaningUr: 'کنجوس' },
  'جبانا': { lemma: 'جَبَاناً', root: 'ج-ب-ن', posAr: 'صِفَةٌ مُشَبَّهَةٌ مَنْصُوبَةٌ', posEn: 'Adjective/Noun (Accusative)', posUr: 'صفتِ مشبہ منصوب', meaningEn: 'A coward', meaningUr: 'بزدل' },
  'حريصا': { lemma: 'حَرِيصاً', root: 'ح-ر-ص', posAr: 'صِفَةٌ مُشَبَّهَةٌ مَنْصُوبَةٌ', posEn: 'Adjective/Noun (Accusative)', posUr: 'صفتِ مشبہ منصوب', meaningEn: 'A greedy person', meaningUr: 'لالچی' },
  'الشهره': { lemma: 'الشَّرَهَ', root: 'ش-ر-ه', posAr: 'مَصْدَرٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Rapacious greed / Covetousness', meaningUr: 'لالچ اور حرص' },
  'غرائز': { lemma: 'غَرَائِزُ', root: 'غ-ر-ز', posAr: 'جَمْعُ تَكْسِيرٍ (خَبَرُ إِنَّ)', posEn: 'Broken Plural (Predicate)', posUr: 'جمع مکسر', meaningEn: 'Innate traits / Temperaments', meaningUr: 'مختلف عادات و جبلتیں' },
  'بطانة': { lemma: 'بِطَانَةً', root: 'ب-ط-ن', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Inner circle / Intimate confidant', meaningUr: 'رازدار / اندرونی مشیر' },
  'بمر': { lemma: 'بِمُرِّ', root: 'م-ر-ر', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition + Noun', posUr: 'جار مجرور', meaningEn: 'With the bitter (truth)', meaningUr: 'کڑوے (سچ) کے ساتھ' },
  'الصدق': { lemma: 'الصِّدْقُ', root: 'ص-د-ق', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun', posUr: 'مصدر / اسم', meaningEn: 'Truthfulness / Integrity', meaningUr: 'سچائی' },
  'الاطراء': { lemma: 'الْإِطْرَاءُ', root: 'ط-ر-و', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Exaggerated flattery / Praise', meaningUr: 'حد سے زیادہ جھوٹی تعریف / خوشامد' },
  'الزهو': { lemma: 'الزَّهْوُ', root: 'ز-ه-و', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Vanity / Conceit', meaningUr: 'غرور و خود پسندی' },
  'المحسـن': { lemma: 'الْمُحْسِنُ', root: 'ح-س-ن', posAr: 'اسْمُ فَاعِلٍ (Form IV)', posEn: 'Form IV Active Participle', posUr: 'اسمِ فاعل', meaningEn: 'The doer of good / Virtuous worker', meaningUr: 'نیکوکار / اچھا کام کرنے والا' },
  'المحسـن-alt': { lemma: 'الْمُحْسِنُ', root: 'ح-س-ن', posAr: 'اسْمُ فَاعِلٍ', posEn: 'Active Participle', posUr: 'اسمِ فاعل', meaningEn: 'Doer of good', meaningUr: 'نیکوکار' },
  'المسيء': { lemma: 'الْمُسِيءُ', root: 'س-و-ء', posAr: 'اسْمُ فَاعِلٍ (Form IV)', posEn: 'Form IV Active Participle', posUr: 'اسمِ فاعل', meaningEn: 'The wrongdoer / Malefactor', meaningUr: 'برائی کرنے والا' },
  'سواء': { lemma: 'سَوَاءٌ', root: 'س-و-ي', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun (Equal)', posUr: 'اسم (برابر)', meaningEn: 'Equal / On the same footing', meaningUr: 'برابر / یکساں' },
  'سنة': { lemma: 'سُنَّةً', root: 'س-ن-ن', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Established precedent / Custom', meaningUr: 'طریقہ / اچھی روایت' },
  'صالحة': { lemma: 'صَالِحَةً', root: 'ص-ل-ح', posAr: 'اسْمُ فَاعِلٍ مُؤَنَّثٌ (نَعْتٌ)', posEn: 'Feminine Adjective', posUr: 'صفت مؤنث', meaningEn: 'Righteous / Wholesome / Constructive', meaningUr: 'نیک / مفید' },
  'الالفة': { lemma: 'الْأُلْفَةُ', root: 'أ-ل-ف', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Social harmony / Unity of hearts', meaningUr: 'باہمی الفت اور اتحاد' },
  'العلماء': { lemma: 'الْعُلَمَاءُ', root: 'ع-ل-م', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Scholars / People of knowledge', meaningUr: 'علماء / اہلِ علم' },
  'الحكماء': { lemma: 'الْحُكَمَاءُ', root: 'ح-ك-م', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'The wise / Sages', meaningUr: 'حکماء / دانشور' },
  'طبقات': { lemma: 'طَبَقَاتٌ', root: 'ط-ب-ق', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ (خَبَرُ أَنَّ)', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Interdependent strata / Classes', meaningUr: 'مختلف طبقات' },
  'جنود': { lemma: 'جُنُودٌ', root: 'ج-ن-د', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Soldiers / Armed forces / Defenders', meaningUr: 'افواج / محافظ دستے' },
  'قضاة': { lemma: 'قُضَاةٌ', root: 'ق-ض-ي', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Judges / Magistrates', meaningUr: 'قاضی / منصف' },
  'عمال': { lemma: 'عُمَّالٌ', root: 'ع-م-ل', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Executive officials / Administrators / Tax collectors', meaningUr: 'عاملین / سرکاری افسران' },
  'التجار': { lemma: 'التُّجَّارُ', root: 'ت-ج-ر', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Merchants / Traders', meaningUr: 'تاجر برادری' },
  'الصناعات': { lemma: 'الصِّنَاعَاتُ', root: 'ص-ن-ع', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Artisans / Crafts & Industries', meaningUr: 'صنعتکار / ہنرمند' },
  'الطبقة': { lemma: 'الطَّبَقَةُ', root: 'ط-ب-ق', posAr: 'اسْمٌ مُفْرَدٌ', posEn: 'Noun (f.sg.)', posUr: 'اسم مؤنث', meaningEn: 'Class / Stratum', meaningUr: 'طبقہ' },
  'السفلي': { lemma: 'السُّفْلَىٰ', root: 'س-ف-ل', posAr: 'اسْمُ تَفْضِيلٍ مُؤَنَّثٌ (نَعْتٌ)', posEn: 'Feminine Elative Adjective', posUr: 'صفتِ تفضیل مؤنث', meaningEn: 'Lowest-income / Most disadvantaged', meaningUr: 'سب سے پسماندہ / نچلا (طبقہ)' },
  'المساكين': { lemma: 'الْمَسَاكِينُ', root: 'س-ك-ن', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'The destitute / Impoverished', meaningUr: 'مساکین / بے سہارا غریب' },
  'المحتاجين': { lemma: 'الْمُحْتَاجِينَ', root: 'ح-و-ج', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ (Form VIII)', posEn: 'Form VIII Active Participle Plural', posUr: 'اسمِ فاعل جمع', meaningEn: 'The needy / Struggling', meaningUr: 'حاجت مند / ضرورت مند' },
  'حصون': { lemma: 'حُصُونٌ', root: 'ح-ص-ن', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Fortresses / Shields', meaningUr: 'مضبوط قلعے / حفاظتی حصار' },
  'الامن': { lemma: 'الْأَمْنُ', root: 'أ-م-ن', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Peace / Security / Safety', meaningUr: 'امن و امان' },
  'انقاهم': { lemma: 'أَنْقَاهُمْ', root: 'ن-ق-ي', posAr: 'اسْمُ تَفْضِيلٍ + ضَمِيرٌ', posEn: 'Elative + Pronoun', posUr: 'اسمِ تفضیل + ضمیر', meaningEn: 'Purest of them', meaningUr: 'ان میں سب سے پاک دامن' },
  'جيبا': { lemma: 'جَيْباً', root: 'ج-ي-ب', posAr: 'تَمْيِيزٌ مَنْصُوبٌ', posEn: 'Noun of Specification (Tamyīz)', posUr: 'تمییز منصوب', meaningEn: 'In pocket/collar (idiom: free of corruption)', meaningUr: 'دامن و جیب (مالی دیانتداری میں)' },
  'حلما': { lemma: 'حِلْماً', root: 'ح-ل-م', posAr: 'تَمْيِيزٌ مَنْصُوبٌ', posEn: 'Noun of Specification (Tamyīz)', posUr: 'تمییز منصوب', meaningEn: 'In forbearance / self-control', meaningUr: 'بردباری اور حلم میں' },
  'الغضب': { lemma: 'الْغَضَبُ', root: 'غ-ض-ب', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Anger / Rage', meaningUr: 'غصہ' },
  'العذر': { lemma: 'الْعُذْرُ', root: 'ع-ذ-ر', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Reasonable excuse / Explanation', meaningUr: 'عذر / معقول وضاحت' },
  'الضعفاء': { lemma: 'الضُّعَفَاءُ', root: 'ض-ع-ف', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'The weak / Vulnerable', meaningUr: 'کمزور لوگ' },
  'الاقوياء': { lemma: 'الْأَقْوِيَاءُ', root: 'ق-و-ي', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'The strong / Powerful', meaningUr: 'طاقتور لوگ' },
  'الشبهات': { lemma: 'الشُّبُهَاتُ', root: 'ش-ب-ه', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Ambiguities / Doubtful points', meaningUr: 'شبہات / مشتبہ نکات' },
  'الحجج': { lemma: 'الْحُجَجُ', root: 'ح-ج-ج', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Proofs / Evidence / Arguments', meaningUr: 'دلائل و شواہد' },
  'الارزاق': { lemma: 'الْأَرْزَاقُ', root: 'ر-ز-ق', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Livelihoods / Salaries / Stipends', meaningUr: 'تنخواہیں / باوقار رزق' },
  'العيون': { lemma: 'الْعُيُونُ', root: 'ع-ي-ن', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Watchful eyes / Independent auditors / Inspectors', meaningUr: 'نگران / خفیہ آڈٹ کرنے والے' },
  'خيانة': { lemma: 'خِيَانَةٌ', root: 'خ-و-ن', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Treason / Embezzlement / Breach of trust', meaningUr: 'خیانت / غبن / بددیانتی' },
  'الامانة': { lemma: 'الْأَمَانَةُ', root: 'أ-م-ن', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Public trust / Integrity', meaningUr: 'امانت و دیانتداری' },
  'تفقد': { lemma: 'تَفَقَّدْ', root: 'ف-ق-د', posAr: 'فِعْلُ أَمْرٍ (Form V)', posEn: 'Form V Imperative', posUr: 'فعلِ امر باب تفعّل', meaningEn: 'Inspect diligently / Check personally', meaningUr: 'بغور خبر گیری اور جائزہ لو' },
  'الارض': { lemma: 'الْأَرْضُ', root: 'أ-ر-ض', posAr: 'اسْمٌ مُؤَنَّثٌ', posEn: 'Noun (f.sg.)', posUr: 'اسم مؤنث', meaningEn: 'The land / Soil / Territory', meaningUr: 'زمین / ملکی پیداواری رقبہ' },
  'الاحتكار': { lemma: 'الِاحْتِكَارُ', root: 'ح-ك-ر', posAr: 'مَصْدَرُ بَابِ الِافْتِعَالِ (Form VIII)', posEn: 'Form VIII Verbal Noun', posUr: 'مصدر باب افتعال', meaningEn: 'Hoarding / Monopolizing essential goods', meaningUr: 'ذخیرہ اندوزی' },
  'موازين': { lemma: 'مَوَازِينُ', root: 'و-ز-ن', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Scales / Standards of weight & measurement', meaningUr: 'ترازو / پیمانے' },
  'بيت': { lemma: 'بَيْتُ', root: 'ب-ي-ت', posAr: 'اسْمٌ (مُضَافٌ)', posEn: 'Noun (House)', posUr: 'اسم (گھر)', meaningEn: 'House (Bayt al-Mal = Public Treasury)', meaningUr: 'گھر (بیت المال = سرکاری خزانہ)' },
  'متعتع': { lemma: 'مُتَعْتِعٍ', root: 'ت-ع-ت-ع', posAr: 'اسْمُ فَاعِلٍ مَجْرُورٌ', posEn: 'Quadriliteral Active Participle', posUr: 'اسمِ فاعل مجرور', meaningEn: 'Stammering / Stuttering out of fear', meaningUr: 'خوف سے ہکلانے اور ہچکچانے والا' },
  'احتجاب': { lemma: 'احْتِجَابٌ', root: 'ح-ج-ب', posAr: 'مَصْدَرُ بَابِ الِافْتِعَالِ (Form VIII)', posEn: 'Form VIII Verbal Noun', posUr: 'مصدر باب افتعال', meaningEn: 'Seclusion / Hiding behind barriers', meaningUr: 'پردہ نشینی / عوام سے دوری' },
  'حاشية': { lemma: 'حَاشِيَةٌ', root: 'ح-ش-و', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Entourage / Retinue / Favorites', meaningUr: 'حاشیہ نشین / قریبی خوشامدی حلقہ' },
  'قطيعة': { lemma: 'قَطِيعَةً', root: 'ق-ط-ع', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Land grant / Special fief', meaningUr: 'جاگیر / خصوصی زمین کا ٹکڑا' },
  'حيفا': { lemma: 'حَيْفاً', root: 'ح-ي-ف', posAr: 'مَصْدَرٌ مَنْصُوبٌ', posEn: 'Verbal Noun (Accusative)', posUr: 'مصدر منصوب', meaningEn: 'Injustice / High-handed unfairness', meaningUr: 'ناانصافی / زیادتی' },
  'فاصحر': { lemma: 'فَأَصْحِرْ', root: 'ص-ح-ر', posAr: 'فَاءُ الْجَوَابِ + فِعْلُ أَمْرٍ (Form IV)', posEn: 'Result Particle + Form IV Imperative', posUr: 'فائے جزائیہ + فعلِ امر', meaningEn: 'Then come out into open daylight!', meaningUr: 'تو کھلے میدان کی طرح سامنے آ جاؤ!', nuanceEn: 'From ṣaḥrāʾ (wide open plain with no shadow or veil)—total transparency when public doubts arise.', nuanceUr: 'صحرا یعنی کھلا میدان جہاں کوئی آڑ نہ ہو—عوامی شک پر فوراً صاف وضاحت پیش کرنے کا حکم۔' },
  'صلحا': { lemma: 'صُلْحاً', root: 'ص-ل-ح', posAr: 'مَصْدَرٌ مَنْصُوبٌ', posEn: 'Verbal Noun (Accusative)', posUr: 'مصدر منصوب', meaningEn: 'Peace / Reconciliation', meaningUr: 'صلح اور امن' },
  'عقدة': { lemma: 'عُقْدَةً', root: 'ع-ق-د', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Treaty / Binding agreement / Knot', meaningUr: 'پختہ معاہدہ / گرہ' },
  'ذمة': { lemma: 'ذِمَّةً', root: 'ذ-م-م', posAr: 'اسْمٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Guarantee of protection / Moral honor', meaningUr: 'عہدِ حفاظت / ذمہ داری' },
  'الوفاء': { lemma: 'الْوَفَاءُ', root: 'و-ف-ي', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Faithful fulfillment', meaningUr: 'پورا کرنا / وفاداری' },
  'العهود': { lemma: 'الْعُهُودُ', root: 'ع-ه-د', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Pledges / Treaties / Contracts', meaningUr: 'عہد و پیمان / معاہدے' },
  'الدماء': { lemma: 'الدِّمَاءُ', root: 'د-م-و', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural', posUr: 'جمع مکسر', meaningEn: 'Bloodshed / Human lives', meaningUr: 'انسانی خون' },
  'سفك': { lemma: 'سَفْكٌ', root: 'س-ف-ك', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Shedding / Spilling', meaningUr: 'بہانا' },
  'العجلة': { lemma: 'الْعَجَلَةُ', root: 'ع-ج-ل', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Premature haste', meaningUr: 'قبل از وقت جلد بازی' },
  'التساقط': { lemma: 'التَّسَاقُطُ', root: 'س-ق-ط', posAr: 'مَصْدَرُ بَابِ التَّفَاعُلِ (Form VI)', posEn: 'Form VI Verbal Noun', posUr: 'مصدر باب تفاعل', meaningEn: 'Slackness / Falling behind', meaningUr: 'سستی اور ٹال مٹول' },
  'اللجاجة': { lemma: 'اللَّجَاجَةُ', root: 'ل-ج-ج', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Stubborn persistence (in error)', meaningUr: 'غلط بات پر ہٹ دھرمی' },
  'الوهن': { lemma: 'الْوَهْنُ', root: 'و-ه-ن', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Weakness / Hesitation (after truth is clear)', meaningUr: 'کمزوری اور سستی' },
  'الاستئثار': { lemma: 'الِاسْتِئْثَارُ', root: 'أ-ث-ر', posAr: 'مَصْدَرُ بَابِ الِاسْتِفْعَالِ (Form X)', posEn: 'Form X Verbal Noun', posUr: 'مصدر باب استفعال', meaningEn: 'Monopolizing / Selfish appropriation', meaningUr: 'ذاتی قبضہ اور ترجیح لینا' },
  'اسوة': { lemma: 'أُسْوَةٌ', root: 'أ-س-و', posAr: 'اسْمٌ (خَبَرٌ مَرْفُوعٌ)', posEn: 'Noun (Equal model/share)', posUr: 'اسم مرفوع', meaningEn: 'Equal sharing / Common footing', meaningUr: 'مشترکہ مساوی حصہ' },
  'المعاد': { lemma: 'الْمَعَادُ', root: 'ع-و-د', posAr: 'اسْمُ مَكَانٍ / زَمَانٍ (مَفْعَلٌ)', posEn: 'Noun of Return', posUr: 'اسمِ ظرف', meaningEn: 'The Final Return (to God)', meaningUr: 'آخرت / رب کی طرف واپسی' },
  'الشهادة': { lemma: 'الشَّهَادَةُ', root: 'ش-ه-د', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Martyrdom / Witnessing truth', meaningUr: 'شہادت' },
  'السعادة': { lemma: 'السَّعَادَةُ', root: 'س-ع-د', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Felicity / Eternal blessing', meaningUr: 'سعادت اور فلاح' },
  'رسول': { lemma: 'رَسُولٌ', root: 'ر-س-ل', posAr: 'اسْمٌ (فَعُولٌ)', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Messenger (Prophet Muhammad ﷺ)', meaningUr: 'رسول ﷺ' },
  'ايثار': { lemma: 'إِيثَارٌ', root: 'أ-ث-ر', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Preferring / Giving precedence to', meaningUr: 'ترجیح دینا / مقدم رکھنا' },
  'السوء': { lemma: 'السُّوءُ', root: 'س-و-ء', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Evil / Harm', meaningUr: 'برائی / شر' },
  'سوء': { lemma: 'سُوءُ', root: 'س-و-ء', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Badness / Ill', meaningUr: 'خرابی / برائی' },
  'رحم': { lemma: 'رَحِمَ', root: 'ر-ح-م', posAr: 'فِعْلٌ مَاضٍ (Form I)', posEn: 'Perfect Verb (3rd m.sg.)', posUr: 'فعلِ ماضی', meaningEn: 'Showed mercy', meaningUr: 'رحم فرمایا' },
  'ولاك': { lemma: 'وَلَّاكَ', root: 'و-ل-ي', posAr: 'فِعْلٌ مَاضٍ (Form II) + ضَمِيرٌ', posEn: 'Form II Perfect Verb + You', posUr: 'فعل ماضی باب تفعیل + ضمیر', meaningEn: 'Appointed / Entrusted you', meaningUr: 'تمہیں مقرر فرمایا' },
  'وليت': { lemma: 'وَلِيتَ / وَلَّيْتَ', root: 'و-ل-ي', posAr: 'فِعْلٌ مَاضٍ + تَاءُ الْفَاعِلِ', posEn: 'Perfect Verb (2nd m.sg.)', posUr: 'فعل ماضی مخاطب', meaningEn: 'You took charge of / were entrusted with', meaningUr: 'تم نے ذمہ داری سنبھالی' },
  'خيرا': { lemma: 'خَيْراً', root: 'خ-ي-ر', posAr: 'اسْمٌ / مَصْدَرٌ مَنْصُوبٌ', posEn: 'Noun/Adjective (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Good / Better / Best', meaningUr: 'بھلائی / بہتر' },
  'خير': { lemma: 'خَيْرٌ', root: 'خ-ي-ر', posAr: 'اسْمُ تَفْضِيلٍ / مَصْدَرٌ', posEn: 'Elative Noun', posUr: 'اسم تفضیل', meaningEn: 'Best / Better / Good', meaningUr: 'بہترین / خیر' },
  'شر': { lemma: 'شَرٌّ', root: 'ش-ر-ر', posAr: 'اسْمُ تَفْضِيلٍ / مَصْدَرٌ', posEn: 'Elative Noun', posUr: 'اسم تفضیل', meaningEn: 'Worst / Evil', meaningUr: 'بدترین / شر' },
  'الفقر': { lemma: 'الْفَقْرُ', root: 'ف-ق-ر', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Poverty / Destitution', meaningUr: 'افلاس / غربت' },
  'الفضل': { lemma: 'الْفَضْلُ', root: 'ف-ض-ل', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun', posUr: 'اسم / مصدر', meaningEn: 'Generosity / Excellence / Bounty', meaningUr: 'فضل و سخاوت / برتری' },
  'الجور': { lemma: 'الْجَوْرُ', root: 'ج-و-ر', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Oppression / Unjust excess', meaningUr: 'ظلم و ناانصافی' },
  'الاحسان': { lemma: 'الْإِحْسَانُ', root: 'ح-س-ن', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Doing excellence / Beneficence', meaningUr: 'احسان / بھلائی' },
  'الاساءة': { lemma: 'الْإِسَاءَةُ', root: 'س-و-ء', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Wrongdoing / Harming', meaningUr: 'برائی / بدسلوکی' },
  'الاخرة': { lemma: 'الْآخِرَةُ', root: 'أ-خ-ر', posAr: 'اسْمُ فَاعِلٍ مُؤَنَّثٌ', posEn: 'Noun (The Hereafter)', posUr: 'اسم (آخرت)', meaningEn: 'The Next World / Hereafter', meaningUr: 'آخرت' },
  'الدنيا': { lemma: 'الدُّنْيَا', root: 'د-ن-و', posAr: 'اسْمُ تَفْضِيلٍ مُؤَنَّثٌ', posEn: 'Feminine Elative Noun', posUr: 'اسم مؤنث', meaningEn: 'This worldly life', meaningUr: 'دنیا' },
  'اصلح': { lemma: 'أَصْلَحَ / أَصْلِحْ', root: 'ص-ل-ح', posAr: 'فِعْلٌ مِنْ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verb (reformed / improved)', posUr: 'فعل باب افعال', meaningEn: 'Reformed / Made sound / Set right', meaningUr: 'اصلاح کی / درست کیا' },
  'يصلح': { lemma: 'يَصْلُحُ / يُصْلِحُ', root: 'ص-ل-ح', posAr: 'فِعْلٌ مُضَارِعٌ', posEn: 'Imperfect Verb', posUr: 'فعل مضارع', meaningEn: 'Prospers / Becomes sound / Reforms', meaningUr: 'درست ہوتا ہے / سنورتا ہے' },
  'الحكم': { lemma: 'الْحُكْمُ', root: 'ح-ك-م', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Judgement / Governance / Ruling', meaningUr: 'فیصلہ / عدالت / حکم' },
  'اختبارا': { lemma: 'اخْتِبَاراً', root: 'خ-ب-ر', posAr: 'مَصْدَرٌ مَنْصُوبٌ (حَالٌ / مَفْعُولٌ لِأَجْلِهِ)', posEn: 'Form VIII Masdar (Adverbial Accusative)', posUr: 'مصدر منصوب (حال)', meaningEn: 'By testing / After merit probation', meaningUr: 'آزمائش اور امتحان کے بعد' },
  'محاباة': { lemma: 'مُحَابَاةً', root: 'ح-ب-و', posAr: 'مَصْدَرُ بَابِ الْمُفَاعَلَةِ (Form III)', posEn: 'Form III Verbal Noun (Accusative)', posUr: 'مصدر باب مفاعلہ', meaningEn: 'Partiality / Nepotistic favoring', meaningUr: 'طرفداری اور اقربا پروری' },
  'اثرة': { lemma: 'أَثَرَةً', root: 'أ-ث-ر', posAr: 'اسْمٌ / مَصْدَرٌ مَنْصُوبٌ', posEn: 'Noun (Accusative)', posUr: 'اسم منصوب', meaningEn: 'Selfish preference / Favoritism', meaningUr: 'ناجائز ترجیح' },
  'الناس-alt': { lemma: 'النَّاسُ', root: 'أ-ن-س', posAr: 'اسْمُ جَمْعٍ', posEn: 'Noun', posUr: 'اسم جمع', meaningEn: 'People', meaningUr: 'لوگ' },
  'وجهتك': { lemma: 'وَجَّهْتُكَ', root: 'و-ج-ه', posAr: 'فِعْلٌ مَاضٍ (Form II) + ضَمِيرٌ', posEn: 'Form II Perfect Verb + You', posUr: 'فعل ماضی + ضمیر', meaningEn: 'I have dispatched / directed you', meaningUr: 'میں نے تمہیں روانہ کیا ہے' },
  'احد': { lemma: 'أَحَدٌ', root: 'و-ح-د / أ-ح-د', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Anyone / One', meaningUr: 'کوئی ایک' },
  'شئ': { lemma: 'شَيْءٌ', root: 'ش-ي-أ', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Thing / Anything', meaningUr: 'کوئی چیز / بات' },
  'شيء': { lemma: 'شَيْءٌ', root: 'ش-ي-أ', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Thing / Anything', meaningUr: 'کوئی چیز / بات' },
  'حاجات': { lemma: 'حَاجَاتٌ', root: 'ح-و-ج', posAr: 'جَمْعُ مُؤَنَّثٍ سَالِمٌ', posEn: 'Sound Feminine Plural', posUr: 'جمع مؤنث سالم', meaningEn: 'Needs / Petitions / Grievances', meaningUr: 'حاجات / عوامی ضرورتیں' },
  'حاجة': { lemma: 'حَاجَةٌ', root: 'ح-و-ج', posAr: 'اسْمٌ مُفْرَدٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Need / Pressing affair', meaningUr: 'ضرورت / کام' },
  'اضعفهم': { lemma: 'أَضْعَفُهُمْ', root: 'ض-ع-ف', posAr: 'اسْمُ تَفْضِيلٍ + ضَمِيرٌ', posEn: 'Elative + Pronoun', posUr: 'اسمِ تفضیل + ضمیر', meaningEn: 'The weakest among them', meaningUr: 'ان میں سب سے کمزور' },
  'صلاة': { lemma: 'صَلَاةٌ', root: 'ص-ل-و', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Prayer / Worship', meaningUr: 'نماز' },
  'الزكاة': { lemma: 'الزَّكَاةُ', root: 'ز-ك-و', posAr: 'اسْمٌ', posEn: 'Noun', posUr: 'اسم', meaningEn: 'Purifying charity / Zakat', meaningUr: 'زکوٰۃ' },
  'تمنع': { lemma: 'تَمْنَعُ / تُمْنَعُ', root: 'م-ن-ع', posAr: 'فِعْلٌ مُضَارِعٌ', posEn: 'Imperfect Verb', posUr: 'فعل مضارع', meaningEn: 'Prevents / Withholds / Refuses', meaningUr: 'روکتی ہے / منع کرتی ہے' },
  'امنع': { lemma: 'امْنَعْ', root: 'م-ن-ع', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb', posUr: 'فعلِ امر', meaningEn: 'Prohibit! / Ban!', meaningUr: 'سختی سے روک دو / پابندی لگاؤ' },
  'ضع': { lemma: 'ضَعْ', root: 'و-ض-ع', posAr: 'فِعْلُ أَمْرٍ مِثَالٌ وَاوِيٌّ', posEn: 'Imperative Verb (Assimilated root)', posUr: 'فعلِ امر (مثال واوی)', meaningEn: 'Place! / Put in its rightful place', meaningUr: 'رکھو / مقرر کرو' },
  'اوقع': { lemma: 'أَوْقِعْ', root: 'و-ق-ع', posAr: 'فِعْلُ أَمْرٍ (Form IV)', posEn: 'Form IV Imperative', posUr: 'فعلِ امر باب افعال', meaningEn: 'Execute at its exact moment!', meaningUr: 'صحیح موقع پر انجام دو' },
  'املك': { lemma: 'امْلِكْ', root: 'م-ل-ك', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb', posUr: 'فعلِ امر', meaningEn: 'Master! / Restrain / Own', meaningUr: 'قابو رکھو / مالک بنو' },
  'امض': { lemma: 'أَمْضِ', root: 'م-ض-ي', posAr: 'فِعْلُ أَمْرٍ نَاقِصٌ (مَبْنِيٌّ عَلَى حَذْفِ حَرْفِ الْعِلَّةِ)', posEn: 'Form IV Defective Imperative (dropped weak final letter)', posUr: 'فعلِ امر ناقص (حذفِ حرفِ علت)', meaningEn: 'Execute / Dispatch completely!', meaningUr: 'نافیذ کرو / مکمل کر دو' },
  'اردد': { lemma: 'ارْدُدْ', root: 'ر-د-د', posAr: 'فِعْلُ أَمْرٍ مُضَعَّفٌ', posEn: 'Geminate Imperative Verb', posUr: 'فعلِ امر مضاعف', meaningEn: 'Refer back / Return!', meaningUr: 'لوٹا دو / رجوع کرو' },
  'انظر': { lemma: 'انْظُرْ', root: 'ن-ظ-ر', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb', posUr: 'فعلِ امر', meaningEn: 'Look closely / Examine / Contemplate!', meaningUr: 'غور سے دیکھو / جائزہ لو' },
  'اختر': { lemma: 'اخْتَرْ', root: 'خ-ي-ر', posAr: 'فِعْلُ أَمْرٍ (Form VIII)', posEn: 'Form VIII Imperative', posUr: 'فعلِ امر باب افتعال', meaningEn: 'Select / Choose carefully!', meaningUr: 'منتخب کرو' },
  'اسبغ': { lemma: 'أَسْبِغْ', root: 'س-ب-غ', posAr: 'فِعْلُ أَمْرٍ (Form IV)', posEn: 'Form IV Imperative', posUr: 'فعلِ امر باب افعال', meaningEn: 'Make abundant / Provide amply!', meaningUr: 'خوب فراوانی سے عطا کرو' },
  'استوص': { lemma: 'اسْتَوْصِ', root: 'و-ص-ي', posAr: 'فِعْلُ أَمْرٍ (Form X, dropped weak final letter)', posEn: 'Form X Defective Imperative', posUr: 'فعلِ امر باب استفعال', meaningEn: 'Accept counsel & take special care of!', meaningUr: 'خاص خیرخواہی و نگہداشت کی وصیت قبول کرو' },

  // High-frequency attached prepositional/emphatic pronouns & contracted particles
  'فان': { lemma: 'فَإِنَّ / فَإِنْ', root: '— (حَرْفٌ)', posAr: 'فَاءٌ + إِنَّ / إِنْ', posEn: 'Conjunction + "Indeed" (fa-inna) or "If" (fa-in)', posUr: 'فاء + اِنّ (تو بے شک) / اِن (تو اگر)', meaningEn: 'For indeed / Then if', meaningUr: 'کیونکہ بے شک / پس اگر' },
  'وان': { lemma: 'وَإِنَّ / وَإِنْ / وَأَنْ', root: '— (حَرْفٌ)', posAr: 'وَاوٌ + إِنَّ / إِنْ / أَنْ', posEn: 'And indeed / Even if / And that', posUr: 'واو + اِنّ / اِن / اَن', meaningEn: 'And indeed / Even if / And to', meaningUr: 'اور بے شک / اور اگر / اور یہ کہ' },
  'اني': { lemma: 'إِنِّي', root: '—', posAr: 'إِنَّ + يَاءُ الْمُتَكَلِّمِ', posEn: 'Emphatic Particle + 1st Person Pronoun', posUr: 'حرفِ مشبہ بالفعل + ضمیر متکلم', meaningEn: 'Indeed I / Verily I', meaningUr: 'بے شک میں' },
  'انك': { lemma: 'إِنَّكَ / أَنَّكَ', root: '—', posAr: 'إِنَّ / أَنَّ + كَافُ الْخِطَابِ', posEn: 'Emphatic Particle + You (sg.)', posUr: 'حرفِ تاکید + ضمیر مخاطب', meaningEn: 'Indeed you / That you', meaningUr: 'بے شک تم / کہ تم' },
  'انه': { lemma: 'إِنَّهُ / أَنَّهُ', root: '—', posAr: 'إِنَّ / أَنَّ + هَاءُ الْغَائِبِ', posEn: 'Emphatic Particle + He/It', posUr: 'حرفِ تاکید + ضمیر غائب', meaningEn: 'Indeed he/it / That he/it', meaningUr: 'بے شک وہ / کہ وہ' },
  'انها': { lemma: 'إِنَّهَا / أَنَّهَا', root: '—', posAr: 'إِنَّ / أَنَّ + هَا', posEn: 'Emphatic Particle + She/It/They', posUr: 'حرفِ تاکید + ضمیر مؤنث', meaningEn: 'Indeed she/they', meaningUr: 'بے شک وہ' },
  'انهم': { lemma: 'إِنَّهُمْ / أَنَّهُمْ', root: '—', posAr: 'إِنَّ / أَنَّ + هُمْ', posEn: 'Emphatic Particle + They (m.)', posUr: 'حرفِ تاکید + ضمیر جمع', meaningEn: 'Indeed they / That they', meaningUr: 'بے شک وہ لوگ' },
  'به': { lemma: 'بِهِ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "bi" + Him/It', posUr: 'باء جارہ + ضمیر غائب', meaningEn: 'With it / By him / Through it', meaningUr: 'اس کے ساتھ / اس کے ذریعے' },
  'بها': { lemma: 'بِهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "bi" + Her/It/Them', posUr: 'باء جارہ + ضمیر مؤنث', meaningEn: 'With her / Through it / By them', meaningUr: 'اس کے ذریعے / ان سے' },
  'بهم': { lemma: 'بِهِمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "bi" + Them', posUr: 'باء جارہ + ضمیر جمع', meaningEn: 'With them / By them', meaningUr: 'ان کے ساتھ / ان کے ذریعے' },
  'بك': { lemma: 'بِكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "bi" + You', posUr: 'باء جارہ + ضمیر مخاطب', meaningEn: 'With you / By you / Against you', meaningUr: 'تمہارے ساتھ / تم پر' },
  'له': { lemma: 'لَهُ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "li" + Him/It', posUr: 'لام جارہ + ضمیر غائب', meaningEn: 'For him / To him / Belonging to it', meaningUr: 'اس کے لیے / اسے' },
  'لها': { lemma: 'لَهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "li" + Her/It/Them', posUr: 'لام جارہ + ضمیر مؤنث', meaningEn: 'For her / For it / Belonging to them', meaningUr: 'اس کے لیے' },
  'لهم': { lemma: 'لَهُمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "li" + Them', posUr: 'لام جارہ + ضمیر جمع', meaningEn: 'For them / To them', meaningUr: 'ان کے لیے / انہیں' },
  'لك': { lemma: 'لَكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Preposition "li" + You', posUr: 'لام جارہ + ضمیر مخاطب', meaningEn: 'For you / To you / Yours', meaningUr: 'تمہارے لیے / تمہیں' },
  'فيه': { lemma: 'فِيهِ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'In it / In him / Concerning it', posUr: 'حرفِ جار (فی) + ضمیر غائب', meaningEn: 'In it / Within it', meaningUr: 'اس میں' },
  'فيها': { lemma: 'فِيهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'In her / In it / In them', posUr: 'حرفِ جار (فی) + ضمیر مؤنث', meaningEn: 'In it / Within them', meaningUr: 'اس میں / ان میں' },
  'فيهم': { lemma: 'فِيهِمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Among them / In them', posUr: 'حرفِ جار (فی) + ضمیر جمع', meaningEn: 'Among them / Regarding them', meaningUr: 'ان میں / ان کے درمیان' },
  'منه': { lemma: 'مِنْهُ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From him / From it / Than it', posUr: 'من جارہ + ضمیر غائب', meaningEn: 'From him / Of it', meaningUr: 'اس سے / اس میں سے' },
  'منها': { lemma: 'مِنْهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From her / Of them', posUr: 'من جارہ + ضمیر مؤنث', meaningEn: 'From it / Out of them', meaningUr: 'اس سے / ان میں سے' },
  'منهم': { lemma: 'مِنْهُمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From them / Among them', posUr: 'من جارہ + ضمیر جمع', meaningEn: 'Among them / Of them', meaningUr: 'ان میں سے / ان سے' },
  'منك': { lemma: 'مِنْكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From you / Than you', posUr: 'من جارہ + ضمیر مخاطب', meaningEn: 'From you / By you', meaningUr: 'تم سے / تمہاری طرف سے' },
  'عليه': { lemma: 'عَلَيْهِ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Upon him / Against it', posUr: 'علیٰ جارہ + ضمیر غائب', meaningEn: 'Upon him / Obligatory on him / Against him', meaningUr: 'اس پر / اس کے ذمے' },
  'عليها': { lemma: 'عَلَيْهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Upon it / Over them', posUr: 'علیٰ جارہ + ضمیر مؤنث', meaningEn: 'Upon it / Over it', meaningUr: 'اس پر' },
  'عليهم': { lemma: 'عَلَيْهِمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Upon them / Over them', posUr: 'علیٰ جارہ + ضمیر جمع', meaningEn: 'Upon them / Against them', meaningUr: 'ان پر / ان کے ذمے' },
  'عليك': { lemma: 'عَلَيْكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'Upon you / Obligatory on you', posUr: 'علیٰ جارہ + ضمیر مخاطب', meaningEn: 'Upon you / Incumbent on you', meaningUr: 'تم پر / تمہارے ذمے' },
  'اليه': { lemma: 'إِلَيْهِ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'To him / Toward it', posUr: 'الیٰ جارہ + ضمیر غائب', meaningEn: 'To him / Toward him', meaningUr: 'اس کی طرف' },
  'اليها': { lemma: 'إِلَيْهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'To it / Toward her/them', posUr: 'الیٰ جارہ + ضمیر مؤنث', meaningEn: 'Toward it / To them', meaningUr: 'اس کی طرف' },
  'اليهم': { lemma: 'إِلَيْهِمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'To them / Toward them', posUr: 'الیٰ جارہ + ضمیر جمع', meaningEn: 'To them / Toward them', meaningUr: 'ان کی طرف' },
  'اليك': { lemma: 'إِلَيْكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'To you / Unto you', posUr: 'الیٰ جارہ + ضمیر مخاطب', meaningEn: 'To you / Toward you', meaningUr: 'تمہاری طرف' },
  'عنه': { lemma: 'عَنْهُ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From him / About it', posUr: 'عن جارہ + ضمیر غائب', meaningEn: 'About him / Away from it', meaningUr: 'اس سے / اس کے بارے میں' },
  'عنها': { lemma: 'عَنْهَا', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From it / About it', posUr: 'عن جارہ + ضمیر مؤنث', meaningEn: 'Away from it / About it', meaningUr: 'اس سے' },
  'عنهم': { lemma: 'عَنْهُمْ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From them / Away from them', posUr: 'عن جارہ + ضمیر جمع', meaningEn: 'Away from them / On their behalf', meaningUr: 'ان سے / ان کی جانب سے' },
  'عنك': { lemma: 'عَنْكَ', root: '—', posAr: 'جَارٌّ وَمَجْرُورٌ', posEn: 'From you / Away from you', posUr: 'عن جارہ + ضمیر مخاطب', meaningEn: 'From you / Away from you', meaningUr: 'تم سے' },
  'بما': { lemma: 'بِمَا', root: '—', posAr: 'بَاءُ الْجَرِّ + مَا الْمَوْصُولَةُ / الْمَصْدَرِيَّةُ', posEn: 'With what / Because of what', posUr: 'باء جارہ + ما موصولہ', meaningEn: 'With what / Inasmuch as / By that which', meaningUr: 'اس کے سبب جو / جس چیز کے ساتھ' },
  'فيما': { lemma: 'فِيمَا', root: '—', posAr: 'فِي + مَا الْمَوْصُولَةُ', posEn: 'In what / Concerning what', posUr: 'فی + ما موصولہ', meaningEn: 'Regarding that which / Wherein', meaningUr: 'اس معاملے میں جو' },
  'مما': { lemma: 'مِمَّا', root: '—', posAr: 'مِنْ + مَا الْمَوْصُولَةُ', posEn: 'From that which / Because of what', posUr: 'من + ما موصولہ', meaningEn: 'From that which / Out of what', meaningUr: 'اس میں سے جو / جس کی وجہ سے' },
  'عما': { lemma: 'عَمَّا', root: '—', posAr: 'عَنْ + مَا الْمَوْصُولَةُ', posEn: 'About what / Away from what', posUr: 'عن + ما موصولہ', meaningEn: 'From what / Concerning that which', meaningUr: 'اس بات سے جو' },
  'لما': { lemma: 'لِمَا / لَمَّا', root: '—', posAr: 'لِـ + مَا (لِأَجْلِ مَا) أَوْ حَرْفُ وُجُودٍ', posEn: 'For what / Because of what (limā) · When (lammā)', posUr: 'جس چیز کے لیے (لِما) · جب (لَمّا)', meaningEn: 'For that which / When', meaningUr: 'جس وجہ سے / جب' },
  'ممن': { lemma: 'مِمَّنْ', root: '—', posAr: 'مِنْ + مَنْ الْمَوْصُولَةُ', posEn: 'From whoever / Among those who', posUr: 'من + مَن موصولہ', meaningEn: 'Of those who / From one who', meaningUr: 'ان لوگوں میں سے جو' },
  'لمن': { lemma: 'لِمَنْ', root: '—', posAr: 'لِـ + مَنْ الْمَوْصُولَةُ', posEn: 'For whoever / To him who', posUr: 'لام جارہ + مَن موصولہ', meaningEn: 'For the one who / To whoever', meaningUr: 'اس کے لیے جو' },
  'لكل': { lemma: 'لِكُلِّ', root: 'ك-ل-ل', posAr: 'جَارٌّ وَمَجْرُورٌ مُضَافٌ', posEn: 'For every / To each', posUr: 'لام جارہ + کُل', meaningEn: 'For every / To each', meaningUr: 'ہر ایک کے لیے' },
  'انت': { lemma: 'أَنْتَ', root: '— (ضَمِيرٌ)', posAr: 'ضَمِيرُ رَفْعٍ مُنْفَصِلٌ', posEn: 'Independent Pronoun (You, m.sg.)', posUr: 'ضمیرِ مرفوع منفصل', meaningEn: 'You (singular)', meaningUr: 'تم / آپ' },
  'اذا': { lemma: 'إِذَا', root: '—', posAr: 'ظَرْفٌ لِمَا يُسْتَقْبَلُ مِنَ الزَّمَانِ / شَرْطِيَّةٌ', posEn: 'Temporal / Conditional Particle (When / Whenever)', posUr: 'ظرفِ زمان و شرط (جب)', meaningEn: 'When / Whenever / Once', meaningUr: 'جب / جب کبھی' },
  'حيث': { lemma: 'حَيْثُ', root: '—', posAr: 'ظَرْفُ مَكَانٍ مَبْنِيٌّ عَلَى الضَّمِّ', posEn: 'Locative Adverb (Where / Wherever)', posUr: 'ظرفِ مکان مبنی', meaningEn: 'Where / Wherever / Insofar as', meaningUr: 'جہاں / جس جگہ' },
  'حين': { lemma: 'حِينَ', root: 'ح-ي-ن', posAr: 'ظَرْفُ زَمَانٍ مَنْصُوبٌ', posEn: 'Temporal Noun/Adverb (Time / When)', posUr: 'ظرفِ زمان', meaningEn: 'At the time of / When', meaningUr: 'جس وقت / زمانہ' },

  // High-frequency governance & moral terms from Letter 53
  'حسن': { lemma: 'حُسْنٌ / حَسَنٌ', root: 'ح-س-ن', posAr: 'مَصْدَرٌ / صِفَةٌ مُشَبَّهَةٌ', posEn: 'Noun ("goodness/excellence") or Adjective ("good/fair")', posUr: 'مصدر (اچھائی) یا صفت (عمدہ)', meaningEn: 'Goodness / Soundness / Fair opinion (ḥusn al-ẓann)', meaningUr: 'اچھائی / حسنِ ظن / عمدگی' },
  'الظن': { lemma: 'الظَّنُّ', root: 'ظ-ن-ن', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Noun (Expectation / Trust / Presumption)', posUr: 'مصدر / اسم (گمان / اعتماد)', meaningEn: 'Trust / Good faith / Suspicion', meaningUr: 'گمان / حسنِ ظن (اعتماد)' },
  'ذوي': { lemma: 'ذَوِي', root: 'ذ-و-ي', posAr: 'مُلْحَقٌ بِجَمْعِ الْمُذَكَّرِ السَّالِمِ (مَجْرُورٌ/مَنْصُوبٌ)', posEn: 'Possessors of / Those having (plural of dhū)', posUr: 'ملحق بجمع مذکر سالم (صاحبانِ)', meaningEn: 'Those endowed with / People in need of (e.g., ذوي الحاجات)', meaningUr: 'اہلِ / صاحبانِ (مثلاً ضرورت مند افراد)' },
  'سلام': { lemma: 'سَلَامٌ', root: 'س-ل-م', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun (Peace)', posUr: 'اسم / مصدر (سلامتی)', meaningEn: 'Peace / Safety / Greeting', meaningUr: 'سلامتی / امن' },
  'خاصة': { lemma: 'خَاصَّةً / خَاصَّةٌ', root: 'خ-ص-ص', posAr: 'اسْمٌ / نَائِبٌ عَنِ الْمَفْعُولِ الْمُطْلَقِ', posEn: 'Inner elite / Specifically', posUr: 'خواص / خاص طور پر', meaningEn: 'Close circle / Specifically', meaningUr: 'قریبی خواص / خاص طور پر' },
  'اجعل': { lemma: 'اجْعَلْ', root: 'ج-ع-ل', posAr: 'فِعْلُ أَمْرٍ (Form I)', posEn: 'Imperative Verb (Appoint / Make / Allocate)', posUr: 'فعلِ امر', meaningEn: 'Make! / Appoint! / Dedicate!', meaningUr: 'بناؤ / مقرر کرو / مخصوص کرو' },
  'اقامة': { lemma: 'إِقَامَةٌ', root: 'ق-و-م', posAr: 'مَصْدَرُ بَابِ الْإِفْعَالِ (Form IV)', posEn: 'Form IV Verbal Noun', posUr: 'مصدر باب افعال', meaningEn: 'Establishing / Maintaining uprightness', meaningUr: 'قائم کرنا / نافذ کرنا' },
  'مؤونة': { lemma: 'مَؤُونَةٌ', root: 'م-أ-ن', posAr: 'اسْمٌ مُؤَنَّثٌ', posEn: 'Noun (Maintenance / Burden / Expense)', posUr: 'اسم (بار / خرچ)', meaningEn: 'Financial burden / Provision / Support expense', meaningUr: 'معاشی بوجھ / اخراجات / کفالت' },
  'اقل': { lemma: 'أَقَلُّ', root: 'ق-ل-ل', posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ)', posEn: 'Elative Adjective (Less / Fewer / Minimal)', posUr: 'اسمِ تفضیل', meaningEn: 'Least / Minimal / Fewer', meaningUr: 'سب سے کم' },
  'قلة': { lemma: 'قِلَّةٌ', root: 'ق-ل-ل', posAr: 'مَصْدَرٌ', posEn: 'Verbal Noun', posUr: 'مصدر', meaningEn: 'Scarcity / Fewness / Lightness (e.g., lightness of burden)', meaningUr: 'کمی / ہلکا پن (کم بوجھ)' },
  'قدر': { lemma: 'قَدْرٌ / قَدَرٌ', root: 'ق-د-ر', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Measure / Rank / Value / Capacity', posUr: 'قدر / اندازہ / حیثیت', meaningEn: 'True worth / Proper measure / Extent', meaningUr: 'صحیح اندازہ / قدر و منزلت' },
  'افضل': { lemma: 'أَفْضَلُ', root: 'ف-ض-ل', posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ)', posEn: 'Elative Adjective (Most excellent / Best)', posUr: 'اسمِ تفضیل', meaningEn: 'Most meritorious / Superior / Best', meaningUr: 'سب سے افضل / بہتر' },
  'امريء': { lemma: 'امْرِئٍ', root: 'م-ر-أ', posAr: 'اسْمٌ مَجْرُورٌ', posEn: 'Noun (A person / Individual)', posUr: 'اسمِ مجرور', meaningEn: 'An individual / Person', meaningUr: 'کوئی شخص / فرد' },
  'امرئ': { lemma: 'امْرِئٍ', root: 'م-ر-أ', posAr: 'اسْمٌ مَجْرُورٌ', posEn: 'Noun (A person / Individual)', posUr: 'اسمِ مجرور', meaningEn: 'An individual / Person', meaningUr: 'کوئی شخص / فرد' },
  'ضيق': { lemma: 'ضِيقٌ', root: 'ض-ي-ق', posAr: 'مَصْدَرٌ / اسْمٌ', posEn: 'Verbal Noun (Distress / Straitness / Narrowness)', posUr: 'مصدر (تنگی / سختی)', meaningEn: 'Hardship / Narrowness / Distress', meaningUr: 'تنگی / سختی' },
  'احب': { lemma: 'أَحَبُّ', root: 'ح-ب-ب', posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ)', posEn: 'Elative Adjective (Dearest / Most preferred)', posUr: 'اسمِ تفضیل', meaningEn: 'Dearest / Most beloved / Most preferred', meaningUr: 'سب سے زیادہ محبوب / پسندیدہ' },
  'ايدي': { lemma: 'أَيْدِي', root: 'ي-د-ي', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun (Hands / Authority)', posUr: 'جمع مکسر (ہاتھ)', meaningEn: 'Hands / Custody / Reach', meaningUr: 'ہاتھ / قبضہ و دسترس' },
  'غني': { lemma: 'غَنِيٌّ / غِنًى', root: 'غ-ن-ي', posAr: 'صِفَةٌ مُشَبَّهَةٌ / مَصْدَرٌ', posEn: 'Self-sufficient / Wealth / Having enough', posUr: 'بے نیاز / آسودگی', meaningEn: 'Self-sufficiency / Rich / Indifferent (not tempted)', meaningUr: 'بے نیازی / خوشحالی' },
  'عقوبة': { lemma: 'عُقُوبَةٌ', root: 'ع-ق-ب', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Noun (Punishment / Penalty)', posUr: 'اسم (سزا)', meaningEn: 'Punishment / Legal penalty', meaningUr: 'سزا / تادیب' },
  'ادعي': { lemma: 'أَدْعَىٰ', root: 'د-ع-و', posAr: 'اسْمُ تَفْضِيلٍ (مَقْصُورٌ)', posEn: 'Elative Adjective (Most conducive / Most likely to invite)', posUr: 'اسمِ تفضیل', meaningEn: 'Most conducive to / Greatest driver of', meaningUr: 'سب سے زیادہ بلانے والا / سبب بننے والا' },
  'نعمة': { lemma: 'نِعْمَةٌ', root: 'ن-ع-م', posAr: 'اسْمٌ مُؤَنَّثٌ', posEn: 'Noun (Blessing / Favor / Grace)', posUr: 'اسم (نعمت)', meaningEn: 'Blessing / Favor / Grace', meaningUr: 'نعمت / احسان' },
  'منع': { lemma: 'مَنْعٌ / مَنَعَ', root: 'م-ن-ع', posAr: 'مَصْدَرٌ / فِعْلٌ مَاضٍ', posEn: 'Withholding / Denial / Prevented', posUr: 'روکنا / محروم رکھنا', meaningEn: 'Withholding / Obstruction / Refused', meaningUr: 'روک دینا / محرومی' },
  'جماع': { lemma: 'جِمَاعُ', root: 'ج-م-ع', posAr: 'اسْمٌ (مُضَافٌ)', posEn: 'Noun (Sum total / Comprehensive essence)', posUr: 'اسم (مجموعہ / نچوڑ)', meaningEn: 'Comprehensive essence / Collective pillar', meaningUr: 'مجموعہ / اصل نچوڑ' },
  'امة': { lemma: 'أُمَّةٌ', root: 'أ-م-م', posAr: 'اسْمٌ مُفْرَدٌ', posEn: 'Noun (Community / Nation / Era)', posUr: 'اسم (امت / قوم)', meaningEn: 'Community / Nation / People', meaningUr: 'امت / قوم / معاشرہ' },
  'احق': { lemma: 'أَحَقُّ', root: 'ح-ق-ق', posAr: 'اسْمُ تَفْضِيلٍ (أَفْعَلُ)', posEn: 'Elative Adjective (Most deserving / Worthiest)', posUr: 'اسمِ تفضیل', meaningEn: 'Most deserving / Most entitled / Worthiest', meaningUr: 'سب سے زیادہ حقدار / مستحق' },
  'و': { lemma: 'وَ', root: '—', posAr: 'حَرْفُ عَطْفٍ', posEn: 'Conjunction ("and")', posUr: 'حرفِ عطف (اور)', meaningEn: 'And', meaningUr: 'اور' },
  'لان': { lemma: 'لِأَنَّ', root: '—', posAr: 'لَامُ التَّعْلِيلِ + أَنَّ', posEn: 'Causal Particle ("because")', posUr: 'حرفِ تعلیل (اس لیے کہ)', meaningEn: 'Because / For indeed', meaningUr: 'اس لیے کہ / کیونکہ' },
  'المسلمين': { lemma: 'الْمُسْلِمِينَ', root: 'س-ل-م', posAr: 'اسْمُ فَاعِلٍ جَمْعٌ', posEn: 'Sound Masculine Plural (The Muslims)', posUr: 'جمع مذکر سالم', meaningEn: 'The Muslims / Believers in peace', meaningUr: 'مسلمان' },
  'الحسنة': { lemma: 'الْحَسَنَةُ', root: 'ح-س-ن', posAr: 'صِفَةٌ / اسْمٌ مُؤَنَّثٌ', posEn: 'Goodness / Good deed / Fair attribute', posUr: 'نیکی / اچھی صفت', meaningEn: 'Good / Virtuous / Fair', meaningUr: 'نیک / اچھی' },
  'لزوم': { lemma: 'لُزُومٌ', root: 'ل-ز-م', posAr: 'مَصْدَرٌ', posEn: 'Adhering steadily / Keeping close to', posUr: 'مصدر (لازم پکڑنا)', meaningEn: 'Steadfast adherence / Binding yourself to', meaningUr: 'مضبوطی سے تھامے رکھنا' },
  'انفس': { lemma: 'أَنْفُسٌ', root: 'ن-ف-س', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun (Souls / Selves)', posUr: 'جمع مکسر (نفوس / جانیں)', meaningEn: 'Souls / Selves / Hearts', meaningUr: 'جانیں / نفس' },
  'اعمال': { lemma: 'أَعْمَالٌ', root: 'ع-م-ل', posAr: 'جَمْعُ تَكْسِيرٍ', posEn: 'Broken Plural Noun (Works / Provinces / Deeds)', posUr: 'جمع مکسر (اعمال / علاقے)', meaningEn: 'Deeds / Administrative duties / Provinces', meaningUr: 'اعمال / سرکاری ذمہ داریاں' },
  'ابتلا': { lemma: 'ابْتَلَىٰ', root: 'ب-ل-و', posAr: 'فِعْلٌ مَاضٍ (Form VIII)', posEn: 'Form VIII Perfect Verb (Tested / Tried)', posUr: 'فعلِ ماضی باب افتعال', meaningEn: 'Tested / Tried', meaningUr: 'آزمایا' },
  'استكفا': { lemma: 'اسْتَكْفَىٰ', root: 'ك-ف-ي', posAr: 'فِعْلٌ مَاضٍ (Form X)', posEn: 'Form X Perfect Verb (Entrusted sufficiently)', posUr: 'فعلِ ماضی باب استفعال', meaningEn: 'Entrusted / Called upon to suffice', meaningUr: 'کافی جان کر ذمہ داری سونپی' },
  'يدعون': { lemma: 'يَدْعُو / يَدْعُونَ', root: 'د-ع-و', posAr: 'فِعْلٌ مُضَارِعٌ', posEn: 'Imperfect Verb (Calls / Invites)', posUr: 'فعلِ مضارع', meaningEn: 'Calls / Tempts / Invites', meaningUr: 'بلاتا ہے / دعوت دیتا ہے' },
  'ماكان': { lemma: 'مَا كَانَ', root: 'ك-و-ن', posAr: 'حَرْفُ نَفْيٍ + فِعْلٌ مَاضٍ', posEn: 'Whatever was / Has never been', posUr: 'ما نافیہ + فعلِ ماضی', meaningEn: 'Whatever was / Was not', meaningUr: 'جو کچھ تھا' },
  'ولاية': { lemma: 'وِلاَيَةٌ', root: 'و-ل-ي', posAr: 'اسْمٌ / مَصْدَرٌ', posEn: 'Governorship / Stewardship / Authority', posUr: 'حکومت / ولایت', meaningEn: 'Governorship / Public stewardship', meaningUr: 'حکمرانی و ذمہ داری' },
  'سوا': { lemma: 'سِوَىٰ', root: 'س-و-ي', posAr: 'اسْمُ اسْتِثْنَاءٍ', posEn: 'Exception Noun (Other than / Besides)', posUr: 'اسمِ استثناء (علاوہ)', meaningEn: 'Other than / Besides / Apart from', meaningUr: 'علاوہ / سوائے' }
};

const COMBINED_LEXICON: Record<string, LexiconEntry> = (() => {
  const merged: Record<string, LexiconEntry> = {};
  for (const [k, tuple] of Object.entries(LETTER53_LEXICON_PART1)) {
    merged[normalizeArabic(k)] = tupleToEntry(tuple);
  }
  for (const [k, tuple] of Object.entries(LETTER53_LEXICON_PART2)) {
    merged[normalizeArabic(k)] = tupleToEntry(tuple);
  }
  for (const [k, entry] of Object.entries(LETTER53_LEXICON)) {
    merged[normalizeArabic(k)] = entry;
  }
  return merged;
})();

function lookupExactOrDefinite(key: string): LexiconEntry | null {
  if (!key) return null;
  if (COMBINED_LEXICON[key]) return COMBINED_LEXICON[key];
  if (COMBINED_LEXICON['ال' + key]) return COMBINED_LEXICON['ال' + key];
  if (key.startsWith('ال') && COMBINED_LEXICON[key.slice(2)]) {
    return COMBINED_LEXICON[key.slice(2)];
  }
  return null;
}

function lookupCandidateStem(stem: string): LexiconEntry | null {
  if (!stem) return null;
  const direct = lookupExactOrDefinite(stem);
  if (direct) return direct;

  // Restore Ta Marbuta before suffixes (طاعت -> طاعة, رعيت -> رعية -> الرعية)
  if (stem.endsWith('ت')) {
    const ta = lookupExactOrDefinite(stem.slice(0, -1) + 'ة');
    if (ta) return ta;
  }
  // Restore final hamza after Alif when vocalized before pronoun suffix (وزراي -> وزراء, بلاو -> بلاء, قضاي -> قضاء)
  if ((stem.endsWith('ي') || stem.endsWith('و')) && stem.length >= 4 && stem[stem.length - 2] === 'ا') {
    const hamza = lookupExactOrDefinite(stem.slice(0, -1) + 'ء');
    if (hamza) return hamza;
  }
  // Handle Maqsur/Alif-for-Ya before suffix (اقصا -> اقصي, هوا -> هوي, ابتلا -> ابتلي)
  if (stem.endsWith('ا') && stem.length >= 3) {
    const maqsur = lookupExactOrDefinite(stem.slice(0, -1) + 'ي');
    if (maqsur) return maqsur;
  }
  // Strip Accusative Tanwin Fath Alif (حربا -> حرب, عهدا -> عهد)
  if (stem.endsWith('ا') && stem.length >= 4) {
    const tanwinBase = lookupExactOrDefinite(stem.slice(0, -1));
    if (tanwinBase) return tanwinBase;
  }
  return null;
}

const SUFFIX_TABLE: {
  suf: string;
  ar: string;
  labelEn: string;
  labelUr: string;
  emphaticOnly?: boolean;
}[] = [
  { suf: 'هما', ar: 'ـهُمَا', labelEn: 'Pronoun (both of them)', labelUr: 'ضمیر تثنیہ (ان دونوں)' },
  { suf: 'كم', ar: 'ـكُمْ', labelEn: 'Pronoun (you / your pl.)', labelUr: 'ضمیرِ جمع مخاطب (تمہارا)' },
  { suf: 'هم', ar: 'ـهُمْ / ـهِمْ', labelEn: 'Pronoun (them / their)', labelUr: 'ضمیرِ جمع غائب (ان کا)' },
  { suf: 'هن', ar: 'ـهُنَّ', labelEn: 'Pronoun (them f.pl.)', labelUr: 'ضمیرِ جمع مؤنث' },
  { suf: 'ها', ar: 'ـهَا', labelEn: 'Pronoun (her / its / them)', labelUr: 'ضمیرِ مؤنث / غیر عاقل (اس کا)' },
  { suf: 'نا', ar: 'ـنَا', labelEn: 'Pronoun (us / our)', labelUr: 'ضمیرِ متکلم جمع (ہمارا)' },
  { suf: 'ني', ar: 'ـنِي', labelEn: 'Pronoun (me)', labelUr: 'نونِ وقایہ + ضمیر متکلم (مجھے)' },
  { suf: 'ن', ar: 'ـنَّ', labelEn: 'Heavy Emphatic Nun (Nūn al-Tawkīd)', labelUr: 'نونِ تاکید ثقیلہ (قطعی حکم)', emphaticOnly: true },
  { suf: 'ك', ar: 'ـكَ', labelEn: 'Pronoun (you / your sg.)', labelUr: 'ضمیرِ مخاطب (تم / تمہارا)' },
  { suf: 'ه', ar: 'ـهُ / ـهِ', labelEn: 'Pronoun (him / his / it)', labelUr: 'ضمیرِ واحد غائب (اس کا)' },
  { suf: 'ي', ar: 'ـي', labelEn: 'Pronoun (my / me)', labelUr: 'یائے متکلم (میرا)' }
];

function findEncliticMatch(
  stem: string,
  cleanVocalized: string
): {
  stem: string;
  entry: LexiconEntry;
  enclitic?: { ar: string; labelEn: string; labelUr: string };
} | null {
  const direct = lookupCandidateStem(stem);
  if (direct) return { stem, entry: direct };

  for (const item of SUFFIX_TABLE) {
    if (item.emphaticOnly && !cleanVocalized.endsWith('نَّ') && !stem.endsWith('ن')) continue;
    if (stem.length >= item.suf.length + 2 && stem.endsWith(item.suf)) {
      const base = stem.slice(0, -item.suf.length);
      const hit = lookupCandidateStem(base);
      if (hit) {
        return {
          stem: base.endsWith('ت') && !COMBINED_LEXICON[base] && lookupExactOrDefinite(base.slice(0, -1) + 'ة')
            ? base.slice(0, -1) + 'ة'
            : base,
          entry: hit,
          enclitic: { ar: item.ar, labelEn: item.labelEn, labelUr: item.labelUr }
        };
      }
      // Also handle emphatic نّ + object pronoun (e.g. يدعونك -> يدعو + نّ + ك)
      if (base.endsWith('ن') && base.length >= 4) {
        const noNun = base.slice(0, -1);
        const hitEmph = lookupCandidateStem(noNun);
        if (hitEmph) {
          return {
            stem: noNun,
            entry: hitEmph,
            enclitic: { ar: `ـنَّ${item.ar.replace('ـ', '')}`, labelEn: `Emphatic Nun + ${item.labelEn}`, labelUr: `نونِ تاکید + ${item.labelUr}` }
          };
        }
      }
    }
  }
  return null;
}

export function analyzeArabicWord(rawWord: string, prevRawWord?: string): WordGrammarAnalysis {
  const cleanVocalized = stripArabicPunctuation(rawWord);
  const normalizedFull = normalizeArabic(cleanVocalized);
  const prevNorm = prevRawWord ? normalizeArabic(prevRawWord) : '';

  const proclitics: { ar: string; labelEn: string; labelUr: string }[] = [];
  const enclitics: { ar: string; labelEn: string; labelUr: string }[] = [];

  let workNorm = normalizedFull;
  let directLexicon: LexiconEntry | null = null;
  let hasPrepProclitic = false;
  let hasDefiniteArticle = false;

  // Step 0: Try non-destructive exact + enclitic lookup BEFORE touching any potential root letters (ف، ب، ل، ك)
  const exactTry = findEncliticMatch(normalizedFull, cleanVocalized);
  if (exactTry) {
    directLexicon = exactTry.entry;
    workNorm = exactTry.stem;
    if (workNorm.startsWith('ال') && workNorm.length > 4 && !COMBINED_LEXICON[workNorm]) {
      proclitics.push({ ar: 'الْـ', labelEn: 'Definite Article (the)', labelUr: 'الف لامِ تعریف' });
      hasDefiniteArticle = true;
      workNorm = workNorm.slice(2);
    }
    if (exactTry.enclitic) enclitics.push(exactTry.enclitic);
  }

  // Step 1: If still unmatched, peel proclitic combinations non-destructively (وَ/فَـ, لِلْـ, بِـ/لِـ/كَـ, الـ)
  if (!directLexicon && normalizedFull.length >= 3) {
    const conjOptions: { rest: string; clitic?: { ar: string; labelEn: string; labelUr: string } }[] = [
      { rest: normalizedFull }
    ];
    if (normalizedFull.startsWith('و') && normalizedFull.length > 2) {
      conjOptions.push({ rest: normalizedFull.slice(1), clitic: { ar: 'وَ', labelEn: 'Conjunction (and)', labelUr: 'واوِ عطف (اور)' } });
    } else if (normalizedFull.startsWith('ف') && normalizedFull.length > 2) {
      conjOptions.push({ rest: normalizedFull.slice(1), clitic: { ar: 'فَـ', labelEn: 'Sequential/Causal (so / then)', labelUr: 'فاء (پس / تو)' } });
    }

    outer: for (const conj of conjOptions) {
      // 1a. Try after conjunction only
      if (conj.clitic) {
        const hitAfterConj = findEncliticMatch(conj.rest, cleanVocalized);
        if (hitAfterConj) {
          proclitics.push(conj.clitic);
          workNorm = hitAfterConj.stem;
          if (workNorm.startsWith('ال') && workNorm.length > 4) {
            proclitics.push({ ar: 'الْـ', labelEn: 'Definite Article (the)', labelUr: 'الف لامِ تعریف' });
            hasDefiniteArticle = true;
            workNorm = workNorm.slice(2);
          }
          if (hitAfterConj.enclitic) enclitics.push(hitAfterConj.enclitic);
          directLexicon = hitAfterConj.entry;
          break outer;
        }
      }

      // 1b. Try لِلْـ (preposition li + elided Alif of الـ, e.g. للمحاسن, للرعية, للحق)
      if (conj.rest.startsWith('لل') && conj.rest.length >= 4) {
        const afterLillah = conj.rest.slice(2);
        const hitLl = findEncliticMatch(afterLillah, cleanVocalized);
        if (hitLl) {
          if (conj.clitic) proclitics.push(conj.clitic);
          proclitics.push({ ar: 'لِـ', labelEn: 'Preposition (for / to)', labelUr: 'لامِ جارہ (کے لیے)' });
          proclitics.push({ ar: 'الْـ', labelEn: 'Definite Article (the)', labelUr: 'الف لامِ تعریف' });
          hasPrepProclitic = true;
          hasDefiniteArticle = true;
          workNorm = hitLl.stem;
          if (hitLl.enclitic) enclitics.push(hitLl.enclitic);
          directLexicon = hitLl.entry;
          break outer;
        }
      }

      // 1c. Try single prepositional/command proclitic (بـ، لـ، كـ) with optional الـ
      if (conj.rest.length >= 4) {
        const first = conj.rest[0];
        let prepMeta: { ar: string; labelEn: string; labelUr: string } | null = null;
        if (first === 'ب') {
          prepMeta = { ar: 'بِـ', labelEn: 'Preposition (with / by / in)', labelUr: 'باءِ جارہ (ساتھ / سے / میں)' };
        } else if (first === 'ل') {
          prepMeta = { ar: 'لِـ', labelEn: 'Preposition / Purpose (for / to)', labelUr: 'لام (کے لیے / امر)' };
        } else if (first === 'ك') {
          prepMeta = { ar: 'كَـ', labelEn: 'Preposition of likeness (like / as)', labelUr: 'کافِ تشبیہ (جیسا)' };
        }

        if (prepMeta) {
          const afterPrep = conj.rest.slice(1);
          const hitPrep = findEncliticMatch(afterPrep, cleanVocalized);
          if (hitPrep) {
            if (conj.clitic) proclitics.push(conj.clitic);
            proclitics.push(prepMeta);
            hasPrepProclitic = true;
            workNorm = hitPrep.stem;
            if (workNorm.startsWith('ال') && workNorm.length > 4) {
              proclitics.push({ ar: 'الْـ', labelEn: 'Definite Article (the)', labelUr: 'الف لامِ تعریف' });
              hasDefiniteArticle = true;
              workNorm = workNorm.slice(2);
            }
            if (hitPrep.enclitic) enclitics.push(hitPrep.enclitic);
            directLexicon = hitPrep.entry;
            break outer;
          }
        }
      }
    }
  }

  // Fallback heuristic decomposition ONLY if word remained unmatched after all verified lexicon checks
  if (!directLexicon) {
    workNorm = normalizedFull;
    if (workNorm.length > 3) {
      if (workNorm.startsWith('و') && !workNorm.startsWith('ول') && workNorm !== 'وال') {
        proclitics.push({ ar: 'وَ', labelEn: 'Conjunction (and)', labelUr: 'واوِ عطف (اور)' });
        workNorm = workNorm.slice(1);
      } else if (workNorm.startsWith('ف') && !workNorm.startsWith('في') && !workNorm.startsWith('فوق')) {
        proclitics.push({ ar: 'فَـ', labelEn: 'Sequential/Causal (so / then)', labelUr: 'فاء (پس / تو)' });
        workNorm = workNorm.slice(1);
      }
    }
    if (workNorm.startsWith('ال') && workNorm.length > 4) {
      proclitics.push({ ar: 'الْـ', labelEn: 'Definite Article (the)', labelUr: 'الف لامِ تعریف' });
      hasDefiniteArticle = true;
      workNorm = workNorm.slice(2);
    }
  }

  // Step 2: Inspect grammatical standing (I'rab & Bina') from tashkeel + surrounding syntax
  const lastTwo = cleanVocalized.slice(-2);
  const lastOne = cleanVocalized.slice(-1);

  let irabTitleAr = 'مُعْرَبٌ / مَبْنِيٌّ حَسَبَ السِّيَاقِ';
  let irabReasonEn = 'Context-governed case/mood; diacritics reflect its syntactic function.';
  let irabReasonUr = 'جملے میں موقع و محل کے مطابق اعرابی حالت۔';

  if (directLexicon?.posAr.includes('مَبْنِيٌّ') || directLexicon?.posAr.includes('حَرْفُ') || directLexicon?.posAr.includes('حَرْفٌ')) {
    irabTitleAr = 'مَبْنِيٌّ (لَا يَتَغَيَّرُ آخِرُهُ)';
    irabReasonEn = 'Indeclinable (Mabni): retains a fixed ending regardless of sentence position.';
    irabReasonUr = 'مبنی کلمہ: جملے میں جگہ بدلنے سے اس کی آخری حرکت نہیں بدلتی۔';
  } else if (enclitics.some((e) => e.ar === 'ـنَّ')) {
    irabTitleAr = 'مَبْنِيٌّ عَلَى الْفَتْحِ فِي مَحَلِّ جَزْمٍ (لِاتِّصَالِهِ بِنُونِ التَّوْكِيدِ)';
    irabReasonEn = 'Verb built on Fath in Jussive/Prohibitive place because of the Heavy Emphatic Nun (-nna).';
    irabReasonUr = 'نونِ تاکید ثقیلہ سے مل کر فتح پر مبنی؛ "لا" نہی کے بعد قطعی ممانعت کو ظاہر کرتا ہے۔';
  } else if (hasPrepProclitic || PREPOSITIONS_TRIGGER.has(prevNorm) || lastOne === '\u0650' || lastOne === '\u064D' || lastTwo.includes('\u0650')) {
    irabTitleAr = 'مَجْرُورٌ (عَلَامَتُهُ الْكَسْرَةُ)';
    irabReasonEn = hasPrepProclitic || PREPOSITIONS_TRIGGER.has(prevNorm)
      ? 'Genitive (Majrur): governed by a preceding preposition or construct (Idafah).'
      : 'Genitive (Majrur): carries Kasrah ending (prepositional object or second part of Idafah).';
    irabReasonUr = 'مجرور (زیر کی حالت): حرفِ جار کے بعد یا مضاف الیہ ہونے کی وجہ سے کسرہ آیا ہے۔';
  } else if (prevNorm === 'يا') {
    irabTitleAr = 'مُنَادًى مَبْنِيٌّ عَلَى الضَّمِّ فِي مَحَلِّ نَصْبٍ';
    irabReasonEn = 'Direct Vocative (Munada) after "Ya", fixed on Dammah in accusative position.';
    irabReasonUr = 'منادیٰ مفرد (یا کے بعد براہِ راست پکارا گیا)، ضمہ پر مبنی۔';
  } else if (JUS_NEG_TRIGGER.has(prevNorm) && (lastOne === '\u0652' || cleanVocalized.endsWith('ْ'))) {
    irabTitleAr = 'مَجْزُومٌ (عَلَامَتُهُ السُّكُونُ)';
    irabReasonEn = `Jussive (Majzum): governed by particle "${prevRawWord || ''}", marked by Sukun.`;
    irabReasonUr = 'فعل مضارع مجزوم: گزشتہ حرفِ جزم یا نہی کی وجہ سے ساکن ہے۔';
  } else if (SUBJ_TRIGGER.has(prevNorm) || INNA_SISTERS.has(prevNorm) || lastOne === '\u064E' || lastOne === '\u064B' || cleanVocalized.endsWith('اً')) {
    irabTitleAr = 'مَنْصُوبٌ (عَلَامَتُهُ الْفَتْحَةُ)';
    irabReasonEn = INNA_SISTERS.has(prevNorm)
      ? 'Accusative (Mansub): Subject (Ism) of an emphatic particle (Inna/Anna).'
      : 'Accusative (Mansub): Fathah/Tanwin-Fath ending (Direct Object, Predicate of Kana/La, Adverbial Hal, or after Subjunctive particle).';
    irabReasonUr = 'منصوب (زبر یا تنوینِ فتح): مفعول بہ، اسمِ اِنّ، حال یا تمییز ہونے کی علامت۔';
  } else if (lastOne === '\u064F' || lastOne === '\u064C' || cleanVocalized.endsWith('ونَ')) {
    irabTitleAr = 'مَرْفُوعٌ (عَلَامَتُهُ الضَّمَّةُ / الْوَاوُ)';
    irabReasonEn = 'Nominative (Marfu): Subject (Fa‘il), Topic (Mubtada), Predicate (Khabar), or Indicative verb.';
    irabReasonUr = 'مرفوع (پیش یا تنوینِ ضم): فاعل، مبتدا، خبر یا فعل مضارع کی اصلی حالت۔';
  } else if (lastOne === '\u0652') {
    irabTitleAr = 'مَبْنِيٌّ عَلَى السُّكُونِ (أَمْرٌ أَوْ جَزْمٌ)';
    irabReasonEn = 'Built on Sukun: Typical marker of Command (Amr) or Jussive mood (Majzum).';
    irabReasonUr = 'سکون پر مبنی: عموماً فعلِ امر یا مجزوم فعل کی علامت۔';
  }

  // Step 3: Morphological Pattern / Sarf Hints
  let sarfPatternEn = 'Standard triliteral or relational form';
  let sarfPatternUr = 'معروف ثلاثی یا اسمی وزن';

  if (workNorm.startsWith('است') && workNorm.length >= 6) {
    sarfPatternEn = 'Form X Pattern (Istif‘al): Seeking, requesting, or establishing a quality';
    sarfPatternUr = 'بابِ استفعال: کسی صفت کو طلب کرنے یا قائم کرنے کا وزن';
  } else if ((workNorm.startsWith('م') || workNorm.startsWith('الـم')) && workNorm.length >= 4) {
    sarfPatternEn = 'Mim-prefixed Noun/Participle (Active, Passive, Place, or Mimi Masdar)';
    sarfPatternUr = 'میم سے شروع ہونے والا اسم (اسم فاعل، مفعول، ظرف یا مصدر میمی)';
  } else if (workNorm.startsWith('ا') && workNorm.length === 4 && !hasDefiniteArticle) {
    sarfPatternEn = 'Elative / Superlative (Af‘al) or Form IV Verb Pattern';
    sarfPatternUr = 'وزنِ اَفعَل (اسمِ تفضیل یا بابِ افعال)';
  } else if (workNorm.endsWith('ات')) {
    sarfPatternEn = 'Sound Feminine Plural (-at)';
    sarfPatternUr = 'جمع مؤنث سالم (-ات)';
  } else if (workNorm.endsWith('ين') || workNorm.endsWith('ون')) {
    sarfPatternEn = 'Sound Masculine Plural (-un / -in)';
    sarfPatternUr = 'جمع مذکر سالم (-ون / -ین)';
  }

  const posBadgeAr = directLexicon?.posAr || (hasDefiniteArticle ? 'اسْمٌ مُعَرَّفٌ بِـ(الْ)' : 'كَلِمَةٌ عَرَبِيَّةٌ');
  const posSummaryEn = directLexicon?.posEn || (hasDefiniteArticle ? 'Definite Noun / Adjective' : 'Inflected Arabic Word');
  const posSummaryUr = directLexicon?.posUr || (hasDefiniteArticle ? 'اسم معرفہ' : 'متصرف عربی کلمہ');

  return {
    rawWord,
    cleanVocalized,
    normalizedFull,
    stemUnvocalized: workNorm,
    proclitics,
    enclitics,
    lexicon: directLexicon,
    posBadgeAr,
    posSummaryEn,
    posSummaryUr,
    irabTitleAr,
    irabReasonEn,
    irabReasonUr,
    sarfPatternEn,
    sarfPatternUr
  };
}

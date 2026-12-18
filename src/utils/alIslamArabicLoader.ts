export interface AlIslamArabicEdition {
  headerLines: string[];
  sections: Record<string, string[]>;
  totalParagraphs: number;
  totalWords: number;
}

const SECTION_ANCHORS: { prefix: string; sectionId: string; splitAt?: string; secondSectionId?: string }[] = [
  { prefix: 'هذَا مَا أَمَرَ بِهِ عَبْدُ اللهِ', sectionId: 'sec-01' },
  { prefix: 'أَمَرَهُ بِتَقْوَى اللهِ', sectionId: 'sec-01' },
  { prefix: 'ثُمَّ اعْلَمْ يَا مَالكُ', sectionId: 'sec-01' },

  { prefix: 'وَأَشْعِرْ قَلْبَكَ الرَّحْمَةَ', sectionId: 'sec-02' },
  {
    prefix: 'وَلاَ تَنْصِبَنَّ نَفْسَكَ لِحَرْبِ اللهِ',
    sectionId: 'sec-02',
    splitAt: 'وَلاَ تَقُولَنَّ: إِنِّي مُؤَمَّرٌ',
    secondSectionId: 'sec-03'
  },

  { prefix: 'إِيَّاكَ وَمُسَامَاةَ اللهِ', sectionId: 'sec-03' },
  { prefix: 'أَنْصِفِ اللهَ وَأَنْصِفِ النَّاسَ', sectionId: 'sec-03' },
  { prefix: 'وَلَيْسَ شَيْءٌ أَدْعَى إِلَى تَغْيِيرِ نِعْمَةِ اللهِ', sectionId: 'sec-03' },

  { prefix: 'كُنْ أَحَبَّ الاْمُورِ إِلَيْكَ', sectionId: 'sec-04' },
  { prefix: 'وَلْيَكُنْ أَبْعَدَ رَعِيَّتِكَ مِنْكَ', sectionId: 'sec-04' },

  { prefix: 'وَلاَ تُدْخِلَنَّ فِي مَشُورَتِكَ', sectionId: 'sec-05' },
  { prefix: 'شَرُّ وُزَرَائِكَ', sectionId: 'sec-05' },
  { prefix: 'ثُمَّ لْيَكُنْ آثَرُهُمْ عِنْدَكَ', sectionId: 'sec-05' },

  { prefix: 'وَلاَ يَكُونَنَّ الْـمُحْسِنُ', sectionId: 'sec-06' },
  { prefix: 'وَلاَ تَنْقُضْ سُنَّةً صَالِحَةً', sectionId: 'sec-06' },

  { prefix: 'وَاعْلَمْ أَنَّ الرَّعِيَّةَ طَبَقَاتٌ', sectionId: 'sec-07' },
  { prefix: 'فَالْجُنُودُ، بِإِذْنِ اللهِ، حُصُونُ', sectionId: 'sec-07' },
  { prefix: 'وَلاَ قِوَامَ لَهُمْ جَمِيعاً إِلاَّ بِالتُّجَّارِ', sectionId: 'sec-07' },

  { prefix: 'فَوَلِّ مِنْ جُنُودِكَ', sectionId: 'sec-08' },
  { prefix: 'ثُمَّ الْصَقْ بَذَوِي الْمُرُوءَاتِ', sectionId: 'sec-08' },
  { prefix: 'وَلْيَكُنْ آثَرُ رُؤوسِ جُنْدِكَ', sectionId: 'sec-08' },
  { prefix: 'ثُمَّ اعْرِفْ لِكُلِّ امْرِىء', sectionId: 'sec-08' },

  { prefix: 'وَارْدُدْ إِلَى الله وَرَسُولِهِ', sectionId: 'sec-09' },
  { prefix: 'ثُمَّ اخْتَرْ لِلْحُكْمِ', sectionId: 'sec-09' },
  { prefix: 'ثُمَّ أَكْثِرْ تَعَاهُدَ قَضَائِهِ', sectionId: 'sec-09' },
  { prefix: 'ثُمَّ انْظُرْ فِي أُمُورِ عُمَّالِكَ', sectionId: 'sec-09' },
  { prefix: 'ثُمَّ أَسْبِغْ عَلَيْهِمُ الاْرْزَاقَ', sectionId: 'sec-09' },

  { prefix: 'وَتفَقَّدْ أَمْرَ الْخَرَاجِ', sectionId: 'sec-10' },
  { prefix: 'فَإِنْ شَكَوْا ثِقَلاً', sectionId: 'sec-10' },
  { prefix: 'ثُمَّ انْظُرْ فِي حَالِ كُتَّابِكَ', sectionId: 'sec-10' },
  { prefix: 'ثُمَّ لاَ يَكُنِ اخْتِيَارُكَ إِيَّاهُمْ', sectionId: 'sec-10' },
  { prefix: 'وَاجْعَلْ لِرَأْسِ كُلِّ أَمْر', sectionId: 'sec-10' },

  { prefix: 'ثُمَّ اسْتَوْصِ بِالتُّجَّارِ', sectionId: 'sec-11' },
  { prefix: 'وَتَفَقَّدْ أُمُورَهُمْ بِحَضْرَتِكَ', sectionId: 'sec-11' },
  { prefix: 'ثُمَّ اللهَ اللهَ فِي الطَّبَقَةِ السُّفْلَى', sectionId: 'sec-11' },
  { prefix: 'وَتَفَقَّدْ أُمُورَ مَنْ لاَ يَصِلُ إِلَيْكَ', sectionId: 'sec-11' },
  {
    prefix: 'وَتَعَهَّدْ أَهْلَ الْيُتْمِ',
    sectionId: 'sec-11',
    splitAt: 'وَاجْعلْ لِذَوِي الْحَاجَاتِ مِنْكَ قِسْماً',
    secondSectionId: 'sec-12'
  },

  { prefix: 'ثُمَّ أُمُورٌ مِنْ أُمُورِكَ', sectionId: 'sec-12' },
  { prefix: 'وَلْيَكُنْ فِي خَاصَّةِ مَا تُخْلِصُ', sectionId: 'sec-12' },
  { prefix: 'وَإِذَا قُمْتَ فِي صلاَتِكَ لِلنَّاسِ', sectionId: 'sec-12' },
  { prefix: 'وَأَمَّا بَعْدَ هذا، فَلاَ تُطَوِّلَنَّ', sectionId: 'sec-12' },
  { prefix: 'وَلَيْسَتْ عَلَى الْحَقِّ سِمَاتٌ', sectionId: 'sec-12' },

  { prefix: 'ثُمَّ إِنَّ لِلْوَالِي خَاصَّةً', sectionId: 'sec-13' },
  { prefix: 'وَأَلْزِمِ الْحَقَّ مَنْ لَزِمَهُ', sectionId: 'sec-13' },
  { prefix: 'وَإِنْ ظَنَّتِ الرَّعِيَّةُ بِكَ حَيْفاً', sectionId: 'sec-13' },
  { prefix: 'وَلاَ تَدْفَعَنَّ صُلْحاً', sectionId: 'sec-13' },
  { prefix: 'وَإِنْ عَقَدْتَ بَيْنَكَ وَبَيْنَ عَدُوّ', sectionId: 'sec-13' },
  { prefix: 'وَلاَ تَعْقِدْ عَقْداً', sectionId: 'sec-13' },

  { prefix: 'إِيَّاكَ وَالدَّمَاءَ', sectionId: 'sec-14' },
  { prefix: 'وَإِيَّاكَ وَالاْعْجَابَ بِنَفْسِكَ', sectionId: 'sec-14' },
  { prefix: 'وَإِيَّاكَ وَالْمَنَّ عَلَى رَعِيَّتِكَ', sectionId: 'sec-14' },
  { prefix: 'و إيَّاكَ وَالْعَجَلَةَ', sectionId: 'sec-14' },
  { prefix: 'وَإيَّاكَ وَالاْسْتِئْثَارَ', sectionId: 'sec-14' },
  { prefix: 'وَالْوَاجِبُ عَلَيْكَ أَنْ تَتَذَكَّرَ', sectionId: 'sec-14' },
  { prefix: 'وَأَنَا أَسْأَلُ اللهَ بِسَعَةِ رَحْمَتِهِ', sectionId: 'sec-14' }
];

let cachedEdition: AlIslamArabicEdition | null = null;

export async function loadAlIslamArabicEdition(): Promise<AlIslamArabicEdition | null> {
  if (cachedEdition) return cachedEdition;

  try {
    const res = await fetch('/assets/aistudio/Paste_December_18__2026_-_11_44AM_005102a4');
    if (!res.ok) return null;
    const rawText = await res.text();
    const lines = rawText
      .split(/\r?\n/)
      .map((l) =>
        l
          .trim()
          .replace(/([،؛؟.!:\)»])(?=[\u0600-\u06FF])/g, '$1 ')
          .replace(/([\u0600-\u06FF])(\()/g, '$1 $2')
      )
      .filter((l) => /[\u0600-\u06FF]/.test(l));

    const headerLines: string[] = [];
    const sections: Record<string, string[]> = {};
    let totalWords = 0;

    for (const line of lines) {
      totalWords += line.split(/\s+/).filter((w) => /[\u0600-\u06FF]/.test(w)).length;

      if (
        line.startsWith('ومن عهد') ||
        line.startsWith('كتبه للاشتر') ||
        line.startsWith('لمّا ولاه') ||
        line.startsWith('بِسمِ اللهِ')
      ) {
        headerLines.push(line);
        continue;
      }

      const rule = SECTION_ANCHORS.find((a) => line.startsWith(a.prefix));
      if (!rule) continue;

      if (rule.splitAt && rule.secondSectionId) {
        const splitIdx = line.indexOf(rule.splitAt);
        if (splitIdx > 0) {
          const partA = line.slice(0, splitIdx).trim();
          const partB = line.slice(splitIdx).trim();
          if (partA) {
            sections[rule.sectionId] = [...(sections[rule.sectionId] || []), partA];
          }
          if (partB) {
            sections[rule.secondSectionId] = [...(sections[rule.secondSectionId] || []), partB];
          }
          continue;
        }
      }

      sections[rule.sectionId] = [...(sections[rule.sectionId] || []), line];
    }

    cachedEdition = {
      headerLines,
      sections,
      totalParagraphs: lines.length,
      totalWords
    };
    return cachedEdition;
  } catch {
    return null;
  }
}

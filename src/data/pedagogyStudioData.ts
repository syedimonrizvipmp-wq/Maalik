import {
  CrisisScenario,
  DiagnosticItem,
  DiscussionKit,
  RecallChallenge
} from '../types/letter';

export const CRISIS_SCENARIOS: CrisisScenario[] = [
  {
    id: 'crisis-drought-budget',
    track: 'civic',
    titleEn: 'Drought Hits While the Treasury Runs Low',
    titleUr: 'قحط سالی اور سرکاری خزانے کی تنگی',
    settingEn: 'Role: Provincial Governor · Season: Severe Low Flood & Crop Blight',
    settingUr: 'کردار: صوبائی گورنر · صورتحال: خشک سالی اور فصل کی تباہی',
    dilemmaEn:
      'Cultivators petition for an emergency land-tax reduction after severe drought. Your anxious finance advisors warn that cutting taxes now will shrink quarterly revenue and make your administration look weak.',
    dilemmaUr:
      'شدید قحط کے بعد کاشتکار ٹیکس میں کمی کی درخواست لاتے ہیں۔ آپ کے مالی مشیر ڈراتے ہیں کہ ابھی ٹیکس گھٹانے سے خزانہ کم اور حکومت کمزور نظر آئے گی۔ آپ کیا فیصلہ کریں گے؟',
    choices: [
      {
        id: 'c-drought-cut',
        labelEn: 'Slash land taxes immediately & fund irrigation repair',
        labelUr: 'فوراً ٹیکس میں کمی کریں اور آبپاشی کی مرمت شروع کروائیں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'Short-term revenue dips slightly this season, but rural families keep their tools and seed stock intact.',
        immediateImpactUr: 'اس موسم میں فوری وصولی کچھ کم رہتی ہے مگر کسانوں کے اوزار، بیج اور روزگار محفوظ رہتے ہیں۔',
        secondOrderEn: 'Next harvest rebounds sharply; towns prosper and citizens trust your justice enough to share burdens voluntarily during emergencies.',
        secondOrderUr: 'اگلی فصل کئی گنا بہتر ہوتی ہے؛ شہر آباد ہوتے ہیں اور مشکل وقت میں عوام خود حکومت کا بوجھ بانٹتے ہیں۔',
        citationArabic: 'وَلْيَكُنْ نَظَرُكَ فِي عِمَارَةِ الْأَرْضِ أَبْلَغَ مِنْ نَظَرِكَ فِي اسْتِجْلَابِ الْخَرَاجِ... وَلَا يَثْقُلَنَّ عَلَيْكَ شَيْءٌ خَفَّفْتَ بِهِ الْمَؤُونَةَ عَنْهُمْ',
        citationEn: 'Regard the proper upkeep of the land in cultivation as of greater importance than the collection of revenue... Do not mind the loss of revenue on that account, for that will return to you one day manifold.',
        citationUr: 'ٹیکس وصول کرنے سے زیادہ زمین کی آبادی کا خیال رکھو... اس کمی کی پرواہ نہ کرو کیونکہ یہ ایک دن کئی گنا بڑھ کر تمہارے پاس لوٹے گی۔',
        sectionId: 'sec-10'
      },
      {
        id: 'c-drought-partial',
        labelEn: 'Collect full tax now but promise vague future rebates',
        labelUr: 'ابھی پورا ٹیکس وصول کریں اور آئندہ سال رعایت کا وعدہ کریں',
        outcomeTone: 'mixed',
        immediateImpactEn: 'Quarterly ledger looks steady on paper, yet farmers sell livestock and borrow at predatory rates to pay.',
        immediateImpactUr: 'کاغذوں پر سرکاری حساب وقتی طور پر پورا رہتا ہے مگر کسان قرض اور مجبوری میں مویشی بیچنے پر مجبور ہو جاتے ہیں۔',
        secondOrderEn: 'Credibility erodes as delayed relief arrives too late; land productivity declines over the next two cycles.',
        secondOrderUr: 'تاخیر سے ملنے والا وعدہ بے اثر رہتا ہے اور اگلے دو ادوار میں زمین کی پیداواری طاقت گر جاتی ہے۔',
        citationArabic: 'لَا تُسَاقِطَنَّ فِيهِ عِنْدَ إِمْكَانِهِ... وَإِنْ شَكَوْا ثِقَلاً أَوْ عِلَّةً فَخَفِّفْ عَنْهُمْ',
        citationEn: 'Do not put it off when the right moment arrives... If the cultivators ask for a reduction in their land tax for having suffered drought, then reduce the tax accordingly.',
        citationUr: 'صحیح وقت آنے پر ٹال مٹول نہ کرو... اگر کاشتکار قحط کی شکایت کریں تو فوراً خراج ہلکا کر دو۔',
        sectionId: 'sec-10'
      },
      {
        id: 'c-drought-collect',
        labelEn: 'Follow the scarcity advisor: enforce 100% collection',
        labelUr: 'مالی مشیر کی مان کر ۱۰۰ فیصد ٹیکس سختی سے وصول کریں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Treasury peaks briefly this month, but farms are abandoned and anger spreads across districts.',
        immediateImpactUr: 'اس مہینے خزانہ بھر جاتا ہے مگر کھیت ویران اور اضلاع میں شدید نفرت پھیل جاتی ہے۔',
        secondOrderEn: 'Economic collapse shrinks next year’s revenue base permanently and destabilizes provincial rule.',
        secondOrderUr: 'معاشی بنیاد تباہ ہونے سے اگلے سال آمدنی ختم اور حکومت غیر مستحکم ہو جاتی ہے۔',
        citationArabic: 'وَإِنَّمَا يُؤْتَىٰ خَرَابُ الْأَرْضِ مِنْ إِعْوَازِ أَهْلِهَا، وَإِنَّمَا يُعْوِزُ أَهْلُهَا لِإِشْرَافِ أَنْفُسِ الْوُلَاةِ عَلَى الْجَمْعِ',
        citationEn: 'The cause of the cultivator’s ruin is the rulers who are bent feverishly on accumulating wealth at all costs, out of the fear that their rule might not last long.',
        citationUr: 'کاشتکار کی بربادی کا سبب وہ حکمران ہیں جو اقتدار چھن جانے کے ڈر سے ہر قیمت پر دولت جمع کرنے پر تلے رہتے ہیں۔',
        sectionId: 'sec-10'
      }
    ]
  },
  {
    id: 'crisis-elite-land',
    track: 'civic',
    titleEn: 'Public Rumors & Inner-Circle Favoritism',
    titleUr: 'عوامی شکوک اور قریبی عزیزوں کی طرف داری',
    settingEn: 'Role: City Administrator · Tension: Suspected Land Favoritism',
    settingUr: 'کردار: منتظمِ شہر · مسئلہ: سرکاری زمین اور فنڈز پر شکوک',
    dilemmaEn:
      'Citizens suspect an allocation from public funds favored your close associates. Your communications aide advises: "Ignore the chatter—explaining yourself shows weakness." Meanwhile, your cousin asks for a small unused parcel of land.',
    dilemmaUr:
      'شہریوں کو شک ہے کہ عوامی فنڈز یا زمین میں آپ کے قریبی لوگوں کو فائدہ پہنچایا گیا ہے۔ مشیر کہتا ہے: "خاموش رہیں، وضاحت دینا کمزوری ہے۔" ادھر آپ کا قریبی عزیز خالی زمین کا چھوٹا سا ٹکڑا مانگتا ہے۔ آپ کیا کریں گے؟',
    choices: [
      {
        id: 'c-public-open',
        labelEn: 'Refuse the land grant & publish full open explanation immediately',
        labelUr: 'زمین سے صاف انکار کریں اور فوراً کھلے عام مکمل حساب و وضاحت پیش کریں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'Your inner circle feels checked, yet public rumors dissolve as citizens inspect the transparent record.',
        immediateImpactUr: 'قریبی حلقے کی ناجائز توقعات ختم ہو جاتی ہیں اور شفاف وضاحت سے عوامی بدگمانی فوراً مٹ جاتی ہے۔',
        secondOrderEn: 'Your moral authority deepens; future policy initiatives earn immediate civic trust.',
        secondOrderUr: 'عوام کا اعتماد کئی گنا مضبوط ہو جاتا ہے اور ہر اچھے منصوبے میں شہری آپ کے ساتھ کھڑے ہوتے ہیں۔',
        citationArabic: 'وَلَا تُقْطِعَنَّ لِأَحَدٍ مِنْ حَاشِيَتِكَ وَحَامَّتِكَ قَطِيعَةً... وَإِنْ ظَنَّتِ الرَّعِيَّةُ بِكَ حَيْفاً فَأَصْحِرْ لَهُمْ بِعُذْرِكَ',
        citationEn: 'Make a rule never to give even a small piece of land to any of your relations... If people suspect that you have been unjust in any respect, disclose your mind to them and remove their suspicions.',
        citationUr: 'اپنے کسی رشتے دار کو زمین کا ایک ٹکڑا بھی نہ دو... اور اگر عوام کو ناانصافی کا شک ہو تو کھلے دل سے وضاحت کر کے شکوک دور کر دو۔',
        sectionId: 'sec-13'
      },
      {
        id: 'c-public-silence',
        labelEn: 'Deny the cousin quietly but stay completely silent toward the public',
        labelUr: 'رشتے دار کو چپکے سے منع کر دیں مگر عوام کے سامنے خاموش رہیں',
        outcomeTone: 'mixed',
        immediateImpactEn: 'No land is lost, yet unanswered suspicions keep circulating through city markets.',
        immediateImpactUr: 'زمین تو بچ جاتی ہے مگر وضاحت نہ ہونے سے بازاروں میں بدگمانیاں پھیلتی رہتی ہیں۔',
        secondOrderEn: 'Distrust widens into distance between the administration and ordinary residents.',
        secondOrderUr: 'انتظامیہ اور عام شہریوں کے درمیان دوری اور بداعتمادی کی خلیج بڑھتی جاتی ہے۔',
        citationArabic: 'وَأَطْلِقْ عَنِ النَّاسِ عُقْدَةَ كُلِّ حِقْدٍ... وَاعْدِلْ عَنْكَ ظُنُونَهُمْ بِإِصْحَارِكَ',
        citationEn: 'Unloose the tangle of mutual hatred between the public and the administration... Remove their suspicions by disclosing your mind.',
        citationUr: 'عوام اور انتظامیہ کے درمیان نفرت کی گرہ کھولو... اور کھلی وضاحت سے ان کے شکوک دور کرو۔',
        sectionId: 'sec-04'
      },
      {
        id: 'c-public-favor',
        labelEn: 'Quietly grant the small parcel and dismiss critics as jealous',
        labelUr: 'خاموشی سے چھوٹا ٹکڑا دے دیں اور ناقدین کو حاسد قرار دے کر نظر انداز کریں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Relatives celebrate briefly, then demand larger privileges from neighboring citizens.',
        immediateImpactUr: 'قریبی عزیز وقتی خوش ہوتے ہیں اور پھر مزید دوسروں کے حقوق پر ہاتھ ڈالنے لگتے ہیں۔',
        secondOrderEn: 'Public outrage sterilises elite applause; legitimacy collapses during the first crisis.',
        secondOrderUr: 'عوام کی ناراضی خواص کی خوشی کو بیکار کر دیتی ہے اور پہلے بحران میں سارا نظام بیٹھ جاتا ہے۔',
        citationArabic: 'فَإِنَّ سَخَطَ الْعَامَّةِ يُجْحِفُ بِرِضَى الْخَاصَّةِ',
        citationEn: 'The discontent of the masses sterilises the contentment of the privileged few... Those around you will exploit their position to covet what belongs to others.',
        citationUr: 'عوام کی ناراضی خواص کی خوشنودی کو بیکار کر دیتی ہے... تمہارے قریبی لوگ اپنے تعلق سے دوسروں کا حق مارنے کی کوشش کریں گے۔',
        sectionId: 'sec-04'
      }
    ]
  },
  {
    id: 'crisis-workplace-credit',
    track: 'workplace',
    titleEn: 'Status Favoritism vs. The Quiet Junior Builder',
    titleUr: 'بڑے عہدے کی سفارش بمقابلہ خاموش جونیئر کارکن',
    settingEn: 'Role: Department Director · Moment: Annual Bonus & Promotion Review',
    settingUr: 'کردار: شعبہ جاتی سربراہ · موقع: سالانہ انعام اور ترقی کا فیصلہ',
    dilemmaEn:
      'A well-connected senior colleague coasts on pedigree and delivered little this quarter, while a quiet junior contractor fixed critical bottlenecks that saved the project. Senior peers urge you to reward both equally "to keep harmony."',
    dilemmaUr:
      'ایک بااثر سینیئر ساتھی نے خاص کام نہیں کیا جبکہ ایک معمولی عہدے کے جونیئر کارکن نے بڑی محنت سے پورا پروجیکٹ بچا لیا۔ لوگ مشورہ دیتے ہیں: "امن رکھنے کے لیے دونوں کو برابر انعام دے دیں۔" آپ کیا کریں گے؟',
    choices: [
      {
        id: 'c-merit-reward',
        labelEn: 'Give full recognition & reward to the junior achiever; keep expectations clear for all',
        labelUr: 'کارنامے پر جونیئر کارکن کو پورا انعام اور عزت دیں؛ سینیئر کو کام کی بنیاد پر رکھیں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'The entitled insider grumbles, while your best contributors see that real effort actually counts.',
        immediateImpactUr: 'سفارشی فرد ناخوش ہوتا ہے مگر پوری ٹیم دیکھ لیتی ہے کہ یہاں اصل محنت کی قدر ہے۔',
        secondOrderEn: 'Timid and junior staff step forward bravely with ideas, raising team output sustainably.',
        secondOrderUr: 'کمزور اور نئے کارکن بھی حوصلے سے بڑے کام انجام دینے لگتے ہیں اور ادارہ مضبوط ہوتا ہے۔',
        citationArabic: 'وَلَا يَكُونَنَّ الْمُحْسِنُ وَالْمُسِيءُ عِنْدَكَ بِمَنْزِلَةٍ سَوَاءٍ... وَلَا ضَعَةُ امْرِئٍ إِلَىٰ أَنْ تَسْتَصْغِرَ مِنْ بَلَائِهِ مَا كَانَ عَظِيماً',
        citationEn: 'Do not treat the good and the bad alike... Do not withhold proper rewards from one who has done great deeds simply because he holds a low position in life.',
        citationUr: 'نیک و بد کو برابر نہ سمجھو... اور کسی کی ادنیٰ حیثیت دیکھ کر اس کے بڑے کارنامے کا صلہ کم نہ کرو۔',
        sectionId: 'sec-08'
      },
      {
        id: 'c-merit-split',
        labelEn: 'Split the award evenly down the middle to avoid conflict',
        labelUr: 'تنازع سے بچنے کے لیے دونوں میں برابر انعام بانٹ دیں',
        outcomeTone: 'failure',
        immediateImpactEn: 'No noisy meeting occurs today, and the low-effort senior smiles comfortably.',
        immediateImpactUr: 'آج میٹنگ میں شور تو نہیں مچتا مگر کام چور سینیئر آرام سے مسکراتا رہتا ہے۔',
        secondOrderEn: 'High performers silently check out and stop doing heavy lifting while negligence spreads.',
        secondOrderUr: 'اچھے کارکن دل برداشتہ ہو کر محنت چھوڑ دیتے ہیں اور لاپرواہی پورے ادارے میں پھیل جاتی ہے۔',
        citationArabic: 'فَإِنَّ فِي ذَٰلِكَ تَزْهِيداً لِأَهْلِ الْإِحْسَانِ فِي الْإِحْسَانِ، وَتَدْرِيباً لِأَهْلِ الْإِسَاءَةِ عَلَى الْإِسَاءَةِ',
        citationEn: 'That will deter the good from doing good, and encourage the bad in their bad pursuits. Recompense everyone according to their deserts.',
        citationUr: 'اس سے نیک لوگ نیکی سے بددل اور برے لوگ برائی پر مزید دلیر ہو جاتے ہیں۔',
        sectionId: 'sec-06'
      },
      {
        id: 'c-merit-quiet',
        labelEn: 'Thank the junior privately only, give public award to the connected peer',
        labelUr: 'جونیئر کو تنہائی میں شاباش دیں اور ظاہری ایوارڈ بااثر ساتھی کو دے دیں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Polished optics satisfy connected circles temporarily.',
        immediateImpactUr: 'وقتی طور پر بااثر حلقوں میں خوشگوار تاثر قائم رہتا ہے۔',
        secondOrderEn: 'Word leaks out; cynicism settles in and your strongest talent seeks another team.',
        secondOrderUr: 'حقیقت کھلنے پر ٹیم میں بددلی پھیلتی ہے اور قابل لوگ ادارہ چھوڑ کر چلے جاتے ہیں۔',
        citationArabic: 'وَلَا يَدْعُوَنَّكَ حَسَبُ امْرِئٍ إِلَىٰ أَنْ تُعْظِمَ مِنْ بَلَائِهِ مَا كَانَ صَغِيراً',
        citationEn: 'See to it, you do not show favours to one who has done nothing but merely counts on his family position.',
        citationUr: 'کسی کے خاندانی مرتبے کی وجہ سے اس کے معمولی کام کو بڑا نہ بناؤ۔',
        sectionId: 'sec-08'
      }
    ]
  },
  {
    id: 'crisis-workplace-sunkcost',
    track: 'workplace',
    titleEn: 'A Flawed Launch & The Tale-Teller’s Whisper',
    titleUr: 'ناکام منصوبے پر ضد اور چغل خور کی سرگوشی',
    settingEn: 'Role: Project Lead · Moment: Six Weeks Into a Broken Rollout',
    settingUr: 'کردار: پروجیکٹ لیڈ · موقع: غلط پالیسی کے چھ ہفتے بعد',
    dilemmaEn:
      'A workflow you championed is clearly hurting frontline workers, who speak bluntly in frustration. Meanwhile, an assistant privately whispers rumors about a critic’s personal life and urges you to push harder to "protect your authority."',
    dilemmaUr:
      'آپ کا شروع کردہ نیا نظام عملے کے لیے واضح تکلیف کا باعث بن رہا ہے اور لوگ تلخ لہجے میں شکایت کرتے ہیں۔ ایک معاون آپ کے کان میں ناقد کی ذاتی کمزوری کی چغلی کھاتا اور نظام پر ڈٹے رہنے کا مشورہ دیتا ہے۔ آپ کیا کریں گے؟',
    choices: [
      {
        id: 'c-sunk-rectify',
        labelEn: 'Halt the flawed policy immediately, listen calmly, and shut down the gossip',
        labelUr: 'فوراً غلط پالیسی روک کر اصلاح کریں، شکایت صبر سے سنیں اور چغل خور کو دور کریں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'Admitting the mistake stings briefly, yet workers feel respected and rumors stop dead.',
        immediateImpactUr: 'غلطی ماننا وقتی مشکل لگتا ہے مگر عملے کو عزت ملتی ہے اور چغل خوری فوراً رک جاتی ہے۔',
        secondOrderEn: 'Rapid repair restores throughput and proves safety for honest early warnings.',
        secondOrderUr: 'فوری اصلاح سے کام کی رفتار بحال ہوتی ہے اور ٹیم میں سچ بولنے کا اعتماد پیدا ہوتا ہے۔',
        citationArabic: 'وَلَا تَلَجَّنَّ فِيهِ إِذَا تَنَكَّرَ، وَلَا تَهِنَنَّ فِيهِ إِذَا اسْتَبَانَ... وَلَا تَعْجَلَنَّ إِلَىٰ تَصْدِيقِ سَاعٍ، فَإِنَّ السَّاعِيَ غَاشٌّ',
        citationEn: 'Do not insist on doing a wrong thing, nor show slackness in rectifying a wrong thing... Do not make haste in seeking confirmation of tale-telling, for the tale-teller is a deceitful person.',
        citationUr: 'غلط کام پر اصرار نہ کرو اور اس کی اصلاح میں سستی نہ دکھاؤ... چغل خور کی تصدیق میں جلدی نہ کرو کہ وہ دھوکے باز ہے۔',
        sectionId: 'sec-14'
      },
      {
        id: 'c-sunk-double',
        labelEn: 'Stay the course out of pride and reprimand the blunt critics for tone',
        labelUr: 'وقار بچانے کے لیے پرانے حکم پر اڑے رہیں اور سخت لہجے والوں کو سزا دیں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Complaints go silent in public meetings; superficial compliance rises.',
        immediateImpactUr: 'میٹنگ میں سب خاموش ہو جاتے ہیں اور بظاہر اطاعت نظر آتی ہے۔',
        secondOrderEn: 'Errors compound unseen until the entire operation stalls and truth disappears from meetings.',
        secondOrderUr: 'خرابیاں اندر ہی اندر بڑھ کر پورے کام کو ٹھپ کر دیتی ہیں اور کوئی سچ نہیں بتاتا۔',
        citationArabic: 'فَإِنَّ احْتِجَابَ الْوُلَاةِ عَنِ الرَّعِيَّةِ شُعْبَةٌ مِنَ الضِّيقِ... وَاحْتَمِلِ الْخُرْقَ مِنْهُمْ',
        citationEn: 'Bear with composure any strong language which they may use... Keep yourself aloof and you become unable to distinguish between truth and falsehood.',
        citationUr: 'لوگوں کی سخت یا بے ربط بات پر صبر کرو... عوام سے کٹ جانے سے حاکم سچ اور جھوٹ کی تمیز کھو بیٹھتا ہے۔',
        sectionId: 'sec-12'
      },
      {
        id: 'c-sunk-gossip',
        labelEn: 'Pause the rollout slowly next quarter, but use the gossip as leverage',
        labelUr: 'اصلاح اگلے سہ ماہی پر ٹال دیں مگر چغل خور کی بات کو بطور دباؤ استعمال کریں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Paranoia spreads through hallways as people notice private rumors reach leadership.',
        immediateImpactUr: 'ادارے میں خوف اور بداعتمادی پھیل جاتی ہے کہ نجی باتیں قیادت تک پہنچائی جا رہی ہیں۔',
        secondOrderEn: 'Toxic distrust outlasts the workflow issue and fractures team cohesion.',
        secondOrderUr: 'بداعتمادی کا زہر پالیسی سے بھی زیادہ نقصان پہنچاتا اور ٹیم کو توڑ دیتا ہے۔',
        citationArabic: 'وَلْيَكُنْ أَبْعَدَ رَعِيَّتِكَ مِنْكَ وَأَشْنَأَهُمْ عِنْدَكَ أَطْلَبُهُمْ لِمَعَايِبِ النَّاسِ',
        citationEn: 'Keep at a distance one who peers into the weaknesses of others... Do not bring to light that which is hidden.',
        citationUr: 'جو دوسروں کے عیوب ٹٹولے اسے خود سے دور رکھو اور پوشیدہ خامیوں کو ظاہر نہ کرو۔',
        sectionId: 'sec-04'
      }
    ]
  },
  {
    id: 'crisis-everyday-rumor',
    track: 'everyday',
    titleEn: 'Campus / Neighborhood Group Chat Rumor',
    titleUr: 'دوستوں یا محلے کے گروپ میں غیر مصدقہ افواہ',
    settingEn: 'Role: Student / Community Member · Setting: Heated Group Thread',
    settingUr: 'کردار: طالب علم / شہری · ماحول: گروپ چیٹ اور جذباتی بحث',
    dilemmaEn:
      'Someone shares a screenshot claiming a quiet volunteer broke a rule, stirring up angry pile-on comments. People expect you to chime in—and you also remember you still have an unkept promise from yesterday.',
    dilemmaUr:
      'گروپ میں کسی خاموش رضاکار کے خلاف ایک غیر مصدقہ اسکرین شاٹ آتا ہے اور سب لوگ غصے میں تبصرے کر رہے ہیں۔ دوست آپ سے بھی رائے مانگتے ہیں—اور ادھر کل کا آپ کا اپنا ایک وعدہ بھی ادھورا ہے۔ آپ کیا کریں گے؟',
    choices: [
      {
        id: 'c-day-pause',
        labelEn: 'Refuse pile-on gossip, insist on hearing full facts calmly, and go honor yesterday’s promise',
        labelUr: 'افواہ میں شامل ہونے سے انکار کریں، مکمل حقائق سننے کا کہیں اور اپنا ادھورا وعدہ پورا کریں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'Cools heated escalation immediately and shields an absent person’s dignity.',
        immediateImpactUr: 'بے جا اشتعال فوراً ٹھنڈا ہوتا ہے اور غیر موجود شخص کی عزت محفوظ رہتی ہے۔',
        secondOrderEn: 'Peers learn to trust your steadiness and word; false rumors lose oxygen.',
        secondOrderUr: 'ساتھی آپ کے توازن اور سچائی پر بھروسہ کرتے ہیں اور افواہ سازی دم توڑ دیتی ہے۔',
        citationArabic: 'وَأَوْقَفُهُمْ فِي الشُّبُهَاتِ... لَا تَحْكُمَنَّ حَتَّىٰ تَعْلَمَ... وَلَا تُخْلِفْ وَعْداً',
        citationEn: 'Do not decide before knowing full facts, weigh with care every attendant doubt... Do not make haste in seeking confirmation of tale-telling... Never break a promise.',
        citationUr: 'پورے حقائق جانے بغیر فیصلہ نہ کرو، شک کی صورت میں رک کر تحقیق کرو، چغل خوری پر یقین نہ کرو اور اپنا وعدہ ہرگز نہ توڑو۔',
        sectionId: 'sec-09'
      },
      {
        id: 'c-day-share',
        labelEn: 'Forward the screenshot "just to ask if it’s true" so you stay popular',
        labelUr: 'بس "تصدیق پوچھنے" کے نام پر اسکرین شاٹ آگے فارورڈ کر دیں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Spreads unverified humiliation even wider disguised as curiosity.',
        immediateImpactUr: 'تحقیق کے بہانے غیر مصدقہ تذلیل مزید لوگوں تک پھیل جاتی ہے۔',
        secondOrderEn: 'If facts turn out false, harm is irreversible—and others learn you treat rumors carelessly.',
        secondOrderUr: 'بعد میں بات غلط نکلنے پر نقصان ناقابلِ تلافی رہتا ہے اور آپ کا اعتبار کم ہو جاتا ہے۔',
        citationArabic: 'فَإِنَّ فِي النَّاسِ عُيُوباً الْوَالِي أَحَقُّ مَنْ سَتَرَهَا',
        citationEn: 'Do not bring to light that which is hidden... Do not make haste in seeking confirmation of tale-telling.',
        citationUr: 'جو عیوب چھپے ہیں انہیں مت کھولو اور چغل خور کی تصدیق میں جلدی نہ کرو۔',
        sectionId: 'sec-04'
      },
      {
        id: 'c-day-silent',
        labelEn: 'Say nothing and skip your inconvenient promise today to avoid stress',
        labelUr: 'چپ رہیں اور جھنجھٹ سے بچنے کے لیے آج اپنا مشکل وعدہ بھی ٹال دیں',
        outcomeTone: 'mixed',
        immediateImpactEn: 'Avoids immediate friction, but leaves both the group and your open commitment hanging.',
        immediateImpactUr: 'آج کے تنازع سے تو بچ جاتے ہیں مگر ادھورا وعدہ اور مسئلہ دونوں لٹکے رہتے ہیں۔',
        secondOrderEn: 'Small unkept promises chip away at your own reliability over time.',
        secondOrderUr: 'چھوٹے وعدوں کی خلاف ورزی آہستہ آہستہ آپ کی اپنی شخصیت کا اعتبار کم کر دیتی ہے۔',
        citationArabic: 'فَإِنَّهُ لَيْسَ مِنْ فَرَائِضِ اللَّهِ شَيْءٌ النَّاسُ أَشَدُّ عَلَيْهِ اجْتِمَاعاً مِنْ تَعْظِيمِ الْوَفَاءِ بِالْعُهُودِ',
        citationEn: 'There is nothing so noble as the fulfilment of a promise... Dispose of the day’s work that very day.',
        citationUr: 'وعدہ پورا کرنے سے بڑھ کر کوئی شریفانہ عمل نہیں... اور آج کا کام آج ہی نمٹا دو۔',
        sectionId: 'sec-13'
      }
    ]
  },
  {
    id: 'crisis-everyday-weakest',
    track: 'everyday',
    titleEn: 'Planning an Exhausting Group Event',
    titleUr: 'اجتماعی تقریب یا میٹنگ کا وقت اور کمزور کی آسانی',
    settingEn: 'Role: Organizer · Context: Community Program with Elders & Busy Parents',
    settingUr: 'کردار: منتظم · ماحول: بزرگوں اور مصروف خاندانوں کی شرکت',
    dilemmaEn:
      'You are leading a community gathering and want to impress enthusiastic friends with a two-hour marathon agenda—even though several elderly guests, tired workers, and parents with small children are attending.',
    dilemmaUr:
      'آپ ایک اجتماعی پروگرام یا میٹنگ کی قیادت کر رہے ہیں اور جوش میں طویل دو گھنٹے کا ایجنڈا رکھنا چاہتے ہیں، حالانکہ شرکاء میں معمر افراد، بیمار لوگ اور کام سے تھکے والدین بھی شامل ہیں۔ آپ کیا کریں گے؟',
    choices: [
      {
        id: 'c-pace-weakest',
        labelEn: 'Keep it crisp, warm, and paced comfortably for the frailest & busiest guest',
        labelUr: 'پروگرام کو مختصر، پُراثر اور سب سے کمزور و مصروف شریک کے لیے آسان رکھیں',
        outcomeTone: 'optimal',
        immediateImpactEn: 'Guests stay attentive, elders feel honored, and parents leave relieved rather than drained.',
        immediateImpactUr: 'سب لوگ توجہ سے شریک رہتے ہیں، بزرگ عزت محسوس کرتے ہیں اور کوئی تھکن سے بیزار نہیں ہوتا۔',
        secondOrderEn: 'Attendance and heartfelt goodwill double at the next gathering.',
        secondOrderUr: 'اگلے اجتماع میں لوگوں کا شوق، شرکت اور اپنائیت دگنی ہو جاتی ہے۔',
        citationArabic: 'وَصَلِّ بِالنَّاسِ صَلَاةَ أَضْعَفِهِمْ، وَلَا تَكُنْ مُنَفِّراً وَلَا مُضَيِّعاً',
        citationEn: 'Perform your prayers even as the weakest among you would do, and set an example of consideration... Do not grow tiresome.',
        citationUr: 'ان میں سے سب سے کمزور شخص کے مطابق نماز پڑھاؤ اور ہمدردی کی مثال قائم کرو... لوگوں کو بیزار نہ کرو۔',
        sectionId: 'sec-12'
      },
      {
        id: 'c-pace-marathon',
        labelEn: 'Run the full long schedule to showcase thoroughness',
        labelUr: 'اپنی تیاری دکھانے کے لیے پورا طویل پروگرام چلائیں',
        outcomeTone: 'failure',
        immediateImpactEn: 'Enthusiastic insiders applaud early, while tired elders and working families slip away.',
        immediateImpactUr: 'چند پرجوش لوگ تو خوش رہتے ہیں مگر تھکے ہوئے بزرگ اور والدین آہستہ آہستہ اٹھ کر چلے جاتے ہیں۔',
        secondOrderEn: 'People begin dreading future gatherings instead of feeling welcomed.',
        secondOrderUr: 'لوگ آئندہ ایسی تقاریب یا اجلاسوں میں آنے سے کترانے لگتے ہیں۔',
        citationArabic: 'فَإِنَّ فِي الْقَوْمِ ذَا الْحَاجَةِ وَذَا السَّقَمِ',
        citationEn: 'Do not let it be so lengthy as to cause discomfort or raise dislike, for in the congregation there may be invalids and those with pressing affairs.',
        citationUr: 'ایسی لمبی نہ کرو کہ لوگ بیزار ہو جائیں، کیونکہ مجمع میں بیمار اور ضروری کام والے بھی ہوتے ہیں۔',
        sectionId: 'sec-12'
      }
    ]
  }
];

export const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  {
    id: 'diag-candor',
    pillarEn: 'Advisory Candor',
    pillarUr: 'مشاورتی سچائی',
    promptEn: 'People around me feel safe telling me harsh truths without sugarcoating or fear of bruised ego.',
    promptUr: 'میرے اردگرد کے لوگ خوشامد کے بغیر کڑوا سچ بلا خوف میرے سامنے کہہ سکتے ہیں۔',
    lowScoreWarningEn: 'Danger of flattery echo-chambers blinding leadership to mounting errors.',
    lowScoreWarningUr: 'خطرہ: خوشامد کا حصار قیادت کو اصل خرابیوں سے اندھا کر سکتا ہے۔',
    sectionId: 'sec-05'
  },
  {
    id: 'diag-gossip',
    pillarEn: 'Anti-Gossip & Shielding',
    pillarUr: 'چغل خوری کا رد اور پردہ پوشی',
    promptEn: 'We refuse unverified rumors and resolve personal mistakes privately rather than shaming people publicly.',
    promptUr: 'ہمارے ہاں غیبت و چغل خوری پر یقین نہیں کیا جاتا اور ذاتی خامیوں پر پردہ ڈالا جاتا ہے۔',
    lowScoreWarningEn: 'Informers and public fault-hunting erode psychological safety and breed distrust.',
    lowScoreWarningUr: 'خطرہ: عیب جوئی اور افواہیں باہمی اعتماد کو اندر سے تباہ کر دیتی ہیں۔',
    sectionId: 'sec-04'
  },
  {
    id: 'diag-merit',
    pillarEn: 'Merit Over Pedigree',
    pillarUr: 'نسب کے بجائے حقیقی کارنامے کی قدر',
    promptEn: 'Recognition and rewards strictly track genuine deeds rather than rank, lineage, or closeness to power.',
    promptUr: 'تعریف اور انعام صرف خاندانی یا سماجی تعلق کے بجائے حقیقی محنت اور کارنامے پر ملتا ہے۔',
    lowScoreWarningEn: 'Treating good and bad alike deters diligent contributors and emboldens slackers.',
    lowScoreWarningUr: 'خطرہ: نیک و بد کو برابر سمجھنے سے محنتی افراد دل برداشتہ ہو جاتے ہیں۔',
    sectionId: 'sec-06'
  },
  {
    id: 'diag-capacity',
    pillarEn: 'Capacity Before Extraction',
    pillarUr: 'وصولی سے پہلے صلاحیت کی تعمیر',
    promptEn: 'We invest in people’s tools, health, and recovery before demanding higher output or sacrifice.',
    promptUr: 'زیادہ کام یا نتائج مانگنے سے پہلے لوگوں کی سہولیات، آرام اور صلاحیت سنوارنے پر توجہ دی جاتی ہے۔',
    lowScoreWarningEn: 'Feverish short-term extraction exhausts contributors and collapses long-term capacity.',
    lowScoreWarningUr: 'خطرہ: بغیر مدد کے مسلسل مطالبہ پیداواری بنیاد کو تباہ کر دیتا ہے۔',
    sectionId: 'sec-10'
  },
  {
    id: 'diag-fiscal',
    pillarEn: '100% Fiscal Transparency',
    pillarUr: '۱۰۰ فیصد مالی شفافیت اور وضاحت',
    promptEn: 'Shared funds, budgets, and expenses are cleanly accounted for—and any suspicion is met with prompt open explanation.',
    promptUr: 'مشترکہ فنڈز اور بجٹ کا پورا حساب صاف ہے، اور شک پیدا ہونے پر فوراً کھلی وضاحت کی جاتی ہے۔',
    lowScoreWarningEn: 'Secrecy around money turns small misunderstandings into legitimacy crises.',
    lowScoreWarningUr: 'خطرہ: مالی ابہام اور خاموشی عوامی اعتماد کو تیزی سے ختم کر دیتی ہے۔',
    sectionId: 'sec-13'
  },
  {
    id: 'diag-access',
    pillarEn: 'Direct Frontline Access',
    pillarUr: 'بلا رکاوٹ براہِ راست رسائی',
    promptEn: 'Leaders stay accessible to ordinary members without hiding behind layers of gatekeepers or busy schedules.',
    promptUr: 'ذمہ داران عام افراد کی بات سننے کے لیے موجود رہتے ہیں اور درمیانی رکاوٹوں میں نہیں چھپتے۔',
    lowScoreWarningEn: 'Prolonged aloofness creates wrong perspectives where truth and falsehood look identical.',
    lowScoreWarningUr: 'خطرہ: عوام سے دوری حاکم میں غلط تناظر اور لاعلمی پیدا کر دیتی ہے۔',
    sectionId: 'sec-12'
  },
  {
    id: 'diag-same-day',
    pillarEn: 'Same-Day Closure & Timing',
    pillarUr: 'آج کا کام آج اور بروقت اصلاح',
    promptEn: 'Urgent grievances are resolved promptly today, and flawed policies are corrected immediately rather than defended by ego.',
    promptUr: 'ضروری شکایات آج ہی نمٹائی جاتی ہیں اور غلط پالیسی پر ضد کے بجائے فوراً اصلاح کی جاتی ہے۔',
    lowScoreWarningEn: 'Sunk-cost stubbornness and backlog delays turn minor issues into systemic hostility.',
    lowScoreWarningUr: 'خطرہ: ٹال مٹول اور غلطی پر ہٹ دھرمی چھوٹے مسائل کو بڑا بحران بنا دیتی ہے۔',
    sectionId: 'sec-14'
  },
  {
    id: 'diag-weakest',
    pillarEn: 'Weakest-Member Calibration',
    pillarUr: 'سب سے کمزور فرد کی آسانی کا معیار',
    promptEn: 'Meetings, expectations, and support reach silent, distant, or burdened people rather than favoring only the loudest.',
    promptUr: 'اجلاس اور امداد صرف شور مچانے والوں تک نہیں بلکہ خاموش اور دور افتادہ کمزوروں تک پہنچتی ہے۔',
    lowScoreWarningEn: 'Center-bias starves quiet vulnerable members and weakens collective moral standing.',
    lowScoreWarningUr: 'خطرہ: خاموش ضرورت مندوں کی غفلت کسی بھی معاشرے کے وقار کو گرا دیتی ہے۔',
    sectionId: 'sec-11'
  },
  {
    id: 'diag-covenant',
    pillarEn: 'Unconditional Promise-Keeping',
    pillarUr: 'عہد و پیمان کی مکمل پاسداری',
    promptEn: 'Commitments made—even under pressure or to difficult counterparts—are honored faithfully without slick excuses.',
    promptUr: 'کیے گئے وعدے—چاہے مشکل ہی کیوں نہ ہوں—بغیر حیلوں بہانوں کے پورے کیے جاتے ہیں۔',
    lowScoreWarningEn: 'Breaking promises destroys credibility faster than any external rival.',
    lowScoreWarningUr: 'خطرہ: وعدہ خلافی تمام تعلقات اور ادارہ جاتی اعتبار کو تباہ کر دیتی ہے۔',
    sectionId: 'sec-13'
  },
  {
    id: 'diag-anger',
    pillarEn: 'Anger & Ego Restraint',
    pillarUr: 'غصے اور انا پر مکمل ضبط',
    promptEn: 'In tense conflicts, leaders restrain harsh words and impulsive retaliation, never gloating over penalties.',
    promptUr: 'تنازع کے وقت ہاتھ اور زبان قابو میں رہتے ہیں اور کسی کو سزا یا تنبیہ پر خوشی نہیں منائی جاتی۔',
    lowScoreWarningEn: 'Reactive anger multiplies worries and alienates conscientious allies.',
    lowScoreWarningUr: 'خطرہ: غصے میں ردعمل صرف پریشانیوں اور نفرتوں میں اضافہ کرتا ہے۔',
    sectionId: 'sec-02'
  }
];

export const RECALL_CHALLENGES: RecallChallenge[] = [
  {
    id: 'rec-miser',
    scenarioEn: 'During a city budget crunch, an advisor whispers: "Cut the winter relief fund for distant elderly residents—we need to hoard reserves in case trouble comes."',
    scenarioUr: 'بجٹ کی تنگی میں ایک مشیر کہتا ہے: "دور دراز کے معمر غرباء کا وظیفہ بند کر دو، کل کو ہمیں خود ضرورت پڑ سکتی ہے۔"',
    questionEn: 'Which diagnostic flaw from Section 05 & 11 is occurring?',
    questionUr: 'اس مشورے میں باب ۵ اور ۱۱ کی کون سی خرابی نمایاں ہے؟',
    options: [
      { id: 'a', textEn: 'Miserly Counsel (frightens of poverty) + Center-Bias Neglect', textUr: 'کنجوس مشیر (افلاس کا خوف) اور دور کے غرباء کی حق تلفی', isCorrect: true },
      { id: 'b', textEn: 'Premature Haste in Treaty Signing', textUr: 'معاہدے میں قبل از وقت جلد بازی', isCorrect: false },
      { id: 'c', textEn: 'Excessive Public Praise', textUr: 'ضرورت سے زیادہ عوامی تعریف', isCorrect: false }
    ],
    explanationEn: 'Imam Ali warns never to take counsel from a miser—who frightens you of poverty and distrusts God—and insists distant poor hold rights identical to nearby citizens.',
    explanationUr: 'امام علیؑ نے کنجوس سے مشورہ لینے سے منع فرمایا کیونکہ وہ افلاس کا خوف دلاتا ہے، اور دور و نزدیک کے غرباء کا حق برابر قرار دیا۔',
    sectionId: 'sec-05'
  },
  {
    id: 'rec-masses',
    scenarioEn: 'A leader grants tax loopholes and prime contracts to 20 influential donors so they praise him on TV, while frontline workers’ wages stagnate.',
    scenarioUr: 'ایک سربراہ ۲۰ بااثر افراد کو خاص ٹھیکے اور ٹیکس چھوٹ دیتا ہے تاکہ وہ میڈیا پر تعریف کریں، جبکہ عام محنت کشوں کے حالات بگڑ رہے ہیں۔',
    questionEn: 'What does Imam Ali’s Legitimacy Equation predict will happen in crisis?',
    questionUr: 'امام علیؑ کے جوازِ حکومت کے قانون کے مطابق مصیبت کے وقت کیا ہوگا؟',
    options: [
      { id: 'a', textEn: 'The wealthy donors will rescue the administration smoothly', textUr: 'بااثر طبقہ فوراً آگے بڑھ کر حکومت کو بچا لے گا', isCorrect: false },
      { id: 'b', textEn: 'Elites will side-track justice and offer no gratitude, while mass discontent collapses support', textUr: 'خواص انصاف سے بھاگ نکلیں گے اور عام عوام کی ناراضی ان کی خوشنودی بیکار کر دے گی', isCorrect: true },
      { id: 'c', textEn: 'Neutrality preserves stability indefinitely', textUr: 'غیر جانبداری سے نظام ہمیشہ چلتا رہے گا', isCorrect: false }
    ],
    explanationEn: 'Section 04 explicitly warns: the discontent of the masses sterilises the contentment of the privileged few, who grow restive in trials and show zero gratitude.',
    explanationUr: 'باب ۴ کا دوٹوک فیصلہ ہے: عوام کی ناراضی چند خواص کی خوشنودی کو بیکار کر دیتی ہے، اور خواص مصیبت میں ساتھ چھوڑ دیتے ہیں۔',
    sectionId: 'sec-04'
  },
  {
    id: 'rec-gossip',
    scenarioEn: 'An employee brings you screenshots of a colleague’s private mistakes unrelated to work, saying "I only tell you because I care about your reputation."',
    scenarioUr: 'ایک ساتھی آپ کے پاس دوسرے کی ذاتی کمزوری کی خبر لاتا ہے اور کہتا ہے: "میں تو صرف آپ کی خیرخواہی میں بتا رہا ہوں۔"',
    questionEn: 'How does Section 04 command you to classify and treat this messenger?',
    questionUr: 'باب ۴ کے مطابق اس شخص کو کیا سمجھنا اور اس سے کیا سلوک کرنا چاہیے؟',
    options: [
      { id: 'a', textEn: 'Reward their vigilance and investigate hidden lives', textUr: 'اس کی ہوشیاری کی تعریف کر کے چھپے عیوب کھوجیں', isCorrect: false },
      { id: 'b', textEn: 'Distance them immediately: the tale-teller is a deceiver in the garb of a friend', textUr: 'اسے فوراً دور کریں: چغل خور دوست کے لباس میں مکار دھوکے باز ہے', isCorrect: true },
      { id: 'c', textEn: 'Broadcast the private flaw as an example', textUr: 'عبرت کے لیے وہ ذاتی عیب سب کو بتا دیں', isCorrect: false }
    ],
    explanationEn: 'Section 04 calls the fault-hunter/tale-teller "a deceitful person appearing in the garb of a friend" and commands leaders to shield hidden flaws while fixing only public harm.',
    explanationUr: 'باب ۴ میں چغل خور کو دوست کے بھیس میں دھوکے باز قرار دیا گیا اور پوشیدہ عیوب پر پردہ ڈالنے کا حکم ہے۔',
    sectionId: 'sec-04'
  },
  {
    id: 'rec-pay',
    scenarioEn: 'A city cuts inspectors’ salaries in half to "save money," then sends angry moral memos threatening punishments if anyone takes bribes.',
    scenarioUr: 'ایک ادارہ پیسے بچانے کے لیے نگران عملے کی تنخواہ آدھی کر دیتا ہے، اور پھر رشوت کے خلاف سخت اخلاقی نوٹس جاری کرتا ہے۔',
    questionEn: 'Which safeguard in Section 09 is missing here?',
    questionUr: 'اس طرزِ عمل میں باب ۹ کا کون سا بنیادی ستون غائب ہے؟',
    options: [
      { id: 'a', textEn: 'Sufficiency pay to remove structural temptation before silent auditing', textUr: 'لالچ ختم کرنے کے لیے باوقار تنخواہ + آزمائش + خفیہ نگرانی کا امتزاج', isCorrect: true },
      { id: 'b', textEn: 'Replacing courts with open speeches', textUr: 'عدالتوں کی جگہ صرف تقریریں کرنا', isCorrect: false },
      { id: 'c', textEn: 'Allowing inspectors to collect fees directly from subordinates', textUr: 'عملے کو ماتحتوں سے وصولی کی اجازت دینا', isCorrect: false }
    ],
    explanationEn: 'Section 09 states: contented living helps self-purification so officers feel no urge to tax subordinates or misappropriate public funds—then silent audits confirm genuine honesty.',
    explanationUr: 'باب ۹ کے مطابق آسودہ رزق پاکیزگیٔ نفس میں مددگار ہوتا ہے تاکہ کوئی غبن نہ کرے، اور اس کے بعد خفیہ آڈٹ سے نگرانی کی جاتی ہے۔',
    sectionId: 'sec-09'
  },
  {
    id: 'rec-timing',
    scenarioEn: 'A team realizes mid-project that a new policy is harming customers, yet refuses to withdraw it because "we already spent six months building it."',
    scenarioUr: 'ایک ٹیم کو احساس ہو جاتا ہے کہ نئی پالیسی صارفین کو نقصان پہنچا رہی ہے، مگر اس لیے واپس نہیں لیتی کہ "اس پر چھ ماہ لگ چکے ہیں۔"',
    questionEn: 'Which two quadrants of Section 14’s Timing & Correction Matrix are being violated?',
    questionUr: 'یہاں باب ۱۴ کے وقت اور اصلاحِ خطا کے کون سے دو اصول ٹوٹ رہے ہیں؟',
    options: [
      { id: 'a', textEn: 'Insisting on a wrong thing + showing slackness in rectifying it', textUr: 'غلط بات پر اصرار اور اس کی اصلاح میں سستی دکھانا', isCorrect: true },
      { id: 'b', textEn: 'Accepting genuine peace too eagerly', textUr: 'صلح کی پیشکش جلدی قبول کر لینا', isCorrect: false },
      { id: 'c', textEn: 'Delegating to probation-tested heads', textUr: 'باصلاحیت سربراہان کو ذمہ داری دینا', isCorrect: false }
    ],
    explanationEn: 'Section 14 warns directly against sunk-cost ego: "Do not insist on doing a wrong thing, nor show slackness in rectifying a wrong thing."',
    explanationUr: 'باب ۱۴ میں واضح حکم ہے: کسی غلط بات پر اصرار نہ کرو اور غلطی کی اصلاح میں ہرگز سستی نہ دکھاؤ۔',
    sectionId: 'sec-14'
  },
  {
    id: 'rec-suspicion',
    scenarioEn: 'Public rumors claim money from a charity treasury went missing. The director knows the records are clean, so he decides to say nothing and wait for chatter to die down.',
    scenarioUr: 'خیراتی فنڈ کے متعلق عوام میں بدگمانی پھیلتی ہے؛ منتظم جانتا ہے کہ حساب صاف ہے، اس لیے وہ خاموش رہتا ہے کہ بات خود ہی ٹھنڈی ہو جائے۔',
    questionEn: 'What does Section 13 prescribe instead of silence?',
    questionUr: 'باب ۱۳ خاموشی کے بجائے کیا لازمی قرار دیتا ہے؟',
    options: [
      { id: 'a', textEn: 'Come out openly (fa-aṣḥir lahum), explain your reasoning transparently, and remove suspicions', textUr: 'کھل کر سامنے آئیں، حساب اور دلیل واضح کریں اور عوامی شکوک فوراً دور کریں', isCorrect: true },
      { id: 'b', textEn: 'Arrest anyone who asks questions', textUr: 'سوال اٹھانے والوں پر پابندی لگا دیں', isCorrect: false },
      { id: 'c', textEn: 'Keep financial details exclusively inside the inner circle', textUr: 'مالی تفصیلات صرف قریبی حلقے تک محدود رکھیں', isCorrect: false }
    ],
    explanationEn: 'Imam Ali commands: "If at any time people suspect that you have been unjust to them in any respect, disclose your mind to them and remove their suspicions."',
    explanationUr: 'امام علیؑ کا فرمان ہے: اگر کبھی عوام کو تمہاری ناانصافی کا شک گزرے تو اپنا دل و حساب کھول کر رکھ دو اور ان کے شکوک دور کر دو۔',
    sectionId: 'sec-13'
  }
];

export const DISCUSSION_KITS: DiscussionKit[] = [
  {
    id: 'kit-dignity',
    titleEn: 'Week 01 · Equal in Creation & Judging Ourselves',
    titleUr: 'ہفتہ ۱ · تخلیقی مساوات اور خود احتسابی',
    durationLabelEn: '15-Minute Family / Team Roundtable · Sec 01 & 02',
    durationLabelUr: '۱۵ منٹ خاندانی / ٹیم نشست · ابواب ۱ اور ۲',
    anchorArabic: 'فَإِنَّهُمْ صِنْفَانِ: إِمَّا أَخٌ لَكَ فِي الدِّينِ، وَإِمَّا نَظِيرٌ لَكَ فِي الْخَلْقِ',
    anchorQuoteEn: 'The citizens of the state are of two categories: either your brethren in religion or your brethren in kind.',
    anchorQuoteUr: 'ریاست کے شہری دو قسم کے ہیں: یا تو دین میں تمہارے بھائی یا تخلیق میں تمہارے برابر انسان۔',
    promptsEn: [
      'Kids (8–13): When someone outside your close group makes a mistake at school, how can you show fairness instead of laughing or getting mean?',
      'Youth / Adults: What is one standard we harshly critique in public figures or bosses that we sometimes ignore in ourselves?',
      'Group Question: What is the difference between correcting someone out of care vs. enjoying seeing them punished?'
    ],
    promptsUr: [
      'بچے (۸ تا ۱۳ سال): جب کوئی ایسا ساتھی غلطی کرے جو آپ کا قریبی دوست نہیں، تو مذاق اڑانے یا غصہ کرنے کے بجائے آپ نرمی کیسے دکھا سکتے ہیں؟',
      'نوجوان و بالغ: وہ کون سا اصول ہے جس پر ہم دوسروں یا لیڈروں پر سخت تنقید کرتے ہیں مگر خود اپنی روزمرہ عادتوں میں نظر انداز کر دیتے ہیں؟',
      'اجتماعی سوال: کسی کو ہمدردی سے درست کرنے اور کسی کی سزا پر خوش ہونے میں کیا فرق ہے؟'
    ],
    weeklyPledgeEn: 'This week, when someone slips up in front of us, pause reactive blame and respond with calm correction.',
    weeklyPledgeUr: 'اس ہفتے جب کوئی غلطی کرے تو طعنہ یا غصہ روک کر سکون اور وقار سے اصلاح کریں گے۔',
    sectionId: 'sec-02'
  },
  {
    id: 'kit-gossip-truth',
    titleEn: 'Week 02 · Shielding Flaws & Welcoming Bitter Truth',
    titleUr: 'ہفتہ ۲ · عیوب پر پردہ اور کڑوا سچ سننے کا حوصلہ',
    durationLabelEn: '15-Minute Family / Team Roundtable · Sec 04 & 05',
    durationLabelUr: '۱۵ منٹ خاندانی / ٹیم نشست · ابواب ۴ اور ۵',
    anchorArabic: 'لْيَكُنْ آثَرُهُمْ عِنْدَكَ أَقْوَلَهُمْ بِمُرِّ الْحَقِّ لَكَ',
    anchorQuoteEn: 'Show preference to them who have a habitual regard for truth, however trying their truth may prove to be.',
    anchorQuoteUr: 'ان لوگوں کو ترجیح دو جو سچ بولنے کے عادی ہوں، چاہے ان کا سچ کتنا ہی کڑوا کیوں نہ لگے۔',
    promptsEn: [
      'Kids: Why does Imam Ali call a gossip "a deceiver wearing the costume of a friend"?',
      'Youth / Adults: Have we unintentionally trained people around us to hide bad news or give us comfortable flattery?',
      'Team / Home Check: How should we react the next time someone respectfully points out a blind spot we have?'
    ],
    promptsUr: [
      'بچے: امام علیؑ نے چغل خور کو "دوست کے لباس میں دھوکے باز" کیوں کہا ہے؟',
      'نوجوان و بالغ: کیا ہم نے کبھی انجانے میں اپنے اردگرد لوگوں کو یہ سکھا دیا کہ وہ ہمیں کڑوا سچ نہ بتائیں بلکہ صرف خوشامد کریں؟',
      'گھر / ٹیم کا جائزہ: اگر کل کوئی ہمیں ادب سے ہماری کوئی غلطی یاد دلائے تو ہمارا ردعمل کیسا ہونا چاہیے؟'
    ],
    weeklyPledgeEn: 'Shut down one rumor kindly this week, and ask one trusted person: "What truth am I avoiding hearing?"',
    weeklyPledgeUr: 'اس ہفتے ایک افواہ کو آگے بڑھنے سے روکیں اور کسی دیانتدار دوست سے پوچھیں: "میں کون سی سچی بات سننے سے کترا رہا ہوں؟"',
    sectionId: 'sec-05'
  },
  {
    id: 'kit-fiscal-trust',
    titleEn: 'Week 03 · Money as Public Trust & 100% Answerability',
    titleUr: 'ہفتہ ۳ · مال بطور امانت اور کھلی مالی جوابدہی',
    durationLabelEn: '15-Minute Family / Team Roundtable · Sec 10, 11 & 13',
    durationLabelUr: '۱۵ منٹ خاندانی / ٹیم نشست · ابواب ۱۰، ۱۱ اور ۱۳',
    anchorArabic: 'وَإِنْ ظَنَّتِ الرَّعِيَّةُ بِكَ حَيْفاً فَأَصْحِرْ لَهُمْ بِعُذْرِكَ',
    anchorQuoteEn: 'If at any time people suspect that you have been unjust to them, disclose your mind to them and remove their suspicions.',
    anchorQuoteUr: 'اگر کسی وقت لوگوں کو شک گزرے کہ تم نے ان سے ناانصافی کی ہے تو کھل کر وضاحت پیش کرو اور ان کے شکوک دور کر دو۔',
    promptsEn: [
      'Kids: Why must a leader build up the farmer’s garden BEFORE asking for apples (taxes)?',
      'Youth / Adults: Why does Imam Ali pair generous salaries with silent audits and open disclosure when suspicion arises?',
      'Civic Reflection: How would our school, community fund, or workplace change if leaders disclosed explanations proactively before anyone demanded them?'
    ],
    promptsUr: [
      'بچے: باغ سے پھل مانگنے سے پہلے درخت اور مٹی کی دیکھ بھال کرنا کیوں ضروری ہے؟',
      'نوجوان و بالغ: امام علیؑ نے اچھی تنخواہ کے ساتھ خفیہ نگرانی اور شک پر کھلی وضاحت کو ایک ساتھ کیوں رکھا؟',
      'اجتماعی غور: اگر ہمارے ادارے اور کمیونٹی فنڈز سوال اٹھنے سے پہلے ہی حساب کھل کر پیش کریں تو اعتماد میں کیا فرق آئے گا؟'
    ],
    weeklyPledgeEn: 'Audit one shared responsibility, budget, or time pledge we hold, and communicate transparently before anyone worries.',
    weeklyPledgeUr: 'اپنی کسی مشترکہ ذمہ داری یا حساب کا جائزہ لے کر کسی کے پوچھنے سے پہلے شفاف وضاحت پیش کریں گے۔',
    sectionId: 'sec-13'
  },
  {
    id: 'kit-timing-promises',
    titleEn: 'Week 04 · Mastering Timing, Same-Day Action & Promises',
    titleUr: 'ہفتہ ۴ · بروقت اقدام، آج کا کام آج اور وعدے کی حرمت',
    durationLabelEn: '15-Minute Family / Team Roundtable · Sec 12, 13 & 14',
    durationLabelUr: '۱۵ منٹ خاندانی / ٹیم نشست · ابواب ۱۲، ۱۳ اور ۱۴',
    anchorArabic: 'وَلَا تَعْجَلَنَّ بِأَمْرٍ قَبْلَ أَوَانِهِ، وَلَا تُسَاقِطَنَّ فِيهِ عِنْدَ إِمْكَانِهِ',
    anchorQuoteEn: 'Do not make haste before its time, nor put it off when the right moment arrives. Dispose of the day’s work that very day.',
    anchorQuoteUr: 'وقت سے پہلے جلد بازی نہ کرو اور صحیح وقت پر سستی نہ دکھاؤ۔ ہر دن کا کام اسی دن نمٹا دو۔',
    promptsEn: [
      'Kids: Pick one promise you made to a friend or parent—why is keeping even small promises so important?',
      'Youth / Adults: In your life right now, where are you procrastinating ("putting off the ripe moment") vs. stubbornly insisting on something wrong?',
      'Pace Check: Where can we slow down or simplify a shared family/team routine to match the weakest, most tired person among us?'
    ],
    promptsUr: [
      'بچے: چھوٹے وعدے بھی پورا کرنا اتنا ضروری کیوں ہے؟',
      'نوجوان و بالغ: اس وقت آپ کی زندگی میں کون سا صحیح کام ٹل رہا ہے اور کس غلط ضد کو فوراً چھوڑنے کی ضرورت ہے؟',
      'ہمدردی کا معیار: ہم اپنے گھر یا ٹیم کے معمولات کو سب سے زیادہ تھکے ہوئے فرد کے لیے کیسے آسان بنا سکتے ہیں؟'
    ],
    weeklyPledgeEn: 'Pick one overdue task to finish today, and fix one small mistake quickly without making excuses.',
    weeklyPledgeUr: 'آج ایک رکا ہوا ضروری کام مکمل کریں اور ایک غلطی کو بغیر بہانوں کے فوراً درست کریں۔',
    sectionId: 'sec-14'
  }
];

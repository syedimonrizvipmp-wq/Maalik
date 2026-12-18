import {
  HistoricalMilestone,
  RhetoricalStage,
  SectionAgeLenses,
  ThinkerComparison
} from '../types/letter';

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    id: 'hist-egypt-crisis',
    dateLabelEn: '38 AH · 658 CE · Crisis Trigger',
    dateLabelUr: '۳۸ ہجری · ۶۵۸ء · بحران کا آغاز',
    titleEn: 'Egypt Fractured After Governor Assassination',
    titleUr: 'گورنر محمد بن ابی بکر کی شہادت اور مصر کی بے چینی',
    crisisTriggerEn:
      'Following the turbulent ouster and killing of Muhammad ibn Abi Bakr, Egypt was torn by armed factions, anxious tax farmers, and distrust between garrisons and townspeople.',
    crisisTriggerUr:
      'محمد بن ابی بکر کی شہادت کے بعد مصر مسلح گروہ بندی، خراج کے خوف اور فوج و شہریوں کے درمیان شدید بداعتمادی کا شکار تھا۔',
    letterResponseEn:
      'Imam Ali commissions Malik al-Ashtar not as a conqueror ("not a predatory beast") but as a restorer whose opening duty is winning consent and mending mutual hatred.',
    letterResponseUr:
      'امام علیؑ نے مالک اشتر کو فاتح یا درندہ بن کر نہیں بلکہ نفرت کی گرہ کھولنے اور عوامی اعتماد بحال کرنے کا عہد نامہ دے کر روانہ کیا۔',
    sectionId: 'sec-02'
  },
  {
    id: 'hist-elite-pressure',
    dateLabelEn: 'Garrison & Landed Notables',
    dateLabelUr: 'اشرافیہ اور بااثر حلقوں کا دباؤ',
    titleEn: 'Fending Off Opportunistic Factions & Relatives',
    titleUr: 'مقامی خواص اور قریبی عزیزوں کے ناجائز مطالبات',
    crisisTriggerEn:
      'Provincial elites and incoming governor entourages routinely demanded land grants, tax exemptions, and private immunity in exchange for nominal loyalty.',
    crisisTriggerUr:
      'صوبائی اشرافیہ اور نئے حکمران کا حلقہ عموماً زمین کی جاگیروں، ٹیکس معافی اور قانونی استثناء کے بدلے وفاداری کا سودا کرتے تھے۔',
    letterResponseEn:
      'Letter 53 lays down a bright red line: the discontent of the common masses sterilises elite satisfaction—never grant even a small plot of land to any relative.',
    letterResponseUr:
      'خط ۵۳ میں واضح حد کھینچ دی گئی: عوام کی ناراضی خواص کی خوشنودی بیکار کر دیتی ہے، اور کسی رشتے دار کو زمین کا ایک ٹکڑا بھی نہ دیا جائے۔',
    sectionId: 'sec-04'
  },
  {
    id: 'hist-nile-tax',
    dateLabelEn: 'Nile Flood Economy',
    dateLabelUr: 'نیل کی زراعت اور خراج کا نظام',
    titleEn: 'Preventing Famine Through Irrigation & Tax Forgiveness',
    titleUr: 'قحط سے بچاؤ کے لیے آبپاشی اور ٹیکس میں نرمی',
    crisisTriggerEn:
      'Because Egypt’s revenue depended entirely on Nile flooding cycles, rigid central tax demands during low floods drove peasants off the land and starved towns.',
    crisisTriggerUr:
      'مصر کی آمدنی دریائے نیل کے سیلاب سے جڑی تھی؛ خشک سالی یا آفت میں سخت ٹیکس وصولی کسانوں کو کھیت چھوڑنے پر مجبور کر دیتی تھی۔',
    letterResponseEn:
      'Imam Ali reverses imperial extraction: prioritize cultivating the soil over collecting taxes, and cut land revenue automatically after drought, flood, or crop blight.',
    letterResponseUr:
      'امام علیؑ نے شاہی وصولی کا اصول الٹ دیا: ٹیکس سے پہلے زمین کی آبادی مقدم رکھو اور آفات میں فوراً خراج کم کر دو۔',
    sectionId: 'sec-10'
  },
  {
    id: 'hist-judges-scribes',
    dateLabelEn: 'Provincial Courts & Chancery',
    dateLabelUr: 'عدالتیں اور سرکاری دیوان',
    titleEn: 'Insulating Courts & Auditors from Bribery',
    titleUr: 'عدلیہ اور خزانے کو رشوت و دباؤ سے محفوظ بنانا',
    crisisTriggerEn:
      'Underpaid provincial clerks and judges routinely squeezed litigants and subordinated workers to survive, concealing grievances from the distant capital.',
    crisisTriggerUr:
      'کم تنخواہ والے مقامی قاضی اور محرر گزارے کے لیے سائلین اور ماتحتوں سے وصولی کرتے اور اصل شکایات اوپر تک نہ پہنچنے دیتے تھے۔',
    letterResponseEn:
      'Appoint only probation-tested officials, raise salaries high enough for contented living, conduct quiet audits, and hold unguarded open conferences for the poor.',
    letterResponseUr:
      'آزمائش کے بعد تقرری، معقول تنخواہ، خفیہ نگرانی اور محافظوں کے بغیر کھلی عوامی کچہریاں قائم کی جائیں۔',
    sectionId: 'sec-09'
  },
  {
    id: 'hist-treaty-frontier',
    dateLabelEn: 'Levantine Border Tension',
    dateLabelUr: 'سرحدی کشیدگی اور سفارتکاری',
    titleEn: 'Peaceful Restraint Coupled with Strategic Vigilance',
    titleUr: 'صلح کا خیرمقدم مگر معاہدے کے بعد مکمل بیداری',
    crisisTriggerEn:
      'With rival Syrian forces pressing on Egypt’s eastern frontier, a reckless governor could either trap the province in endless war or be ambushed during a fake truce.',
    crisisTriggerUr:
      'مشرقی سرحد پر جنگی دباؤ کے باعث جلد باز گورنر یا تو بے مقصد جنگ میں الجھتا یا جھوٹی صلح کے دھوکے میں مارا جاتا۔',
    letterResponseEn:
      'Accept genuine offers of peace for public relief, keep strict military readiness after signing, and never break a single covenant even toward an adversary.',
    letterResponseUr:
      'امن کی پیشکش قبول کرو، معاہدے کے بعد چوکنا رہو، مگر اپنا وعدہ دشمن کے ساتھ بھی ہرگز نہ توڑو۔',
    sectionId: 'sec-13'
  }
];

export const THINKER_COMPARISONS: ThinkerComparison[] = [
  {
    id: 'comp-legitimacy',
    dimensionEn: 'Source of Ruler Legitimacy',
    dimensionUr: 'حکمران کے اقتدار اور جواز کی بنیاد',
    imamAliEn: 'Consent and trust of the common masses; the privileged few cannot save an unjust ruler.',
    imamAliUr: 'عام عوام کی رضا اور اعتماد؛ چند مراعات یافتہ خواص کسی ظالم کو نہیں بچا سکتے۔',
    machiavelliEn: 'Managing elite nobles and balancing fear so neither faction conspires successfully.',
    machiavelliUr: 'اشرافیہ کی طاقت کو قابو میں رکھنا اور خوف کا توازن برقرار رکھنا تاکہ بغاوت نہ ہو۔',
    aristotleKautilyaEn: 'Aristotle: Constitutional mixed polity serving the common good. Kautilya: Disciplined stability of the seven limbs of state.',
    aristotleKautilyaUr: 'ارسطو: مشترکہ بھلائی پر مبنی متوازن آئین۔ کوٹلیہ: ریاست کے سات ستونوں کا منظم استحکام۔',
    sectionId: 'sec-04'
  },
  {
    id: 'comp-fear-love',
    dimensionEn: 'Fear vs. Affection in Authority',
    dimensionUr: 'اقتدار میں خوف بمقابلہ محبت و شفقت',
    imamAliEn: 'Do not be a predatory beast; govern with tenderness and mercy—fearful coercion shortens the state’s life.',
    imamAliUr: 'پھاڑ کھانے والا درندہ نہ بنو؛ شفقت اور عدل سے دل جیتو کیونکہ جبر حکومت کی عمر کم کر دیتا ہے۔',
    machiavelliEn: 'Famous maxim: Since love is fickle and fear holds via dread of punishment, it is safer to be feared than loved.',
    machiavelliUr: 'میکیاولی کا مشہور قول: محبت بدل جاتی ہے، مگر سزا کا خوف پائیدار رہتا ہے اس لیے ڈر پیدا کرنا محفوظ ہے۔',
    aristotleKautilyaEn: 'Aristotle warns tyranny ruled by fear is shortest-lived; Kautilya pairs firm punishment with paternal care for prosperity.',
    aristotleKautilyaUr: 'ارسطو کے نزدیک خوف پر مبنی آمریت سب سے کم عمر ہوتی ہے؛ کوٹلیہ سخت سزا کے ساتھ معاشی فلاح پر زور دیتا ہے۔',
    sectionId: 'sec-02'
  },
  {
    id: 'comp-tax',
    dimensionEn: 'Taxation & Economic Base',
    dimensionUr: 'ٹیکس وصولی اور معاشی بنیاد',
    imamAliEn: 'Cultivating the land and helping producers comes strictly before collecting revenue; cut taxes in disasters.',
    imamAliUr: 'ٹیکس وصولی سے پہلے زمین کی آبادی اور کسان کی بحالی مقدم ہے؛ آفات میں ٹیکس کم کرنا لازم ہے۔',
    machiavelliEn: 'Avoid seizing citizens’ private property or appearing rapacious, as property seizure sparks hatred.',
    machiavelliUr: 'شہریوں کی ذاتی جائیداد چھیننے اور لالچی نظر آنے سے بچا جائے ورنہ نفرت پھیلتی ہے۔',
    aristotleKautilyaEn: 'Kautilya (Arthashastra): Collect tax like a bee gathers honey from a flower without damaging the plant.',
    aristotleKautilyaUr: 'کوٹلیہ: ٹیکس یوں جمع کرو جیسے شہد کی مکھی پھول کو نقصان پہنچائے بغیر رس لیتی ہے۔',
    sectionId: 'sec-10'
  },
  {
    id: 'comp-promises',
    dimensionEn: 'Treaties & Promise-Keeping',
    dimensionUr: 'معاہدے اور وعدے کی پاسداری',
    imamAliEn: 'Absolute prohibition against cheating even enemies; breach of covenant is an act against God.',
    imamAliUr: 'دشمن کو بھی دھوکہ دینا اور وعدہ توڑنا سخت حرام ہے؛ عہد شکنی اللہ کے خلاف اعلانِ جنگ ہے۔',
    machiavelliEn: 'A prudent ruler cannot and should not keep faith when observance turns against him and initial reasons vanish.',
    machiavelliUr: 'میکیاولی: ہوشیار حکمران کو حالات بدلنے پر اپنا وعدہ توڑنے میں ہچکچاہٹ نہیں دکھانی چاہیے۔',
    aristotleKautilyaEn: 'Aristotle ties civic friendship to justice and reliability; Kautilya treats treaties as tactical instruments under pressure.',
    aristotleKautilyaUr: 'ارسطو شہری اعتماد کو عدل سے جوڑتا ہے؛ کوٹلیہ معاہدوں کو طاقت کے توازن کا جنگی آلہ سمجھتا ہے۔',
    sectionId: 'sec-13'
  },
  {
    id: 'comp-transparency',
    dimensionEn: 'Public Suspicions & Financial Transparency',
    dimensionUr: 'عوامی شکوک اور مالی شفافیت',
    imamAliEn: 'Come out into the open when suspected, disclose your reasoning, pay officials well, audit silently, and allocate to the poor.',
    imamAliUr: 'شک پیدا ہو تو کھلے میدان میں وضاحت پیش کرو، اچھی تنخواہ اور خفیہ آڈٹ رکھو، اور بیت المال غرباء تک پہنچاؤ۔',
    machiavelliEn: 'Maintain secrecy of counsel and carefully manage outward appearances of virtue while masking expedience.',
    machiavelliUr: 'مقاصد کو پوشیدہ رکھو اور حالات کے مطابق صرف ظاہری نیکی کا تاثر قائم رکھو۔',
    aristotleKautilyaEn: 'Aristotle requires magistrates to render public accounts openly at the end of tenure; Kautilya details 40 modes of embezzlement detection.',
    aristotleKautilyaUr: 'ارسطو عہدہ ختم ہونے پر سرِعام حساب پیش کرنے کا پابند کرتا ہے؛ کوٹلیہ خزانے میں غبن پکڑنے کے چالیس طریقے بیان کرتا ہے۔',
    sectionId: 'sec-13'
  }
];

export const RHETORICAL_STAGES: RhetoricalStage[] = [
  {
    id: 'stage-1',
    order: 1,
    titleEn: 'Stage 01 · Hold Up the Moral Mirror',
    titleUr: 'مرحلہ ۱ · ذاتی احتساب کا آئینہ',
    rhetoricalMoveEn: 'Before mentioning laws or budgets, Imam Ali reminds Malik that the public will watch him with the exact scrutiny he once aimed at previous rulers.',
    rhetoricalMoveUr: 'قانون یا بجٹ کا ذکر کرنے سے پہلے امام علیؑ مالک کو یاد دلاتے ہیں کہ لوگ تمہیں ویسے ہی پرکھیں گے جیسے تم پچھلے حکمرانوں کو پرکھتے تھے۔',
    innerHabitEn: 'Restrain personal desires and refuse unlawful self-enrichment.',
    innerHabitUr: 'اپنی نفسانی خواہشات پر قابو اور حرام سے مکمل پرہیز۔',
    institutionalMechanismEn: 'Unclouded moral perception capable of separating public good from personal vanity.',
    institutionalMechanismUr: 'بے غرض بصیرت جو عوامی بھلائی اور ذاتی مفاد میں واضح فرق کر سکے۔',
    civicOutcomeEn: 'Reputation anchored in lasting good deeds rather than fleeting propaganda.',
    civicOutcomeUr: 'ایسی نیک نامی جو سرکاری تشہیر کے بجائے عملی کارناموں پر قائم ہو۔',
    failureModeEn: 'Hypocrisy and moral blindness whenever power triggers entitlement.',
    failureModeUr: 'منافقت اور اقتدار ملتے ہی اپنی غلطیوں سے اندھا ہو جانا۔',
    sectionIds: ['sec-01', 'sec-02', 'sec-03']
  },
  {
    id: 'stage-2',
    order: 2,
    titleEn: 'Stage 02 · Reorder Loyalties Around the Many',
    titleUr: 'مرحلہ ۲ · وفاداری کا رخ خواص سے عوام کی طرف موڑنا',
    rhetoricalMoveEn: 'Dismantles aristocratic rule: shields private citizen dignity, expels gossips and flatterers, and aligns leadership with the everyday majority.',
    rhetoricalMoveUr: 'اشرافیہ پرستی کا خاتمہ: عام شہریوں کی عزت کی حفاظت، چغل خوروں اور خوشامدیوں کی برطرفی، اور عوامی اکثریت سے جڑاؤ۔',
    innerHabitEn: 'Reject praise for undone deeds; welcome harsh truths.',
    innerHabitUr: 'جھوٹی تعریف سے انکار اور کڑوے سچ کا خیرمقدم۔',
    institutionalMechanismEn: 'Filter out cowardly, miserly, and greedy advisors; differentiate good conduct from bad.',
    institutionalMechanismUr: 'کنجوس، بزدل اور لالچی مشیر کی نفی اور نیک و بد کے درمیان واضح امتیاز۔',
    civicOutcomeEn: 'Deep reservoir of public goodwill that endures when crises strike.',
    civicOutcomeUr: 'عوامی اعتماد کا مضبوط ذخیرہ جو مشکل حالات میں ریاست کو تھامے رکھتا ہے۔',
    failureModeEn: 'Echo-chamber blindness and elite desertion during crisis.',
    failureModeUr: 'خوشامد کا حصار اور بحران آتے ہی مراعات یافتہ طبقے کا بھاگ جانا۔',
    sectionIds: ['sec-04', 'sec-05', 'sec-06']
  },
  {
    id: 'stage-3',
    order: 3,
    titleEn: 'Stage 03 · Engineer the 7-Class Ecosystem',
    titleUr: 'مرحلہ ۳ · سات طبقات کے نظام اور اداروں کی تعمیر',
    rhetoricalMoveEn: 'Translates ethics into institutional mechanics: defines mutual dependence among army, courts, clerks, cultivators, merchants, and the poor.',
    rhetoricalMoveUr: 'اخلاقیات کو ٹھوس ادارہ جاتی ڈھانچے میں ڈھالنا: فوج، عدلیہ، عملہ، کاشتکار، تاجر اور غرباء کا باہمی انحصار۔',
    innerHabitEn: 'Humility to respect labor across every social rank.',
    innerHabitUr: 'ہر طبقے کی محنت اور وقار کا عملی احترام۔',
    institutionalMechanismEn: 'Merit probation, generous compensation, silent audits, productive tax relief, anti-hoarding scales.',
    institutionalMechanismUr: 'آزمائشی تقرری، باوقار تنخواہ، خفیہ آڈٹ، آفات میں ٹیکس معافی اور ترازو کا انصاف۔',
    civicOutcomeEn: 'Self-sustaining economy, impartial courts, and protected social floor.',
    civicOutcomeUr: 'مضبوط معیشت، آزاد عدلیہ اور کمزوروں کے لیے محفوظ سماجی تحفظ۔',
    failureModeEn: 'Bribery from underpaid staff and economic ruin from extractive taxes.',
    failureModeUr: 'کم تنخواہ سے بدعنوانی اور بے رحم ٹیکس سے معاشی تباہی۔',
    sectionIds: ['sec-07', 'sec-08', 'sec-09', 'sec-10', 'sec-11']
  },
  {
    id: 'stage-4',
    order: 4,
    titleEn: 'Stage 04 · Enforce Unfiltered Visibility & Openness',
    titleUr: 'مرحلہ ۴ · بلا رکاوٹ رسائی اور کھلی جوابدہی',
    rhetoricalMoveEn: 'Breaks bureaucratic insulation: clears guards from open hearings, demands same-day work completion, and bans nepotism.',
    rhetoricalMoveUr: 'افسر شاہی کی دیواریں گرانا: محافظوں کے بغیر کھلی سماعت، آج کا کام آج، اور اقربا پروری کا مکمل خاتمہ۔',
    innerHabitEn: 'Patience with messy, emotional, or unpolished speech from aggrieved people.',
    innerHabitUr: 'مظلوم اور پریشان حال شہریوں کی تلخ یا بے ترتیب بات صبر سے سننا۔',
    institutionalMechanismEn: 'Unguarded open assemblies, direct petition escalation, and public explanation when suspected.',
    institutionalMechanismUr: 'بغیر پہرے کے عوامی کچہریاں، براہِ راست شکایات اور شک دور کرنے کے لیے کھلی وضاحت۔',
    civicOutcomeEn: 'Zero epistemic blindness and unbroken civic trust.',
    civicOutcomeUr: 'زمینی حقائق سے مکمل آگاہی اور شفاف عوامی اعتماد۔',
    failureModeEn: 'Leader isolation where truth and falsehood look identical.',
    failureModeUr: 'حاکم کی تنہائی جس میں سچ اور جھوٹ کی پہچان ختم ہو جاتی ہے۔',
    sectionIds: ['sec-12', 'sec-13']
  },
  {
    id: 'stage-5',
    order: 5,
    titleEn: 'Stage 05 · Seal with Non-Violence, Timing & Eternal Legacy',
    titleUr: 'مرحلہ ۵ · حرمتِ خون، بروقت عمل اور ابدی جواب دہی',
    rhetoricalMoveEn: 'Elevates statecraft to sacred stewardship: forbids bloodshed, codifies the 4 timing laws, respects consensus, and closes in shared prayer.',
    rhetoricalMoveUr: 'حکمرانی کو مقدس امانت کا درجہ دینا: ناحق خون کی ممانعت، وقت کے چار قوانین، اجتماعی رائے کا احترام اور مشترکہ دعا۔',
    innerHabitEn: 'Control hands, tongue, and pride in moments of anger.',
    innerHabitUr: 'غصے کے لمحے میں ہاتھ، زبان اور غرور پر مکمل قابو۔',
    institutionalMechanismEn: 'Zero hasty launches, swift error correction, honoring treaties, and accountability to public eyes.',
    institutionalMechanismUr: 'بغیر سوچے جلد بازی سے گریز، غلطی کی فوری اصلاح، عہد وفائی اور عوام کے سامنے جوابدہی۔',
    civicOutcomeEn: 'Enduring institutional legitimacy and cherished historical memory.',
    civicOutcomeUr: 'دیرپا ملکی استحکام اور آنے والی نسلوں کے لیے قابلِ فخر مثال۔',
    failureModeEn: 'Regime collapse from coercive violence, broken treaties, and stubborn ego.',
    failureModeUr: 'جبر، عہد شکنی اور ہٹ دھرمی کے باعث نظام کا زوال۔',
    sectionIds: ['sec-13', 'sec-14']
  }
];

export const AGE_LENSES: Record<string, SectionAgeLenses> = {
  'sec-01': {
    sectionId: 'sec-01',
    kidsEn: 'Imagine becoming hall monitor after judging every past monitor. Everyone will watch if you follow your own rules! Keeping your promises and saying no to selfish treats is your real treasure.',
    kidsUr: 'سوچیں اگر آپ پہلے مانیٹروں کی غلطیاں گنتے تھے اور اب خود مانیٹر بن جائیں! اب سب آپ کو دیکھیں گے۔ اپنی خواہشوں کو قابو میں رکھ کر اچھے کام کرنا ہی اصل خزانہ ہے۔',
    youthEn: 'Before criticizing teachers, captains, or politicians, remember you will soon hold responsibility too. Self-restraint clears your judgment when everyone’s eyes turn toward your conduct.',
    youthUr: 'دوسروں پر تنقید کرنے سے پہلے یاد رکھیں کہ کل جب آپ کو ذمہ داری ملے گی تو لوگ آپ کو اسی پیمانے سے ناپیں گے۔ خود پر قابو ہی صحیح اور غلط کی پہچان سکھاتا ہے۔',
    builderEn: 'Leadership begins with epistemic clarity: leaders are judged by the exact standards they used as critics. Personal self-restraint prevents hidden conflicts of interest from warping strategy.',
    builderUr: 'قیادت کا آغاز خود احتسابی سے ہوتا ہے: حاکم کو اسی معیار پر پرکھا جاتا ہے جو وہ خود پہلے استعمال کرتا تھا۔ ذاتی خواہش کی روک تھام فیصلہ سازی کو شفاف رکھتی ہے۔',
    scholarEn: 'Introduces the foundational administrative triptych—fiscal collection (jibāyat al-kharāj), defense, civic reform (iṣlāḥ), and infrastructure (ʿimārah)—framing good deeds as the durable asset above office.',
    scholarUr: 'خط کا ابتدائی منشور چار بنیادی فرائض (خراج، دفاع، اصلاحِ خلق اور آبادیِ ملک) پر مبنی ہے جو اخلاقی عمل کو اقتدار سے بلند تر اثاثہ قرار دیتا ہے۔'
  },
  'sec-02': {
    sectionId: 'sec-02',
    kidsEn: 'Never act like an angry lion around classmates or neighbors—even if they aren’t in your exact friend group! Forgive their mistakes just like you hope people forgive yours.',
    kidsUr: 'اپنے ساتھیوں اور پڑوسیوں کے ساتھ غصے والے شیر جیسا برتاؤ نہ کریں۔ چاہے کسی کی سوچ آپ سے مختلف ہو، سب انسان برابر ہیں—ان کی غلطی ایسے معاف کریں جیسے آپ اپنی معافی چاہتے ہیں۔',
    youthEn: 'You do not have to share someone’s beliefs or background to owe them dignity and kindness. Real strength means controlling your temper and never gloating when someone messes up.',
    youthUr: 'کسی کی عزت کرنے کے لیے اس کا آپ جیسا ہونا ضروری نہیں۔ اصل طاقت غصے کو روکنے میں ہے، نہ کہ کسی کی سزا یا شرمندگی پر خوش ہونے میں۔',
    builderEn: 'Establishes pluralistic duty of care ("brethren in religion or equal in creation"). Separates corrective accountability from punitive ego—never regret mercy or celebrate a penalty.',
    builderUr: 'کثیرالثقافتی نظم و نسق کا عالمگیر اصول: ہر شہری عزت کا مستحق ہے۔ اصلاح کو ذاتی انتقام سے الگ رکھیں اور کبھی سزا دینے پر فخر نہ کریں۔',
    scholarEn: 'Codifies universal human parity (*naẓīr fi al-khalq*) as civic law independent of sectarian membership, binding rulers inside a three-tier chain of accountability (governor → caliph → God).',
    scholarUr: '"نظیر لک فی الخلق" کی اصطلاح مذہبی وابستگی سے ماورا آئینی مساوات قائم کرتی ہے اور حاکم کو جوابدہی کے تین درجوں میں باندھتی ہے۔'
  },
  'sec-03': {
    sectionId: 'sec-03',
    kidsEn: 'Never say "I am the boss so you must obey me!" Whenever you feel super proud, look up at the giant sky and stars—it helps your heart stay calm and kind.',
    kidsUr: 'کبھی یہ نہ کہیں کہ "میں باس ہوں اس لیے بس میری مانو!" جب غرور آئے تو آسمان اور کائنات کی وسعت کو دیکھیں—دل فوراً عاجز اور پرسکون ہو جائے گا۔',
    youthEn: 'Getting a title—captain, prefect, manager—can quietly poison your ego. Looking at the vast scale of the universe resets arrogance and reminds you that bullying weaker people backfires.',
    youthUr: 'کوئی بھی عہدہ یا طاقت ملنے پر دل میں غرور آ سکتا ہے۔ کائنات کی عظمت پر غور کرنا ذہنی توازن بحال کرتا ہے اور ظلم سے روکتا ہے۔',
    builderEn: 'Authoritarian command ("bow to my commands") degrades inner integrity (*idghāl fi al-qalb*) and destabilizes organizations. Psychological grounding against power intoxication protects fairness.',
    builderUr: 'آمرانہ طرزِ حکم دل میں خفیہ بگاڑ پیدا کرتا اور ادارے کو کمزور بناتا ہے۔ اقتدار کے نشے کے خلاف کائناتی عاجزی فیصلہ ساز کی بصیرت بچاتی ہے۔',
    scholarEn: 'Rejects divine-right absolutism explicitly: mimicking divine omnipotence invites historical reversal, because political injustice toward those without recourse breaches cosmic order.',
    scholarUr: 'شخصی آمریت اور خدائی اختیار کی نقل کی دوٹوک تردید؛ ظلم کو نظامِ کائنات کے خلاف بغاوت اور زوالِ نعمت کا تیز ترین سبب قرار دیا گیا ہے۔'
  },
  'sec-04': {
    sectionId: 'sec-04',
    kidsEn: 'Do not spend all day trying to please the loudest popular kids while ignoring everyone else! And never spread rumors or embarrass classmates over small private mistakes.',
    kidsUr: 'صرف چند مشہور یا طاقتور لوگوں کو خوش کرنے کے چکر میں عام ساتھیوں کو نظر انداز نہ کریں! اور کسی کی چغل خوری یا پوشیدہ غلطی کو ہرگز نہ پھیلائیں۔',
    youthEn: 'Cliques will cheer for you only when life is easy and ask for unfair favors. Real support comes from everyday people—and true friends shut down gossipers instead of hunting flaws.',
    youthUr: 'مراعات یافتہ ٹولہ مشکل وقت میں ساتھ چھوڑ دیتا ہے۔ اصل طاقت عام لوگ ہیں—اور سچا کردار دوسروں کے عیوب اچھالنے کے بجائے چغل خور کو روکنا ہے۔',
    builderEn: 'Replaces elite capture with broad-based legitimacy: frontline distress neutralizes VIP applause. Pairs this with strict anti-gossip norms and covering private human flaws.',
    builderUr: 'اشرافیہ کی خوشامد کے بجائے عوامی اکثریت کی رضا کو معیار بنائیں، نجی کمزوریوں پر پردہ ڈالیں اور مخبری و چغل خوری کا راستہ بند کریں۔',
    scholarEn: 'Articulates the sociological law (*sakhaṭ al-ʿāmma vs. riḍā al-khāṣṣa*) alongside a legal boundary between hidden private sins (*satr*) and actionable public harm.',
    scholarUr: 'سیاسی سوشیالوجی کا اہم قانون (سخطِ عامہ بمقابلہ رضائے خاصہ) اور نجی عیوب کی پردہ پوشی و عوامی خرابیوں کی اصلاح کے درمیان قانونی حد بندی۔'
  },
  'sec-05': {
    sectionId: 'sec-05',
    kidsEn: 'Pick teammates who tell you the honest truth even when it is hard to hear—not kids who tease you into being stingy, scared, or greedy, or who flatter you just to get treats.',
    kidsUr: 'ایسے دوست اور مشیر چنیں جو مشکل سچ آپ کے منہ پر بولیں—نہ کہ وہ جو آپ کو کنجوس، ڈرپوک یا لالچی بنائیں یا صرف فائدے کے لیے جھوٹی تعریف کریں۔',
    youthEn: 'Watch out for friends who scare you out of doing generous things, make you cowardly, or hype up every bad decision you make. Your inner circle slowly shapes your character.',
    youthUr: 'ان دوستوں سے بچیں جو ہر وقت خوف دلائیں، لالچ بڑھائیں یا آپ کی ہر غلط بات پر تالیاں بجائیں۔ آپ کی صحبت آہستہ آہستہ آپ کا کردار بدل دیتی ہے۔',
    builderEn: 'Screens out three contagious advisor pathologies—miserliness (scarcity fear), cowardice (risk paralysis), and greed (extractive ambition)—plus complicit cronies and flatterers.',
    builderUr: 'مشاورتی کمرے سے کنجوسی، بزدلی، لالچ اور خوشامد کو خارج کریں؛ صرف پاک دامن اور تلخ حق کہنے والوں کو قریب رکھیں۔',
    scholarEn: 'Traces psychological contagion in statecraft (*al-bukhl wa al-jubn wa al-ḥirṣ*) to a unified root—distrust in Providence (*sūʾ al-ẓann billāh*)—establishing dissent-protection as epistemic hygiene.',
    scholarUr: 'بخل، بزدلی اور حرص کی تین نفسیاتی بیماریوں کو سوءِ ظن باللہ سے جوڑتے ہوئے اختلافِ رائے اور تلخ حق گوئی کو علمی تحفظ کا اصول قرار دیا گیا ہے۔'
  },
  'sec-06': {
    sectionId: 'sec-06',
    kidsEn: 'Never give the same reward to someone who broke rules and someone who worked super hard—that makes good helpers want to quit! Also respect wise family traditions that keep everyone peaceful.',
    kidsUr: 'محنتی اور سست کو کبھی ایک جیسا انعام نہ دیں ورنہ اچھے لوگ دل چھوڑ دیں گے! اور بزرگوں کی ان اچھی عادتوں کی حفاظت کریں جو سب کو جوڑ کر رکھتی ہیں۔',
    youthEn: 'Equal treatment of excellence and laziness punishes good people. Reward real effort fairly, and study why older helpful customs exist before rushing to tear them down.',
    youthUr: 'نیک و بد کو برابر سمجھنا اچھے لوگوں کی حوصلہ شکنی ہے۔ حق دار کو پورا صلہ دیں اور پرانی مفید روایات کو بغیر سمجھے نہ توڑیں۔',
    builderEn: 'Avoids false-neutrality morale collapse while honoring Chesterton’s Fence: audit why proven harmonious norms work and consult experienced scholars before disrupting foundations.',
    builderUr: 'کارکردگی میں جھوٹی برابری سے بچیں اور چیسٹرٹن کے اصول کے تحت ان آزمودہ روایات کا تحفظ کریں جنہوں نے ادارہ جاتی امن قائم رکھا۔',
    scholarEn: 'Establishes asymmetric behavioral incentives (*lā yakūnanna al-muḥsin wa al-musīʾ sawāʾ*) paired with institutional continuity (*sunna ṣāliḥa*) and scholar consultation.',
    scholarUr: 'نیک و بد کے درمیان عدمِ مساوات کے اصولی قانون اور "سنہ صالحہ" (سماجی ہم آہنگی کی مفید روایات) کے تحفظ کا فلسفیانہ بیان۔'
  },
  'sec-07': {
    sectionId: 'sec-07',
    kidsEn: 'A city works like a giant bicycle or soccer team: farmers grow food, merchants bring supplies, guards keep everyone safe, teachers and judges solve fights, and helpers care for anyone struggling. Every part needs the others!',
    kidsUr: 'پورا معاشرہ ایک ٹیم کی طرح ہے: کسان اناج اگاتے ہیں، تاجر سامان لاتے ہیں، محافظ امن رکھتے ہیں، قاضی جھگڑے سلجھاتے ہیں اور سب مل کر کمزوروں کا خیال رکھتے ہیں۔ کوئی اکیلا نہیں چل سکتا!',
    youthEn: 'No profession can look down on another. Engineers, delivery workers, teachers, nurses, business owners, and support networks form one interconnected web.',
    youthUr: 'کوئی پیشہ یا طبقہ دوسرے سے بے نیاز نہیں ہو سکتا؛ مزدور، تاجر، استاد، محافظ اور کمزور سب ایک ہی زنجیر کی کڑیاں ہیں۔',
    builderEn: 'Maps the 7 interdependent socio-economic pillars (defense, civil scribes, judiciary, revenue/cultivators, merchants/artisans, the poor, and balancing leadership). Starving any node breaks the system.',
    builderUr: 'سات سماجی ستونوں کا سسٹمز ماڈل: کسی ایک شعبے کو نظر انداز کرنے یا دوسرے سے لڑانے سے پورا نظام غیر متوازن ہو جاتا ہے۔',
    scholarEn: 'Articulates early sociological functionalism (*al-raʿiyyah ṭabaqāt lā yaṣluḥu baʿḍuhā illā bi-baʿḍ*), framing maintenance of the poor as a structural duty of the state rather than optional alms.',
    scholarUr: 'اسلامی سماجیات کا جامع تصور جس میں سات طبقات کے باہمی انحصار اور غرباء کی کفالت کو ریاستی فرض قرار دیا گیا ہے۔'
  },
  'sec-08': {
    sectionId: 'sec-08',
    kidsEn: 'Great captains look after their teammates like caring parents, notice tiny worries, never brag about helping, and praise hard work even from the newest, smallest player on the bench!',
    kidsUr: 'اچھے کپتان اپنے ساتھیوں کی چھوٹی چھوٹی تکلیفوں کا خیال رکھتے ہیں، مدد کر کے جتلاتے نہیں، اور نئے یا کمزور کھلاڑی کی بڑی محنت کی بھی کھل کر تعریف کرتے ہیں۔',
    youthEn: 'Real loyalty cannot be bought with speeches—it grows when you notice small personal burdens quietly, never blame a friend for someone else’s slip, and reward talent regardless of status.',
    youthUr: 'وفاداری تقریروں سے نہیں بلکہ خاموشی سے چھوٹی ضرورتیں پوری کرنے، ایک کی غلطی دوسرے پر نہ ڈالنے اور حیثیت دیکھے بغیر قدر کرنے سے پیدا ہوتی ہے۔',
    builderEn: 'Practicing servant leadership: pair material adequacy with familial support, attend to small frictions without boasting, individualize errors, and decouple recognition from rank or lineage.',
    builderUr: 'خادمِ قیادت کا عملی نمونہ: چھوٹے مسائل کا بروقت حل، احسان نہ جتلانا، ذاتی احتساب اور خاندانی پس منظر کے بجائے کارکردگی پر صلہ۔',
    scholarEn: 'Details military-civil ethos uniting command empathy with meritocratic justice: emotional restraint under provocation, family welfare care, and separation of merit (*balāʾ*) from pedigree (*ḥasab*).',
    scholarUr: 'سپہ سالاروں اور منتظمین کے لیے جذباتی ضبط، اہلِ خانہ کی کفالت اور حسب و نسب پر عملی کارنامے کی برتری کا جامع ضابطہ۔'
  },
  'sec-09': {
    sectionId: 'sec-09',
    kidsEn: 'Pick judges who listen carefully to both sides and never rush. Also pay helpers fairly so nobody feels tempted to sneak extra coins, and quietly check that everyone plays fair.',
    kidsUr: 'فیصلہ کرنے کے لیے ایسے صابر لوگ چنیں جو پوری بات سنے بغیر رائے نہ دیں۔ سب کارکنوں کو پورا حق اور اجرت دیں تاکہ کسی کو لالچ نہ ہو، اور کام کی نگرانی بھی رکھیں۔',
    youthEn: 'Before taking sides in any drama, verify all facts slowly. Also recognize why fair pay plus accountability works better than lecturing people while leaving them desperate.',
    youthUr: 'کسی جھگڑے میں پورے حقائق جانے بغیر فیصلہ نہ کریں۔ اداروں میں دیانتداری اچھی تنخواہ اور شفاف نگرانی دونوں کے ملاپ سے آتی ہے۔',
    builderEn: 'Integrity Architecture Loop: combine strict merit vetting and probation with generous compensation (removing financial temptation) and independent audits with visible consequences.',
    builderUr: 'انسدادِ بدعنوانی کا چار نکاتی نظام: میرٹ، آزمائشی مدت، کفایت بخش تنخواہ اور غیر معلن آڈٹ۔',
    scholarEn: 'Establishes judicial independence, high bench status insulated from court intrigue, epistemic suspension in doubt (*shubuḥāt*), living wages (*isbāgh al-arzāq*), and verified oversight (*ʿuyūn*).',
    scholarUr: 'عدالتی خودمختاری، شبہات میں تحقیق کا اصول، باوقار رزق کے ذریعے خود اصلاحی اور خفیہ احتسابی نگرانی کی فقہی و انتظامی بنیاد۔'
  },
  'sec-10': {
    sectionId: 'sec-10',
    kidsEn: 'If you want apples every year, take care of the apple tree first! Help farmers fix their soil and forgive taxes when storms hit—and pick honest, careful writers who double-check agreements.',
    kidsUr: 'اگر ہر سال پھل چاہیے تو پہلے درخت کی دیکھ بھال کریں! آفت آئے تو کسان کا بوجھ کم کریں اور معاہدے لکھنے کے لیے انتہائی دیانتدار اور ذمہ دار لوگ چنیں۔',
    youthEn: 'Burnout happens when you demand huge results without rest, tools, or learning. Nurture capacity before chasing metrics, and vet partners by real track records instead of first impressions.',
    youthUr: 'صحیح آرام، اوزار اور تیاری کے بغیر صرف نتائج مانگنے سے نظام ٹوٹ جاتا ہے۔ پہلے صلاحیت تعمیر کریں اور لوگوں کو محض پہلے تاثر کے بجائے کام سے پرکھیں۔',
    builderEn: 'Productive Soil Flywheel: prioritize producer capacity over quarterly extraction, grant automatic downturn relief, reject insecurity-driven hoarding, and vet confidential staff via probation.',
    builderUr: 'پیداواری صلاحیت کا فلائ وہیل: فوری وصولی کے بجائے زمین و وسائل کی بہتری، بحران میں ریلیف اور ذمہ دار کاتبین کا آزمائشی انتخاب۔',
    scholarEn: 'Codifies supply-side agrarian stewardship (*ʿimārat al-arḍ qabla al-kharāj*), fiscal remission during blight, psychological critique of extractive insecurity, and ministerial liability for overseen staff.',
    scholarUr: 'عمارتِ ارض قبل از خراج کا معاشی اصول، آفات میں ٹیکس تخفیف اور عملے کی غفلت پر سربراہ کی براہِ راست ذمہ داری۔'
  },
  'sec-11': {
    sectionId: 'sec-11',
    kidsEn: 'Thank shopkeepers and makers who travel far to bring food and toys, keep scales completely honest, stop greedy hoarding, and look out for quiet elderly neighbors who are too shy to ask for help.',
    kidsUr: 'تاجروں اور کاریگروں کی حوصلہ افزائی کریں، ترازو بالکل سیدھا رکھیں، ذخیرہ اندوزی روکیں اور ان خاموش بزرگوں و ضرورت مندوں کی مدد کریں جو خود مانگتے نہیں۔',
    youthEn: 'Support honest builders and fair pricing, oppose monopoly price-gouging, and notice people struggling silently far outside your immediate circle—distance does not erase their equal rights.',
    youthUr: 'ایماندار تجارت اور منصفانہ قیمتوں کی حمایت کریں، مصنوعی مہنگائی کے خلاف کھڑے ہوں اور اپنے سے دور خاموش ضرورت مندوں کا برابر حق پہچانیں۔',
    builderEn: 'Balances market facilitation (ease of logistics, equal seller/buyer justice) with strict anti-hoarding enforcement, paired with dedicated treasury (*Bayt al-Mal*) uplift for near and distant poor.',
    builderUr: 'آسان تجارت اور متوازن قیمتوں کے ساتھ ذخیرہ اندوزی کی سخت ممانعت، اور بیت المال کے ذریعے قریب و دور کے غرباء و معمرین کی باوقار کفالت۔',
    scholarEn: 'Synthesizes free peaceful commerce with prohibition of monopoly (*iḥtikār*) and establishes enforceable public-treasury entitlement (*ḥaqq maʿlūm*) reaching distant, silent poor (*al-ṭabaqa al-suflā*).',
    scholarUr: 'مباح و محفوظ تجارت، احتکار کی ممانعت، توازنِ اسعار اور دور افتادہ خاموش مستحقین کے لیے بیت المال میں شرعی حق کا تعین۔'
  },
  'sec-12': {
    sectionId: 'sec-12',
    kidsEn: 'Never lock yourself away like a grumpy king! Sit quietly and listen to anyone who needs help—even if they talk loudly or get nervous—finish today’s chores today, and keep group activities easy for the tiredest person.',
    kidsUr: 'خود کو کمرے میں بند نہ رکھیں! سب کی بات نرمی سے سنیں چاہے وہ گھبراہٹ میں بے ربط بولیں، آج کا کام آج مکمل کریں اور اجتماعی کام میں سب سے کمزور ساتھی کی آسانی کا خیال رکھیں۔',
    youthEn: 'Do not hide behind messages or busy excuses. Listen to upset people calmly without policing their grammar, clear today’s urgent tasks before sleeping, and pace group sessions for everyone.',
    youthUr: 'مصروفیت کے پیچھے نہ چھپیں؛ ناراض لوگوں کی بات لہجے پر الجھے بغیر سنیں، روز کا کام روز نمٹائیں اور گروپ سرگرمی سب کے لیے آسان رکھیں۔',
    builderEn: 'Anti-aloofness architecture: hold unfiltered skip-level sessions without guards or enforcers, enforce same-day grievance triage, and calibrate collective demands to the most burdened member.',
    builderUr: 'درمیانی رکاوٹوں کے بغیر کھلی سماعت، اسی دن عرضداشتوں کا فیصلہ اور اجتماعی رفتار کو سب سے زیادہ بوجھ اٹھانے والے فرد کے مطابق رکھنا۔',
    scholarEn: 'Demonstrates that prolonged seclusion (*iḥtijāb*) produces epistemic distortion between truth and falsehood; pairs same-day petition triage with prophetic calibration (*ṣallī bi-him ṣalāt aḍʿafihim*).',
    scholarUr: 'احتجابِ حاکم سے پیدا ہونے والے معلوماتی اندھے پن کا تجزیہ، فوری ازالۂ شکایات اور نمازِ جماعت میں کمزور ترین فرد کی رعایت کا نبوی اصول۔'
  },
  'sec-13': {
    sectionId: 'sec-13',
    kidsEn: 'Never give unfair prizes to cousins or best friends! If someone thinks you were unfair, explain everything openly in plain daylight. Love peace, stay alert, and always keep every promise you make.',
    kidsUr: 'رشتے داروں یا دوستوں کو ناجائز رعایت ہرگز نہ دیں! اگر کسی کو آپ پر شک ہو تو کھل کر صاف وضاحت کریں۔ صلح قبول کریں، ہوشیار رہیں اور اپنا ہر وعدہ پورا کریں۔',
    youthEn: 'Do not bend rules for friends or hide silently when people misunderstand you—step into the open and explain. Welcome peace honestly, verify promises, and never go back on your word.',
    youthUr: 'دوستوں کے لیے اصول نہ توڑیں اور غلط فہمی پر خاموش رہنے کے بجائے کھل کر وضاحت کریں۔ امن پسند بنیں، محتاط رہیں اور اپنی زبان کی پاسداری کریں۔',
    builderEn: 'Zero nepotism (barring inner-circle land/perk favors), radical daylight disclosure (*fa-aṣḥir lahum*) when public suspicion surfaces, vigilant peacemaking, and unconditional covenant fidelity.',
    builderUr: 'اقربا پروری کا مکمل سدباب، شکوک دور کرنے کے لیے کھلی عوامی وضاحت، بیدار امن معاہدے اور عہد کی غیر مشروط تکمیل۔',
    scholarEn: 'Pairs strict conflict-of-interest walls (*ḥāshiya*) with public justification (*iṣḥār*) and elevates international/inter-communal treaty fidelity (*wafāʾ bi-l-ʿuhūd*) above sectarian difference.',
    scholarUr: 'حاشیہ نشینوں کے استیثار کی روک تھام، اصحار یعنی شفاف عوامی وضاحت اور بین الاقوامی و انسانی عہود کی مطلق حرمت۔'
  },
  'sec-14': {
    sectionId: 'sec-14',
    kidsEn: 'Never hurt anyone or act out of anger. Remember four smart timing rules: don’t rush too soon, don’t wait too late, stop quickly if you’re doing something wrong, and fix mistakes right away!',
    kidsUr: 'کبھی کسی کو ناحق نقصان نہ پہنچائیں اور غصے میں ہاتھ و زبان قابو میں رکھیں۔ وقت کے چار اصول یاد رکھیں: وقت سے پہلے جلدی نہیں، صحیح وقت پر دیر نہیں، غلط کام پر ضد نہیں اور اصلاح میں سستی نہیں!',
    youthEn: 'Hold your hands and tongue steady when angry. Hit the sweet spot in timing—neither jumping prematurely nor procrastinating—and drop sunk-cost pride the second you spot an error.',
    youthUr: 'غصے کے وقت ہاتھ اور زبان قابو میں رکھیں۔ جلد بازی اور ٹال مٹول سے بچیں، اور غلطی نظر آتے ہی انا چھوڑ کر فوراً درستی کریں۔',
    builderEn: 'Bans coercive harm (state restitution even if lawful punishment errs), codifies the 4-Quadrant Timing & Error Matrix, respects consensus, and reinforces direct public answerability.',
    builderUr: 'ناحق تشدد کی مکمل ممانعت، وقت اور اصلاحِ خطا کے چار قوانین، اجتماعی رائے کا احترام اور عوام کے سامنے مکمل جوابدہی۔',
    scholarEn: 'Closes with criminal-justice liability (state compensation for unintended custodial death), temporal jurisprudence (*awān*), consensus ethics (*ijmāʿ*), and shared accountability before God and creation.',
    scholarUr: 'ریاستی خطا پر دیت کی ادائیگی، تفقہِ توقیت، اجماعِ خلق کا احترام اور خالق و مخلوق کے سامنے واضح عذر کے ساتھ اختتامی مناجات۔'
  }
};

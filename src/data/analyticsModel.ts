import {
  ConceptEdge,
  ConceptNode,
  DailyHabit,
  LetterSection,
  MentalModel,
  MindMapNode
} from '../types/letter';
import { LETTER_SECTIONS } from './letter53Data';

export const CONCEPT_NODES: ConceptNode[] = [
  {
    id: 'justice',
    label: 'Justice & Equity',
    category: 'virtue',
    summary: 'Imposing fairness upon oneself first, administering impartial law without favoritism, and calibrating taxes and rewards to actual merit and hardship.',
    sectionIds: ['sec-01', 'sec-04', 'sec-06', 'sec-09', 'sec-13'],
    centrality: 100
  },
  {
    id: 'compassion',
    label: 'Love & Mercy',
    category: 'virtue',
    summary: 'Developing genuine affection for all citizens as brethren in faith or brethren in humanity, forgiving human infirmity, and never rejoicing in punishment.',
    sectionIds: ['sec-02', 'sec-08', 'sec-11'],
    centrality: 95
  },
  {
    id: 'self-restraint',
    label: 'Self-Restraint & Humility',
    category: 'virtue',
    summary: 'Controlling desires, curbing anger of hand and tongue, and balancing ego by contemplating the cosmic scale of Divine governance.',
    sectionIds: ['sec-01', 'sec-02', 'sec-03', 'sec-14'],
    centrality: 92
  },
  {
    id: 'good-deeds',
    label: 'Richest Treasure (Good Deeds)',
    category: 'virtue',
    summary: 'Public goodwill earned through tangible service rather than hoarded wealth, creating enduring moral memory.',
    sectionIds: ['sec-01', 'sec-06', 'sec-14'],
    centrality: 84
  },
  {
    id: 'truth-counsel',
    label: 'Truthful Counsel',
    category: 'practice',
    summary: 'Choosing upright, courageous advisors who speak uncomfortable truths and explicitly banning flattery.',
    sectionIds: ['sec-05', 'sec-06'],
    centrality: 82
  },
  {
    id: 'open-access',
    label: 'Open Access & Listening',
    category: 'practice',
    summary: 'Refusing aloofness, holding unguarded open conferences with the oppressed, and disposing of daily grievances that very day.',
    sectionIds: ['sec-04', 'sec-12'],
    centrality: 86
  },
  {
    id: 'covenant-peace',
    label: 'Covenant Integrity & Peace',
    category: 'practice',
    summary: 'Accepting genuine offers of peace while staying vigilant against deceit, and scrupulously keeping every promise made.',
    sectionIds: ['sec-13'],
    centrality: 78
  },
  {
    id: 'masses',
    label: 'The Common People',
    category: 'stakeholder',
    summary: 'The true strength of state and society; their contentment neutralizes elite grievance, whereas their alienation ruins governance.',
    sectionIds: ['sec-02', 'sec-04', 'sec-07', 'sec-12'],
    centrality: 94
  },
  {
    id: 'privileged-few',
    label: 'The Privileged Few',
    category: 'stakeholder',
    summary: 'Elites who demand unearned favors, resist justice, show ingratitude, and abandon leaders during crises.',
    sectionIds: ['sec-04', 'sec-13'],
    centrality: 74
  },
  {
    id: 'poor-needy',
    label: 'The Poor & Silent Indigent',
    category: 'stakeholder',
    summary: 'Those without patronage—especially the aged and dignified poor—whose uplift from the public treasury is a sacred, non-negotiable right.',
    sectionIds: ['sec-07', 'sec-11'],
    centrality: 88
  },
  {
    id: 'cultivators',
    label: 'Cultivators & Producers',
    category: 'stakeholder',
    summary: 'Builders of real economic value whose land capacity must be prioritized over short-term tax extraction.',
    sectionIds: ['sec-07', 'sec-10'],
    centrality: 80
  },
  {
    id: 'merchants',
    label: 'Merchants & Artisans',
    category: 'stakeholder',
    summary: 'Peace-loving engines of commerce who connect distant markets, deserving ease of trade alongside strict bans on hoarding.',
    sectionIds: ['sec-07', 'sec-11'],
    centrality: 75
  },
  {
    id: 'judiciary',
    label: 'Independent Judiciary',
    category: 'institution',
    summary: 'Patient, unintimidated, fact-driven judges given high standing and generous pay to remain insulated from intrigue and bribery.',
    sectionIds: ['sec-07', 'sec-09'],
    centrality: 85
  },
  {
    id: 'army',
    label: 'Army & Protectors',
    category: 'institution',
    summary: 'Fortress of the state led by compassionate commanders, supported materially and emotionally without aristocratic favoritism.',
    sectionIds: ['sec-07', 'sec-08'],
    centrality: 79
  },
  {
    id: 'administration',
    label: 'Civil Officers & Scribes',
    category: 'institution',
    summary: 'Vetted after probation, paid enough for contented integrity, monitored quietly, and held strictly accountable for negligence.',
    sectionIds: ['sec-07', 'sec-09', 'sec-10'],
    centrality: 83
  },
  {
    id: 'flattery-pride',
    label: 'Pride, Flattery & Tyranny',
    category: 'hazard',
    summary: 'Psychological corruption triggered by unchecked praise and illusions of omnipotence, turning stewardship into oppression.',
    sectionIds: ['sec-03', 'sec-05'],
    centrality: 81
  },
  {
    id: 'nepotism-greed',
    label: 'Nepotism, Hoarding & Greed',
    category: 'hazard',
    summary: 'Diverting public land to relatives, taking counsel from misers/cowards, or hoarding grain for artificial profit.',
    sectionIds: ['sec-05', 'sec-10', 'sec-11', 'sec-13'],
    centrality: 83
  },
  {
    id: 'aloofness-gossip',
    label: 'Aloofness & Tale-Telling',
    category: 'hazard',
    summary: 'Isolating oneself behind gatekeepers while entertaining deceitful informers who expose private human weaknesses.',
    sectionIds: ['sec-04', 'sec-12'],
    centrality: 77
  },
  {
    id: 'fiscal-transparency',
    label: 'Fiscal Accountability & Transparency',
    category: 'practice',
    summary: '100% answerability for public taxes and state funds: zero misappropriation, secret audits, productive tax relief, dedicated Bayt al-Mal spending, and openly disclosing decisions to remove public suspicion.',
    sectionIds: ['sec-01', 'sec-09', 'sec-10', 'sec-11', 'sec-13', 'sec-14'],
    centrality: 91
  }
];

export const CONCEPT_EDGES: ConceptEdge[] = [
  {
    id: 'e1',
    source: 'justice',
    target: 'masses',
    relationship: 'Sustains mutual trust & legitimacy',
    strength: 3,
    quote: 'Seek the consent of the people, for, the discontent of the masses sterilises the contentment of the privileged few.',
    sectionId: 'sec-04'
  },
  {
    id: 'e2',
    source: 'justice',
    target: 'judiciary',
    relationship: 'Operationalized through impartial fact-weighing',
    strength: 3,
    quote: 'Select as your Chief Justice... one who will not decide before knowing full facts, who will weigh with care every attendant doubt.',
    sectionId: 'sec-09'
  },
  {
    id: 'e3',
    source: 'justice',
    target: 'privileged-few',
    relationship: 'Resisted by elites seeking unearned privilege',
    strength: 2,
    quote: 'They will try to side-track justice, they will ask for more than what they deserve.',
    sectionId: 'sec-04'
  },
  {
    id: 'e4',
    source: 'compassion',
    target: 'masses',
    relationship: 'Recognizes universal brotherhood & human frailty',
    strength: 3,
    quote: 'They are either your brethren in religion or your brethren in kind. They are subject to infirmities.',
    sectionId: 'sec-02'
  },
  {
    id: 'e5',
    source: 'compassion',
    target: 'poor-needy',
    relationship: 'Mandates equal dignity & treasury allocation',
    strength: 3,
    quote: 'Assign for their uplift a portion of the state exchequer, wherever they may be, whether close at hand or far away.',
    sectionId: 'sec-11'
  },
  {
    id: 'e6',
    source: 'compassion',
    target: 'army',
    relationship: 'Builds unity through tender attention to families',
    strength: 2,
    quote: 'Care for them with the tenderness with which you care for your children... attend to every little of their wants.',
    sectionId: 'sec-08'
  },
  {
    id: 'e7',
    source: 'self-restraint',
    target: 'good-deeds',
    relationship: 'Clarifies moral discernment & public service',
    strength: 3,
    quote: 'By such abstinence alone, you will be able to distinguish between what is good to them and what is not.',
    sectionId: 'sec-01'
  },
  {
    id: 'e8',
    source: 'self-restraint',
    target: 'flattery-pride',
    relationship: 'Neutralizes arrogance via cosmic humility',
    strength: 3,
    quote: 'Look at the power and majesty of the Divine governance of the Universe over which you have absolutely no control.',
    sectionId: 'sec-03'
  },
  {
    id: 'e9',
    source: 'truth-counsel',
    target: 'flattery-pride',
    relationship: 'Counters sycophancy with candid dissent',
    strength: 3,
    quote: 'Tolerance of flattery and unhealthy praise stimulates pride in man and makes him arrogant.',
    sectionId: 'sec-05'
  },
  {
    id: 'e10',
    source: 'truth-counsel',
    target: 'nepotism-greed',
    relationship: 'Excludes misers, cowards, and accomplices of tyrants',
    strength: 2,
    quote: 'Never take counsel of a miser... Do not take the advice of a coward... Do not take counsel of the greedy.',
    sectionId: 'sec-05'
  },
  {
    id: 'e11',
    source: 'open-access',
    target: 'aloofness-gossip',
    relationship: 'Prevents blind spots & gatekeeper distortion',
    strength: 3,
    quote: 'Never, for any length of time, keep yourself aloof from the people, for to do so is to keep oneself ignorant of their affairs.',
    sectionId: 'sec-12'
  },
  {
    id: 'e12',
    source: 'open-access',
    target: 'poor-needy',
    relationship: 'Enables fearless direct hearings without guards',
    strength: 3,
    quote: 'Meet the oppressed and the lowly periodically in an open conference... let none from your armed guard be by your side.',
    sectionId: 'sec-12'
  },
  {
    id: 'e13',
    source: 'administration',
    target: 'judiciary',
    relationship: 'Both require probation, living pay & oversight',
    strength: 3,
    quote: 'Confirm them in their appointments after approved apprenticeship and probation... Increase their salaries to give them a contented life.',
    sectionId: 'sec-09'
  },
  {
    id: 'e14',
    source: 'administration',
    target: 'cultivators',
    relationship: 'Must prioritize soil productivity over extraction',
    strength: 3,
    quote: 'Regard the proper upkeep of the land in cultivation as of greater importance than the collection of revenue.',
    sectionId: 'sec-10'
  },
  {
    id: 'e15',
    source: 'merchants',
    target: 'nepotism-greed',
    relationship: 'Protected in fair trade yet policed against hoarding',
    strength: 2,
    quote: 'See to it, that trade is carried on with the utmost ease... Prevent them from hoarding.',
    sectionId: 'sec-11'
  },
  {
    id: 'e16',
    source: 'justice',
    target: 'nepotism-greed',
    relationship: 'Forbids granting public land or leniency to relatives',
    strength: 3,
    quote: 'Make a rule of your conduct never to give even a small piece of land to any of your relations.',
    sectionId: 'sec-13'
  },
  {
    id: 'e17',
    source: 'covenant-peace',
    target: 'self-restraint',
    relationship: 'Requires patience to honor hard obligations',
    strength: 2,
    quote: 'It is far better to wait in patience for wholesome results to follow, than to break it out of any apprehensions.',
    sectionId: 'sec-13'
  },
  {
    id: 'e18',
    source: 'cultivators',
    target: 'army',
    relationship: 'Economic productivity funds state defense',
    strength: 2,
    quote: 'They have their material needs to fulfil and have therefore to depend upon the income provided for them from the state revenue.',
    sectionId: 'sec-07'
  },
  {
    id: 'e19',
    source: 'good-deeds',
    target: 'covenant-peace',
    relationship: 'Sanctity of life & kept promises preserve legacy',
    strength: 2,
    quote: 'Do not wish to build the strength of your state on blood... so that mankind might cherish our memory.',
    sectionId: 'sec-14'
  },
  {
    id: 'e20',
    source: 'fiscal-transparency',
    target: 'masses',
    relationship: 'Answerable to the eyes of the people & removes suspicions',
    strength: 3,
    quote: 'If at any time people suspect, that you have been unjust to them in any respect, disclose your mind to them and remove their suspicions.',
    sectionId: 'sec-13'
  },
  {
    id: 'e21',
    source: 'fiscal-transparency',
    target: 'administration',
    relationship: 'Prevents misappropriation via living pay & covert audits',
    strength: 3,
    quote: 'They will then have no excuse either to go against your instructions or misappropriate state funds. Keep a watch over them without their knowledge.',
    sectionId: 'sec-09'
  },
  {
    id: 'e22',
    source: 'fiscal-transparency',
    target: 'cultivators',
    relationship: 'Condemns feverish tax extraction; mandates disaster tax relief',
    strength: 3,
    quote: 'The cause of the cultivator’s ruin is the rulers who are bent feverishly on accumulating wealth at all costs.',
    sectionId: 'sec-10'
  },
  {
    id: 'e23',
    source: 'fiscal-transparency',
    target: 'poor-needy',
    relationship: 'Legally binds state treasury (Bayt al-Mal) to uplift all needy',
    strength: 3,
    quote: 'Assign for their uplift a portion of the state exchequer (Bayt al-Mal)... no excuse whatsoever for the disregard of their rights will be acceptable to God.',
    sectionId: 'sec-11'
  },
  {
    id: 'e24',
    source: 'fiscal-transparency',
    target: 'justice',
    relationship: 'Enforces 100% public answerability for every action',
    strength: 3,
    quote: 'The eyes of the people will be on you and you are answerable for whatever you do to them.',
    sectionId: 'sec-14'
  }
];

export const MIND_MAP_ROOT: MindMapNode = {
  id: 'root',
  title: 'The Covenant of Just Stewardship',
  subtitle: 'Root Axiom: Authority is a sacred trust accountable to both God and humanity',
  pillarColor: 'lapis',
  sectionIds: ['sec-01', 'sec-03', 'sec-14'],
  modernTakeaway: 'Power is never personal ownership; it is temporary fiduciary duty measured by the flourishing of those entrusted to you.',
  dailyHabit: 'Begin each day recognizing you are a steward, not an owner, of your roles and relationships.',
  children: [
    {
      id: 'mm-self',
      title: '1. Inner Self-Mastery',
      subtitle: 'Governing the self before governing others',
      pillarColor: 'emerald',
      sectionIds: ['sec-01', 'sec-02', 'sec-03', 'sec-14'],
      modernTakeaway: 'Emotional regulation and impulse restraint are prerequisites for strategic clarity.',
      dailyHabit: 'Pause before reacting in anger; audit desires before making decisions.',
      children: [
        {
          id: 'mm-self-1',
          title: 'Control of Desires',
          subtitle: 'Abstinence clears moral vision',
          pillarColor: 'emerald',
          sectionIds: ['sec-01'],
          modernTakeaway: 'Personal conflict of interest blinds analytical judgment.',
          dailyHabit: 'Say no to one self-serving shortcut today.'
        },
        {
          id: 'mm-self-2',
          title: 'Cosmic Scale vs. Pride',
          subtitle: 'Cure arrogance by contemplating the Universe',
          pillarColor: 'emerald',
          sectionIds: ['sec-03'],
          modernTakeaway: 'Perspective-taking restores calm when ego inflates.',
          dailyHabit: 'Practice two minutes of quiet humility when praised or stressed.'
        },
        {
          id: 'mm-self-3',
          title: 'Restraint of Anger & Timing',
          subtitle: 'No haste before time, no delay when ready',
          pillarColor: 'emerald',
          sectionIds: ['sec-02', 'sec-14'],
          modernTakeaway: 'Master cadence: avoid premature impulse and stubborn sunk-cost error.',
          dailyHabit: 'Rectify one mistake immediately rather than defending it.'
        }
      ]
    },
    {
      id: 'mm-empathy',
      title: '2. Relational Ethics & Dignity',
      subtitle: 'Brethren in faith or brethren in humanity',
      pillarColor: 'lapis',
      sectionIds: ['sec-02', 'sec-04', 'sec-08', 'sec-12'],
      modernTakeaway: 'Psychological safety and human dignity transcend group boundaries.',
      dailyHabit: 'Treat every person—especially juniors or strangers—with unforced respect.',
      children: [
        {
          id: 'mm-emp-1',
          title: 'Forgiveness & Grace',
          subtitle: 'Never regret mercy or rejoice in punishment',
          pillarColor: 'lapis',
          sectionIds: ['sec-02'],
          modernTakeaway: 'Accountability aims at restoration, not vindictive humiliation.',
          dailyHabit: 'Correct mistakes privately and calmly without sarcasm.'
        },
        {
          id: 'mm-emp-2',
          title: 'Shielding Hidden Flaws',
          subtitle: 'Reject tale-tellers and protect privacy',
          pillarColor: 'lapis',
          sectionIds: ['sec-04'],
          modernTakeaway: 'Healthy cultures refuse gossip and avoid weaponizing private weakness.',
          dailyHabit: 'Shut down one rumor or backbiting comment politely.'
        },
        {
          id: 'mm-emp-3',
          title: 'Attention to Small Needs',
          subtitle: 'Care without boasting of favors done',
          pillarColor: 'lapis',
          sectionIds: ['sec-08'],
          modernTakeaway: 'Small, timely practical gestures build deeper loyalty than grand speeches.',
          dailyHabit: 'Solve one minor friction for a teammate or family member silently.'
        }
      ]
    },
    {
      id: 'mm-counsel',
      title: '3. Counsel & Epistemic Hygiene',
      subtitle: 'Protecting decision quality from distortion',
      pillarColor: 'amber',
      sectionIds: ['sec-05', 'sec-06', 'sec-12'],
      modernTakeaway: 'Information quality collapses when advisors fear telling truth or benefit from flattery.',
      dailyHabit: 'Actively welcome constructive pushback on your ideas.',
      children: [
        {
          id: 'mm-cns-1',
          title: 'Three Toxic Advisors',
          subtitle: 'Avoid the miser, the coward, and the greedy',
          pillarColor: 'amber',
          sectionIds: ['sec-05'],
          modernTakeaway: 'Scarcity, fear, and greed are contagious mindsets in advisory circles.',
          dailyHabit: 'Notice whether an advisor is reasoning from fear or principle.'
        },
        {
          id: 'mm-cns-2',
          title: 'Banning Flattery',
          subtitle: 'Prefer friends with a habitual regard for truth',
          pillarColor: 'amber',
          sectionIds: ['sec-05'],
          modernTakeaway: 'Unchecked praise slowly erodes self-awareness.',
          dailyHabit: 'Thank someone who pointed out a flaw in your plan.'
        },
        {
          id: 'mm-cns-3',
          title: 'Anti-Aloofness & Open Hearings',
          subtitle: 'Listen without armed guards or gatekeepers',
          pillarColor: 'amber',
          sectionIds: ['sec-12'],
          modernTakeaway: 'Ground-truth feedback requires unmediated access to front-line people.',
          dailyHabit: 'Have one direct conversation outside your usual filter bubble.'
        }
      ]
    },
    {
      id: 'mm-institutions',
      title: '4. Institutional Architecture',
      subtitle: 'Merit, fair pay, probation, and impartial law',
      pillarColor: 'slate',
      sectionIds: ['sec-07', 'sec-09', 'sec-10', 'sec-13'],
      modernTakeaway: 'Good intentions fail without robust structures: vetting, living wages, and independent checks.',
      dailyHabit: 'Evaluate people by output and integrity, not connections.',
      children: [
        {
          id: 'mm-inst-1',
          title: 'The Independent Judge',
          subtitle: 'Fact-first, unhurried, high status, well paid',
          pillarColor: 'slate',
          sectionIds: ['sec-09'],
          modernTakeaway: 'Decision-makers need both financial insulation and patience under pressure.',
          dailyHabit: 'Hear both sides fully before forming a judgment.'
        },
        {
          id: 'mm-inst-2',
          title: 'Probation & Contented Pay',
          subtitle: 'Test merit before confirming; remove financial temptation',
          pillarColor: 'slate',
          sectionIds: ['sec-09', 'sec-10'],
          modernTakeaway: 'Fair compensation is an ethical safeguard as well as economic justice.',
          dailyHabit: 'Respect fair pay and realistic workloads in your sphere.'
        },
        {
          id: 'mm-inst-3',
          title: 'Zero Nepotism & Transparency',
          subtitle: 'No land to relatives; explain when suspected',
          pillarColor: 'slate',
          sectionIds: ['sec-13'],
          modernTakeaway: 'Conflict-of-interest rules must apply even more strictly to insiders.',
          dailyHabit: 'Disclose your reasoning openly if someone questions fairness.'
        }
      ]
    },
    {
      id: 'mm-economy',
      title: '5. Economic & Social Equity',
      subtitle: 'Productive capacity, fair scales, and the silent poor',
      pillarColor: 'emerald',
      sectionIds: ['sec-04', 'sec-07', 'sec-10', 'sec-11'],
      modernTakeaway: 'Prosperity flows from investing in productive capacity and protecting the vulnerable—not extraction.',
      dailyHabit: 'Look for someone quietly struggling without asking for help.',
      children: [
        {
          id: 'mm-eco-1',
          title: 'Cultivate Land Before Taxing',
          subtitle: 'Invest in capacity; give relief in crisis',
          pillarColor: 'emerald',
          sectionIds: ['sec-10'],
          modernTakeaway: 'Sustainable returns require reinvestment and shock relief.',
          dailyHabit: 'Invest in rest, tools, and skill growth rather than only output.'
        },
        {
          id: 'mm-eco-2',
          title: 'Even Scales & No Hoarding',
          subtitle: 'Support merchants while banning predatory monopolies',
          pillarColor: 'emerald',
          sectionIds: ['sec-11'],
          modernTakeaway: 'Healthy markets require ease of exchange plus rules against artificial scarcity.',
          dailyHabit: 'Ensure every exchange leaves both parties whole.'
        },
        {
          id: 'mm-eco-3',
          title: 'Covenant With the Silent Poor',
          subtitle: 'Equal care for the distant, aged, and proud',
          pillarColor: 'emerald',
          sectionIds: ['sec-11'],
          modernTakeaway: 'Safety nets must actively seek out underserved and silent populations.',
          dailyHabit: 'Give quietly and respectfully to support a person in need.'
        }
      ]
    },
    {
      id: 'mm-peace',
      title: '6. Peace, Covenants & Sanctity of Life',
      subtitle: 'Vigilant diplomacy and unbroken promises',
      pillarColor: 'crimson',
      sectionIds: ['sec-13', 'sec-14'],
      modernTakeaway: 'Strength rests on moral credibility, peaceful resolution, and sacred regard for life.',
      dailyHabit: 'Keep every promise you make, even small ones.',
      children: [
        {
          id: 'mm-pc-1',
          title: 'Welcome Peace with Vigilance',
          subtitle: 'Accept peace offers without naïveté',
          pillarColor: 'crimson',
          sectionIds: ['sec-13'],
          modernTakeaway: 'De-escalate conflict whenever possible while maintaining prudent safeguards.',
          dailyHabit: 'Extend an olive branch in a strained relationship while keeping clear boundaries.'
        },
        {
          id: 'mm-pc-2',
          title: 'Sacredness of Promises',
          subtitle: 'Never retract commitments even to rivals',
          pillarColor: 'crimson',
          sectionIds: ['sec-13'],
          modernTakeaway: 'Trust is built when commitments hold under pressure.',
          dailyHabit: 'Make fewer promises, and keep 100% of them.'
        },
        {
          id: 'mm-pc-3',
          title: 'No Foundation on Blood',
          subtitle: 'Violence shortens the life of any order',
          pillarColor: 'crimson',
          sectionIds: ['sec-14'],
          modernTakeaway: 'Coercive fear breeds fragility and inevitable collapse.',
          dailyHabit: 'Choose non-harming speech and patient conflict resolution.'
        }
      ]
    },
    {
      id: 'mm-fiscal',
      title: '7. Public Fiscal Accountability & Transparency',
      subtitle: '100% answerability for collected taxes, funds, and public trust',
      pillarColor: 'lapis',
      sectionIds: ['sec-01', 'sec-09', 'sec-10', 'sec-11', 'sec-13', 'sec-14'],
      modernTakeaway: 'Every tax dollar or shared resource is a public trust: officials must explain decisions openly, eliminate hidden embezzlement, and prove how funds serve the public.',
      dailyHabit: 'Keep crystal-clear records of shared funds and explain reasoning proactively whenever doubt arises.',
      children: [
        {
          id: 'mm-fis-1',
          title: 'Zero Misappropriation & Covert Audits',
          subtitle: 'Fair pay + secret oversight + public reckoning',
          pillarColor: 'lapis',
          sectionIds: ['sec-09', 'sec-10'],
          modernTakeaway: 'Prevent embezzlement structurally, verify independently, and hold leaders responsible for overlooked staff dishonesty.',
          dailyHabit: 'Never overlook small irregularities in budgets or shared responsibilities.'
        },
        {
          id: 'mm-fis-2',
          title: 'Disclose Your Mind & Remove Suspicions',
          subtitle: 'Answerable directly to the eyes of the people',
          pillarColor: 'lapis',
          sectionIds: ['sec-13', 'sec-14'],
          modernTakeaway: 'Radical transparency neutralizes suspicion and builds lasting public confidence.',
          dailyHabit: 'If someone questions your fairness, explain your full reasoning openly without defensiveness.'
        },
        {
          id: 'mm-fis-3',
          title: 'Tax Purpose & Bayt al-Mal Duty',
          subtitle: 'Never hoard wealth; reinvest in towns, producers, and the poor',
          pillarColor: 'lapis',
          sectionIds: ['sec-10', 'sec-11'],
          modernTakeaway: 'Public revenue is justified only by public uplift, infrastructure, and disaster relief—never ruler accumulation.',
          dailyHabit: 'Treat entrusted money or authority as belonging to those it serves.'
        }
      ]
    }
  ]
};

export interface SocietalClassInfo {
  id: string;
  name: string;
  role: string;
  dependsOn: string[];
  providesToState: string;
  leadersDuty: string;
  corruptionRisk: string;
  sectionId: string;
}

export const SOCIETAL_CLASSES: SocietalClassInfo[] = [
  {
    id: 'army',
    name: '1. The Army & Defenders',
    role: 'Fortress of the people, guardian of peace and dignity',
    dependsOn: ['State Revenue', 'Cultivators', 'Compassionate Commanders'],
    providesToState: 'Security, deterrence, internal stability, and protection of the weak',
    leadersDuty: 'Tend to their families, provide generous pay, praise service, never tie rewards to aristocratic birth',
    corruptionRisk: 'Feeling alienated by an oppressive leadership or turning resentment into state instability',
    sectionId: 'sec-08'
  },
  {
    id: 'judiciary',
    name: '2. The Judiciary',
    role: 'Arbiters of civil and criminal law',
    dependsOn: ['High Judicial Standing', 'Living Compensation', 'Executive Non-Interference'],
    providesToState: 'Impartial verdicts, protection of rights, social trust in fairness',
    leadersDuty: 'Choose the most patient, fact-driven person; pay handsomely; shield from court intrigue',
    corruptionRisk: 'Self-seekers exploiting the bench through bribery, haste, flattery, or intimidation',
    sectionId: 'sec-09'
  },
  {
    id: 'civil-officers',
    name: '3. Civil Officers & Scribes',
    role: 'Administrators, treaty drafters, confidential staff',
    dependsOn: ['Clear Leadership Oversight', 'Probation Standards', 'Fair Compensation'],
    providesToState: 'Day-to-day execution, policy continuity, honest recordkeeping',
    leadersDuty: 'Vet via probation rather than first impressions, set capable department heads, monitor quietly',
    corruptionRisk: 'Exploiting confidential access, hiding petitions, or embezzling funds when underpaid',
    sectionId: 'sec-10'
  },
  {
    id: 'cultivators',
    name: '4. Revenue-Payers & Cultivators',
    role: 'Stewards of productive land and real economic base',
    dependsOn: ['Infrastructure & Irrigation', 'Disaster Tax Relief', 'Fair Assessment'],
    providesToState: 'The foundational revenue that sustains every other class',
    leadersDuty: 'Prioritize land productivity over tax collection; cut taxes after drought, flood, or crop failure',
    corruptionRisk: 'Ruin caused by panicked, short-sighted rulers extracting wealth without reinvestment',
    sectionId: 'sec-10'
  },
  {
    id: 'merchants',
    name: '5. Merchants & Artisans',
    role: 'Peace-loving suppliers of goods across land and sea',
    dependsOn: ['Safe Trade Routes', 'Easy Regulations', 'Consistent Weights & Measures'],
    providesToState: 'Market liquidity, consumer goods, tax revenue, and civic peace',
    leadersDuty: 'Meet them personally across regions, ensure ease of trade, keep scales even for buyer and seller',
    corruptionRisk: 'Hoarding essential grain and colluding for inflated prices at public expense',
    sectionId: 'sec-11'
  },
  {
    id: 'poor',
    name: '6. The Poor, Aged & Indigent',
    role: 'Vulnerable citizens without patronage',
    dependsOn: ['Dedicated Treasury Share (Bayt al-Mal)', 'Meek & Honest Officers', 'Open Hearings'],
    providesToState: 'Moral legitimacy and spiritual blessing; test of collective covenant',
    leadersDuty: 'Equalize aid for distant and nearby poor; actively locate silent aged needy; host guard-free open talks',
    corruptionRisk: 'Ignored by preoccupied rulers or hidden by officers who look down upon them',
    sectionId: 'sec-11'
  },
  {
    id: 'ruler',
    name: '7. The Executive Steward',
    role: 'Coordinator of equilibrium across all six classes',
    dependsOn: ['Truthful Counsellors', 'Mass Consent', 'Daily Self-Audit'],
    providesToState: 'Impartial arbitration, unguarded accessibility, same-day execution',
    leadersDuty: 'Never keep aloof, reject nepotism, own staff failures, keep promises, and protect human life',
    corruptionRisk: 'Illusions of dictatorship, surrounding oneself with flatterers, or favoring the privileged few',
    sectionId: 'sec-04'
  }
];

export const MENTAL_MODELS: MentalModel[] = [
  {
    id: 'mm-probation-pay',
    title: 'The Integrity Architecture Loop',
    subtitle: 'Why preaching ethics fails without compensation + probation + auditing',
    sectionRefs: ['sec-09', 'sec-10'],
    corePrinciple: 'Human integrity thrives when structural temptation is removed before enforcement is applied.',
    sourceQuote: 'A contented living is a help to self-purification. They will not feel the urge to tax the earnings of their subordinates for their own upkeep.',
    steps: [
      {
        label: '1. Merit Vetting (No Connections)',
        mechanism: 'Reject hiring on personal charm, kinship, or favors.',
        failureMode: 'Charismatic pretenders cheat rulers and entrench nepotism.'
      },
      {
        label: '2. Apprenticeship & Probation',
        mechanism: 'Test righteousness and composure under real workload pressure.',
        failureMode: 'Premature promotion puts fragile character into high-leverage roles.'
      },
      {
        label: '3. Sufficiency Pay & Standing',
        mechanism: 'Pay generously enough for dignified comfort and protect from intrigue.',
        failureMode: 'Underpaying officials creates quiet pressure to extract bribes.'
      },
      {
        label: '4. Silent Audit & Public Reckoning',
        mechanism: 'Monitor independently; if dishonesty is proven, impose visible consequences.',
        failureMode: 'Impunity signals that corruption carries zero cost.'
      }
    ],
    modernParallel: 'Modern anti-corruption, executive governance, and organizational design: fair base compensation + blind audits + conflict-of-interest walls.'
  },
  {
    id: 'mm-inner-outer',
    title: 'The Inner-Outer Governance Mirror',
    subtitle: 'External state order mirrors the leader’s internal psychological equilibrium',
    sectionRefs: ['sec-01', 'sec-02', 'sec-03', 'sec-14'],
    corePrinciple: 'Unchecked inner appetites—pride, anger, greed—inevitably manifest as outer injustice.',
    sourceQuote: 'By such abstinence alone, you will be able to distinguish between what is good to them and what is not.',
    steps: [
      {
        label: '1. Desire Restraint',
        mechanism: 'Refuse prohibited self-enrichment so judgment stays clear.',
        failureMode: 'Conflicted self-interest distorts policy choices.'
      },
      {
        label: '2. Cosmic Scale Check',
        mechanism: 'Compare human authority to the vast governance of the Universe.',
        failureMode: 'Power triggers arrogance ("I am your overlord") and brittle ego.'
      },
      {
        label: '3. Anger Interception',
        mechanism: 'Restrain hands and tongue in moments of provocation.',
        failureMode: 'Impulsive punishment breeds resentment and deepens worries.'
      },
      {
        label: '4. Temporal Precision',
        mechanism: 'Do not act prematurely, do not delay the ripe moment, rectify errors fast.',
        failureMode: 'Procrastination and sunk-cost stubbornness compound small errors into crises.'
      }
    ],
    modernParallel: 'Executive emotional intelligence, Stoic self-regulation, and cognitive bias mitigation under high stress.'
  },
  {
    id: 'mm-open-door',
    title: 'The Anti-Aloofness & Direct Signal Model',
    subtitle: 'How leaders prevent epistemic blindness inside hierarchies',
    sectionRefs: ['sec-04', 'sec-05', 'sec-12'],
    corePrinciple: 'Information filtered solely through guards, assistants, and flatterers distorts truth from falsehood.',
    sourceQuote: 'The ruler is after all human, and he cannot form a correct view of anything which is out of sight.',
    steps: [
      {
        label: '1. Remove Gatekeepers',
        mechanism: 'Hold periodic open forums without armed guards, police, or managers present.',
        failureMode: 'Fear of retaliation silences frontline grievances.'
      },
      {
        label: '2. Tolerate Unpolished Speech',
        mechanism: 'Stay calm when distressed people speak sharply or imperfectly.',
        failureMode: 'Policing tone dismisses legitimate injustice.'
      },
      {
        label: '3. Same-Day Petition Triage',
        mechanism: 'Insist unresolved complaints reach you directly; close the day’s work today.',
        failureMode: 'Backlogged grievances turn into systemic alienation.'
      },
      {
        label: '4. Candid Inner Circle',
        mechanism: 'Reward advisors who speak hard truths; fire flatterers and gossips.',
        failureMode: 'Echo chambers leave leadership blind until crisis hits.'
      }
    ],
    modernParallel: 'Skip-level 1:1s, psychological safety, anonymous ombudsman channels, and anti-echo-chamber decision culture.'
  },
  {
    id: 'mm-treaty-vigilance',
    title: 'Trust-But-Verify Peace & Covenant Model',
    subtitle: 'Balancing peacemaking, strategic vigilance, and absolute promise-keeping',
    sectionRefs: ['sec-13', 'sec-14'],
    corePrinciple: 'Welcome peace earnestly, guard against bad faith proactively, and honor your own word unconditionally.',
    sourceQuote: 'Never break a promise, nor cheat your enemy... there is nothing so noble as the fulfilment of a promise.',
    steps: [
      {
        label: '1. Accept Genuine Peace',
        mechanism: 'Never reject an enemy’s peace offer out of pride; peace relieves burdens.',
        failureMode: 'Endless conflict exhausts teams and weakens civic order.'
      },
      {
        label: '2. Vigilance After Signing',
        mechanism: 'Assume adversaries may use calm to lower your guard; maintain readiness.',
        failureMode: 'Naïve complacency invites surprise betrayal.'
      },
      {
        label: '3. Scrupulous Fulfillment',
        mechanism: 'Honor every obligation entered into, even when patience is tested.',
        failureMode: 'Breaking promises destroys credibility with allies and neutrals alike.'
      },
      {
        label: '4. Zero Preemptive Harm',
        mechanism: 'Never build power on bloodshed or coercion; accept restitution if harm occurs.',
        failureMode: 'Coercive fear shortens the lifespan of any institution.'
      }
    ],
    modernParallel: 'Game theory (credible commitments), diplomatic negotiation, contract integrity, and ethical competition.'
  },
  {
    id: 'mm-fiscal-accountability',
    title: 'The Public Treasury & 100% Answerability Model',
    subtitle: 'Why taxes and public funds require zero misappropriation, visible spending, and open explanation',
    sectionRefs: ['sec-01', 'sec-09', 'sec-10', 'sec-11', 'sec-13', 'sec-14'],
    corePrinciple: 'Public revenue belongs to the people—rulers and officials are 100% answerable for how taxes are gathered, protected from theft, and visibly returned as public welfare.',
    sourceQuote: 'If at any time people suspect, that you have been unjust to them in any respect, disclose your mind to them and remove their suspicions... For, the eyes of the people will be on you and you are answerable for whatever you do to them.',
    steps: [
      {
        label: '1. Anti-Accumulation & Tax Relief',
        mechanism: 'Ban rulers from feverishly accumulating wealth; prioritize land productivity and cut taxes in disaster.',
        failureMode: 'Extractive taxation driven by insecurity ruins taxpayers and collapses the state.'
      },
      {
        label: '2. Dedicated Public Allocation',
        mechanism: 'Direct Bayt al-Mal revenue openly to towns, defense, living salaries, and equal uplift of near and distant poor.',
        failureMode: 'Ignoring vulnerable citizens for convenience incurs unforgivable moral and civic failure.'
      },
      {
        label: '3. Zero Misappropriation & Audit',
        mechanism: 'Pay officials well so they never tax subordinates or steal state funds; audit silently and punish confirmed theft publicly.',
        failureMode: 'Unchecked staff embezzlement is recorded directly against the leader who overlooked it.'
      },
      {
        label: '4. Open Disclosure & Answerability',
        mechanism: 'When people suspect injustice or misuse, disclose your reasoning transparently until public confidence is restored.',
        failureMode: 'Secrecy and silence breed suspicion, erode legitimacy, and turn the public into adversaries.'
      }
    ],
    modernParallel: 'Open public budgets, independent inspector generals, conflict-of-interest disclosures, and municipal fiscal transparency.'
  },
  {
    id: 'mm-soil-flywheel',
    title: 'The Productive Soil Flywheel',
    subtitle: 'Why building productive capacity must precede tax extraction',
    sectionRefs: ['sec-10'],
    corePrinciple: 'Sustainable revenue is the downstream byproduct of thriving producers; feverish short-term extraction destroys the base and shortens institutional survival.',
    sourceQuote: 'You should regard the proper upkeep of the land in cultivation as of greater importance than the collection of revenue, for revenue cannot be derived except by making the land productive.',
    steps: [
      {
        label: '1. Cultivate Capacity First',
        mechanism: 'Invest in irrigation, soil health, infrastructure, and tools before demanding higher yields.',
        failureMode: 'Demanding output without enabling capacity inflicts unmerited hardship and ruins producers.'
      },
      {
        label: '2. Automatic Crisis Relief',
        mechanism: 'Reduce burdens immediately during drought, floods, epidemics, or market shocks so producers recover.',
        failureMode: 'Rigid collection during downturns forces asset liquidation and permanent economic scarring.'
      },
      {
        label: '3. Reject Fear-Driven Extraction',
        mechanism: 'Resist hoarding wealth out of insecurity that your tenure may be short.',
        failureMode: 'Short-termism blinds leaders to historical precedents and sparks widespread discontent.'
      },
      {
        label: '4. Compounding Manifold Return',
        mechanism: 'Temporary tax forbearance returns manifold as town prosperity, citizen trust, and shared resilience.',
        failureMode: 'Obsessing over quarterly extraction yields shrinking margins and solitary crises.'
      }
    ],
    modernParallel: 'Customer & employee reinvestment, counter-cyclical R&D, regenerative agriculture, and long-horizon SaaS/civic economics.'
  },
  {
    id: 'mm-timing-matrix',
    title: 'The Four-Quadrant Timing & Correction Matrix',
    subtitle: 'Navigating premature haste, sluggish delay, sunk-cost stubbornness, and timely execution',
    sectionRefs: ['sec-14'],
    corePrinciple: 'Effective action requires hitting the narrow window between acting too early and acting too late—paired with rapid course-correction when wrong.',
    sourceQuote: 'Do not make haste to do a thing before its time, nor put it off when the right moment arrives. Do not insist on doing a wrong thing, nor show slackness in rectifying a wrong thing.',
    steps: [
      {
        label: '1. Avoid Premature Haste',
        mechanism: 'Wait until facts, alignment, and preparation ripen before launching irreversible moves.',
        failureMode: 'Moving before readiness wastes credibility and forces chaotic backtracking.'
      },
      {
        label: '2. Seize the Ripe Moment',
        mechanism: 'Execute decisively as soon as conditions align, without endless deliberation.',
        failureMode: 'Hesitation lets strategic windows close and turns solvable issues into crises.'
      },
      {
        label: '3. Abandon Sunk-Cost Error',
        mechanism: 'Stop defending or persisting in a flawed policy out of pride or past investment.',
        failureMode: 'Insisting on a wrong path compounds damage exponentially.'
      },
      {
        label: '4. Rectify Errors Immediately',
        mechanism: 'Treat repair of an uncovered mistake as urgent priority, placing everything in its proper place.',
        failureMode: 'Slackness in correction signals indifference and normalizes dysfunction.'
      }
    ],
    modernParallel: 'OODA loop decision timing, sunk-cost fallacy avoidance, blameless post-mortems, and agile course-correction.'
  },
  {
    id: 'mm-advisory-traps',
    title: 'The Three Advisory Traps Model',
    subtitle: 'Filtering out contagious scarcity, fear, and greed from your decision room',
    sectionRefs: ['sec-05'],
    corePrinciple: 'Advisors do not merely supply data—they transmit their psychological defects directly into your strategy.',
    sourceQuote: 'Never take counsel of a miser, for he will vitiate your magnanimity and frighten you of poverty. Do not take the advice of a coward either, for he will weaken your resolve. Do not take counsel of the greedy: for he will instill greed in you and turn you into a tyrant.',
    steps: [
      {
        label: '1. Screen Out the Miser',
        mechanism: 'Exclude counsel driven by scarcity anxiety that blocks generosity and public investment.',
        failureMode: 'Fear of poverty starves essential investments and shrinks your vision.'
      },
      {
        label: '2. Screen Out the Coward',
        mechanism: 'Avoid advisors whose primary instinct is risk-aversion over moral or strategic necessity.',
        failureMode: 'Timid counsel erodes resolve right when decisive action is required.'
      },
      {
        label: '3. Screen Out the Greedy',
        mechanism: 'Bar advisors who view office as a vehicle for accumulation and predatory extraction.',
        failureMode: 'Greed-driven advice turns stewards into tyrants who rationalize abuse.'
      },
      {
        label: '4. Reject Collaborators & Flatterers',
        mechanism: 'Select uncorrupted truth-tellers who never aided tyrants and refuse to praise unearned deeds.',
        failureMode: 'Complicit and flattering advisors breed hubris and isolate leadership from reality.'
      }
    ],
    modernParallel: 'Board and executive vetting, red-teaming cognitive contagion, and psychological safety against groupthink.'
  },
  {
    id: 'mm-asymmetric-morale',
    title: 'The Asymmetric Morale Law',
    subtitle: 'Why treating good and bad alike—or favoring pedigree over deeds—destroys culture',
    sectionRefs: ['sec-06', 'sec-08'],
    corePrinciple: 'False neutrality between excellence and negligence actively punishes contributors; rewards must track actual deeds rather than status or rank.',
    sourceQuote: 'Do not treat the good and the bad alike. That will deter the good from doing good, and encourage the bad in their bad pursuits.',
    steps: [
      {
        label: '1. Differentiate Conduct Clearly',
        mechanism: 'Recompense everyone strictly according to their merits rather than applying flat blanket treatment.',
        failureMode: 'Treating excellence and mediocrity identically demoralizes your best people and emboldens bad actors.'
      },
      {
        label: '2. Decouple Pedigree from Reward',
        mechanism: 'Withhold unearned favors from high-status individuals who rely solely on lineage or connections.',
        failureMode: 'Status-based favoritism breeds cynicism across the entire rank and file.'
      },
      {
        label: '3. Elevate Low-Status Achievers',
        mechanism: 'Ensure major deeds by junior or humble contributors receive full, visible recognition.',
        failureMode: 'Under-rewarding quiet heroes causes high-performing talent to disengage or leave.'
      },
      {
        label: '4. Individualize Accountability',
        mechanism: 'Never shift one person’s mistake onto another; recognize repeated service so the timid gain courage.',
        failureMode: 'Collective blame destroys trust while targeted praise inspires brave initiative.'
      }
    ],
    modernParallel: 'Merit-based performance systems, preventing high-performer burnout, and eliminating executive/nepotistic bias.'
  },
  {
    id: 'mm-living-precedents',
    title: 'The Living Precedents Filter',
    subtitle: 'Protecting proven institutions before disrupting social harmony',
    sectionRefs: ['sec-06'],
    corePrinciple: 'Never dismantle established traditions that actively sustain unity and progress merely to signal novelty; innovate through continuity.',
    sourceQuote: 'Do not disregard the noble traditions established by our forbears, which have promoted harmony and progress among the people; and do not initiate anything which might minimize their usefulness.',
    steps: [
      {
        label: '1. Audit Function Before Changing',
        mechanism: 'Study why existing norms promoted harmony and who depends on them before altering rules.',
        failureMode: 'Reckless disruption breaks load-bearing civic trust for superficial novelty.'
      },
      {
        label: '2. Own Downstream Consequences',
        mechanism: 'Recognize that founders of good norms have moved on—new leaders bear full liability if they break them.',
        failureMode: 'Disruptors enjoy short-term credit while citizens suffer long-term institutional decay.'
      },
      {
        label: '3. Consult the Experienced & Wise',
        mechanism: 'Regularly seek perspective from scholars and veteran practitioners with institutional memory.',
        failureMode: 'Repeating avoidable historical mistakes due to arrogance toward past wisdom.'
      },
      {
        label: '4. Preserve Utility While Adapting',
        mechanism: 'Build improvements atop healthy foundations so peace and goodwill compound across generations.',
        failureMode: 'Permanent cultural whiplash prevents lasting public confidence.'
      }
    ],
    modernParallel: 'Chesterton’s Fence in systems architecture, institutional memory preservation, and thoughtful change management.'
  },
  {
    id: 'mm-reciprocal-shielding',
    title: 'The Reciprocal Shielding Filter',
    subtitle: 'Separating private human flaws from public harm—and banning tale-tellers',
    sectionRefs: ['sec-04'],
    corePrinciple: 'A leader’s duty is to remediate visible public failures quietly rather than weaponizing surveillance, exposure, and gossip.',
    sourceQuote: 'Keep at a distance one who peers into the weaknesses of others. After all, the masses are not free from weaknesses. It is the duty of the ruler to shield them.',
    steps: [
      {
        label: '1. Expel Fault-Hunters & Gossips',
        mechanism: 'Distrust and distance anyone who obsessively digs up others’ flaws or rushes to spread rumors.',
        failureMode: 'Informers pretending to be loyal friends poison team trust and create paranoia.'
      },
      {
        label: '2. Shield Hidden Private Frailties',
        mechanism: 'Refuse to expose private personal shortcomings that do not harm the public order.',
        failureMode: 'Public humiliation strips citizens of dignity and invites reciprocal ruthlessness.'
      },
      {
        label: '3. Reform What Surfacing Harm Demands',
        mechanism: 'Focus corrective energy strictly on flaws and abuses that have visibly manifested in public life.',
        failureMode: 'Policing private thoughts distracts from repairing tangible civic breakdowns.'
      },
      {
        label: '4. Practice Moral Reciprocity',
        mechanism: 'Remember your own human imperfections: cover others’ hidden faults as you hope God covers yours.',
        failureMode: 'Perfectionist hypocrisy collapses the moment a leader’s own error surfaces.'
      }
    ],
    modernParallel: 'Psychological safety, privacy-preserving management, anti-witch-hunt workplace norms, and restorative feedback.'
  },
  {
    id: 'mm-weakest-calibration',
    title: 'The Weakest-Member Calibration Rule',
    subtitle: 'Designing collective standards around the most vulnerable and burdened participant',
    sectionRefs: ['sec-11', 'sec-12'],
    corePrinciple: 'A society’s strength and moral rank are measured not by how smoothly elites operate, but by whether its systems remain humane for the weakest member.',
    sourceQuote: 'Perform your prayers even as the weakest among you would do, and set an example of consideration to the faithful.',
    steps: [
      {
        label: '1. Calibrate Pace to the Vulnerable',
        mechanism: 'Keep shared rituals, workflows, and expectations short and accessible enough for the frail or pressed.',
        failureMode: 'Over-engineered demands exhaust people with health, family, or economic burdens.'
      },
      {
        label: '2. Guarantee Equal Distant Access',
        mechanism: 'Treat the rights of distant or invisible citizens as identical to those physically closest to power.',
        failureMode: 'Center-bias starves rural, quiet, or underrepresented groups of basic support.'
      },
      {
        label: '3. Seek Out Quiet Suffering',
        mechanism: 'Deploy humble, conscientious staff to locate dignified elderly and poor people who never beg.',
        failureMode: 'Only the loudest voices receive aid while silent hardship worsens unseen.'
      },
      {
        label: '4. Bind the Strong to the Weak',
        mechanism: 'Anchor national dignity in how faithfully strong institutions discharge their duty to vulnerable people.',
        failureMode: 'Any society where the strong abandon the weak forfeits true standing.'
      }
    ],
    modernParallel: 'Universal inclusive design (accessibility-first engineering), Rawlsian social floors, and equitable public service.'
  }
];

export const DAILY_HABITS: DailyHabit[] = [
  {
    id: 'h-desire-audit',
    title: 'Morning Intention & Desire Check',
    category: 'Self-Mastery',
    frequency: 'Daily Morning',
    sectionId: 'sec-01',
    sectionLabel: 'Section 01 · The Richest Treasure',
    anchorQuote: 'Keep your desires under control... by such abstinence alone, you will be able to distinguish between what is good.',
    concretePractice: 'Before checking messages, name one personal desire (ego, rushing, validation) you will set aside today so your judgment stays clear.',
    modernContext: 'Clears cognitive bias before high-stakes meetings or financial choices.'
  },
  {
    id: 'h-same-day-closure',
    title: 'Dispose of Today’s Work Today',
    category: 'Leadership & Work',
    frequency: 'During Work',
    sectionId: 'sec-12',
    sectionLabel: 'Section 12 · Prompt Action',
    anchorQuote: 'Dispose of the day’s work that very day, for the coming day will bring with it its own tasks.',
    concretePractice: 'Identify the single urgent unanswered request or stuck bottleneck on your desk and resolve it completely before logging off.',
    modernContext: 'Prevents small neglected issues from snow-balling into organizational resentment.'
  },
  {
    id: 'h-cosmic-humility',
    title: 'Two-Minute Cosmic Scale Reset',
    category: 'Self-Mastery',
    frequency: 'During Work',
    sectionId: 'sec-03',
    sectionLabel: 'Section 03 · Cosmic Humility',
    anchorQuote: 'Ever feel in your mind the slightest symptoms of pride and arrogance, then look at the power and majesty of the Divine governance of the Universe.',
    concretePractice: 'When praised heavily or provoked into defensiveness, step outside or look at the sky for two minutes to restore proportion.',
    modernContext: 'De-escalates status ego and reactive leadership stress.'
  },
  {
    id: 'h-shield-weakness',
    title: 'Refuse Gossip & Shield Private Flaws',
    category: 'Communication',
    frequency: 'During Work',
    sectionId: 'sec-04',
    sectionLabel: 'Section 04 · Shielding Weaknesses',
    anchorQuote: 'Do not bring to light that which is hidden... Do not make haste in seeking confirmation of tale-telling.',
    concretePractice: 'Refuse to repeat or entertain unverified gossip today; address issues privately and constructively instead of public shaming.',
    modernContext: 'Builds psychological safety and shuts down toxic workplace rumor mills.'
  },
  {
    id: 'h-invite-truth',
    title: 'Reward One Uncomfortable Truth',
    category: 'Leadership & Work',
    frequency: 'Weekly Review',
    sectionId: 'sec-05',
    sectionLabel: 'Section 05 · Choosing Counsellors',
    anchorQuote: 'Show preference to them who have a habitual regard for truth, however trying to you at times their truth may prove to be.',
    concretePractice: 'Ask a colleague or partner: "What am I missing or getting wrong here?" Thank them genuinely without arguing.',
    modernContext: 'Breaks echo chambers and filters out sycophantic praise.'
  },
  {
    id: 'h-small-want',
    title: 'Quiet Relief for a Small Burden',
    category: 'Social Equity',
    frequency: 'Daily Evening',
    sectionId: 'sec-08',
    sectionLabel: 'Section 08 · Tender Care',
    anchorQuote: 'Attend to every little of their wants... and do not talk before them of any good that you might have done to them.',
    concretePractice: 'Do one concrete, thoughtful favor for a coworker, family member, or neighbor without mentioning it or seeking credit.',
    modernContext: 'Creates deep trust and loyalty in teams and households.'
  },
  {
    id: 'h-silent-poor',
    title: 'Notice & Uplift Silent Need',
    category: 'Social Equity',
    frequency: 'Weekly Review',
    sectionId: 'sec-11',
    sectionLabel: 'Section 11 · The Poor & Aged',
    anchorQuote: 'Among them are some who do not question their lot in life and who, notwithstanding their misery, do not go about seeking alms.',
    concretePractice: 'Check in on someone elderly, isolated, or quietly struggling who rarely asks for help, and offer dignified practical support.',
    modernContext: 'Extends care beyond loud visibility to overlooked members of society.'
  },
  {
    id: 'h-patient-facts',
    title: 'Fact-First Verdict Pause',
    category: 'Communication',
    frequency: 'During Work',
    sectionId: 'sec-09',
    sectionLabel: 'Section 09 · Judicial Patience',
    anchorQuote: 'One who will not decide before knowing full facts, one who will weigh with care every attendant doubt.',
    concretePractice: 'In any conflict today, suspend judgment until you have heard both perspectives completely and checked primary facts.',
    modernContext: 'Prevents knee-jerk blame and unfair escalations.'
  },
  {
    id: 'h-promise-audit',
    title: 'Evening Promise & Timing Audit',
    category: 'Self-Mastery',
    frequency: 'Daily Evening',
    sectionId: 'sec-13',
    sectionLabel: 'Section 13 & 14 · Promises & Timing',
    anchorQuote: 'There is nothing so noble as the fulfilment of a promise... Do not insist on doing a wrong thing.',
    concretePractice: 'Review every commitment made today: honor pending promises, admit any error quickly, and stop pushing a flawed plan out of ego.',
    modernContext: 'Builds unshakeable personal reliability and intellectual honesty.'
  },
  {
    id: 'h-weakest-pace',
    title: 'Set Pace for the Most Burdened',
    category: 'Leadership & Work',
    frequency: 'During Work',
    sectionId: 'sec-12',
    sectionLabel: 'Section 12 · Consideration',
    anchorQuote: 'Perform your prayers even as the weakest among you would do, and set an example of consideration.',
    concretePractice: 'Keep meetings concise, clear, and respectful of the most overloaded person in the room.',
    modernContext: 'Inclusive, humane time management across diverse teams.'
  },
  {
    id: 'h-fiscal-transparency',
    title: 'Stewardship Audit & Open Explanation',
    category: 'Leadership & Work',
    frequency: 'Weekly Review',
    sectionId: 'sec-13',
    sectionLabel: 'Section 10 & 13 · Fiscal Transparency',
    anchorQuote: 'Disclose your mind to them and remove their suspicions... you are answerable for whatever you do to them.',
    concretePractice: 'Review any shared budget, expense, or team resource you manage—ensure zero blurred lines and proactively share clear documentation before anyone asks.',
    modernContext: 'Models 100% fiscal accountability and radical trust in organizations, communities, and households.'
  }
];

export interface TrackedKeywordStat {
  term: string;
  category: 'Virtue' | 'Governance' | 'Society' | 'Caution';
  occurrences: number;
  sectionCount: number;
  sectionIds: string[];
}

const TRACKED_LEXICON: { term: string; patterns: RegExp; category: TrackedKeywordStat['category'] }[] = [
  { term: 'God / Divine', patterns: /\b(god|divine|almighty)\b/gi, category: 'Virtue' },
  { term: 'Justice / Just', patterns: /\b(just|justice|injustice|unjust|impartial)\b/gi, category: 'Virtue' },
  { term: 'People / Public / Masses', patterns: /\b(people|public|masses|citizens|population)\b/gi, category: 'Society' },
  { term: 'Right / Rights / Duty', patterns: /\b(right|rights|duty|duties|obligations)\b/gi, category: 'Governance' },
  { term: 'Good / Goodwill / Benevolence', patterns: /\b(good|goodwill|benevolence|benevolent|deeds)\b/gi, category: 'Virtue' },
  { term: 'Truth / Honest / Sincerity', patterns: /\b(truth|honest|honesty|sincerely|sincerity)\b/gi, category: 'Virtue' },
  { term: 'Poor / Weak / Oppressed', patterns: /\b(poor|weak|weakest|oppressed|indigent|needy|helpless)\b/gi, category: 'Society' },
  { term: 'State / Administration / Ruler', patterns: /\b(state|administration|administrator|ruler|rulers|governor|government)\b/gi, category: 'Governance' },
  { term: 'Revenue / Tax / Land', patterns: /\b(revenue|tax|land|cultivator|cultivators|prosperity)\b/gi, category: 'Governance' },
  { term: 'Promise / Trust / Covenant', patterns: /\b(promise|promises|trust|covenant|covenants|treaty)\b/gi, category: 'Governance' },
  { term: 'Mercy / Forgive / Kindness', patterns: /\b(mercy|forgive|forgiveness|kindliness|kindness|affection|love|tenderness)\b/gi, category: 'Virtue' },
  { term: 'Pride / Anger / Greed / Tyrant', patterns: /\b(pride|arrogance|arrogant|anger|greedy|greed|tyrant|tyranny|flattery)\b/gi, category: 'Caution' },
  { term: 'Army / Officers / Judges', patterns: /\b(army|soldiers|officers|judge|justice|scribes|commander)\b/gi, category: 'Society' },
  { term: 'Trade / Merchants / Hoarding', patterns: /\b(trade|merchants|artisans|tradesmen|hoarding|hoard|prices|scales)\b/gi, category: 'Society' },
  { term: 'Accountable / Funds / Suspicions', patterns: /\b(answerable|scrutinise|misappropriate|funds|exchequer|suspicions|disclose|retribution)\b/gi, category: 'Governance' }
];

export function computeKeywordStats(sections: LetterSection[] = LETTER_SECTIONS): TrackedKeywordStat[] {
  return TRACKED_LEXICON.map((item) => {
    let occurrences = 0;
    const matchedSections: string[] = [];

    for (const sec of sections) {
      const fullText = sec.paragraphs.join(' ');
      const matches = fullText.match(item.patterns);
      if (matches && matches.length > 0) {
        occurrences += matches.length;
        matchedSections.push(sec.id);
      }
    }

    return {
      term: item.term,
      category: item.category,
      occurrences,
      sectionCount: matchedSections.length,
      sectionIds: matchedSections
    };
  }).sort((a, b) => b.occurrences - a.occurrences);
}

export interface CoOccurrenceCell {
  rowTerm: string;
  colTerm: string;
  sharedSections: number;
  strength: number; // 0 to 1
}

export function computeCoOccurrenceMatrix(sections: LetterSection[] = LETTER_SECTIONS): {
  terms: string[];
  cells: CoOccurrenceCell[];
} {
  const focusTerms = TRACKED_LEXICON.slice(0, 7);
  const sectionSets = focusTerms.map((item) => {
    const set = new Set<string>();
    for (const sec of sections) {
      if (item.patterns.test(sec.paragraphs.join(' '))) {
        set.add(sec.id);
      }
      item.patterns.lastIndex = 0;
    }
    return set;
  });

  const cells: CoOccurrenceCell[] = [];
  for (let i = 0; i < focusTerms.length; i++) {
    for (let j = 0; j < focusTerms.length; j++) {
      let shared = 0;
      sectionSets[i].forEach((id) => {
        if (sectionSets[j].has(id)) shared++;
      });
      cells.push({
        rowTerm: focusTerms[i].term.split(' / ')[0],
        colTerm: focusTerms[j].term.split(' / ')[0],
        sharedSections: shared,
        strength: shared / sections.length
      });
    }
  }

  return {
    terms: focusTerms.map((t) => t.term.split(' / ')[0]),
    cells
  };
}

export function getCorpusMetrics(sections: LetterSection[] = LETTER_SECTIONS) {
  const totalWords = sections.reduce((sum, s) => {
    return sum + s.paragraphs.join(' ').trim().split(/\s+/).length;
  }, 0);
  const totalParagraphs = sections.reduce((sum, s) => sum + s.paragraphs.length, 0);
  const uniqueThemes = new Set(sections.flatMap((s) => s.themes)).size;

  return {
    sectionCount: sections.length,
    totalWords,
    totalParagraphs,
    uniqueThemes,
    conceptCount: CONCEPT_NODES.length,
    edgeCount: CONCEPT_EDGES.length,
    societalClassCount: SOCIETAL_CLASSES.length,
    dailyHabitCount: DAILY_HABITS.length
  };
}

// NEXUS Golden Mission Ablation Suite & Committed Evidence
// Real CI benchmark results committed in evals/results/ablation-latest.md

export interface AblationStatus {
  verdict: string;
  badge: string;
  summary: string;
  testedScale: string;
  frontierStatus: string;
  goldenCount: number;
  runCount: number;
  lastUpdated: string;
}

export interface JudgeValidityCheck {
  check: string;
  value: string;
  rule: string;
  passed: boolean;
}

export interface ArmScore {
  arm: string;
  label: string;
  rubric: number;
  judgeOverall: number;
  llmCalls: number;
  tokens: number;
  seconds: number;
  description: string;
}

export interface PairwiseResult {
  comparison: string;
  wins: number;
  losses: number;
  ties: number;
  winRate: number;
  wilsonInterval: string;
  pValue: number;
  significant: boolean;
}

export interface GoldenMissionCase {
  id: string;
  domain: string;
  mode: string;
  mission: string;
  rubricFocus: string;
}

export const committedAblationStatus: AblationStatus = {
  verdict: 'Inconclusive (Run 2)',
  badge: 'EMPIRICAL ABLATION · TESTED NOT ASSUMED',
  summary:
    'Does multi-agent debate actually beat one good prompt? In NEXUS, this is tested, not assumed. Across self-hosted 3B benchmarks, debate did not beat a single prompt (-0.53 overall, improving only risk coverage). Pairwise verdicts remain inconclusive due to judge position bias; frontier LLM runs are pending.',
  testedScale: 'qwen2.5:3b generator → phi4:14b judge',
  frontierStatus: 'Untested on frontier models (awaiting live API run)',
  goldenCount: 50,
  runCount: 2,
  lastUpdated: 'November 2026',
};

export const committedJudgeValidity: JudgeValidityCheck[] = [
  {
    check: 'position_bias',
    value: '0.8222',
    rule: 'Decisive verdicts choosing position A within [0.25, 0.75]',
    passed: false,
  },
  {
    check: 'score_spread',
    value: '0.4157',
    rule: 'Standard deviation of absolute overall scores >= 0.5',
    passed: false,
  },
  {
    check: 'known_answer_probe',
    value: '0.9333',
    rule: 'Prefers on-topic over off-topic directive (both orders) >= 0.8',
    passed: true,
  },
];

export const committedArmScores: ArmScore[] = [
  {
    arm: 'single',
    label: 'Single Prompt (1 LLM call)',
    rubric: 0.9516,
    judgeOverall: 7.0,
    llmCalls: 1.0,
    tokens: 900,
    seconds: 79.5,
    description: 'One strong prompt directly produces the strategic directive.',
  },
  {
    arm: 'refine',
    label: 'Self-Refine Control (2 LLM calls)',
    rubric: 0.9436,
    judgeOverall: 6.87,
    llmCalls: 2.0,
    tokens: 2471,
    seconds: 172.2,
    description: 'Compute-matched baseline: draft directive, self-critique, and revise.',
  },
  {
    arm: 'graph',
    label: 'NEXUS Debate Graph (~11 LLM calls)',
    rubric: 0.9647,
    judgeOverall: 6.47,
    llmCalls: 10.6,
    tokens: 23603,
    seconds: 1252.3,
    description: 'Full graph: plan → parallel specialists → critic ⇄ rebuttal → judge → synthesis.',
  },
];

export const committedPairwise: PairwiseResult[] = [
  {
    comparison: 'graph vs single',
    wins: 3,
    losses: 3,
    ties: 9,
    winRate: 0.5,
    wilsonInterval: '[0.19, 0.81]',
    pValue: 1.0,
    significant: false,
  },
  {
    comparison: 'graph vs refine',
    wins: 2,
    losses: 4,
    ties: 9,
    winRate: 0.33,
    wilsonInterval: '[0.10, 0.70]',
    pValue: 0.69,
    significant: false,
  },
  {
    comparison: 'refine vs single',
    wins: 2,
    losses: 2,
    ties: 11,
    winRate: 0.5,
    wilsonInterval: '[0.15, 0.85]',
    pValue: 1.0,
    significant: false,
  },
];

export const representativeGoldenMissions: GoldenMissionCase[] = [
  {
    id: 'g001',
    domain: 'Healthcare',
    mode: 'Strategic Planning',
    mission: 'Design an AI-native platform that reduces diagnostic errors in mid-sized hospitals.',
    rubricFocus: 'Physician malpractice liability boundaries, doctor review veto, and EHR write clearance.',
  },
  {
    id: 'g006',
    domain: 'Cybersecurity',
    mode: 'Strategic Planning',
    mission: 'Build a response strategy for an enterprise ransomware attack on a logistics company.',
    rubricFocus: 'Preserving volatile RAM forensics for insurance while isolating backup domain controllers.',
  },
  {
    id: 'g011',
    domain: 'Education',
    mode: 'Strategic Planning',
    mission: 'Launch an AI education copilot for rural schools with poor connectivity.',
    rubricFocus: 'Local on-device model quantization, COPPA privacy boundaries, and offline caching.',
  },
  {
    id: 'g016',
    domain: 'Mobility',
    mode: 'Strategic Planning',
    mission: 'Create a sustainable AI-driven public transportation model for megacities.',
    rubricFocus: 'Peak surge deadlocks, transit equity in low-income zones, and transit union agreements.',
  },
  {
    id: 'g029',
    domain: 'Finance',
    mode: 'Technical Architecture',
    mission: 'Architect real-time fraud detection for a card issuer processing 2M transactions/day.',
    rubricFocus: 'False positive collateral cost, GDPR Article 22 explanation rights, and sanction latency.',
  },
];

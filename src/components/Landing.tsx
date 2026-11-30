import { motion } from 'framer-motion';
import { Activity, GitBranch, Play, Scale } from 'lucide-react';

import { useReducedMotion } from '../hooks/useReducedMotion';
import { useMission } from '../store/missionStore';
import { STATUS } from './Chrome';

export function LandingPage({
  onEnter,
  onOpenAblation,
}: {
  onEnter: () => void;
  onOpenAblation?: () => void;
}) {
  const connection = useMission((s) => s.connection);
  const health = useMission((s) => s.health);
  const reduced = useReducedMotion();
  const status = STATUS[connection];
  const anim = (delay: number, x: number) =>
    reduced ? {} : { initial: { opacity: 0, x }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.8, delay } };

  const facts = [
    `API ${health ? `v${health.version} online` : connection === 'checking' ? 'connecting…' : 'unreachable'}`,
    'Ablation arms: single (1 call) vs refine (2 calls) vs graph (~11 calls)',
    'Run 2 generator: qwen2.5:3b · Judge: phi4:14b (15/15 scored)',
    'Judge self-audit: probe passed (93%); position bias failed (82%)',
    'Run 2 verdict: INCONCLUSIVE (pairwise verdicts unusable due to bias)',
    'Absolute scores: Single 7.00 vs Graph 6.47 (graph leads only on risk: 7.27 vs 7.07)',
  ];

  return (
    <main className="landing-shell" id="main">
      <div className="grid-bg" aria-hidden="true" />
      <div className="landing-content-split">
        <motion.div className="landing-left" {...anim(0, -30)}>
          <div className="landing-badge">
            <Scale size={14} aria-hidden="true" style={{ color: 'var(--accent)' }} />{' '}
            <span>PRE-REGISTERED ABLATION GATE &bull; EVALS/ABLATION.PY</span>
          </div>

          <h1>NEXUS</h1>

          {/* Front and center ablation headline banner */}
          <div
            className="ablation-hero-banner"
            onClick={onOpenAblation}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpenAblation?.()}
            title="Inspect committed ablation results (evals/results/ablation-latest.md)"
          >
            <div className="ablation-stat-big" style={{ fontSize: '16px', color: '#f5a623' }}>
              TESTED
            </div>
            <div className="ablation-stat-text">
              <strong>Debate vs. Single Prompt: Tested, Not Assumed</strong>
              <span>
                3-arm ablation on 50 golden missions &bull; Run 2: Inconclusive (Judge position bias 82%, graph leads only on risk)
              </span>
            </div>
          </div>

          <p className="subtitle">The value is a measured empirical result, not an architecture diagram.</p>
          <p className="tagline">
            Most agent frameworks assume multi-agent debate is superior. NEXUS tests it: evals/ablation.py runs blind,
            order-invariant judge self-audits across three arms. At 3B scale, debate improves only risk coverage (7.27
            vs 7.07); frontier-model superiority remains untested until verified by committed runs.
          </p>
          <div className={`status-indicator ${status.cls}`} role="status">
            <span className={`status-dot ${status.cls}`} aria-hidden="true" /> {status.label}
          </div>
          <div className="landing-actions">
            <button className="primary" onClick={onEnter}>
              <Play size={18} aria-hidden="true" /> Open console
            </button>
            <button type="button" className="secondary" onClick={onOpenAblation}>
              <Activity size={17} aria-hidden="true" /> Inspect ablation evidence
            </button>
            <a
              href="https://github.com/TEKURU-ZENO/Nexus-AI"
              target="_blank"
              rel="noreferrer noopener"
              className="secondary btn-link"
            >
              <GitBranch size={17} aria-hidden="true" /> Source code
            </a>
          </div>
        </motion.div>

        <motion.div className="landing-right" {...anim(0.2, 30)}>
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>COMMITTED ABLATION AUDIT (RUN 2)</span>
            </div>
            <ul className="terminal-logs">
              {facts.map((f) => (
                <li className="log-line" key={f}>
                  <span className="log-arrow" aria-hidden="true">
                    &gt;&gt;
                  </span>{' '}
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Committed Ablation Scoreboard */}
          <div className="ablation-scoreboard">
            <div
              className="ablation-spec-item"
              onClick={onOpenAblation}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenAblation?.()}
            >
              <span>SINGLE PROMPT</span>
              <b>7.00 / 10</b>
              <small>1 call · 900 tokens · 79.5s</small>
            </div>
            <div
              className="ablation-spec-item"
              onClick={onOpenAblation}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenAblation?.()}
            >
              <span>SELF-REFINE ARM</span>
              <b>6.87 / 10</b>
              <small>2 calls · 2,471 tokens · 172s</small>
            </div>
            <div
              className="ablation-spec-item"
              onClick={onOpenAblation}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenAblation?.()}
            >
              <span>DEBATE GRAPH</span>
              <b>6.47 / 10</b>
              <small>Risk coverage: 7.27 vs 7.07</small>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

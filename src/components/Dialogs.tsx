import { useEffect, useState } from 'react';

import { api, type RunDetail } from '../api/client';
import {
  committedAblationStatus,
  committedJudgeValidity,
  committedArmScores,
  committedPairwise,
  representativeGoldenMissions,
} from '../lib/ablation';
import type { AgentId } from '../lib/agents';
import { useMission } from '../store/missionStore';
import { Modal } from './Modal';

export function TraceModal({ agent, onClose }: { agent: AgentId; onClose: () => void }) {
  const traces = useMission((s) => s.view.traces);
  const run = useMission((s) => s.run);
  const info = useMission((s) => s.agents.find((a) => a.id === agent));
  const fromResult: unknown =
    agent === 'orchestrator'
      ? run?.result?.plan
      : agent === 'critic'
        ? run?.result?.critiques
        : agent === 'synthesizer'
          ? run?.result?.directive
          : run?.result?.reports?.[agent];
  const trace = traces[agent]?.length ? traces[agent] : fromResult;
  return (
    <Modal title={`${info?.name ?? agent} — structured trace`} onClose={onClose}>
      {info && (
        <p className="muted-note">
          {info.description} Prompt version <code>{info.prompt_version}</code>.
        </p>
      )}
      <pre>{trace ? JSON.stringify(trace, null, 2) : 'No trace recorded for this agent yet. Run a mission first.'}</pre>
    </Modal>
  );
}

function Column({ run }: { run: RunDetail | null }) {
  if (!run) return <td>Loading…</td>;
  const d = run.result?.directive;
  return (
    <td>
      <p>
        <strong>{run.mode}</strong> · {run.status}
        {run.simulated ? ' · simulated' : ''}
      </p>
      <p className="conf-value">Confidence {run.confidence ?? '—'}</p>
      <p>{d?.decision ?? 'No directive'}</p>
      {d && (
        <>
          <small>Phases: {d.phases.map((p) => p.name).join(' → ')}</small>
          <br />
          <small>Top risk: {d.risks[0]?.risk}</small>
        </>
      )}
    </td>
  );
}

export function CompareModal({ onClose }: { onClose: () => void }) {
  const history = useMission((s) => s.history);
  const [left, setLeft] = useState(history[0]?.id ?? '');
  const [right, setRight] = useState(history[1]?.id ?? '');
  const [runs, setRuns] = useState<Record<string, RunDetail>>({});

  useEffect(() => {
    for (const id of [left, right]) {
      if (id && !runs[id]) void api.getRun(id).then((r) => setRuns((cur) => ({ ...cur, [id]: r })));
    }
  }, [left, right, runs]);

  return (
    <Modal title="Compare plans" onClose={onClose} wide>
      <div className="comparison-selectors">
        {(
          [
            ['Plan A', left, setLeft],
            ['Plan B', right, setRight],
          ] as const
        ).map(([label, value, setter]) => (
          <div key={label}>
            <label htmlFor={`cmp-${label}`}>{label}</label>
            <select id={`cmp-${label}`} value={value} onChange={(e) => setter(e.target.value)}>
              {history.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.mode}: {r.mission.slice(0, 50)}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <table className="comparison-table">
        <thead>
          <tr>
            <th scope="col">Plan A</th>
            <th scope="col">Plan B</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Column run={runs[left] ?? null} />
            <Column run={runs[right] ?? null} />
          </tr>
        </tbody>
      </table>
    </Modal>
  );
}

export function AblationModal({ onClose }: { onClose: () => void }) {
  const [selectedMissionId, setSelectedMissionId] = useState(representativeGoldenMissions[0]?.id ?? 'g001');
  const activeMission =
    representativeGoldenMissions.find((m) => m.id === selectedMissionId) ?? representativeGoldenMissions[0];

  return (
    <Modal title="Golden Mission Ablation Study" onClose={onClose} wide>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          margin: '-4px 0 12px 0',
          flexWrap: 'wrap',
        }}
      >
        <p className="muted-note" style={{ margin: 0 }}>
          3-Arm Empirical Evaluation committed in <code>evals/results/ablation-latest.md</code>: Single Prompt vs. Self-Refine vs. Debate Graph.
        </p>
        <span
          style={{
            fontSize: '10px',
            fontFamily: 'monospace',
            padding: '2px 8px',
            borderRadius: '4px',
            background: 'rgba(245, 166, 35, 0.15)',
            color: '#f5a623',
            border: '1px solid rgba(245, 166, 35, 0.3)',
            whiteSpace: 'nowrap',
          }}
        >
          {committedAblationStatus.verdict}
        </span>
      </div>

      {/* Summary Metric Strip */}
      <div className="ablation-summary-strip">
        <div className="ablation-stat-box">
          <div className="num" style={{ fontSize: '13px' }}>qwen2.5:3b &rarr; phi4</div>
          <div className="lbl">Tested Scale (Local)</div>
        </div>
        <div className="ablation-stat-box">
          <div className="num">{committedAblationStatus.goldenCount} Missions</div>
          <div className="lbl">Pre-Registered Suite</div>
        </div>
        <div className="ablation-stat-box">
          <div className="num" style={{ color: 'var(--danger)', fontSize: '14px' }}>Position Bias 82%</div>
          <div className="lbl">Judge Self-Audit (Fail)</div>
        </div>
        <div className="ablation-stat-box">
          <div className="num" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pending API Run</div>
          <div className="lbl">Frontier Models</div>
        </div>
      </div>

      <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#dddddd', lineHeight: '1.45' }}>
        {committedAblationStatus.summary}
      </p>

      {/* 3-Arm Benchmark Table */}
      <h4
        style={{
          margin: '14px 0 6px 0',
          fontSize: '10px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          letterSpacing: '0.5px',
          fontFamily: 'monospace',
        }}
      >
        Run 2: 3-Arm Evaluation Results (15/15 scored)
      </h4>
      <table className="ablation-table">
        <thead>
          <tr>
            <th scope="col">Arm</th>
            <th scope="col">Judge Overall (1-10)</th>
            <th scope="col">Rubric Match</th>
            <th scope="col">Avg LLM Calls</th>
            <th scope="col">Avg Tokens</th>
            <th scope="col">Avg Latency</th>
          </tr>
        </thead>
        <tbody>
          {committedArmScores.map((arm) => (
            <tr key={arm.arm}>
              <td>
                <strong>{arm.label}</strong>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{arm.description}</div>
              </td>
              <td style={{ fontFamily: 'monospace', color: '#ffffff', fontWeight: '600' }}>
                {arm.judgeOverall.toFixed(2)}
              </td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                {(arm.rubric * 100).toFixed(1)}%
              </td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{arm.llmCalls.toFixed(1)}</td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{arm.tokens.toLocaleString()}</td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{arm.seconds.toFixed(1)}s</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Judge Validity Checks */}
      <h4
        style={{
          margin: '16px 0 6px 0',
          fontSize: '10px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          letterSpacing: '0.5px',
          fontFamily: 'monospace',
        }}
      >
        Pre-Registered Judge Validity Self-Audit
      </h4>
      <table className="ablation-table">
        <thead>
          <tr>
            <th scope="col">Check Name</th>
            <th scope="col">Observed Value</th>
            <th scope="col">Acceptance Criterion</th>
            <th scope="col">Gate Status</th>
          </tr>
        </thead>
        <tbody>
          {committedJudgeValidity.map((chk) => (
            <tr key={chk.check}>
              <td>
                <code>{chk.check}</code>
              </td>
              <td style={{ fontFamily: 'monospace' }}>{chk.value}</td>
              <td style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{chk.rule}</td>
              <td>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'monospace',
                    padding: '2px 6px',
                    borderRadius: '3px',
                    color: chk.passed ? '#27ae60' : '#eb5757',
                    background: chk.passed ? 'rgba(39, 174, 96, 0.15)' : 'rgba(235, 87, 87, 0.15)',
                    border: `1px solid ${chk.passed ? 'rgba(39, 174, 96, 0.3)' : 'rgba(235, 87, 87, 0.3)'}`,
                  }}
                >
                  {chk.passed ? 'PASS' : 'FAIL'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pairwise Outcomes */}
      <h4
        style={{
          margin: '16px 0 6px 0',
          fontSize: '10px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          letterSpacing: '0.5px',
          fontFamily: 'monospace',
        }}
      >
        Pairwise Blind Comparison (Position-Swapped)
      </h4>
      <table className="ablation-table">
        <thead>
          <tr>
            <th scope="col">Comparison</th>
            <th scope="col">Wins / Losses / Ties</th>
            <th scope="col">Win Rate</th>
            <th scope="col">Wilson 95% CI</th>
            <th scope="col">p-value</th>
          </tr>
        </thead>
        <tbody>
          {committedPairwise.map((p) => (
            <tr key={p.comparison}>
              <td>
                <strong>{p.comparison}</strong>
              </td>
              <td style={{ fontFamily: 'monospace' }}>
                {p.wins}W / {p.losses}L / {p.ties}T
              </td>
              <td style={{ fontFamily: 'monospace' }}>{(p.winRate * 100).toFixed(0)}%</td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>{p.wilsonInterval}</td>
              <td style={{ fontFamily: 'monospace', color: 'var(--text-muted)' }}>p = {p.pValue.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Representative Golden Missions */}
      <h4
        style={{
          margin: '16px 0 6px 0',
          fontSize: '10px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          letterSpacing: '0.5px',
          fontFamily: 'monospace',
        }}
      >
        Representative Golden Missions (from 50 Pre-Registered Missions)
      </h4>
      <div className="ablation-mission-selector">
        {representativeGoldenMissions.map((m) => (
          <button
            key={m.id}
            type="button"
            className={selectedMissionId === m.id ? 'active' : ''}
            onClick={() => setSelectedMissionId(m.id)}
          >
            {m.id}: {m.domain}
          </button>
        ))}
      </div>

      {activeMission && (
        <div style={{ padding: '10px 12px', background: 'var(--surface-sunken)', borderRadius: '6px', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#ffffff' }}>
              {activeMission.id} &bull; {activeMission.domain} &bull; {activeMission.mode}
            </span>
          </div>
          <p style={{ margin: '0 0 6px 0', fontSize: '12px', color: '#eeeeee', lineHeight: '1.4' }}>
            <strong>Strategic Mission:</strong> {activeMission.mission}
          </p>
          <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--accent)' }}>Rubric Grounding Focus:</strong> {activeMission.rubricFocus}
          </p>
        </div>
      )}
    </Modal>
  );
}

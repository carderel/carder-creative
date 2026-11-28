// Case study charts, rendered as plain HTML (plus a little inline SVG) so the
// numbers ship in the prerendered markup: crawlable, readable without JS, and no
// chart library. Keyed by the `::chart <key>` markers in case study markdown.

import type { ReactNode } from 'react';

interface Milestone {
  date: string;
  text: string;
  highlight?: boolean;
}

const MILESTONES: Milestone[] = [
  { date: 'May 19', text: 'Launch: 14 pages, 4 cities, quote form', highlight: true },
  { date: 'May 25', text: '3 product pages, product hub, structured data' },
  { date: 'Jun 4', text: '4 use-case pages (IndexNow added Jun 2)' },
  { date: 'Jul 3', text: 'Container reference hub' },
  { date: 'Jul 6', text: "Gemini recommends the site in the owner's own test", highlight: true },
  { date: 'Jul 8', text: 'First 5 blog posts, western West Virginia added' },
  { date: 'Jul 31', text: '8 depot cities outside OH, IN and KY' },
  { date: 'Aug 17', text: 'First lead', highlight: true },
  { date: 'Aug 17', text: 'Rent-vs-buy calculator' },
  { date: 'Aug 20', text: '/ai-info/ page for AI engines' },
  { date: 'Sep 10', text: '77 county permit pages (merged into 11 state hubs on Sep 17)' },
  { date: 'Sep 14', text: '3D container viewer on product pages' },
  { date: 'Oct 8', text: 'Independent fact-check gate for all new content' },
  { date: 'Nov 27', text: 'Interactive parts guide and container specs hub' },
];

const CHART_FRAME = 'my-12 border border-white/10 bg-slate-950 p-5 sm:p-8';
const CHART_TITLE = 'text-lg sm:text-xl font-black text-white uppercase tracking-tight leading-tight';
const CHART_SUBTITLE = 'mt-2 font-mono text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] leading-relaxed';

function MilestonesTimeline() {
  return (
    <figure className={CHART_FRAME}>
      <figcaption className={CHART_TITLE}>
        The site grew from 14 pages to 91 in six months, one page type at a time
      </figcaption>
      <p className="mt-6 mb-4 font-mono text-xs font-black text-neon-cyan uppercase tracking-[0.4em]">2026</p>
      <ol className="relative border-l border-white/15 ml-2 space-y-5">
        {MILESTONES.map((m, idx) => (
          <li key={`${m.date}-${idx}`} className="relative pl-6">
            <span
              aria-hidden="true"
              className={
                m.highlight
                  ? 'absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-neon-cyan shadow-[0_0_12px_rgba(0,242,255,0.8)]'
                  : 'absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-slate-600'
              }
            />
            <span
              className={`block font-mono text-[11px] font-black uppercase tracking-[0.2em] ${m.highlight ? 'text-neon-cyan' : 'text-slate-500'}`}
            >
              {m.date}
            </span>
            <span
              className={`block mt-1 text-sm sm:text-base leading-snug ${m.highlight ? 'text-white font-bold' : 'text-slate-300 font-medium'}`}
            >
              {m.text}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

interface MonthClicks {
  month: string;
  clicks: number;
  impressions: string;
  highlight?: boolean;
}

const MONTHLY_CLICKS: MonthClicks[] = [
  { month: 'May', clicks: 0, impressions: '4' },
  { month: 'Jun', clicks: 3, impressions: '128' },
  { month: 'Jul', clicks: 23, impressions: '3,412' },
  { month: 'Aug', clicks: 19, impressions: '7,036' },
  { month: 'Sep', clicks: 67, impressions: '16,373' },
  { month: 'Oct', clicks: 114, impressions: '19,353', highlight: true },
  { month: 'Nov 1-25', clicks: 86, impressions: '21,292' },
];

const CLICKS_TITLE = 'Google clicks grew from 0 in May to 114 in October';
const CLICKS_SUBTITLE = 'Monthly clicks from Google, 2026 (312 in total). Impressions under each month';

function ClicksChart() {
  const max = Math.max(...MONTHLY_CLICKS.map((m) => m.clicks));
  const ariaLabel = `${CLICKS_TITLE}. Bar chart of monthly Google clicks in 2026: ${MONTHLY_CLICKS.map(
    (m) => `${m.month}, ${m.clicks} clicks and ${m.impressions} impressions`
  ).join('; ')}.`;

  return (
    <figure className={CHART_FRAME}>
      <figcaption>
        <span className={`block ${CHART_TITLE}`}>{CLICKS_TITLE}</span>
        <span className={`block ${CHART_SUBTITLE}`}>{CLICKS_SUBTITLE}</span>
      </figcaption>

      <div role="img" aria-label={ariaLabel} className="mt-8">
        {/* Bars: heights are a share of the tallest month, so the chart scales to any width. */}
        <div className="relative h-48 sm:h-56 border-b border-white/20">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="relative flex h-full items-end gap-1.5 sm:gap-3">
            {MONTHLY_CLICKS.map((m) => (
              <div key={m.month} className="flex h-full flex-1 flex-col justify-end items-center min-w-0">
                <span
                  className={`mb-1 font-mono text-[11px] sm:text-sm font-black ${m.highlight ? 'text-neon-cyan' : 'text-slate-300'}`}
                >
                  {m.clicks}
                </span>
                <div
                  className={`w-full max-w-14 ${m.highlight ? 'bg-neon-cyan shadow-[0_0_16px_rgba(0,242,255,0.5)]' : 'bg-neon-purple/40'}`}
                  style={{ height: m.clicks === 0 ? '2px' : `${(m.clicks / max) * 82}%` }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-1.5 sm:gap-3 pt-2">
          {MONTHLY_CLICKS.map((m) => (
            <div key={m.month} className="flex-1 min-w-0 text-center">
              <span
                className={`block font-mono text-[10px] sm:text-xs font-black uppercase tracking-tight sm:tracking-widest ${m.highlight ? 'text-neon-cyan' : 'text-white'}`}
              >
                {m.month}
              </span>
              <span className="block mt-1 font-mono text-[9px] sm:text-[11px] font-bold text-slate-500 break-words">
                {m.impressions}
              </span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

const CHARTS: Record<string, () => ReactNode> = {
  milestones: MilestonesTimeline,
  clicks: ClicksChart,
};

export function CaseStudyChart({ name }: { name: string }) {
  const Chart = CHARTS[name];
  return Chart ? <Chart /> : null;
}

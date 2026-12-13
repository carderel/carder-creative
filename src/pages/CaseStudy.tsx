import { Fragment, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES, CASE_STUDIES_PATH, CASE_STUDIES_TITLE, type CaseStudy as CaseStudyData } from '../data/caseStudies';
import { parseArticle } from '../blog/markdown';
import { CaseStudyChart } from '../components/CaseStudyCharts';
import NotFound from './NotFound';

interface CaseStudyProps {
  onOpenDiagnostic: () => void;
}

// `::figure <key>` / `::chart <key>` lines split the markdown into chunks; each
// chunk goes through the blog renderer, and the markers become figures/charts.
const MARKER = /^::(figure|chart) ([\w-]+)$/;

function renderBody(cs: CaseStudyData): { title: string; body: ReactNode[] } {
  let title = '';
  const body: ReactNode[] = [];
  let chunk: string[] = [];
  let key = 0;

  const flush = () => {
    if (chunk.length === 0) return;
    const parsed = parseArticle(chunk.join('\n'));
    chunk = [];
    if (!title && parsed.title) title = parsed.title;
    body.push(<Fragment key={`c-${key++}`}>{parsed.nodes}</Fragment>);
  };

  for (const line of cs.markdown.split('\n')) {
    const m = line.trim().match(MARKER);
    if (!m) {
      chunk.push(line);
      continue;
    }
    flush();
    const [, kind, name] = m;
    if (kind === 'chart') {
      body.push(<CaseStudyChart key={`chart-${name}`} name={name} />);
      continue;
    }
    const fig = cs.figures[name];
    if (!fig) throw new Error(`case study ${cs.slug}: unknown figure "${name}"`);
    body.push(
      <figure key={`fig-${name}`} className="my-10">
        <img
          src={fig.src}
          width={fig.width}
          height={fig.height}
          alt={fig.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-auto border border-white/10"
        />
        <figcaption className="mt-3 font-mono text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em]">
          {fig.caption}
        </figcaption>
      </figure>
    );
  }
  flush();
  return { title, body };
}

const CaseStudy: React.FC<CaseStudyProps> = ({ onOpenDiagnostic }) => {
  const { slug } = useParams();
  const cs = CASE_STUDIES.find((c) => c.slug === slug);

  // Unknown slug: render the same tree as the catch-all route, so a stray
  // /case-studies/... URL served dist/404.html hydrates without a mismatch.
  if (!cs) {
    return <NotFound onOpenDiagnostic={onOpenDiagnostic} />;
  }

  // Pure function of the markdown string: identical output on SSR and client.
  const { title, body } = renderBody(cs);

  return (
    <main className="pt-20">
      <div className="bg-slate-950 py-16 border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
              <li><Link to="/" className="hover:text-neon-cyan transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to={`${CASE_STUDIES_PATH}/`} className="hover:text-neon-cyan transition-colors">{CASE_STUDIES_TITLE}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-300">{cs.name}</li>
            </ol>
          </nav>
          <p className="text-neon-cyan font-mono text-xs font-black uppercase tracking-[0.4em] mb-4">// CASE STUDY</p>
          <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-black text-white uppercase tracking-tighter leading-[0.95] mb-6">
            {title}
          </h1>
          <p className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{cs.byline}</p>
        </div>
      </div>

      <article className="py-16 bg-dark-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">{body}</div>
      </article>

      {/* CTA */}
      <section className="py-16 bg-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter mb-6">
            SEE WHERE YOU <span className="text-transparent bg-clip-text vapor-gradient">ACTUALLY STAND</span>
          </h2>
          <p className="text-slate-400 text-base font-medium leading-relaxed mb-8 max-w-2xl">
            We audit how AI systems find, understand, and represent your business - and report what is confirmed vs. probable, honestly.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <button
              type="button"
              onClick={onOpenDiagnostic}
              className="inline-block px-8 py-4 bg-neon-cyan text-dark-bg font-black uppercase text-[10px] tracking-[0.3em] border border-neon-cyan hover:bg-white hover:border-white transition-all text-center"
            >
              Book a free intro call
            </button>
            <Link
              to="/ai-visibility-services/"
              className="inline-block px-8 py-4 bg-transparent text-white font-black uppercase text-[10px] tracking-[0.3em] border border-white/20 hover:bg-white hover:text-dark-bg transition-all text-center"
            >
              Explore AI Visibility Services
            </Link>
            <Link to={`${CASE_STUDIES_PATH}/`} className="text-neon-cyan font-black text-xs uppercase tracking-[0.4em] hover:text-white transition-colors">
              All Case Studies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CaseStudy;

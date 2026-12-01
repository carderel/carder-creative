import { Link } from 'react-router-dom';
import {
  CASE_STUDIES_DISCLOSURE,
  CASE_STUDIES_INTRO,
  CASE_STUDIES_TITLE,
  caseStudyPath,
  sortedCaseStudies,
  type CaseStudy,
} from '../data/caseStudies';

interface CaseStudiesIndexProps {
  onOpenDiagnostic: () => void;
}

interface CardProps {
  cs: CaseStudy;
  /** The first card: wide image-left layout, and its image is the page LCP. */
  featured: boolean;
}

// One card. The CTA link is stretched over the whole card (after:absolute
// after:inset-0 on a `relative` card), so the card is clickable without nesting
// one <a> inside another, and the link's text stays descriptive.
const CaseStudyCard = ({ cs, featured }: CardProps) => {
  const lead = cs.figures[cs.leadFigure];

  return (
    <article
      className={`group relative h-full p-6 sm:p-8 bg-white/5 hover:bg-neon-cyan/5 transition-all border border-white/5 hover:border-neon-cyan/30 ${
        featured ? 'lg:grid lg:grid-cols-2 lg:gap-10 lg:items-center' : 'flex flex-col'
      }`}
    >
      {lead && (
        <img
          src={lead.src}
          width={lead.width}
          height={lead.height}
          alt={lead.alt}
          decoding="async"
          {...(featured ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
          className="w-full h-auto rounded-lg border border-neon-cyan/30 shadow-[0_0_20px_rgba(0,242,255,0.1)] mb-6 lg:mb-0"
        />
      )}

      <div className={featured ? '' : 'flex flex-col flex-1'}>
        <p className="text-xs font-black text-neon-purple uppercase tracking-[0.15em] mb-3">{cs.name}</p>
        <h2
          className={`font-black text-white tracking-tight group-hover:text-neon-cyan transition-colors leading-tight ${
            featured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {cs.cardTitle}
        </h2>
        <p className="mt-3 text-slate-300 text-base leading-relaxed font-medium">{cs.summary}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {cs.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-l-2 border-neon-cyan/60 pl-3 sm:pl-4">
              <dt className="mt-1 text-xs font-medium text-slate-400 leading-snug">{stat.label}</dt>
              <dd className="order-first text-xl sm:text-3xl font-black text-white tracking-tighter">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className={featured ? 'mt-8' : 'mt-auto pt-8'}>
          <Link
            to={`${caseStudyPath(cs)}/`}
            className="inline-block px-6 py-3 bg-neon-cyan text-dark-bg font-black uppercase text-xs tracking-widest text-center border border-neon-cyan group-hover:bg-white group-hover:border-white transition-all after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-cyan"
          >
            {`Read the ${cs.name} case study`}
          </Link>
        </div>
      </div>
    </article>
  );
};

// Hub for /case-studies/. One card per entry in src/data/caseStudies.ts, so a new
// case study needs no change here. The newest study is featured; the rest go in
// a grid below it.
const CaseStudiesIndex: React.FC<CaseStudiesIndexProps> = ({ onOpenDiagnostic }) => {
  const studies = sortedCaseStudies();
  const [first, ...rest] = studies;

  return (
    <main className="pt-20">
      <div className="bg-slate-950 py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
              <li><Link to="/" className="hover:text-neon-cyan transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-300">{CASE_STUDIES_TITLE}</li>
            </ol>
          </nav>
          <h1 className="text-5xl font-black text-white uppercase tracking-tighter mb-6">
            {CASE_STUDIES_TITLE}
          </h1>
          <div className="max-w-3xl space-y-4 text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
            {CASE_STUDIES_INTRO.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p className="text-sm text-slate-400">{CASE_STUDIES_DISCLOSURE}</p>
          </div>
        </div>
      </div>

      <section className="py-16 bg-dark-bg border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {first && <CaseStudyCard cs={first} featured />}
          {rest.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((cs) => (
                <li key={cs.slug}>
                  <CaseStudyCard cs={cs} featured={false} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-950 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter mb-6">
            Want results like these <span className="text-transparent bg-clip-text vapor-gradient">for your business?</span>
          </h2>
          <p className="text-slate-400 text-base font-medium leading-relaxed mb-8 max-w-2xl">
            Tell us what is going on with your website. We reply within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <button
              type="button"
              onClick={onOpenDiagnostic}
              className="inline-block px-8 py-4 bg-neon-cyan text-dark-bg font-black uppercase text-[10px] tracking-[0.3em] border border-neon-cyan hover:bg-white hover:border-white transition-all text-center"
            >
              Book a free intro call
            </button>
            <Link to="/ai-visibility-services/" className="text-neon-cyan font-black text-xs uppercase tracking-[0.4em] hover:text-white transition-colors">
              See our AI visibility services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CaseStudiesIndex;

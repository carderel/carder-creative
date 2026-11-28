import { Link } from 'react-router-dom';
import { CASE_STUDIES_LEAD, CASE_STUDIES_TITLE, caseStudyPath, sortedCaseStudies } from '../data/caseStudies';

// Hub for /case-studies/. One card per entry in src/data/caseStudies.ts, so a new
// case study needs no change here.
const CaseStudiesIndex = () => {
  const studies = sortedCaseStudies();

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
          <h1 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">
            {CASE_STUDIES_TITLE}
          </h1>
          <p className="text-slate-400 font-medium uppercase text-xs tracking-widest leading-loose max-w-2xl">
            {CASE_STUDIES_LEAD}
          </p>
        </div>
      </div>

      <section className="py-16 bg-dark-bg border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 gap-2">
            {studies.map((cs) => (
              <li key={cs.slug}>
                <Link
                  to={`${caseStudyPath(cs)}/`}
                  className="group block p-6 sm:p-8 bg-white/5 hover:bg-neon-cyan/5 transition-all border border-white/5 hover:border-neon-cyan/30"
                >
                  <p className="text-[9px] font-black text-neon-purple uppercase tracking-[0.15em] mb-3">{cs.name}</p>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-neon-cyan transition-colors leading-tight">
                    {cs.title}
                  </h2>
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed font-medium tracking-wide max-w-4xl">
                    {cs.summary}
                  </p>
                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {cs.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-col border-l-2 border-neon-cyan/60 pl-4">
                        <dt className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</dt>
                        <dd className="order-first text-3xl font-black text-white tracking-tighter">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-6 inline-block font-mono text-[10px] font-black text-neon-cyan uppercase tracking-[0.3em] group-hover:text-white transition-colors">
                    Read the case study &gt;&gt;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default CaseStudiesIndex;

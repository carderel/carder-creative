import { Link } from 'react-router-dom';
import { PRICING_TIERS } from '../data/pricingTiers';
import { contactHref } from '../data/inquiry';

interface PricingProps {
  /** Opens the inquiry modal for the clicked tier (receives tier.name). */
  onOpenTier: (tierName: string) => void;
}


const Pricing: React.FC<PricingProps> = ({ onOpenTier }) => {
  return (
    <section id="pricing-section" className="py-16 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-neon-purple font-mono text-xs font-black uppercase tracking-[0.4em] mb-4">// SERVICE TIERS</h2>
          <p className="text-5xl font-black text-white uppercase tracking-tighter">
            SCALED <span className="text-neon-cyan neon-text">SOLUTIONS</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-0 border border-white/10">
          {PRICING_TIERS.map((tier) => {
            const isMonthly = tier.duration.toUpperCase().includes('MONTH');
            return (
            <div
              key={tier.name}
              className={`flex flex-col p-8 transition-all duration-300 ${
                tier.highlighted
                ? 'bg-white text-dark-bg ring-4 ring-neon-cyan z-10 -my-4 md:my-0 xl:-mx-2'
                : 'bg-transparent text-slate-400 hover:bg-white/5 border-x border-white/5'
              }`}
            >
              <div className="mb-12">
                <h3 className={`font-mono text-xs font-black uppercase tracking-widest mb-6 ${tier.highlighted ? 'text-dark-bg' : 'text-neon-cyan'}`}>
                  {tier.name}
                </h3>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className={`text-5xl font-black ${tier.highlighted ? 'text-dark-bg' : 'text-white'}`}>
                    {tier.price}
                  </span>
                  <span className="text-xs font-bold uppercase opacity-50 whitespace-nowrap">/ {isMonthly ? 'Month' : 'Project'}</span>
                </div>
                <p className="mt-4 text-[10px] font-black uppercase tracking-widest opacity-60">
                  {isMonthly ? 'Ongoing, billed monthly' : `Timeline: ${tier.duration}`}
                </p>
                {tier.note && (
                  <p className={`mt-2 text-[10px] font-bold normal-case leading-snug ${tier.highlighted ? 'text-dark-bg/70' : 'text-neon-cyan/80'}`}>
                    {tier.note}
                  </p>
                )}
              </div>

              <ul className="flex-1 space-y-5 mb-16">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center text-xs font-bold uppercase tracking-tight">
                    <div className={`w-1.5 h-1.5 mr-3 ${tier.highlighted ? 'bg-dark-bg' : 'bg-neon-cyan shadow-[0_0_5px_#00f2ff]'}`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => onOpenTier(tier.name)}
                className={`w-full py-5 px-8 xl:px-4 font-black uppercase tracking-[0.2em] text-xs text-center transition-all ${
                  tier.highlighted 
                  ? 'bg-dark-bg text-white hover:bg-neon-cyan hover:text-dark-bg' 
                  : 'bg-transparent border border-white/20 text-white hover:border-neon-cyan hover:text-neon-cyan'
                }`}
              >
                {tier.cta}
              </button>
            </div>
            );
          })}
        </div>
        <p className="mt-10 text-slate-400 text-sm font-medium leading-relaxed text-center max-w-2xl mx-auto">
          These tiers cover AI visibility work. Larger SEO, Google Ads, and conversion tracking projects are quoted individually before work starts.{' '}
          <Link to={contactHref()} className="text-neon-cyan font-bold hover:text-white transition-colors">Ask for a quote</Link>
        </p>
      </div>
    </section>
  );
};

export default Pricing;

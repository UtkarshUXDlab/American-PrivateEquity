import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Cpu,
  HeartPulse,
  Factory,
  Landmark,
  TrendingUp,
  ShieldCheck,
  Wallet,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import { companyContent } from '../content/companyContent.js';
import { useAppState } from '../context/useAppState.js';

const INDUSTRIES = [
  { title: 'Technology & Software', subtitle: 'Software · Digital platforms', icon: Cpu },
  { title: 'Healthcare', subtitle: 'Care · Healthcare services', icon: HeartPulse },
  { title: 'Business & Industrial Services', subtitle: 'Operations · Essential services', icon: Factory },
  { title: 'Financial Services', subtitle: 'Financial products · Services', icon: Landmark },
];

const CONSIDERATIONS = [
  { title: 'Cash flow', detail: 'Steady and sustainable', icon: Wallet },
  { title: 'Market position', detail: 'Established and resilient', icon: ShieldCheck },
  { title: 'Growth potential', detail: 'Room to scale and improve', icon: TrendingUp },
];

/**
 * App-first Discover screen: concise, scannable and action-oriented.
 * Industry information is general US private-equity context, not APEG portfolio claims.
 */
export default function DiscoverPage() {
  const { recordRecentTopic } = useAppState();

  return (
    <div className="discover-page px-4 pt-5 pb-6 space-y-5">
      <section className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">Explore</p>
          <h1 className="mt-1 text-[26px] leading-tight font-bold tracking-tight text-navy-900">Discover APEG</h1>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white border border-slate-200 text-navy-900 shadow-xs">
          <Building2 className="h-5 w-5" aria-hidden="true" />
        </span>
      </section>

      <section className="relative overflow-hidden rounded-[1.6rem] bg-navy-900 p-5 text-white shadow-[0_14px_30px_rgba(11,31,58,0.16)]">
        <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-4 h-24 w-24 rounded-full border border-[#D7B56F]/25" />
        <p className="relative text-[10px] font-bold uppercase tracking-[0.19em] text-[#E3C687]">American Private Equity Group</p>
        <h2 className="relative mt-3 max-w-[270px] text-[25px] font-semibold leading-[1.14] tracking-tight">
          A long-term perspective on investment.
        </h2>
        <p className="relative mt-2 max-w-[270px] text-xs leading-relaxed text-slate-200">
          Explore the company and learn about the broader private equity landscape.
        </p>
        <Link
          to="/about"
          onClick={() => recordRecentTopic('company-overview')}
          className="relative mt-4 inline-flex items-center gap-2 rounded-full bg-[#E3C687] px-4 py-2.5 text-xs font-bold text-navy-950 transition hover:bg-[#efd9a9] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          About APEG <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Industry landscape</p>
            <h2 className="mt-1 text-lg font-bold text-navy-900">Where private equity invests</h2>
          </div>
          <span className="text-[10px] text-slate-500">4 sectors</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {INDUSTRIES.map(({ title, subtitle, icon: Icon }, index) => (
            <article key={title} className="group min-h-[126px] rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_3px_12px_rgba(11,31,58,0.035)] transition hover:-translate-y-0.5 hover:border-gold-500/50">
              <div className="flex items-center justify-between">
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${index % 2 === 0 ? 'bg-[#F6EFE2] text-gold-600' : 'bg-[#EDF1F6] text-navy-800'}`}>
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-semibold text-slate-300">0{index + 1}</span>
              </div>
              <h3 className="mt-3 text-[13px] font-bold leading-snug text-navy-900">{title}</h3>
              <p className="mt-1 text-[10px] leading-snug text-slate-500">{subtitle}</p>
            </article>
          ))}
        </div>
        <p className="rounded-xl bg-[#F1F3F6] px-3 py-2.5 text-[10px] leading-relaxed text-slate-500">
          General industry information only. These sectors are not confirmed as APEG investments or portfolio holdings.
        </p>
      </section>

      <section className="space-y-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Common evaluation themes</p>
          <h2 className="mt-1 text-lg font-bold text-navy-900">What investors may look for</h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white divide-y divide-slate-100">
          {CONSIDERATIONS.map(({ title, detail, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 px-3.5 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F6EFE2] text-gold-600">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-bold text-navy-900">{title}</h3>
                <p className="mt-0.5 text-[11px] text-slate-500">{detail}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E7D8B9] bg-[#F8F3E9] p-4">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-gold-600">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-navy-900">Have a business inquiry?</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">Start a conversation with American Private Equity Group.</p>
            <Link to="/inquiry" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 hover:text-gold-600">
              Connect with APEG <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

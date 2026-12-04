import {founderLocationCount,founderLocations,founderTeamCount} from './founder-geography.mjs';
import directories from './directories-data.json';

const accelerators = [['YC', 3], ['Colosseum', 8], ['Solana Incubator', 5], ['Alliance', 1], ['Wintermute Construct', 1]];
const perkPartnerCount = new Set(directories.perksCatalog.entries.filter(p=>p.status==='Active').map(p=>p.name.trim().toLowerCase())).size;

export default function FounderProfile() {
  return <section id="founders" className="founder-profile section">
    <div className="section-heading"><div><span className="eyebrow">The founders behind Black</span><h2>A magnet for<br/>high-signal founders.</h2></div><p>Funded companies come to Black for commercial relationships, specialized expertise, and distribution.</p></div>
    <div className="founder-profile-grid">
      <article><span className="eyebrow">Founder quality</span><strong>18 <small>teams</small></strong><h3>From leading accelerators.</h3><div className="founder-profile-breakdown" aria-label="Accelerator representation">{accelerators.map(([name, count]) => <span key={name}>{name}<b>{count}</b></span>)}</div><p>A portfolio median raise of $1.65M. The remaining companies have raised through traditional VCs, angels and MetaDAO / Metaplex.</p></article>
      <article><span className="eyebrow">Global reach</span><strong>{founderLocationCount} <small>countries &amp; regions</small></strong><h3>Founders without borders.</h3><p>{founderTeamCount} teams across {founderLocationCount} countries and regions, led by the US, India, Canada, Singapore and the UK.</p><div className="founder-profile-breakdown" aria-label="Leading founder locations">{founderLocations.slice(0,5).map(({name,teams}) => <span key={name}>{name}<b>{teams}</b></span>)}</div><details className="founder-geography-details"><summary>View all locations</summary><div className="founder-profile-breakdown" aria-label="All founder locations">{founderLocations.map(({name,teams}) => <span key={name}>{name}<b>{teams}</b></span>)}</div></details></article>
      <article><span className="eyebrow">Extended runway</span><strong>{Math.floor(perkPartnerCount/10)*10}+ <small>partners</small></strong><h3>More runway to build.</h3><p>Over $1M in perks redeemed. Credits, specialized services and partner support help founders put more resources into building.</p><a className="founder-profile-link" href="#perks">Explore the support network ↗</a></article>
    </div>
  </section>;
}

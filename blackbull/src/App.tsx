import { useMemo, useState, type ReactNode } from 'react';
import {
  Activity, ArrowUpRight, Bell, ChevronDown, CircleHelp,
  Cpu, Gamepad2, Gauge, LayoutDashboard, Menu, MoreHorizontal,
  Play, Search, Settings2, ShieldCheck, Sparkles, Terminal, X, Zap
} from 'lucide-react';

type Section = 'Overview' | 'Game catalogue' | 'Test sessions' | 'Audit log' | 'Settings';

type EventItem = {
  id: number;
  action: string;
  detail: string;
  time: string;
  tone: 'gold' | 'green' | 'muted';
};

const initialEvents: EventItem[] = [
  { id: 1, action: 'Environment started', detail: 'BLACKBULL demo workspace initialized', time: '09:42:18', tone: 'green' },
  { id: 2, action: 'Policy check', detail: 'Real-money features are disabled', time: '09:41:52', tone: 'gold' },
  { id: 3, action: 'Catalogue loaded', detail: '3 demonstration modules available', time: '09:41:07', tone: 'muted' },
];

const games = [
  { name: 'Golden Reels', category: 'Reel simulator', code: 'BB-REEL-001', state: 'Test ready', description: 'A visual reel test for validating game rendering and event handling.', icon: '✦' },
  { name: 'Royal Cards', category: 'Card simulator', code: 'BB-CARD-002', state: 'Test ready', description: 'A card-table interface prototype for UI and state-transition testing.', icon: '♠' },
  { name: 'Roulette Lab', category: 'Wheel simulator', code: 'BB-WHEEL-003', state: 'In development', description: 'A wheel animation and outcome-display test module.', icon: '◎' },
];

function App() {
  const [section, setSection] = useState<Section>('Overview');
  const [events, setEvents] = useState(initialEvents);
  const [query, setQuery] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [testCount, setTestCount] = useState(0);
  const [lastOutcome, setLastOutcome] = useState('Awaiting test run');
  const [notice, setNotice] = useState('');

  const filteredGames = useMemo(
    () => games.filter((game) => (game.name + game.category + game.code).toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const addEvent = (action: string, detail: string, tone: EventItem['tone'] = 'gold') => {
    const now = new Date().toLocaleTimeString('en-GB', { hour12: false });
    setEvents((current) => [{ id: Date.now(), action, detail, time: now, tone }, ...current].slice(0, 12));
  };

  const runTest = () => {
    const outcomes = ['GOLD / GOLD / STAR', 'BULL / STAR / BULL', 'CROWN / CROWN / GOLD', 'STAR / BULL / CROWN'];
    const next = outcomes[testCount % outcomes.length];
    setTestCount((count) => count + 1);
    setLastOutcome(next);
    addEvent('Test simulation executed', `${activeGame ?? 'Golden Reels'} · deterministic QA sequence`, 'green');
    setNotice('Test simulation completed. No stake, wallet or prize was involved.');
    window.setTimeout(() => setNotice(''), 3500);
  };

  const navItems: { label: Section; icon: typeof LayoutDashboard }[] = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Game catalogue', icon: Gamepad2 },
    { label: 'Test sessions', icon: Activity },
    { label: 'Audit log', icon: Terminal },
    { label: 'Settings', icon: Settings2 },
  ];

  const pageTitle = section === 'Overview' ? 'Platform overview' : section;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">B</div>
          <div><div className="brand-name">BLACKBULL</div><div className="brand-sub">PLATFORM CONSOLE</div></div>
          <button className="mobile-close icon-button" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch">
          <span className="workspace-avatar">BB</span>
          <span className="workspace-copy"><strong>Blackbull Labs</strong><small>Sandbox environment</small></span>
          <ChevronDown size={15} />
        </button>
        <div className="nav-label">PLATFORM</div>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${section === label ? 'active' : ''}`} onClick={() => { setSection(label); setMobileNav(false); }}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Audit log' && <span className="nav-count">{events.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="environment-card">
            <div className="environment-top"><span className="status-dot" /> SANDBOX ACTIVE</div>
            <p>Demo environment only. Real-money functionality is not available.</p>
          </div>
          <button className="nav-item help-item" onClick={() => setNotice('BLACKBULL MVP · Build 0.1.0 · Sandbox only')}><CircleHelp size={17} /><span>Help & documentation</span></button>
          <div className="profile-row"><div className="profile-avatar">JG</div><div className="profile-copy"><strong>Platform admin</strong><small>Demo account</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19} /></button><span className="breadcrumb">Workspace</span><span className="crumb-divider">/</span><strong>{section}</strong></div>
          <div className="topbar-actions"><div className="top-status"><span className="status-dot" /> All systems nominal</div><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">JG</div></div>
        </header>

        <div className="content-wrap">
          <div className="page-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> OPERATOR WORKSPACE</div><h1>{pageTitle}<span>.</span></h1><p>Monitor your platform, inspect modules and run safe QA simulations.</p></div>
            <div className="heading-actions"><span className="date-chip">01 JAN 2027</span><button className="primary-button" onClick={() => { setSection('Game catalogue'); setActiveGame('Golden Reels'); }}><Play size={15} fill="currentColor" /> Open test lab</button></div>
          </div>

          <div className="sandbox-banner"><div className="banner-icon"><ShieldCheck size={18} /></div><div><strong>Sandbox environment</strong><span>This MVP is a non-wagering software demonstration. No deposits, withdrawals, cash prizes or real-money play.</span></div><span className="banner-tag">SAFE MODE</span></div>

          {notice && <div className="toast"><ShieldCheck size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}

          {section === 'Overview' && <>
            <div className="section-head"><div><h2>System snapshot</h2><p>Live state of this local demonstration workspace.</p></div><span className="updated-label"><span className="status-dot" /> UPDATED JUST NOW</span></div>
            <div className="metric-grid">
              <Metric icon={<Gamepad2 size={18} />} label="Game modules" value="03" note="2 test-ready" trend="Catalogue" />
              <Metric icon={<Activity size={18} />} label="Test sessions" value={String(testCount).padStart(2, '0')} note="+1 when you run QA" trend="Simulation" />
              <Metric icon={<ShieldCheck size={18} />} label="Policy status" value="SAFE" note="No real-money features" trend="Guardrails" />
              <Metric icon={<Gauge size={18} />} label="Platform health" value="99.9%" note="Static demo indicator" trend="System" />
            </div>
            <div className="dashboard-grid">
              <section className="panel module-panel"><div className="panel-heading"><div><h3>Game modules</h3><p>Available software test modules</p></div><button className="text-button" onClick={() => setSection('Game catalogue')}>View catalogue <ArrowUpRight size={14} /></button></div>
                <div className="module-list">{games.map((game) => <div className="module-row" key={game.code}><div className="game-icon">{game.icon}</div><div className="module-info"><strong>{game.name}</strong><small>{game.category} · {game.code}</small></div><span className={`module-state ${game.state === 'Test ready' ? 'ready' : 'progress'}`}><i />{game.state}</span><button className="row-arrow" onClick={() => { setSection('Game catalogue'); setActiveGame(game.name); }} aria-label={`Open ${game.name}`}><ArrowUpRight size={16} /></button></div>)}</div>
              </section>
              <section className="panel activity-panel"><div className="panel-heading"><div><h3>Activity stream</h3><p>Recent platform events</p></div><button className="icon-button small" onClick={() => setSection('Audit log')} aria-label="View audit log"><ArrowUpRight size={16} /></button></div><div className="event-list">{events.slice(0, 4).map((event) => <EventRow key={event.id} event={event} />)}</div></section>
            </div>
            <section className="panel quick-panel"><div className="quick-copy"><div className="quick-icon"><Sparkles size={18} /></div><div><h3>Quality assurance test lab</h3><p>Run a deterministic UI simulation to verify the event pipeline. This does not place bets or award value.</p></div></div><div className="quick-action"><div className="last-outcome"><small>LAST TEST OUTPUT</small><strong>{lastOutcome}</strong></div><button className="primary-button" onClick={runTest}><Play size={14} fill="currentColor" /> Run QA test</button></div></section>
          </>}

          {section === 'Game catalogue' && <section className="panel catalogue-panel"><div className="panel-heading catalogue-heading"><div><h3>Module catalogue</h3><p>Software prototypes available in the sandbox.</p></div><div className="search-box"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search modules..." /></div></div><div className="catalogue-grid">{filteredGames.map((game) => <article className="catalogue-card" key={game.code}><div className="catalogue-card-top"><div className="game-icon large">{game.icon}</div><span className={`module-state ${game.state === 'Test ready' ? 'ready' : 'progress'}`}><i />{game.state}</span></div><h3>{game.name}</h3><div className="game-code">{game.code} · {game.category}</div><p>{game.description}</p><button className="secondary-button" onClick={() => setActiveGame(game.name)} disabled={game.state !== 'Test ready'}><Play size={14} /> Open test module</button></article>)}</div>{filteredGames.length === 0 && <div className="empty-state">No modules match that search.</div>}</section>}

          {section === 'Test sessions' && <section className="panel"><div className="panel-heading"><div><h3>Test session manager</h3><p>Run and inspect non-wagering QA events.</p></div><button className="primary-button" onClick={runTest}><Play size={14} fill="currentColor" /> Run simulation</button></div><div className="session-summary"><div><small>TOTAL SIMULATIONS</small><strong>{testCount}</strong></div><div><small>LAST OUTPUT</small><strong className="session-output">{lastOutcome}</strong></div><div><small>MODE</small><strong>Deterministic QA</strong></div></div><div className="table-wrap"><table><thead><tr><th>EVENT</th><th>DETAIL</th><th>TIME</th><th>STATUS</th></tr></thead><tbody>{events.filter(e => e.action.includes('Test')).map(e => <tr key={e.id}><td>{e.action}</td><td>{e.detail}</td><td>{e.time}</td><td><span className="table-status">Completed</span></td></tr>)}</tbody></table>{events.filter(e => e.action.includes('Test')).length === 0 && <div className="empty-state">No test sessions yet. Run a simulation to create the first event.</div>}</div></section>}

          {section === 'Audit log' && <section className="panel"><div className="panel-heading"><div><h3>Audit trail</h3><p>In-memory events from this browser session.</p></div><span className="date-chip">DEMO DATA</span></div><div className="audit-list">{events.map(e => <EventRow key={e.id} event={e} />)}</div><p className="audit-footnote">These events are temporary and disappear when the page is refreshed. Persistent, tamper-resistant audit storage is not implemented in this MVP.</p></section>}

          {section === 'Settings' && <section className="settings-grid"><div className="panel settings-card"><div className="settings-icon"><ShieldCheck size={19} /></div><h3>Safety controls</h3><p>Real-money functionality is intentionally absent from this prototype.</p><div className="setting-line"><span>Deposits and withdrawals</span><strong className="disabled-label">NOT IMPLEMENTED</strong></div><div className="setting-line"><span>Cash prizes and payouts</span><strong className="disabled-label">NOT IMPLEMENTED</strong></div><div className="setting-line"><span>Wagering and player balances</span><strong className="disabled-label">NOT IMPLEMENTED</strong></div></div><div className="panel settings-card"><div className="settings-icon"><Cpu size={19} /></div><h3>Environment details</h3><p>Current build information.</p><div className="setting-line"><span>Platform version</span><strong>0.1.0</strong></div><div className="setting-line"><span>Environment</span><strong>Sandbox</strong></div><div className="setting-line"><span>Persistence</span><strong>Browser memory</strong></div></div></section>}

          <footer className="footer"><div><span className="footer-brand">BLACKBULL</span><span>PLATFORM INFRASTRUCTURE · BUILD 0.1.0</span></div><div><span className="footer-dot" /> DEMONSTRATION MODE <span className="footer-sep">·</span> © 2027 BLACKBULL LABS</div></footer>
        </div>
      </main>

      {activeGame && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setActiveGame(null); }}><div className="test-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-top"><div className="modal-kicker"><span className="status-dot" /> SANDBOX TEST MODULE</div><button className="icon-button" onClick={() => setActiveGame(null)} aria-label="Close test module"><X size={18} /></button></div><div className="modal-symbol">✦</div><h2 id="modal-title">{activeGame}</h2><p>Run a deterministic visual QA sequence. This is a software test only — no wager, stake, wallet or prize exists.</p><div className="reel-output">{(lastOutcome === 'Awaiting test run' ? ['GOLD', 'BULL', 'STAR'] : lastOutcome.split(' / ')).map((symbol, i) => <div key={i}>{symbol}</div>)}</div><button className="primary-button modal-run" onClick={runTest}><Zap size={15} /> Run test sequence</button><div className="modal-note"><ShieldCheck size={14} /> QA output only · No monetary value</div></div></div>}
    </div>
  );
}

function Metric({ icon, label, value, note, trend }: { icon: ReactNode; label: string; value: string; note: string; trend: string }) {
  return <div className="metric-card"><div className="metric-top"><div className="metric-icon">{icon}</div><span>{trend}</span></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-note"><span className="metric-bullet" />{note}</div></div>;
}

function EventRow({ event }: { event: EventItem }) {
  return <div className="event-row"><div className={`event-marker ${event.tone}`}><span /></div><div className="event-copy"><strong>{event.action}</strong><small>{event.detail}</small></div><time>{event.time}</time></div>;
}

export default App;
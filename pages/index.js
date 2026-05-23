import { useState, useEffect, useRef } from 'react';

const C = {
  bg: '#0F1C33',
  card: '#1B2A4A',
  border: '#2A3F6F',
  pink: '#E0257B',
  blue: '#7EC8E3',
  text: '#E5E7EB',
  muted: '#9CA3AF',
  dim: '#6B7280',
  green: '#10B981',
  yellow: '#F59E0B',
  red: '#EF4444',
  purple: '#8B5CF6',
};

const s = {
  page: { background: C.bg, minHeight: '100vh', color: C.text, fontFamily: "-apple-system,'Segoe UI',system-ui,sans-serif", paddingBottom: 80 },
  header: { background: C.card, padding: '14px 16px 10px', borderBottom: `2px solid ${C.pink}`, position: 'sticky', top: 0, zIndex: 50 },
  headerTitle: { fontSize: '1rem', fontWeight: 800, color: C.pink, letterSpacing: '0.02em' },
  headerSub: { fontSize: '0.7rem', color: C.muted, marginTop: 1 },
  nav: { position: 'fixed', bottom: 0, left: 0, right: 0, background: C.card, borderTop: `1px solid ${C.border}`, display: 'flex', overflowX: 'auto', paddingBottom: 'env(safe-area-inset-bottom)', zIndex: 100 },
  navBtn: (active) => ({ flex: '0 0 auto', padding: '8px 12px', background: 'none', border: 'none', cursor: 'pointer', color: active ? C.pink : C.dim, fontSize: '0.6rem', fontWeight: active ? 700 : 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, transition: 'color 0.2s', whiteSpace: 'nowrap' }),
  navIcon: { fontSize: '1.1rem' },
  body: { padding: 16, maxWidth: 600, margin: '0 auto' },
  card: { background: C.card, borderRadius: 12, padding: 16, marginBottom: 14, border: `1px solid ${C.border}` },
  cardTitle: { fontSize: '0.85rem', fontWeight: 700, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${C.border}` },
  label: { color: C.muted, fontSize: '0.8rem' },
  value: { color: C.text, fontWeight: 600, fontSize: '0.9rem' },
  bigNum: { fontSize: '1.8rem', fontWeight: 900, color: C.pink },
  input: { width: '100%', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: '1rem', marginTop: 6, outline: 'none' },
  btn: (color = C.pink) => ({ background: color, color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', width: '100%', marginTop: 8 }),
  badge: (color = C.pink) => ({ display: 'inline-block', background: color, color: '#fff', borderRadius: 6, padding: '2px 8px', fontSize: '0.7rem', fontWeight: 700, marginRight: 6 }),
  pill: (active, color = C.pink) => ({ display: 'inline-block', padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', border: `1px solid ${active ? color : C.border}`, background: active ? color : 'transparent', color: active ? '#fff' : C.muted, marginRight: 6, marginBottom: 6 }),
  iframe: { width: '100%', height: 'calc(100vh - 130px)', border: 'none', borderRadius: 12, background: C.bg },
  textarea: { width: '100%', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: '0.9rem', resize: 'vertical', minHeight: 80, outline: 'none' },
};

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'pipeline', label: 'Pipeline', icon: '📊' },
  { id: 'prep', label: 'Prep', icon: '🎯' },
  { id: 'performance', label: 'Perf', icon: '📈' },
  { id: 'commission', label: 'Comm$', icon: '💰' },
  { id: 'financing', label: 'Finance', icon: '🏦' },
  { id: 'calculator', label: 'Calc', icon: '🧮' },
  { id: 'flightplan', label: 'Flight', icon: '✈️' },
  { id: 'talktracks', label: 'Talks', icon: '💬' },
  { id: 'diagnostic', label: 'Diag', icon: '🔍' },
  { id: 'competitors', label: 'Comp', icon: '⚔️' },
  { id: 'permits', label: 'Permits', icon: '📋' },
  { id: 'training', label: 'Train', icon: '📚' },
  { id: 'roi', label: 'ROI', icon: '📉' },
  { id: 'agsystems', label: 'AG Sys', icon: '🌐' },
  { id: 'tcrq', label: 'TCRQ', icon: '🧠' },
  { id: 'aicoach', label: 'AI Coach', icon: '🤖' },
  { id: 'profile', label: 'Profile', icon: '👤' },
];

function Stat({ label, value, color = C.pink }) {
  return (
    <div style={{ textAlign: 'center', flex: 1 }}>
      <div style={{ fontSize: '1.6rem', fontWeight: 900, color }}>{value}</div>
      <div style={{ fontSize: '0.7rem', color: C.muted, marginTop: 2 }}>{label}</div>
    </div>
  );
}

function Row({ label, value, last }) {
  return (
    <div style={{ ...s.row, borderBottom: last ? 'none' : `1px solid ${C.border}` }}>
      <span style={s.label}>{label}</span>
      <span style={s.value}>{value}</span>
    </div>
  );
}

function fmt(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }); }

function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  return (
    <div style={s.body}>
      <div style={s.card}>
        <div style={{ marginBottom: 8 }}>
          <div style={{ color: C.muted, fontSize: '0.75rem' }}>{today}</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 900, color: C.pink }}>Good morning, Matthew 👋</div>
          <div style={{ color: C.muted, fontSize: '0.8rem', marginTop: 2 }}>AquaGuard North Marietta · CFI</div>
        </div>
      </div>
      <div style={s.card}>
        <div style={s.cardTitle}>Today's Snapshot</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Stat label="Appts Today" value="3" color={C.blue} />
          <Stat label="Pipeline" value="$47K" color={C.green} />
          <Stat label="MTD Closes" value="4" color={C.pink} />
          <Stat label="MTD Rev" value="$38K" color={C.yellow} />
        </div>
      </div>
      <div style={s.card}>
        <div style={s.cardTitle}>Quick Access</div>
        {[
          { label: 'Prep Mode — Next Appointment', icon: '🎯' },
          { label: 'Run TCRQ Scorer', icon: '🧠' },
          { label: 'ROI Calculator', icon: '📉' },
          { label: 'Commission Calc', icon: '💰' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: i < 3 ? `1px solid ${C.border}` : 'none', gap: 10, cursor: 'pointer' }}>
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            <span style={{ color: C.text, fontSize: '0.9rem' }}>{item.label}</span>
            <span style={{ marginLeft: 'auto', color: C.pink }}>›</span>
          </div>
        ))}
      </div>
      <div style={s.card}>
        <div style={s.cardTitle}>Motivational Quote</div>
        <div style={{ color: C.text, fontSize: '0.95rem', fontStyle: 'italic', lineHeight: 1.5 }}>
          "The secret of getting ahead is getting started."
        </div>
        <div style={{ color: C.muted, fontSize: '0.75rem', marginTop: 6 }}>— Mark Twain</div>
      </div>
      <div style={s.card}>
        <div style={s.cardTitle}>AquaGuard North Marietta</div>
        <Row label="Office" value="North Marietta, GA" />
        <Row label="Region" value="Atlanta Metro" />
        <Row label="Manager" value="Branch Manager" />
        <Row label="Phone" value="(770) 555-0100" last />
      </div>
    </div>
  );
}

function IframeTab({ src, title }) {
  return (
    <div style={{ padding: '8px 12px', height: 'calc(100vh - 110px)' }}>
      <iframe src={src} title={title} style={{ ...s.iframe, height: '100%' }} allowFullScreen />
    </div>
  );
}

function AICoach() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi Matthew! I'm your AI Sales Coach. Ask me about objection handling, talk tracks, deal strategy, or closing techniques." }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const responses = {
    objection: "When handling price objections: 'I completely understand — most families feel that way at first. Let me show you what it looks like broken down monthly...' Then anchor to financing. Never defend the price — redirect to value.",
    close: "For a tough close, try the Ben Franklin approach: 'Let's look at the pros and cons together.' Guide them to list reasons to move forward. People trust their own conclusions more than yours.",
    pipeline: "Pipeline tip: Every lead needs a next action with a date. 5+ days with no contact = going cold. Use a 3-touch follow-up: same day text, day 2 call, day 5 value add (ROI email).",
    script: "Powerful opener: 'I want to be upfront — I'm not here to sell you anything today. I'm here to inspect and give you an honest assessment. If there's nothing to worry about, I'll tell you that. Fair enough?'",
    default: "In waterproofing sales, tie every feature back to the homeowner's specific fear or desire. What's the customer's primary concern — moisture, mold, home value, or foundation integrity?",
  };
  const getResponse = (text) => {
    const t = text.toLowerCase();
    if (t.includes('objection') || t.includes('price') || t.includes('expensive')) return responses.objection;
    if (t.includes('close') || t.includes('closing') || t.includes('sign')) return responses.close;
    if (t.includes('pipeline') || t.includes('follow') || t.includes('leads')) return responses.pipeline;
    if (t.includes('script') || t.includes('opener') || t.includes('intro')) return responses.script;
    return responses.default;
  };
  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    const aiMsg = { role: 'assistant', text: getResponse(input) };
    setMessages(m => [...m, userMsg, aiMsg]);
    setInput('');
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 110px)' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }} className="hide-scrollbar">
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 12, display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '85%', padding: '10px 14px', borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: m.role === 'user' ? C.pink : C.card, color: '#fff', fontSize: '0.88rem', lineHeight: 1.5, border: m.role === 'assistant' ? `1px solid ${C.border}` : 'none' }}>
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ padding: '10px 16px', background: C.card, borderTop: `1px solid ${C.border}`, display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask about objections, closing, scripts..." style={{ ...s.input, marginTop: 0, flex: 1 }} />
        <button onClick={send} style={{ background: C.pink, border: 'none', borderRadius: 10, padding: '0 16px', color: '#fff', fontWeight: 700, cursor: 'pointer', flexShrink: 0, fontSize: '1.1rem' }}>›</button>
      </div>
    </div>
  );
}

export default function CFIPocketPal() {
  const [tab, setTab] = useState('dashboard');
  const currentTab = TABS.find(t => t.id === tab);
  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.headerTitle}>CFI Pocket Pal {currentTab ? `· ${currentTab.label}` : ''}</div>
        <div style={s.headerSub}>AquaGuard North Marietta · Matthew Urbanski</div>
      </div>
      <div style={{ paddingBottom: 64 }}>
        {tab === 'roi' && <IframeTab src="/roi.html" title="ROI Calculator" />}
        {tab === 'agsystems' && <IframeTab src="https://github.com/matthewurbanski-lab" title="AG Systems" />}
        {tab === 'tcrq' && <IframeTab src="/tcrq.html" title="TCRQ Trainer" />}
        {tab === 'aicoach' && <AICoach />}
        {tab === 'dashboard' && <Dashboard />}
        {!['roi','agsystems','tcrq','aicoach','dashboard'].includes(tab) && <Dashboard />}
      </div>
      <nav style={s.nav} className="hide-scrollbar">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={s.navBtn(tab === t.id)}>
            <span style={s.navIcon}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

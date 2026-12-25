import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  ChevronDown, CircleHelp, Command, FileText, Home, Inbox, LayoutDashboard,
  LifeBuoy, Plus, Search, Settings2, ShieldCheck, Users, Wallet,
} from 'lucide-react';

const navigation = [
  { label: 'Workspace', items: [
    { name: 'Overview', icon: LayoutDashboard, active: true },
    { name: 'Inbox', icon: Inbox, count: '8' },
    { name: 'Leads', icon: Users, count: '24' },
    { name: 'Contacts', icon: Users },
    { name: 'Activities', icon: Activity },
  ]},
  { label: 'Real estate', items: [
    { name: 'Properties', icon: Home },
    { name: 'Projects & inventory', icon: Building2 },
    { name: 'Site visits', icon: CalendarDays },
    { name: 'Transactions', icon: Wallet },
    { name: 'Documents', icon: FileText },
  ]},
];

const metrics = [
  { label: 'Active leads', value: '1,284', change: '+12.8%', direction: 'up', note: 'vs. last month' },
  { label: 'Available inventory', value: '846', change: '+6.4%', direction: 'up', note: 'vs. last month' },
  { label: 'Visits scheduled', value: '68', change: '+8.2%', direction: 'up', note: 'this month' },
  { label: 'Bookings in progress', value: '23', change: '-2.1%', direction: 'down', note: 'vs. last month' },
];

const activity = [
  { initials: 'AK', name: 'Aarav Kulkarni', action: 'requested a site visit', target: 'Skyline Residency · 2 BHK', time: '12 min ago', color: 'lavender' },
  { initials: 'SP', name: 'Sneha Patil', action: 'was assigned to', target: 'Greenwood Heights · Lead', time: '38 min ago', color: 'peach' },
  { initials: 'RM', name: 'Rahul Mehta', action: 'uploaded new documents to', target: 'Lodha Amara · Project', time: '1 hr ago', color: 'mint' },
  { initials: 'NS', name: 'Nisha Shah', action: 'moved a deal to', target: 'Negotiation · Pipeline', time: '2 hrs ago', color: 'blue' },
];

function MetricCard({ metric }: { metric: typeof metrics[number] }) {
  const positive = metric.direction === 'up';
  return (
    <article className="metric-card">
      <div className="metric-top"><span>{metric.label}</span><span className="metric-dot" /></div>
      <div className="metric-value">{metric.value}</div>
      <div className="metric-foot">
        <span className={positive ? 'change positive' : 'change negative'}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{metric.change}
        </span>
        <span>{metric.note}</span>
      </div>
    </article>
  );
}

export default function DashboardPage() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">G</div><div><strong>GoDeels</strong><span>WORKSPACE</span></div></div>
        <button className="workspace-switch"><div className="workspace-avatar">GD</div><span><strong>GoDeels Realty</strong><small>Business workspace</small></span><ChevronDown size={15} /></button>
        <div className="side-scroll">
          {navigation.map((group) => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map(({ name, icon: Icon, active, count }) => <a className={active ? 'nav-item active' : 'nav-item'} href="#" key={name}>
              <Icon size={17} strokeWidth={1.8} /><span>{name}</span>{count && <small>{count}</small>}
            </a>)}
          </div>)}
          <div className="nav-group"><div className="nav-label">Manage</div>
            <a className="nav-item" href="#"><ShieldCheck size={17}/><span>Approvals</span><small>3</small></a>
            <a className="nav-item" href="#"><Settings2 size={17}/><span>Settings</span></a>
          </div>
        </div>
        <div className="sidebar-bottom"><a className="nav-item" href="#"><CircleHelp size={17}/><span>Help centre</span></a><div className="profile"><div className="profile-avatar">JS</div><div><strong>Workspace admin</strong><small>Administrator</small></div><ChevronDown size={15}/></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>Overview</strong></div><div className="top-actions"><button className="search-trigger"><Search size={16}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button><button className="icon-button"><Bell size={18}/><i /></button><div className="top-avatar">JS</div></div></header>
        <div className="page-content">
          <div className="welcome-row"><div><div className="eyebrow">THURSDAY, DECEMBER 25, 2026</div><h1>Good morning, Admin <span>✦</span></h1><p>Here’s what’s happening across your real-estate workspace.</p></div><button className="primary-button"><Plus size={17}/> Create new <ChevronDown size={15}/></button></div>
          <div className="section-heading"><div><h2>Workspace overview</h2><p>Your business at a glance</p></div><button className="date-filter"><CalendarDays size={15}/> Last 30 days <ChevronDown size={14}/></button></div>
          <div className="metrics-grid">{metrics.map((metric) => <MetricCard key={metric.label} metric={metric}/>)}</div>
          <div className="content-grid">
            <section className="panel pipeline-panel"><div className="panel-heading"><div><h3>Lead pipeline</h3><p>Lead movement across your sales stages</p></div><button className="quiet-button">View pipeline <ArrowUpRight size={14}/></button></div>
              <div className="pipeline-total"><strong>1,284</strong><span>total active leads</span></div>
              <div className="pipeline-bars"><div style={{height:'88%'}}/><div style={{height:'68%'}}/><div style={{height:'52%'}}/><div style={{height:'35%'}}/><div style={{height:'22%'}}/></div>
              <div className="pipeline-labels"><span>New</span><span>Contacted</span><span>Qualified</span><span>Visit</span><span>Negotiation</span></div>
              <div className="pipeline-legend"><span><i className="legend-blue"/>New & contacted</span><span><i className="legend-violet"/>Qualified & beyond</span></div>
            </section>
            <section className="panel tasks-panel"><div className="panel-heading"><div><h3>Today’s focus</h3><p>Items that need your attention</p></div><button className="more-button">•••</button></div>
              <div className="focus-item"><div className="focus-icon amber"><CalendarDays size={17}/></div><div><strong>Site visits to confirm</strong><small>5 visits awaiting confirmation</small></div><span className="focus-count">5</span></div>
              <div className="focus-item"><div className="focus-icon violet"><ShieldCheck size={17}/></div><div><strong>Pending approvals</strong><small>3 items need your review</small></div><span className="focus-count">3</span></div>
              <div className="focus-item"><div className="focus-icon green"><FileText size={17}/></div><div><strong>Documents to verify</strong><small>7 documents uploaded today</small></div><span className="focus-count">7</span></div>
              <div className="focus-item"><div className="focus-icon blue"><Inbox size={17}/></div><div><strong>Unassigned enquiries</strong><small>8 new leads need an owner</small></div><span className="focus-count">8</span></div>
            </section>
          </div>
          <section className="panel activity-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Latest updates from your workspace</p></div><button className="quiet-button">View activity <ArrowUpRight size={14}/></button></div>
            <div className="activity-list">{activity.map((item) => <div className="activity-row" key={item.name}><div className={'activity-avatar '+item.color}>{item.initials}</div><div className="activity-copy"><strong>{item.name}</strong> {item.action} <b>{item.target}</b></div><time>{item.time}</time></div>)}</div>
          </section>
          <footer className="footer-note">GoDeels CRM <span>·</span> Operational workspace <span>·</span> Data shown here is sample interface content</footer>
        </div>
      </section>
    </main>
  );
}

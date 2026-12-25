'use client';

import { useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  Check, ChevronDown, CircleHelp, Command, FileText, Home, Inbox,
  LayoutDashboard, LifeBuoy, Plus, Search, Settings2, ShieldCheck,
  Users, Wallet, X, Filter, MoreHorizontal, Clock3, MapPin, Mail,
  Phone, SlidersHorizontal, Download, CheckCircle2,
} from 'lucide-react';

type Section = 'Overview' | 'Inbox' | 'Leads' | 'Contacts' | 'Activities' | 'Properties' | 'Projects & inventory' | 'Site visits' | 'Transactions' | 'Documents' | 'Approvals' | 'Settings' | 'Help centre';
type RecordItem = { id: number; name: string; detail: string; status: string; owner: string; updated: string };

const navigation = [
  { label: 'Workspace', items: [
    { name: 'Overview' as Section, icon: LayoutDashboard },
    { name: 'Inbox' as Section, icon: Inbox, count: '8' },
    { name: 'Leads' as Section, icon: Users, count: '24' },
    { name: 'Contacts' as Section, icon: Users },
    { name: 'Activities' as Section, icon: Activity },
  ]},
  { label: 'Real estate', items: [
    { name: 'Properties' as Section, icon: Home },
    { name: 'Projects & inventory' as Section, icon: Building2 },
    { name: 'Site visits' as Section, icon: CalendarDays },
    { name: 'Transactions' as Section, icon: Wallet },
    { name: 'Documents' as Section, icon: FileText },
  ]},
  { label: 'Manage', items: [
    { name: 'Approvals' as Section, icon: ShieldCheck, count: '3' },
    { name: 'Settings' as Section, icon: Settings2 },
    { name: 'Help centre' as Section, icon: CircleHelp },
  ]},
];

const seed: Record<string, RecordItem[]> = {
  Inbox: [
    { id: 1, name: 'Aarav Kulkarni', detail: 'Interested in a 2 BHK · Website enquiry', status: 'New', owner: 'Unassigned', updated: '12 min ago' },
    { id: 2, name: 'Sneha Patil', detail: 'Asked for pricing and floor plans', status: 'Open', owner: 'Mihir Shah', updated: '38 min ago' },
    { id: 3, name: 'Rahul Mehta', detail: 'WhatsApp · Requesting a callback', status: 'Open', owner: 'Ayesha Khan', updated: '1 hr ago' },
  ],
  Leads: [
    { id: 1, name: 'Aarav Kulkarni', detail: '2 BHK · Virar West · Budget ₹65–75L', status: 'New', owner: 'Unassigned', updated: '12 min ago' },
    { id: 2, name: 'Sneha Patil', detail: '3 BHK · Vasai · Budget ₹1.1–1.3Cr', status: 'Qualified', owner: 'Mihir Shah', updated: 'Today' },
    { id: 3, name: 'Rahul Mehta', detail: '1 BHK · Nalasopara · Budget ₹35–45L', status: 'Contacted', owner: 'Ayesha Khan', updated: 'Yesterday' },
    { id: 4, name: 'Nisha Shah', detail: '2 BHK · Mira Road · Budget ₹80–90L', status: 'Negotiation', owner: 'Mihir Shah', updated: 'Yesterday' },
  ],
  Contacts: [
    { id: 1, name: 'Aarav Kulkarni', detail: 'Buyer · aarav@example.com · +91 98••• 1204', status: 'Active', owner: 'Mihir Shah', updated: 'Today' },
    { id: 2, name: 'Sneha Patil', detail: 'Buyer · sneha@example.com · +91 98••• 4412', status: 'Active', owner: 'Ayesha Khan', updated: 'Yesterday' },
    { id: 3, name: 'Rahul Mehta', detail: 'Channel partner · rahul@example.com', status: 'Partner', owner: 'Admin', updated: '2 days ago' },
  ],
  Activities: [
    { id: 1, name: 'Follow up with Aarav Kulkarni', detail: 'Call · Discuss available 2 BHK options', status: 'Due today', owner: 'Mihir Shah', updated: '10:30 AM' },
    { id: 2, name: 'Send floor plan to Sneha Patil', detail: 'Email · Greenwood Heights', status: 'Pending', owner: 'Ayesha Khan', updated: '1:00 PM' },
    { id: 3, name: 'Update lead requirements', detail: 'Task · Rahul Mehta', status: 'Completed', owner: 'Admin', updated: 'Yesterday' },
  ],
  Properties: [
    { id: 1, name: 'Skyline Residency · 2 BHK', detail: 'Virar West · 780 sq.ft · ₹72 lakh', status: 'Available', owner: 'Inventory team', updated: 'Today' },
    { id: 2, name: 'Greenwood Heights · 3 BHK', detail: 'Vasai East · 1,120 sq.ft · ₹1.18 Cr', status: 'Available', owner: 'Inventory team', updated: 'Yesterday' },
    { id: 3, name: 'Lodha Amara · 2 BHK', detail: 'Thane · 690 sq.ft · ₹1.35 Cr', status: 'On hold', owner: 'Developer desk', updated: '2 days ago' },
  ],
  'Projects & inventory': [
    { id: 1, name: 'Skyline Residency', detail: 'Virar West · 3 towers · 246 units', status: 'Active', owner: 'Projects team', updated: 'Today' },
    { id: 2, name: 'Greenwood Heights', detail: 'Vasai East · 2 towers · 118 units', status: 'Active', owner: 'Projects team', updated: 'Yesterday' },
    { id: 3, name: 'Harbour View', detail: 'Bhayandar · 1 tower · 64 units', status: 'Draft', owner: 'Admin', updated: '3 days ago' },
  ],
  'Site visits': [
    { id: 1, name: 'Aarav Kulkarni', detail: 'Skyline Residency · 2 BHK · 11:30 AM', status: 'Awaiting confirmation', owner: 'Mihir Shah', updated: 'Today' },
    { id: 2, name: 'Sneha Patil', detail: 'Greenwood Heights · 3 BHK · 2:00 PM', status: 'Confirmed', owner: 'Ayesha Khan', updated: 'Today' },
    { id: 3, name: 'Nisha Shah', detail: 'Skyline Residency · 2 BHK · Tomorrow 10 AM', status: 'Scheduled', owner: 'Mihir Shah', updated: 'Today' },
  ],
  Transactions: [
    { id: 1, name: 'Booking · Skyline Residency', detail: 'Aarav Kulkarni · Unit A-1204 · ₹72 lakh', status: 'In progress', owner: 'Sales team', updated: 'Today' },
    { id: 2, name: 'Negotiation · Greenwood Heights', detail: 'Sneha Patil · Unit B-803 · ₹1.18 Cr', status: 'Negotiation', owner: 'Ayesha Khan', updated: 'Yesterday' },
  ],
  Documents: [
    { id: 1, name: 'PAN and identity proof', detail: 'Aarav Kulkarni · Booking A-1204', status: 'Pending verification', owner: 'Compliance', updated: 'Today' },
    { id: 2, name: 'Agreement for sale', detail: 'Greenwood Heights · Unit B-803', status: 'Draft', owner: 'Legal team', updated: 'Yesterday' },
    { id: 3, name: 'RERA project certificate', detail: 'Skyline Residency · Project document', status: 'Verified', owner: 'Compliance', updated: '2 days ago' },
  ],
  Approvals: [
    { id: 1, name: 'Discount approval · Unit A-1204', detail: 'Skyline Residency · Requested by Mihir Shah', status: 'Pending', owner: 'Admin', updated: '20 min ago' },
    { id: 2, name: 'New channel partner', detail: 'Rahul Mehta · Partner onboarding', status: 'Pending', owner: 'Admin', updated: '1 hr ago' },
    { id: 3, name: 'Document verification', detail: 'Greenwood Heights · Unit B-803', status: 'Pending', owner: 'Compliance', updated: 'Today' },
  ],
};

const titles: Record<Section, string> = {
  Overview: 'Workspace overview', Inbox: 'Inbox', Leads: 'Leads', Contacts: 'Contacts',
  Activities: 'Activities', Properties: 'Properties', 'Projects & inventory': 'Projects & inventory',
  'Site visits': 'Site visits', Transactions: 'Transactions', Documents: 'Documents',
  Approvals: 'Approvals', Settings: 'Workspace settings', 'Help centre': 'Help centre',
};

function MetricCard({ label, value, change, down = false, note }: { label: string; value: string; change: string; down?: boolean; note: string }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-dot" /></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={down ? 'change negative' : 'change positive'}>{down ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14}/ >}{change}</span><span>{note}</span></div></article>;
}

export default function DashboardPage() {
  const [section, setSection] = useState<Section>('Overview');
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftDetail, setDraftDetail] = useState('');
  const [notice, setNotice] = useState('');
  const [records, setRecords] = useState<Record<string, RecordItem[]>>(seed);
  const [filter, setFilter] = useState('All');

  const rows = useMemo(() => (records[section] ?? []).filter((item) => {
    const matchesQuery = (item.name + ' ' + item.detail + ' ' + item.owner + ' ' + item.status).toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === 'All' || item.status.toLowerCase().includes(filter.toLowerCase()));
  }), [records, section, query, filter]);

  function navigate(next: Section) {
    setSection(next); setQuery(''); setFilter('All'); setNotice('');
  }
  function createRecord() {
    if (!draftName.trim()) return;
    const item: RecordItem = { id: Date.now(), name: draftName.trim(), detail: draftDetail.trim() || 'New workspace record', status: 'New', owner: 'Workspace admin', updated: 'Just now' };
    setRecords((current) => ({ ...current, [section]: [item, ...(current[section] ?? [])] }));
    setDraftName(''); setDraftDetail(''); setShowModal(false); setNotice('Record added to this workspace view.');
  }
  function updateStatus(id: number) {
    setRecords((current) => ({ ...current, [section]: (current[section] ?? []).map((item) => item.id === id ? { ...item, status: item.status === 'Completed' || item.status === 'Verified' ? 'Active' : 'Completed', updated: 'Just now' } : item) }));
    setNotice('Record status updated.');
  }

  const isList = section !== 'Overview' && section !== 'Settings' && section !== 'Help centre';
  const createLabel = section === 'Overview' ? 'Create new' : section === 'Leads' ? 'Add lead' : section === 'Contacts' ? 'Add contact' : section === 'Properties' ? 'Add property' : section === 'Site visits' ? 'Schedule visit' : section === 'Projects & inventory' ? 'Add project' : section === 'Documents' ? 'Add document' : section === 'Transactions' ? 'New transaction' : section === 'Activities' ? 'Add activity' : section === 'Inbox' ? 'New message' : 'Create item';

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">G</div><div><strong>GoDeels</strong><span>WORKSPACE</span></div></div>
        <button className="workspace-switch" onClick={() => setNotice('You are in the GoDeels Realty workspace.')}><div className="workspace-avatar">GD</div><span><strong>GoDeels Realty</strong><small>Business workspace</small></span><ChevronDown size={15}/></button>
        <div className="side-scroll">
          {navigation.map((group) => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>
            {group.items.map(({ name, icon: Icon, count }) => <button type="button" className={section === name ? 'nav-item active' : 'nav-item'} onClick={() => navigate(name)} key={name}><Icon size={17} strokeWidth={1.8}/><span>{name}</span>{count && <small>{count}</small>}</button>)}
          </div>)}
        </div>
        <div className="sidebar-bottom"><button className="nav-item" onClick={() => navigate('Help centre')}><LifeBuoy size={17}/><span>Help centre</span></button><div className="profile"><div className="profile-avatar">JS</div><div><strong>Workspace admin</strong><small>Administrator</small></div><ChevronDown size={15}/></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>{section}</strong></div><div className="top-actions">
          {showSearch ? <input autoFocus className="global-search" placeholder="Search this view..." value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setShowSearch(false)}/> : <button className="search-trigger" onClick={() => setShowSearch(true)}><Search size={16}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button>}
          <button className="icon-button" aria-label="Notifications" onClick={() => setNotice('You are all caught up on notifications.')}><Bell size={18}/><i/></button><div className="top-avatar">JS</div></div></header>
        <div className="page-content">
          {notice && <div className="notice-bar"><CheckCircle2 size={15}/>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={14}/></button></div>}
          <div className="welcome-row"><div><div className="eyebrow">GODEELS REALTY · WORKSPACE</div><h1>{section === 'Overview' ? 'Good morning, Admin' : titles[section]} <span>✦</span></h1><p>{section === 'Overview' ? 'Here’s what’s happening across your real-estate workspace.' : section === 'Settings' ? 'Manage workspace preferences and configuration.' : section === 'Help centre' ? 'Guidance and support for your workspace.' : 'Review, search and manage your workspace records.'}</p></div>
            {section !== 'Settings' && section !== 'Help centre' && <button className="primary-button" onClick={() => setShowModal(true)}><Plus size={17}/>{createLabel}<ChevronDown size={15}/></button>}
          </div>

          {section === 'Overview' && <>
            <div className="section-heading"><div><h2>Workspace overview</h2><p>Your business at a glance · Sample interface data</p></div><button className="date-filter" onClick={() => setNotice('Showing the last 30 days in this sample dashboard.')}><CalendarDays size={15}/> Last 30 days <ChevronDown size={14}/></button></div>
            <div className="metrics-grid"><MetricCard label="Active leads" value="1,284" change="+12.8%" note="vs. last month"/><MetricCard label="Available inventory" value="846" change="+6.4%" note="vs. last month"/><MetricCard label="Visits scheduled" value="68" change="+8.2%" note="this month"/><MetricCard label="Bookings in progress" value="23" change="-2.1%" down note="vs. last month"/></div>
            <div className="content-grid"><section className="panel pipeline-panel"><div className="panel-heading"><div><h3>Lead pipeline</h3><p>Lead movement across your sales stages</p></div><button className="quiet-button" onClick={() => navigate('Leads')}>View leads <ArrowUpRight size={14}/></button></div><div className="pipeline-total"><strong>1,284</strong><span>total active leads</span></div><div className="pipeline-bars"><div style={{height:'88%'}}/><div style={{height:'68%'}}/><div style={{height:'52%'}}/><div style={{height:'35%'}}/><div style={{height:'22%'}}/></div><div className="pipeline-labels"><span>New</span><span>Contacted</span><span>Qualified</span><span>Visit</span><span>Negotiation</span></div><div className="pipeline-legend"><span><i className="legend-blue"/>New & contacted</span><span><i className="legend-violet"/>Qualified & beyond</span></div></section>
              <section className="panel tasks-panel"><div className="panel-heading"><div><h3>Today’s focus</h3><p>Items that need your attention</p></div><button className="more-button" onClick={() => navigate('Approvals')}><MoreHorizontal size={18}/></button></div>
                {[['Site visits to confirm','5 visits awaiting confirmation','5','Site visits'],['Pending approvals','3 items need your review','3','Approvals'],['Documents to verify','7 documents uploaded today','7','Documents'],['Unassigned enquiries','8 new leads need an owner','8','Inbox']].map(([title,desc,count,target],i)=><button className="focus-item focus-action" key={title} onClick={() => navigate(target as Section)}><span className={'focus-icon '+['amber','violet','green','blue'][i]}>{[<CalendarDays size={17}/>,<ShieldCheck size={17}/>,<FileText size={17}/>,<Inbox size={17}/>][i]}</span><span className="focus-copy"><strong>{title}</strong><small>{desc}</small></span><span className="focus-count">{count}</span></button>)}</section></div>
            <section className="panel activity-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Latest updates from your workspace</p></div><button className="quiet-button" onClick={() => navigate('Activities')}>View activity <ArrowUpRight size={14}/></button></div><div className="activity-list">{[{initials:'AK',name:'Aarav Kulkarni',action:'requested a site visit',target:'Skyline Residency · 2 BHK',time:'12 min ago',color:'lavender'},{initials:'SP',name:'Sneha Patil',action:'was assigned to',target:'Greenwood Heights · Lead',time:'38 min ago',color:'peach'},{initials:'RM',name:'Rahul Mehta',action:'uploaded new documents to',target:'Lodha Amara · Project',time:'1 hr ago',color:'mint'},{initials:'NS',name:'Nisha Shah',action:'moved a deal to',target:'Negotiation · Pipeline',time:'2 hrs ago',color:'blue'}].map((item)=><div className="activity-row" key={item.name}><div className={'activity-avatar '+item.color}>{item.initials}</div><div className="activity-copy"><strong>{item.name}</strong> {item.action} <b>{item.target}</b></div><time>{item.time}</time></div>)}</div></section>
          </>}

          {isList && <section className="panel records-panel"><div className="records-toolbar"><div><h2>{titles[section]}</h2><p>{rows.length} records shown · Local demo data</p></div><div className="record-tools"><label className="inline-search"><Search size={15}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={'Search '+section.toLowerCase()+'...'}/></label><label className="filter-select"><Filter size={14}/><select value={filter} onChange={(e)=>setFilter(e.target.value)}><option>All</option><option>New</option><option>Open</option><option>Pending</option><option>Active</option><option>Completed</option><option>Verified</option></select></label><button className="tool-button" onClick={()=>setNotice('Export is a demo action. Connect the API to export live records.')}><Download size={15}/></button></div></div>
              <div className="records-table"><div className="record-head"><span>Name / record</span><span>Status</span><span>Owner</span><span>Updated</span><span>Action</span></div>
                {rows.map((item)=><div className="record-row" key={item.id}><div className="record-main"><strong>{item.name}</strong><small>{item.detail}</small></div><span><i className={'status-pill '+item.status.toLowerCase().replaceAll(' ','-')}>{item.status}</i></span><span className="record-owner">{item.owner}</span><span className="record-updated">{item.updated}</span><button className="row-action" onClick={()=>updateStatus(item.id)} title="Toggle completion status"><Check size={15}/></button></div>)}
                {rows.length===0 && <div className="empty-state"><Search size={22}/><strong>No matching records</strong><span>Try another search or change the status filter.</span><button onClick={()=>{setQuery('');setFilter('All')}}>Clear filters</button></div>}
              </div>
              <div className="table-foot">Demo records are stored in this browser session only. Persistent CRM data will be connected through the API in a later step.</div>
            </section>}

          {section === 'Settings' && <section className="panel settings-panel"><h2>Workspace settings</h2><p>These controls are interactive previews. Account security and saved configuration will be connected with authentication and persistence.</p><div className="settings-row"><div><strong>Workspace name</strong><small>Displayed to your team</small></div><input defaultValue="GoDeels Realty"/></div><div className="settings-row"><div><strong>Default currency</strong><small>Used for property and transaction values</small></div><select defaultValue="INR"><option value="INR">INR · Indian Rupee</option><option value="AED">AED · UAE Dirham</option></select></div><div className="settings-row"><div><strong>Email notifications</strong><small>Workspace activity and lead updates</small></div><input type="checkbox" defaultChecked/></div><div className="settings-row"><div><strong>Require approval for discounts</strong><small>Route discount requests to an administrator</small></div><input type="checkbox" defaultChecked/></div><button className="primary-button" onClick={()=>setNotice('Settings preview saved for this session only.')}>Save preferences</button></section>}

          {section === 'Help centre' && <section className="help-grid">{[['Getting started','Learn the workspace layout and core CRM concepts',<Command size={20}/>],['Managing leads','Capture, qualify, assign and follow up with enquiries',<Users size={20}/>],['Property inventory','Organise projects, units, pricing and availability',<Home size={20}/>],['Visits and transactions','Coordinate site visits, bookings and deal progress',<CalendarDays size={20}/>],['Documents and approvals','Review records and manage approval queues',<ShieldCheck size={20}/>],['Contact support','Reach the GoDeels workspace support team',<Mail size={20}/>]].map(([title,desc,icon])=><button className="help-card" key={String(title)} onClick={()=>setNotice(String(title)+': help content will be added to the knowledge base.') }><span>{icon}</span><strong>{title}</strong><small>{desc}</small></button>)}</section>}
          <footer className="footer-note">GoDeels CRM <span>·</span> Operational workspace <span>·</span> Demo interface, not connected to production data</footer>
        </div>
      </section>
      {showModal && <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)setShowModal(false)}}><form className="create-modal" onSubmit={(e)=>{e.preventDefault();createRecord()}}><div className="modal-heading"><div><h2>{createLabel}</h2><p>Add a record to the {section.toLowerCase()} view.</p></div><button type="button" onClick={()=>setShowModal(false)} aria-label="Close"><X size={18}/></button></div><label>Record name<input autoFocus value={draftName} onChange={(e)=>setDraftName(e.target.value)} placeholder="Enter a name" required/></label><label>Details<input value={draftDetail} onChange={(e)=>setDraftDetail(e.target.value)} placeholder="Add a note or description"/></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setShowModal(false)}>Cancel</button><button type="submit" className="primary-button"><Plus size={15}/> Add record</button></div></form></div>}
    </main>
  );
}

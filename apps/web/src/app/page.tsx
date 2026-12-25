'use client';

import { useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  Check, ChevronDown, CircleHelp, Command, FileText, Home, Inbox,
  LayoutDashboard, LifeBuoy, Plus, Search, Settings2, ShieldCheck,
  Users, Wallet, X, Filter, MoreHorizontal, Clock3, MapPin, Mail,
  Phone, SlidersHorizontal, Download, CheckCircle2, Sparkles, Compass, MapPinned, MessageCircle, Calculator, TrendingUp, BedDouble, IndianRupee,
} from 'lucide-react';

type Section = 'Overview' | 'Inbox' | 'Leads' | 'Contacts' | 'Activities' | 'Properties' | 'Property discovery' | 'Projects & inventory' | 'Site visits' | 'Transactions' | 'Documents' | 'Approvals' | 'Settings' | 'Help centre';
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
    { name: 'Property discovery' as Section, icon: Sparkles }, 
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
  Activities: 'Activities', Properties: 'Properties', 'Property discovery': 'Property discovery', 'Projects & inventory': 'Projects & inventory',
  'Site visits': 'Site visits', Transactions: 'Transactions', Documents: 'Documents',
  Approvals: 'Approvals', Settings: 'Workspace settings', 'Help centre': 'Help centre',
};

function MetricCard({ label, value, change, down = false, note }: { label: string; value: string; change: string; down?: boolean; note: string }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-dot" /></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={down ? 'change negative' : 'change positive'}>{down ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14} />}{change}</span><span>{note}</span></div></article>;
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
  const [discoveryTab, setDiscoveryTab] = useState<'Describe' | 'Guided search' | 'Explore styles' | 'Location' | 'Budget' | 'Matches' | 'Affordability' | 'Market insights'>('Describe');
  const [discoveryText, setDiscoveryText] = useState('');
  const [discoveryType, setDiscoveryType] = useState('Buy');
  const [discoveryKind, setDiscoveryKind] = useState('Apartment');
  const [discoveryBhk, setDiscoveryBhk] = useState('2 BHK');
  const [discoveryArea, setDiscoveryArea] = useState('Virar West');
  const [discoveryBudget, setDiscoveryBudget] = useState('₹70L–₹90L');
  const [discoveryNearby, setDiscoveryNearby] = useState('Railway station');
  const [discoveryStyle, setDiscoveryStyle] = useState('Modern');
  const [financePrice, setFinancePrice] = useState('7500000');
  const [financeDownPayment, setFinanceDownPayment] = useState('1500000');
  const [financeRate, setFinanceRate] = useState('8.5');
  const [financeYears, setFinanceYears] = useState('20');
  const [financeOtherCosts, setFinanceOtherCosts] = useState('8');
  const [financeMonthlyRent, setFinanceMonthlyRent] = useState('18000');
  const [marketRate, setMarketRate] = useState('9500');
  const [marketCarpetArea, setMarketCarpetArea] = useState('780');
  const [marketArea, setMarketArea] = useState('Virar West');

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

  const demoInventory = [
    { id: 'GD-001', name: 'Skyline Residency', bhk: '2 BHK', area: 'Virar West', size: 780, price: 7200000, status: 'Available', possession: 'Ready to move', note: 'Sample CRM listing' },
    { id: 'GD-002', name: 'Greenwood Heights', bhk: '3 BHK', area: 'Vasai East', size: 1120, price: 11800000, status: 'Available', possession: 'Under construction', note: 'Sample CRM listing' },
    { id: 'GD-003', name: 'Lodha Amara', bhk: '2 BHK', area: 'Thane', size: 690, price: 13500000, status: 'On hold', possession: 'Ready to move', note: 'Sample CRM listing' },
  ];
  const parseBudgetLakhs = (value: string) => {
    const text = value.toLowerCase().replaceAll(',', '').replaceAll('₹', '').trim();
    const amounts = [...text.matchAll(/([0-9]+(?:\\.[0-9]+)?)\\s*(cr|l)/g)];
    if (amounts.length) {
      const last = amounts[amounts.length - 1];
      return Number(last[1]) * (last[2] === 'cr' ? 10000000 : 100000);
    }
    const number = text.match(/[0-9]+(?:\\.[0-9]+)?/);
    return number ? Number(number[0]) : Number.POSITIVE_INFINITY;
  };
  const maxSearchBudget = parseBudgetLakhs(discoveryBudget);
  const propertyMatches = demoInventory.filter((property) => {
    const areaMatch = !discoveryArea.trim() || property.area.toLowerCase().includes(discoveryArea.trim().toLowerCase()) || discoveryArea.toLowerCase().includes(property.area.toLowerCase());
    const bhkMatch = discoveryType === 'Commercial' || discoveryType === 'Land' || property.bhk === discoveryBhk;
    const budgetMatch = !Number.isFinite(maxSearchBudget) || property.price <= maxSearchBudget;
    return discoveryType === 'Buy' && areaMatch && bhkMatch && budgetMatch && property.status === 'Available';
  });
  const price = Math.max(0, Number(financePrice) || 0);
  const downPayment = Math.min(price, Math.max(0, Number(financeDownPayment) || 0));
  const principal = Math.max(0, price - downPayment);
  const monthlyRate = Math.max(0, Number(financeRate) || 0) / 1200;
  const months = Math.max(1, (Number(financeYears) || 1) * 12);
  const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  const estimatedExtraCosts = price * (Math.max(0, Number(financeOtherCosts) || 0) / 100);
  const upfrontCash = downPayment + estimatedExtraCosts;
  const annualRent = Math.max(0, Number(financeMonthlyRent) || 0) * 12;
  const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
  const pricePerSqft = Number(marketRate) || 0;
  const marketPropertyRate = propertyMatches.length ? propertyMatches.reduce((sum, item) => sum + item.price / item.size, 0) / propertyMatches.length : 0;

  const isList = section !== 'Overview' && section !== 'Settings' && section !== 'Help centre' && section !== 'Property discovery';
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

          {section === 'Property discovery' && <section className="discovery-workspace">
            <div className="discovery-intro"><div><div className="eyebrow">GODEELS INTELLIGENCE · PROPERTY DISCOVERY</div><h2>Find the right property, <em>with better numbers.</em></h2><p>Explore matching inventory, understand purchase affordability and compare your assumptions with local benchmarks.</p></div><div className="discovery-orb"><Sparkles size={28}/></div></div>
            <div className="discovery-tabs" role="tablist" aria-label="Property discovery tools">{([{name:'Describe',icon:MessageCircle},{name:'Guided search',icon:SlidersHorizontal},{name:'Explore styles',icon:Compass},{name:'Location',icon:MapPinned},{name:'Budget',icon:Wallet},{name:'Matches',icon:Home},{name:'Affordability',icon:Calculator},{name:'Market insights',icon:TrendingUp}] as const).map(({name,icon:TabIcon})=><button key={name} role="tab" aria-selected={discoveryTab===name} className={discoveryTab===name?'discovery-tab active':'discovery-tab'} onClick={()=>setDiscoveryTab(name)}><TabIcon size={15}/>{name}</button>)}</div>
            <div className="discovery-panel">
              {discoveryTab==='Describe' && <div className="discovery-two-col"><div className="discovery-copy"><span className="step-kicker">START WITH YOUR IDEA</span><h3>What does your next home look like?</h3><p>Write naturally. Mention the kind of property, neighbourhood, budget, or small details that matter. You don't need to know every filter.</p><div className="prompt-chips"><button onClick={()=>setDiscoveryText('Find a modern 2 BHK near Virar station under ₹80 lakh.')}>2 BHK near station</button><button onClick={()=>setDiscoveryText('Show ready-to-move apartments in Virar West.')}>Ready to move</button><button onClick={()=>setDiscoveryText('Find a spacious home with a balcony and lots of natural light.')}>Bright home with balcony</button></div></div><div className="describe-card"><div className="assistant-line"><span><Sparkles size={16}/></span><div><strong>GoDeels property assistant</strong><small>Tell me what you're looking for</small></div><i>● Search builder</i></div><textarea value={discoveryText} onChange={e=>setDiscoveryText(e.target.value)} placeholder="I'm looking for a spacious 2 BHK in Virar West, preferably near the station. My budget is around ₹75 lakh..."/><div className="describe-footer"><small>Property-focused search brief</small><button className="primary-button" onClick={()=>setDiscoveryTab('Guided search')}>Build my search <ArrowUpRight size={15}/></button></div></div></div>}
              {discoveryTab==='Guided search' && <div className="guided-discovery"><div className="discovery-heading"><span className="step-kicker">YOUR PROPERTY BRIEF</span><h3>Let's shape your search.</h3><p>Change any detail. Your criteria carry through to matches and finance tools.</p></div><div className="discovery-fields"><div className="discovery-field"><label>I'm looking to</label><div className="choice-row">{['Buy','Rent','Commercial','Land'].map(v=><button className={discoveryType===v?'selected':''} onClick={()=>setDiscoveryType(v)} key={v}>{v}</button>)}</div></div><div className="discovery-field"><label>Property type</label><div className="choice-row">{['Apartment','Independent house','Villa','Plot'].map(v=><button className={discoveryKind===v?'selected':''} onClick={()=>setDiscoveryKind(v)} key={v}>{v}</button>)}</div></div><div className="discovery-field"><label>How much space?</label><div className="choice-row">{['1 BHK','2 BHK','3 BHK','4+ BHK'].map(v=><button className={discoveryBhk===v?'selected':''} onClick={()=>setDiscoveryBhk(v)} key={v}>{v}</button>)}</div></div><div className="discovery-field"><label>Where should we look?</label><input value={discoveryArea} onChange={e=>setDiscoveryArea(e.target.value)} placeholder="Area, station or landmark"/></div></div><div className="discovery-bottom"><span>Search results are currently limited to clearly labelled local demo inventory.</span><button className="primary-button" onClick={()=>setDiscoveryTab('Matches')}>Find matches <ArrowUpRight size={15}/></button></div></div>}
              {discoveryTab==='Explore styles' && <div className="style-discovery"><div className="discovery-heading"><span className="step-kicker">VISUAL INSPIRATION</span><h3>What kind of place feels right?</h3><p>Choose a direction to guide your search. These are style preferences, not property listings.</p></div><div className="style-options">{[{name:'Modern',desc:'Clean lines and open spaces',symbol:'✳'},{name:'Luxury',desc:'Premium finishes and details',symbol:'◇'},{name:'Warm & family-friendly',desc:'Comfortable, practical layouts',symbol:'⌂'},{name:'Green & peaceful',desc:'Balcony, greenery and daylight',symbol:'♧'}].map(item=><button className={discoveryStyle===item.name?'style-option selected':'style-option'} onClick={()=>setDiscoveryStyle(item.name)} key={item.name}><span>{item.symbol}</span><strong>{item.name}</strong><small>{item.desc}</small></button>)}</div></div>}
              {discoveryTab==='Location' && <div className="guided-discovery"><div className="discovery-heading"><span className="step-kicker">LOCATION INTELLIGENCE</span><h3>Where would you like to wake up?</h3><p>Use an area, station, landmark or neighbourhood. Nearby is a preference, not a forced radius.</p></div><div className="location-search"><MapPinned size={19}/><input value={discoveryArea} onChange={e=>setDiscoveryArea(e.target.value)} placeholder="e.g. Virar West, near the railway station"/></div><label className="field-label">What would you like to be close to?</label><div className="choice-row">{['Railway station','Metro','Schools','Hospitals','Shopping','Highway'].map(v=><button className={discoveryNearby===v?'selected':''} onClick={()=>setDiscoveryNearby(v)} key={v}>{v}</button>)}</div><div className="map-placeholder"><MapPinned size={24}/><strong>Location preview</strong><span>Nearby distance and map coverage will appear when verified coordinates and a map provider are connected.</span></div></div>}
              {discoveryTab==='Budget' && <div className="guided-discovery budget-discovery"><div className="discovery-heading"><span className="step-kicker">BUDGET COMFORT ZONE</span><h3>What feels comfortable?</h3><p>Choose a range or enter a custom amount. This is a search ceiling, not a loan approval.</p></div><div className="budget-options">{['Under ₹50L','₹50L–₹70L','₹70L–₹90L','₹90L–₹1.2Cr','₹1.2Cr+'].map(v=><button className={discoveryBudget===v?'selected':''} onClick={()=>setDiscoveryBudget(v)} key={v}>{v}</button>)}</div><label className="field-label">Custom budget (e.g. ₹75 lakh or ₹1.1 Cr)</label><input value={discoveryBudget} onChange={e=>setDiscoveryBudget(e.target.value)} placeholder="Enter budget"/></div>}
              {discoveryTab==='Matches' && <div className="guided-discovery"><div className="discovery-heading"><span className="step-kicker">PROPERTY MATCHES · SAMPLE INVENTORY</span><h3>{propertyMatches.length} sample {propertyMatches.length===1?'property':'properties'} match your current filters.</h3><p>Filtered locally from the CRM's demonstration inventory. These are not live listings and availability has not been verified.</p></div><div className="match-toolbar"><span>{discoveryArea || 'Any location'} · {discoveryBhk} · Up to {discoveryBudget}</span><button className="secondary-button" onClick={()=>setDiscoveryTab('Guided search')}>Edit criteria</button></div><div className="match-grid">{propertyMatches.map(property=><article className="match-card" key={property.id}><div className="match-card-top"><span className="match-label">DEMO INVENTORY</span><span className={'status-pill '+property.status.toLowerCase().replaceAll(' ','-')}>{property.status}</span></div><div className="match-art"><Home size={30}/><span>Property image not connected</span></div><div className="match-card-body"><small>{property.area} · {property.bhk}</small><h4>{property.name}</h4><strong>₹{(property.price/100000).toFixed(0)} lakh</strong><div className="match-meta"><span>{property.size.toLocaleString('en-IN')} sq.ft*</span><span>{property.possession}</span></div><button className="secondary-button" onClick={()=>{setFinancePrice(String(property.price));setDiscoveryTab('Affordability')}}>Check affordability <ArrowUpRight size={14}/></button></div></article>)}</div>{propertyMatches.length===0 && <div className="empty-state"><Search size={22}/><strong>No sample matches</strong><span>Try a broader area, budget or BHK selection.</span></div>}<div className="demo-warning"><ShieldCheck size={17}/><span><strong>Data status:</strong> demonstration records only. The API currently has no property inventory endpoint or database connection.</span></div></div>}
              {discoveryTab==='Affordability' && <div className="finance-layout"><div className="discovery-heading"><span className="step-kicker">AFFORDABILITY WORKBENCH</span><h3>Understand the cost before committing.</h3><p>Adjust the assumptions to estimate your loan instalment and cash needed upfront. This is a calculator, not a lender quote.</p></div><div className="finance-grid"><div className="finance-inputs"><label>Property price (₹)<input type="number" min="0" step="50000" value={financePrice} onChange={e=>setFinancePrice(e.target.value)}/></label><label>Down payment (₹)<input type="number" min="0" step="50000" value={financeDownPayment} onChange={e=>setFinanceDownPayment(e.target.value)}/></label><label>Annual interest rate (%)<input type="number" min="0" max="30" step="0.1" value={financeRate} onChange={e=>setFinanceRate(e.target.value)}/></label><label>Loan tenure (years)<input type="number" min="1" max="40" value={financeYears} onChange={e=>setFinanceYears(e.target.value)}/></label><label>Other purchase costs (%)<input type="number" min="0" max="30" step="0.5" value={financeOtherCosts} onChange={e=>setFinanceOtherCosts(e.target.value)}/><small>Editable estimate for stamp duty, registration and other charges combined.</small></label><label>Expected monthly rent (₹)<input type="number" min="0" step="500" value={financeMonthlyRent} onChange={e=>setFinanceMonthlyRent(e.target.value)}/></label></div><div className="finance-results"><span className="step-kicker">ILLUSTRATIVE ESTIMATE</span><small>Estimated monthly EMI</small><strong>₹{Math.round(emi).toLocaleString('en-IN')}</strong><div className="finance-result-row"><span>Loan amount</span><b>₹{Math.round(principal).toLocaleString('en-IN')}</b></div><div className="finance-result-row"><span>Estimated extra costs</span><b>₹{Math.round(estimatedExtraCosts).toLocaleString('en-IN')}</b></div><div className="finance-result-row"><span>Cash needed upfront</span><b>₹{Math.round(upfrontCash).toLocaleString('en-IN')}</b></div><div className="finance-result-row"><span>Gross rental yield</span><b>{grossYield.toFixed(2)}%</b></div><div className="finance-result-row"><span>Total EMI payments</span><b>₹{Math.round(emi*months).toLocaleString('en-IN')}</b></div><p>EMI excludes taxes, insurance, lender fees and rate changes. Purchase-cost percentage is your own assumption and varies by property and jurisdiction.</p></div></div></div>}
              {discoveryTab==='Market insights' && <div className="guided-discovery"><div className="discovery-heading"><span className="step-kicker">LOCALITY PRICE CHECK</span><h3>Compare a property's rate per square foot.</h3><p>Enter a benchmark from a source you trust. GoDeels has not connected verified locality transaction or asking-price feeds yet.</p></div><div className="market-input-grid"><label>Locality<input value={marketArea} onChange={e=>setMarketArea(e.target.value)} placeholder="e.g. Virar West"/></label><label>Benchmark rate (₹ / sq.ft)<input type="number" min="0" value={marketRate} onChange={e=>setMarketRate(e.target.value)}/></label><label>Property price (₹)<input type="number" min="0" value={financePrice} onChange={e=>setFinancePrice(e.target.value)}/></label><label>Carpet area (sq.ft)<input type="number" min="1" value={marketCarpetArea} onChange={e=>setMarketCarpetArea(e.target.value)}/></label></div><div className="market-result"><span>Calculated property rate</span><strong>₹{Number(marketCarpetArea)>0 ? Math.round(price/Number(marketCarpetArea)).toLocaleString('en-IN') : '0'} / sq.ft</strong><span>{pricePerSqft && price>0 && Number(marketCarpetArea)>0 ? 'Compared with the benchmark you entered for '+marketArea+'.' : 'Enter a price, carpet area and benchmark to calculate.'}</span><div className="finance-result-row"><span>Your entered benchmark</span><b>₹{pricePerSqft.toLocaleString('en-IN')} / sq.ft</b></div><div className="finance-result-row"><span>Difference vs benchmark</span><b>{pricePerSqft && price>0 && Number(marketCarpetArea)>0 ? (((price/Number(marketCarpetArea))/pricePerSqft-1)*100).toFixed(1)+'%' : '—'}</b></div></div><div className="demo-warning"><TrendingUp size={17}/><span><strong>Benchmark source required.</strong> This page does not fetch market rates, registrations, rental trends or locality scores. Treat the entered benchmark as your own reference, not GoDeels market data.</span></div></div>}
            </div><div className="discovery-footnote"><Sparkles size={14}/> Match results use demo records. Finance outputs are estimates; locality benchmarks must be supplied and verified by your team.</div>
          </section>}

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

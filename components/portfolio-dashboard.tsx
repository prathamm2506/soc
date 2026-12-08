'use client'

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import WorkspaceScreens from '@/components/workspace-screens'
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpenCheck,
  Building2,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  FileBarChart2,
  FileText,
  Landmark,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  UsersRound,
  Wallet,
  X,
} from 'lucide-react'

type Society = {
  name: string
  location: string
  units: string
  collection: string
  outstanding: string
  status: string
  manager: string
}

const societies: Society[] = [
  { name: 'Greenwood Heights CHS', location: 'Andheri West, Mumbai', units: '128', collection: '96.2%', outstanding: '₹48,600', status: 'In progress', manager: 'Neha Shah' },
  { name: 'Palm Residency CHS', location: 'Powai, Mumbai', units: '96', collection: '91.8%', outstanding: '₹72,400', status: 'Pending review', manager: 'Rohan Desai' },
  { name: 'Silver Oak Apartments', location: 'Thane West, Thane', units: '84', collection: '98.4%', outstanding: '₹12,800', status: 'Completed', manager: 'Priya Nair' },
  { name: 'Lakeview Cooperative', location: 'Vashi, Navi Mumbai', units: '156', collection: '84.6%', outstanding: '₹1,24,900', status: 'Overdue', manager: 'Neha Shah' },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Societies', icon: Building2 },
  { label: 'Members & units', icon: UsersRound },
  { label: 'Maintenance', icon: Wallet },
  { label: 'Income & expenses', icon: ArrowUpRight },
  { label: 'Banking', icon: Landmark },
  { label: 'Audit workspace', icon: BookOpenCheck },
  { label: 'Reports', icon: FileBarChart2 },
  { label: 'Documents', icon: FileText },
  { label: 'Team & access', icon: ShieldCheck },
]

const collections = [
  { month: 'Jul', billed: 68, collected: 58, label: '31.51' },
  { month: 'Aug', billed: 73, collected: 64, label: '28.19' },
  { month: 'Sep', billed: 78, collected: 69, label: '30.13' },
  { month: 'Oct', billed: 83, collected: 76, label: '35.38' },
  { month: 'Nov', billed: 88, collected: 81, label: '36.49' },
  { month: 'Dec', billed: 94, collected: 88, label: '38.42' },
]

function Sidebar({ active, onNavigate, open, onClose }: { active: string; onNavigate: (label: string) => void; open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button aria-label="Close navigation" className="sidebar-scrim" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark">s</div>
          <div><div className="brand-name">societybooks</div><div className="brand-firm">MEHTA &amp; ASSOCIATES</div></div>
          <button className="mobile-close icon-button" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="workspace-label">Auditor workspace</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${active === label ? 'nav-link-active' : ''}`} onClick={() => { onNavigate(label); onClose() }}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Audit workspace' && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-note"><ShieldCheck size={18} /><div><strong>Your books, protected.</strong><span>All changes are audit-logged.</span></div></div>
          <button className="help-link"><CircleHelp size={17} /> Help &amp; resources <ArrowUpRight size={14} /></button>
          <button className="society-switcher"><span className="switcher-icon"><Building2 size={16} /></span><span><strong>All societies</strong><small>Portfolio workspace</small></span><ChevronDown size={15} /></button>
        </div>
      </aside>
    </>
  )
}

function Topbar({ query, onQuery, onMenu }: { query: string; onQuery: (value: string) => void; onMenu: () => void }) {
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={onMenu}><Menu size={20} /></button>
      <label className="global-search"><Search size={17} /><input aria-label="Search societies, members, vouchers" placeholder="Search societies, members, vouchers..." value={query} onChange={(event) => onQuery(event.target.value)} /><kbd>⌘ K</kbd></label>
      <div className="topbar-actions">
        <button className="fy-switch">FY 2026–27 <ChevronDown size={14} /></button>
        <button className="icon-button notification" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="user-menu"><div className="avatar">AM</div><div className="user-copy"><strong>Aarav Mehta</strong><span>Firm administrator</span></div><ChevronDown size={14} /></div>
      </div>
    </header>
  )
}

function MetricCard({ label, value, note, accent, icon: Icon }: { label: string; value: string; note: ReactNode; accent?: string; icon: typeof Building2 }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${accent ?? ''}`}><Icon size={17} /></span></div><strong className="metric-value">{value}</strong><div className="metric-note">{note}</div></article>
}

function CollectionsChart() {
  return (
    <article className="panel chart-panel">
      <div className="panel-heading"><div><h2>Maintenance collections</h2><p>Billed vs collected · last 6 months</p></div><button className="text-link">View report <ArrowUpRight size={14} /></button></div>
      <div className="chart-legend"><span><i className="legend-billed" />Billed</span><span><i className="legend-collected" />Collected</span><small>Amounts in ₹ lakh • labels show collections</small></div>
      <div className="chart-area" aria-label="Monthly collections chart">
        <div className="y-axis"><span>40</span><span>30</span><span>20</span><span>10</span><span>0</span></div>
        <div className="chart-grid">
          {[0, 1, 2, 3].map((line) => <div key={line} className="grid-line" />)}
          <div className="bar-groups">{collections.map((item) => <div className="bar-group" key={item.month}>
            <span className="bar-label">{item.label}</span><div className="bar-pair"><div className="bar bar-billed" style={{ height: `${item.billed}%` }} /><div className="bar bar-collected" style={{ height: `${item.collected}%` }} /></div><span className="month-label">{item.month}</span>
          </div>)}</div>
        </div>
      </div>
    </article>
  )
}

function AttentionPanel() {
  const items = [
    { count: '03', title: 'audits due this week', detail: 'Prioritize review and sign-off', icon: ClipboardCheck, tone: 'tone-amber' },
    { count: '12', title: 'bank entries unmatched', detail: 'Across 4 societies', icon: Landmark, tone: 'tone-blue' },
    { count: '05', title: 'approvals pending', detail: 'Expenses totaling ₹84,650', icon: FileText, tone: 'tone-green' },
  ]
  return <article className="panel attention-panel"><div className="panel-heading"><div><h2>Needs attention</h2><p>Items that may need your review</p></div><button className="more-button" aria-label="More attention options">···</button></div><div className="attention-list">{items.map(({ count, title, detail, icon: Icon, tone }) => <button className="attention-item" key={title}><span className={`attention-icon ${tone}`}><Icon size={17} /></span><span className="attention-copy"><strong><b>{count}</b> {title}</strong><small>{detail}</small></span><ArrowRight size={15} /></button>)}</div><button className="panel-footer-link">View all items <ArrowRight size={14} /></button></article>
}

function PerformanceTable({ query }: { query: string }) {
  const filtered = useMemo(() => societies.filter((society) => `${society.name} ${society.location} ${society.manager}`.toLowerCase().includes(query.toLowerCase())), [query])
  return <article className="panel performance-panel">
    <div className="panel-heading"><div><h2>Society performance</h2><p>Financial health across your active engagements</p></div><button className="filter-button">All societies <ChevronDown size={14} /></button></div>
    <div className="table-scroll"><table><thead><tr><th>Society</th><th>Units</th><th>Collection</th><th>Outstanding</th><th>Audit status</th><th>Manager</th></tr></thead><tbody>{filtered.map((society) => <tr key={society.name}><td><strong>{society.name}</strong><span>{society.location}</span></td><td>{society.units}</td><td><span className="collection-cell"><i><b style={{ width: society.collection }} /></i>{society.collection}</span></td><td className="amount-cell">{society.outstanding}</td><td><span className={`status-pill status-${society.status.toLowerCase().replace(' ', '-')}`}><i />{society.status}</span></td><td><span className="manager-cell"><span className="manager-avatar">{society.manager.split(' ').map((part) => part[0]).join('')}</span>{society.manager}</span></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-search">No societies match “{query}”.</div>}</div>
    <div className="table-footer"><span>Showing 1–{filtered.length} of 24 societies</span><button>View all 24 societies <ArrowRight size={14} /></button></div>
  </article>
}

export default function PortfolioDashboard() {
  const [active, setActive] = useState('Overview')
  const [query, setQuery] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [exported, setExported] = useState(false)
  const [notice, setNotice] = useState('')
  const isOverview = active === 'Overview'
  useEffect(() => { window.scrollTo(0, 0) }, [active])
  const breadcrumb = active === 'Society overview' || active === 'Members & units' || active === 'Maintenance' || active === 'Income & expenses' || active === 'Banking' || active === 'Audit workspace' || active === 'Reports' || active === 'Documents' ? 'SOCIETIES  /  GREENWOOD HEIGHTS' : active.toUpperCase()
  const description = isOverview ? 'Good morning, Aarav. Here’s where your societies stand.' : active === 'Societies' ? 'Manage engagements, society records, and financial health from one place.' : active === 'Create society' ? 'Add a society to your portfolio. You can import members and balances in the next steps.' : active === 'Society overview' ? 'Greenwood Heights CHS · Andheri West, Mumbai' : active === 'Members & units' ? 'Maintain a complete record of ownership, occupancy, dues, and member communication.' : active === 'Maintenance' ? 'Generate monthly demands, collect payments, and follow up on outstanding balances.' : active === 'Income & expenses' ? 'Track every transaction with linked evidence, balanced entries, and maker-checker approvals.' : active === 'Banking' ? 'Match bank activity with your books and resolve differences before closing the month.' : active === 'Audit workspace' ? 'Plan your engagement, document evidence, resolve queries, and prepare for partner sign-off.' : active === 'Reports' ? 'Reliable statements, member reports, and audit-ready schedules from the same set of books.' : active === 'Documents' ? 'Keep statutory records, audit evidence, and filing deadlines organized and traceable.' : 'Give each team member the right access, with clear responsibilities and separation of duties.'
  return (
    <div className="app-shell">
      <Sidebar active={active === 'Society overview' || active === 'Create society' ? 'Societies' : active} onNavigate={(label) => { setActive(label); setNotice('') }} open={mobileNav} onClose={() => setMobileNav(false)} />
      <div className="main-column"><Topbar query={query} onQuery={setQuery} onMenu={() => setMobileNav(true)} /><main className="dashboard-content">
        <div className="breadcrumb"><span>WORKSPACE</span><i>/</i><strong>{breadcrumb}</strong></div>
        <div className="page-heading"><div><h1>{isOverview ? 'Portfolio overview' : active}</h1><p>{description}</p></div><div className="heading-actions"><span className="sync-status"><i /> As of 08 Dec 2026</span>{(isOverview || active === 'Societies') && <><button className="button-secondary" onClick={() => { setExported(true); window.setTimeout(() => setExported(false), 2500) }}><ArrowDownToLine size={16} />{exported ? 'Summary ready' : isOverview ? 'Export summary' : 'Import societies'}</button><button className="button-primary" onClick={() => { setActive('Create society'); setNotice('') }}><Plus size={17} />Create society</button></>}</div></div>
        {notice && <div className="notice-bar" role="status">{notice}<button aria-label="Dismiss message" onClick={() => setNotice('')}><X size={15} /></button></div>}
        {isOverview ? <><section className="metrics-grid" aria-label="Portfolio summary"><MetricCard label="Societies managed" value="24" note={<><span className="positive">↑ 3</span> added this quarter</>} icon={Building2} /><MetricCard label="Maintenance collected" value="₹38.42L" note={<><span className="positive">92.4%</span> collection rate</>} accent="metric-icon-green" icon={Wallet} /><MetricCard label="Outstanding dues" value="₹3.16L" note={<><span className="overdue">₹1.08L</span> overdue &gt; 30 days</>} accent="metric-icon-amber" icon={ArrowUpRight} /><MetricCard label="Audits in progress" value="08" note={<><span className="positive">3 ready</span> for partner review</>} icon={ClipboardCheck} /></section><section className="overview-grid"><CollectionsChart /><AttentionPanel /></section><PerformanceTable query={query} /><footer className="page-footer"><span>All amounts in INR • FY 01 Apr 2026 – 31 Mar 2027</span><span>Last synced today, 09:42 AM</span></footer></> : <WorkspaceScreens view={active} onAction={setNotice} onNavigate={(screen) => { setActive(screen); setNotice('') }} />}
      </main></div>
    </div>
  )
}

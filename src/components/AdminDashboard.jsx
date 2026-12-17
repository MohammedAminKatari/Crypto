import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { departments, events, imageUrl, news, programmes } from '../data/schoolData.js'

const adminNav = [
  ['/admin/dashboard', '▦', 'Dashboard'],
  ['/admin/programmes', '▤', 'Programmes'],
  ['/admin/departments', '⌘', 'Departments'],
  ['/admin/admissions', '▣', 'Admissions'],
  ['/admin/news', '▤', 'News'],
  ['/admin/announcements', '◉', 'Announcements'],
  ['/admin/events', '◷', 'Events'],
  ['/admin/gallery', '▧', 'Gallery'],
  ['/admin/enquiries', '✉', 'Enquiries'],
]

const applications = [
  { ref: 'TATU-2026-104281', name: 'Amina Njoroge', email: 'amina.njoroge@example.com', phone: '+254 712 345 678', education: 'Secondary school', programme: 'BSc. Information Technology', date: 'May 02, 2026', status: 'Under review' },
  { ref: 'TATU-2026-104276', name: 'David Otieno', email: 'david.otieno@example.com', phone: '+254 723 456 789', education: 'Diploma', programme: 'BEng. Electrical Engineering', date: 'May 01, 2026', status: 'Received' },
  { ref: 'TATU-2026-104250', name: 'Grace Wanjiku', email: 'grace.wanjiku@example.com', phone: '+254 734 567 890', education: 'Secondary school', programme: 'BSc. Business Administration', date: 'Apr 29, 2026', status: 'Shortlisted' },
]

const enquiries = [
  { name: 'Peter Kamau', email: 'peter.kamau@example.com', subject: 'Admission requirements', date: 'May 03, 2026', status: 'New' },
  { name: 'Lilian Achieng', email: 'lilian.a@example.com', subject: 'Campus tour request', date: 'May 02, 2026', status: 'Replied' },
  { name: 'Brian Mwangi', email: 'brian.m@example.com', subject: 'Programme information', date: 'Apr 30, 2026', status: 'New' },
]

function AdminBrand() {
  return <Link className="admin-brand" to="/admin/dashboard"><span className="brand-crest"><span>T</span></span><span><strong>TATU</strong><small>ADMIN PORTAL</small></span></Link>
}

function AdminLogin() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  function login(event) {
    event.preventDefault()
    setMessage('Demo sign-in successful. Opening the dashboard…')
    window.setTimeout(() => navigate('/admin/dashboard'), 500)
  }
  return <div className="admin-login-page"><div className="admin-login-card"><AdminBrand /><span className="eyebrow">WEBSITE ADMINISTRATION</span><h1>Welcome back</h1><p>Sign in to manage your university website.</p><form onSubmit={login}><label>Email address<input type="email" required defaultValue="admin@tatu.ac.ke" /></label><label>Password<input type="password" required defaultValue="tatu-demo" /></label><button className="admin-primary-button" type="submit">Sign in to dashboard <span>→</span></button>{message && <small className="form-success">{message}</small>}</form><Link className="back-to-site" to="/">← Back to public website</Link><small className="demo-note">Frontend demo only — no authentication service is connected.</small></div></div>
}

function AdminSidebar({ active }) {
  const [open, setOpen] = useState(false)
  return <>
    {open && <button className="admin-backdrop" onClick={() => setOpen(false)} aria-label="Close admin menu" />}
    <aside className={`admin-sidebar${open ? ' admin-sidebar--open' : ''}`}><AdminBrand /><span className="admin-nav-label">WEBSITE</span><nav>{adminNav.map(([path, icon, label]) => <Link className={active === path ? 'active' : ''} key={path} to={path} onClick={() => setOpen(false)}><span>{icon}</span>{label}{label === 'Admissions' && <i>3</i>}</Link>)}</nav><div className="admin-sidebar-bottom"><Link to="/">↗ &nbsp; View public website</Link><Link to="/admin/login">⇥ &nbsp; Sign out</Link><div className="admin-profile"><span>AD</span><div><strong>Admin User</strong><small>Website administrator</small></div></div></div></aside>
    <button className="admin-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle admin menu">☰</button>
  </>
}

function AdminTopbar({ title }) {
  return <header className="admin-topbar"><div className="admin-breadcrumb">TATU Website <span>/</span> <strong>{title}</strong></div><div className="admin-top-actions"><button aria-label="Notifications">♧ <i>2</i></button><span className="admin-avatar">AD</span><div><strong>Admin User</strong><small>Administrator</small></div></div></header>
}

function AdminHeading({ title, description, button, onClick }) {
  return <div className="admin-page-heading"><div><span className="eyebrow">WEBSITE MANAGEMENT</span><h1>{title}</h1><p>{description}</p></div>{button && <button className="admin-primary-button" onClick={onClick}>＋ {button}</button>}</div>
}

function Overview() {
  return <>
    <AdminHeading title="Dashboard" description="Welcome back. Here's what's happening across your website." />
    <div className="admin-stat-grid">{[['↗', 'Total applications', '248', '+12% this month', 'blue'], ['▤', 'Published programmes', '24', 'Across 6 departments', 'purple'], ['✉', 'New enquiries', '18', '5 need a response', 'gold'], ['◉', 'Website visits', '12.8k', '+8.4% this month', 'green']].map(([icon, label, value, note, color]) => <article className={`admin-stat-card stat-${color}`} key={label}><span>{icon}</span><small>{label}</small><strong>{value}</strong><em>{note}</em></article>)}</div>
    <div className="admin-content-grid"><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Recent applications</h2><p>Latest submissions from prospective students</p></div><Link to="/admin/admissions">View all →</Link></div><ApplicationTable rows={applications.slice(0, 3)} /></section><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Quick overview</h2><p>Website activity at a glance</p></div></div><div className="admin-activity-list"><article><span className="activity-bullet bullet-gold">✦</span><div><strong>New application received</strong><p>Amina Njoroge applied for Information Technology</p><small>12 minutes ago</small></div></article><article><span className="activity-bullet bullet-blue">▤</span><div><strong>News article published</strong><p>Academic Calendar 2026 is now live</p><small>Yesterday at 10:24 AM</small></div></article><article><span className="activity-bullet bullet-green">✉</span><div><strong>New enquiry received</strong><p>Admission requirements — Peter Kamau</p><small>Yesterday at 9:10 AM</small></div></article></div></section></div>
    <section className="admin-panel admin-shortcuts"><div className="admin-panel-heading"><div><h2>Manage your website</h2><p>Jump to a frequently used section</p></div></div><div>{adminNav.slice(1).map(([path, icon, label]) => <Link to={path} key={path}><span>{icon}</span>{label}<b>→</b></Link>)}</div></section>
  </>
}

function StatusPill({ children }) {
  return <span className={`status-pill status-${String(children).toLowerCase().replace(/\s+/g, '-')}`}>{children}</span>
}

function ApplicationTable({ rows }) {
  return <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>APPLICANT</th><th>PROGRAMME</th><th>DATE</th><th>STATUS</th><th /></tr></thead><tbody>{rows.map((row) => <tr key={row.ref}><td><strong>{row.name}</strong><small>{row.ref}</small></td><td>{row.programme}</td><td>{row.date}</td><td><StatusPill>{row.status}</StatusPill></td><td><Link className="table-action" to={`/admin/admissions/${row.ref}`}>View</Link></td></tr>)}</tbody></table></div>
}

function AdmissionsPage({ detail = false }) {
  const { pathname } = useLocation()
  const reference = pathname.split('/').pop()
  const application = applications.find((item) => item.ref === reference) || applications[0]
  if (detail) return <><AdminHeading title="Application details" description={`Review submitted information for ${application.ref}.`} /><section className="admin-panel application-detail"><div className="detail-top"><div><span className="eyebrow">APPLICATION REFERENCE</span><h2>{application.ref}</h2></div><StatusPill>{application.status}</StatusPill></div><div className="detail-grid">{[['Applicant name', application.name], ['Email address', application.email], ['Phone number', application.phone], ['Programme', application.programme], ['Education level', application.education], ['Date submitted', application.date]].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><div className="detail-actions"><button className="admin-secondary-button">Request more information</button><button className="admin-primary-button">Update application status</button></div></section></>
  return <><AdminHeading title="Admissions" description="Review and manage applications from prospective students." /><div className="admin-filter-bar"><input placeholder="⌕  Search applications..." /><select defaultValue="all"><option value="all">All statuses</option><option>Received</option><option>Under review</option><option>Shortlisted</option></select><button className="admin-secondary-button">↧ Export</button></div><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Applications <span className="count-badge">248</span></h2><p>Showing the latest applications for the 2026 intake</p></div></div><ApplicationTable rows={applications} /></section></>
}

function EnquiriesPage() {
  return <><AdminHeading title="Enquiries" description="Messages received through the public website contact form." /><div className="admin-filter-bar"><input placeholder="⌕  Search enquiries..." /><select defaultValue="all"><option value="all">All messages</option><option>New</option><option>Replied</option></select></div><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Contact submissions <span className="count-badge">18</span></h2><p>Keep track of questions from students and visitors</p></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>FROM</th><th>SUBJECT</th><th>RECEIVED</th><th>STATUS</th><th /></tr></thead><tbody>{enquiries.map((item) => <tr key={item.email}><td><strong>{item.name}</strong><small>{item.email}</small></td><td>{item.subject}</td><td>{item.date}</td><td><StatusPill>{item.status}</StatusPill></td><td><button className="table-action">View</button></td></tr>)}</tbody></table></div></section></>
}

function ContentManager({ type, title, description, initialItems, columns }) {
  const [items, setItems] = useState(initialItems)
  const [adding, setAdding] = useState(false)
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const filtered = items.filter((item) => Object.values(item).join(' ').toLowerCase().includes(query.toLowerCase()))
  function addItem(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const next = Object.fromEntries(columns.map((column, index) => [column.key, String(formData.get(column.key) || '').trim() || (index === 0 ? 'New item' : '—')]))
    setItems([{ ...next, id: Date.now() }, ...items])
    setAdding(false)
    setNotice(`${title.replace('Manage ', '')} saved in this demo.`)
  }
  return <>
    <AdminHeading title={title} description={description} button={`Add ${type}`} onClick={() => { setAdding(!adding); setNotice('') }} />
    {notice && <p className="admin-notice">✓ {notice}</p>}
    {adding && <form className="admin-add-form" onSubmit={addItem}><h2>Add {type}</h2><div>{columns.slice(0, 3).map((column) => <label key={column.key}>{column.label}<input name={column.key} required placeholder={column.label} /></label>)}</div><button className="admin-primary-button" type="submit">Save {type}</button><button className="admin-secondary-button" type="button" onClick={() => setAdding(false)}>Cancel</button></form>}
    <div className="admin-filter-bar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`⌕  Search ${type.toLowerCase()}...`} /><select defaultValue="all"><option value="all">All statuses</option><option>Published</option><option>Draft</option></select><span>{items.length} {type.toLowerCase()}</span></div>
    <section className="admin-panel"><div className="admin-table-wrap"><table className="admin-table"><thead><tr>{columns.map((column) => <th key={column.key}>{column.label.toUpperCase()}</th>)}<th>STATUS</th><th /></tr></thead><tbody>{filtered.map((item) => <tr key={item.id || item.name || item.title}><td><strong>{item[columns[0].key]}</strong></td>{columns.slice(1).map((column) => <td key={column.key}>{item[column.key]}</td>)}<td><StatusPill>{item.status || 'Published'}</StatusPill></td><td><button className="table-action" onClick={() => { setItems(items.filter((entry) => entry !== item)); setNotice('Item removed from this demo.') }}>Delete</button></td></tr>)}</tbody></table></div></section>
  </>
}

function GalleryManager() {
  const [photos, setPhotos] = useState([
    ['Campus grounds', 'photo-1562774053-701939374585'],
    ['Graduation day', 'photo-1523050854058-8df90110c9f1'],
    ['Students together', 'photo-1523240795612-9a054b0db644'],
    ['University library', 'photo-1568667256549-094345857637'],
    ['Innovation Week', 'photo-1531482615713-2afd69097998'],
    ['Campus community', 'photo-1523580494863-6f3031224c94'],
  ])
  return <><AdminHeading title="Gallery" description="Manage photos displayed in the public campus gallery." button="Add photos" onClick={() => document.getElementById('gallery-upload')?.click()} /><input id="gallery-upload" className="visually-hidden" type="file" accept="image/*" multiple onChange={(event) => { const added = Array.from(event.target.files || []).map((file) => [file.name, URL.createObjectURL(file)]); setPhotos([...added, ...photos]) }} /><p className="admin-gallery-note">Photos are previewed locally in your browser and are not uploaded to a server.</p><div className="admin-gallery-grid">{photos.map(([label, source], index) => <article key={`${label}-${index}`}><img src={source.startsWith('blob:') ? source : imageUrl(source, 600)} alt={label} /><div><strong>{label}</strong><button className="table-action" onClick={() => setPhotos(photos.filter((_, photoIndex) => photoIndex !== index))}>Delete</button></div></article>)}</div></>
}

function AdminDashboard() {
  const { pathname } = useLocation()
  let title = adminNav.find(([path]) => path === pathname)?.[2] || (pathname.startsWith('/admin/admissions/') ? 'Application details' : 'Dashboard')
  if (pathname === '/admin/login') return <AdminLogin />
  let content
  if (pathname === '/admin/dashboard') content = <Overview />
  else if (pathname === '/admin/admissions') content = <AdmissionsPage />
  else if (pathname.startsWith('/admin/admissions/')) content = <AdmissionsPage detail />
  else if (pathname === '/admin/enquiries') content = <EnquiriesPage />
  else if (pathname === '/admin/programmes') content = <ContentManager type="programme" title="Manage Programmes" description="Create and update the programmes visitors can explore." initialItems={programmes.map((program, id) => ({ ...program, id, status: 'Published' }))} columns={[{ key: 'name', label: 'Programme' }, { key: 'department', label: 'Department' }, { key: 'duration', label: 'Duration' }]} />
  else if (pathname === '/admin/departments') content = <ContentManager type="department" title="Manage Departments" description="Organise academic departments and their programme offerings." initialItems={departments.map((dept, id) => ({ name: dept.name, programmes: `${id + 3} programmes`, head: ['Dr. M. Okello', 'Prof. A. Kamau', 'Dr. S. Wanjiku'][id % 3], status: 'Published' }))} columns={[{ key: 'name', label: 'Department' }, { key: 'programmes', label: 'Programmes' }, { key: 'head', label: 'Department head' }]} />
  else if (pathname === '/admin/news') content = <ContentManager type="article" title="Manage News" description="Publish stories and updates from across the university." initialItems={news.map((item, id) => ({ title: item.title, date: item.date, author: ['Communications Office', 'Registrar', 'Research Office'][id], status: 'Published' }))} columns={[{ key: 'title', label: 'Article title' }, { key: 'date', label: 'Date' }, { key: 'author', label: 'Author' }]} />
  else if (pathname === '/admin/announcements') content = <ContentManager type="announcement" title="Manage Announcements" description="Create and update important notices for students and visitors." initialItems={[{ title: '2026 September intake applications are open', audience: 'Prospective students', date: 'May 02, 2026', status: 'Published' }, { title: 'Library hours during examination period', audience: 'All students', date: 'Apr 28, 2026', status: 'Published' }]} columns={[{ key: 'title', label: 'Announcement' }, { key: 'audience', label: 'Audience' }, { key: 'date', label: 'Date' }]} />
  else if (pathname === '/admin/events') content = <ContentManager type="event" title="Manage Events" description="Keep the campus calendar current with upcoming events." initialItems={events.map((event) => ({ name: event.name, date: `${event.month} ${event.day}, 2026`, venue: 'TATU Campus', status: 'Published' }))} columns={[{ key: 'name', label: 'Event' }, { key: 'date', label: 'Date' }, { key: 'venue', label: 'Venue' }]} />
  else if (pathname === '/admin/gallery') content = <GalleryManager />
  else content = <Overview />
  return <div className="admin-shell"><AdminSidebar active={pathname.startsWith('/admin/admissions/') ? '/admin/admissions' : pathname} /><div className="admin-main"><AdminTopbar title={title} /><main className="admin-page-content">{content}</main><footer className="admin-footer">TATU Website Administration <span>Frontend demonstration · 2026</span></footer></div></div>
}

export default AdminDashboard

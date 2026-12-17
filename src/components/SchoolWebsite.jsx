import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { departments, events, imageUrl, news, photos, programmes } from '../data/schoolData.js'

const links = [
  ['/about', 'About'],
  ['/departments', 'Departments'],
  ['/programmes', 'Programmes'],
  ['/admissions', 'Admissions'],
  ['/news', 'News'],
  ['/events', 'Events'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
]

function Brand({ inverse = false }) {
  return (
    <Link className={`school-brand${inverse ? ' school-brand--inverse' : ''}`} to="/" aria-label="TATU University home">
      <span className="brand-crest"><span>T</span></span>
      <span className="brand-name"><strong>TATU</strong><small>TECHNICAL AND APPLIED<br />UNIVERSITY</small></span>
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <div><a href="tel:+254700123456">☎ <span>+254 700 123 456</span></a><a href="mailto:info@tatu.ac.ke">✉ <span>info@tatu.ac.ke</span></a><span>◆ <span>TATU Campus, Kenya</span></span></div>
          <div className="social-links" aria-label="Social channels"><a href="#social" aria-label="Facebook">f</a><a href="#social" aria-label="X">𝕏</a><a href="#social" aria-label="Instagram">◎</a><a href="#social" aria-label="YouTube">▶</a></div>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '×' : '☰'}</button>
          <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
            <NavLink end to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
            {links.map(([href, label]) => <NavLink key={href} to={href} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
          </nav>
          <Link className="button button--gold header-apply" to="/apply">Apply Now <span>→</span></Link>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <Brand inverse />
        <div className="footer-quick"><strong>Quick Links</strong><div><Link to="/about">About</Link><Link to="/programmes">Programmes</Link><Link to="/admissions">Admissions</Link><Link to="/news">News</Link><Link to="/events">Events</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></div><div className="footer-extra"><Link to="/announcements">Announcements</Link><Link to="/track">Track application</Link><Link to="/admin/login">Admin</Link></div></div>
        <div className="footer-social"><strong>Follow Us</strong><div className="social-links"><a href="#social">f</a><a href="#social">𝕏</a><a href="#social">◎</a><a href="#social">▶</a></div><small>© 2026 TATU. All rights reserved.</small></div>
      </div>
      <div className="footer-motto">Knowledge <i>•</i> Innovation <i>•</i> Service</div>
    </footer>
  )
}

function SectionTitle({ eyebrow, title, action, to }) {
  return <div className="section-title"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action && <Link className="text-link" to={to}>{action} <span>→</span></Link>}</div>
}

function HomePage() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <section className="hero-section">
        <div className="hero-photo" />
        <div className="site-container hero-content">
          <span className="hero-kicker">WELCOME TO TATU</span>
          <h1>Building Knowledge.<br /><em>Shaping the Future.</em></h1>
          <p>A premier institution committed to academic excellence,<br className="desktop-break" /> innovation and service to society.</p>
          <div className="hero-actions"><Link className="button button--gold" to="/admissions">Apply for Admission <span>→</span></Link><Link className="button button--outline" to="/programmes">Explore Our Programmes</Link></div>
          <div className="hero-dots"><i /><i /><i /></div>
        </div>
        <a className="hero-arrow hero-arrow--left" href="#about" aria-label="Previous slide">‹</a><a className="hero-arrow hero-arrow--right" href="#departments" aria-label="Next slide">›</a>
      </section>

      <section className="about-strip site-container" id="about">
        <img className="about-students" src={imageUrl('photo-1523240795612-9a054b0db644', 700)} alt="Students enjoying university life" />
        <div className="about-intro"><span className="eyebrow">ABOUT TATU</span><h2>Excellence in Education<br />and Innovation</h2><p>TATU is dedicated to providing quality education, fostering innovation and empowering communities through knowledge and skills.</p><Link className="button button--navy button--small" to="/about">Learn More <span>→</span></Link></div>
        <article className="vision-card"><span className="feature-icon">◉</span><h3>Our Vision</h3><p>To be a world-class university driving innovation and sustainable development.</p></article>
        <article className="vision-card"><span className="feature-icon">◎</span><h3>Our Mission</h3><p>To provide transformative education, conduct impactful research and serve society.</p></article>
      </section>

      <section className="departments-section" id="departments">
        <div className="site-container"><SectionTitle eyebrow="OUR DEPARTMENTS" title="Explore Our Academic Programmes" action="View All Programmes" to="/programmes" />
          <div className="department-grid">{departments.map((dept) => <Link className="department-tile" to="/departments" key={dept.name}><span>{dept.icon}</span><strong>{dept.name}</strong></Link>)}</div>
        </div>
      </section>

      <section className="admission-banner site-container">
        <span className="admission-cap">♜</span><div><h2>Admissions</h2><p>Join a community of achievers. Apply today and be part of TATU.</p></div><Link className="button button--gold" to="/apply">Start Application <span>→</span></Link><span className="banner-divider" /><Link className="banner-track" to="/track">Track Your Application <span>→</span></Link>
      </section>

      <section className="updates-section site-container">
        <div className="news-column"><SectionTitle eyebrow="LATEST NEWS" title="Stay informed with our latest updates" action="View All News" to="/news" /><div className="news-grid">{news.map((item) => <article className="news-card" key={item.title}><img src={imageUrl(item.image, 600)} alt="" /><span className="date-label">{item.date}</span><div className="news-card-copy"><h3>{item.title}</h3><p>{item.text}</p><Link to="/news">Read More <span>→</span></Link></div></article>)}</div></div>
        <div className="events-column"><SectionTitle eyebrow="UPCOMING EVENTS" title="Be Part of Our Events" action="View All Events" to="/events" /><div className="event-list">{events.slice(0, 2).map((event) => <article className="event-card" key={event.name}><span className="event-date"><small>{event.month}</small><strong>{event.day}</strong></span><div className="event-info"><h3>{event.name}</h3><p>{event.detail}</p></div><img src={imageUrl(event.image, 300)} alt="" /></article>)}</div></div>
      </section>

      <section className="showcase-section site-container">
        <div className="gallery-column"><SectionTitle eyebrow="OUR GALLERY" title="Capturing Moments, Creating Memories" action="View Gallery" to="/gallery" /><div className="gallery-preview">{photos.map((photo) => <Link to="/gallery" key={photo.label}><img src={imageUrl(photo.image, 450)} alt={photo.label} /></Link>)}</div></div>
        <div className="facilities-column"><SectionTitle eyebrow="OUR FACILITIES" title="World-Class Facilities for a Better Learning Experience" /><div className="facility-grid">{[['▣', 'Modern Library'], ['⚗', 'Fully Equipped Labs'], ['▥', 'Hostels'], ['◎', 'Sports Complex'], ['▤', 'Computer Labs']].map(([icon, text]) => <article className="facility-tile" key={text}><span>{icon}</span><small>{text}</small></article>)}</div></div>
      </section>

      <section className="testimonial-section"><div className="site-container testimonial-inner"><span className="quote-mark">“</span><div className="testimonial-heading"><span className="eyebrow">WHAT OUR STUDENTS SAY</span><h2>Real Stories. Lasting Impact.</h2><div className="quote-dots"><i /><i /><i /></div></div><img src={imageUrl('photo-1531123897727-8f129e1688ce', 300)} alt="TATU graduate Mary Wanjiru" /><blockquote><p>“TATU has given me the knowledge, skills and confidence to pursue my dreams. The learning environment is exceptional!”</p><cite>— Mary Wanjiru<br /><span>BSc. Information Technology</span></cite></blockquote><div className="testimonial-controls"><button aria-label="Previous testimonial">‹</button><button aria-label="Next testimonial">›</button></div></div></section>

      <section className="contact-preview site-container"><div className="contact-details"><h2>Get in Touch</h2><p>We'd love to hear from you. Send us a message.</p><a href="tel:+254700123456">☎ &nbsp; +254 700 123 456</a><a href="mailto:info@tatu.ac.ke">✉ &nbsp; info@tatu.ac.ke</a><span>♦ &nbsp; TATU Campus, Kenya</span></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}>{sent && <p className="form-success">Thank you. Your message is ready for our team.</p>}<div><label>Your Name *<input required placeholder="Your name" /></label><label>Your Email *<input required type="email" placeholder="Your email" /></label></div><label>Your Message *<textarea required placeholder="How can we help?" rows="2" /></label><button className="button button--gold" type="submit">{sent ? 'Message Sent' : 'Send Message'} <span>→</span></button></form><div className="map-card"><div className="map-road map-road--one" /><div className="map-road map-road--two" /><div className="map-pin">● <strong>TATU University</strong></div><a href="https://maps.google.com/?q=TATU+University+Kenya" target="_blank" rel="noreferrer">View on Google Maps →</a></div></section>
    </>
  )
}

function PageIntro({ eyebrow, title, description }) {
  return <section className="page-intro"><div className="site-container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{title}</div></div></section>
}

function AboutPage() {
  return <><PageIntro eyebrow="WHO WE ARE" title="About TATU" description="A university built on knowledge, innovation and service." /><section className="content-section site-container split-content"><img src={imageUrl('photo-1562774053-701939374585', 1000)} alt="TATU university campus" /><div><span className="eyebrow">OUR STORY</span><h2>Learning that moves communities forward</h2><p>TATU was established to expand access to high-quality technical and applied education. Today, our students and faculty work side by side to turn ideas into practical solutions for Kenya and the wider world.</p><p>We bring together rigorous learning, hands-on experience and a commitment to making a positive difference in society.</p><div className="values-grid"><article><strong>Our Vision</strong><p>To be a world-class university driving innovation and sustainable development.</p></article><article><strong>Our Mission</strong><p>To provide transformative education, conduct impactful research and serve society.</p></article></div></div></section></>
}

function DepartmentsPage() {
  return <><PageIntro eyebrow="LEARN WITH PURPOSE" title="Our Departments" description="Discover a community of educators, researchers and future-focused thinkers." /><section className="content-section site-container"><div className="department-cards">{departments.map((dept) => <article className="department-detail-card" key={dept.name}><span>{dept.icon}</span><h2>{dept.name}</h2><p>{dept.detail}</p><Link className="text-link" to="/programmes">Explore programmes →</Link></article>)}</div></section></>
}

function ProgrammesPage() {
  return <><PageIntro eyebrow="FIND YOUR PATH" title="Programmes" description="Explore practical, career-ready learning designed for a changing world." /><section className="content-section site-container"><div className="programme-list">{programmes.map((program) => <article className="programme-card" key={program.name}><div className="programme-mark">T</div><div><span className="eyebrow">{program.department}</span><h2>{program.name}</h2><p>{program.level} <i>•</i> {program.duration} <i>•</i> {program.mode}</p></div><Link className="button button--navy button--small" to="/admissions">Learn More →</Link></article>)}</div></section></>
}

function AdmissionsPage() {
  return <><PageIntro eyebrow="YOUR NEXT CHAPTER" title="Admissions" description="Start your journey at TATU. Find out how to apply and what you will need." /><section className="content-section site-container admissions-content"><div><span className="eyebrow">2026 INTAKE</span><h2>Take the first step towards your future</h2><p>Applications are open for undergraduate and diploma programmes. Review the steps below and prepare your supporting documents before you begin.</p><Link className="button button--gold" to="/apply">Start Your Application →</Link></div><div className="admission-steps">{[['01', 'Choose a programme', 'Explore programmes and select the course that fits your goals.'], ['02', 'Prepare your documents', 'Have your academic results and personal details ready.'], ['03', 'Complete your application', 'Fill in the online application form and submit your details.'], ['04', 'Follow your application', 'Use your application reference to check your progress.']].map(([number, title, text]) => <article key={number}><strong>{number}</strong><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section></>
}

function ApplicationPage() {
  const [submitted, setSubmitted] = useState('')
  const navigate = useNavigate()
  function submitApplication(event) {
    event.preventDefault()
    const ref = `TATU-2026-${Math.floor(100000 + Math.random() * 900000)}`
    const formData = new FormData(event.currentTarget)
    localStorage.setItem('tatu-demo-application', JSON.stringify({ ref, status: 'Received', name: formData.get('fullName') }))
    setSubmitted(ref)
  }
  if (submitted) return <><PageIntro eyebrow="APPLICATION RECEIVED" title="Thank you for applying" description="Your application has been saved in this browser for this demo." /><section className="content-section site-container success-panel"><span>✓</span><h2>Your reference number</h2><strong>{submitted}</strong><p>Keep this number to check your application status.</p><button className="button button--navy" onClick={() => navigate('/track')}>Track Application →</button></section></>
  return <><PageIntro eyebrow="JOIN TATU" title="Online Application" description="Tell us a little about yourself and the programme you'd like to study." /><section className="content-section site-container form-layout"><div><h2>Application form</h2><p>Fields marked with * are required. This is a front-end demonstration; your details stay in this browser.</p></div><form className="application-form" onSubmit={submitApplication}><div className="form-grid"><label>Full name *<input name="fullName" required placeholder="Your full name" /></label><label>Email address *<input type="email" required placeholder="you@example.com" /></label><label>Phone number *<input type="tel" required placeholder="+254 700 000 000" /></label><label>Date of birth *<input type="date" required /></label><label>Programme of interest *<select required defaultValue=""><option value="" disabled>Select a programme</option>{programmes.map((program) => <option key={program.name}>{program.name}</option>)}</select></label><label>Education level *<select required defaultValue=""><option value="" disabled>Select your level</option><option>Secondary school</option><option>Diploma</option><option>Undergraduate</option></select></label><label className="form-full">Why would you like to study at TATU?<textarea rows="4" placeholder="A few words about your goals" /></label></div><button className="button button--gold" type="submit">Submit Application →</button></form></section></>
}

function TrackingPage() {
  const [reference, setReference] = useState('')
  const [result, setResult] = useState(null)
  function checkStatus(event) {
    event.preventDefault()
    const saved = JSON.parse(localStorage.getItem('tatu-demo-application') || 'null')
    setResult(saved && saved.ref.toLowerCase() === reference.trim().toLowerCase() ? saved : false)
  }
  return <><PageIntro eyebrow="APPLICATION SUPPORT" title="Track Your Application" description="Enter your application reference to check its latest status." /><section className="content-section site-container tracking-panel"><form onSubmit={checkStatus}><label>Application reference<input required value={reference} onChange={(event) => setReference(event.target.value)} placeholder="e.g. TATU-2026-123456" /></label><button className="button button--gold" type="submit">Check Status →</button></form>{result && <div className="tracking-result"><span>✓</span><div><strong>{result.status}</strong><p>{result.name}'s application <b>{result.ref}</b> has been received in this demo.</p></div></div>}{result === false && <p className="form-error">We couldn't find that reference in this browser. Check the number and try again.</p>}</section></>
}

function NewsPage({ announcements = false }) {
  const heading = announcements ? 'Announcements' : 'Latest News'
  const entries = announcements ? [
    { date: 'May 02, 2026', title: '2026 September intake applications are open', text: 'Applications for the September 2026 intake are now open. Explore available programmes and submit your application online.', image: 'photo-1523050854058-8df90110c9f1' },
    { date: 'Apr 28, 2026', title: 'Library hours during the examination period', text: 'The main library will extend its opening hours to support students during the upcoming examination period.', image: 'photo-1568667256549-094345857637' },
  ] : news
  return <><PageIntro eyebrow={announcements ? 'STAY UP TO DATE' : 'FROM OUR COMMUNITY'} title={heading} description={announcements ? 'Important notices and updates from across the university.' : 'Stories, ideas and achievements from the TATU community.'} /><section className="content-section site-container"><div className="story-grid">{entries.map((item) => <article className="story-card" key={item.title}><img src={imageUrl(item.image, 800)} alt="" /><div><span className="eyebrow">{item.date}</span><h2>{item.title}</h2><p>{item.text}</p><Link className="text-link" to="/contact">Read more →</Link></div></article>)}</div></section></>
}

function EventsPage() {
  return <><PageIntro eyebrow="CAMPUS LIFE" title="Upcoming Events" description="Meet, learn and celebrate with the TATU community." /><section className="content-section site-container"><div className="event-page-list">{events.map((event) => <article className="event-page-card" key={event.name}><span className="event-date"><small>{event.month}</small><strong>{event.day}</strong></span><img src={imageUrl(event.image, 500)} alt="" /><div><span className="eyebrow">TATU CAMPUS</span><h2>{event.name}</h2><p>{event.detail}</p><span className="event-time">◷ &nbsp; 9:00 AM – 4:00 PM</span></div><Link className="button button--navy button--small" to="/contact">Event Details →</Link></article>)}</div></section></>
}

function GalleryPage() {
  const gallery = [...photos, { image: 'photo-1531482615713-2afd69097998', label: 'Innovation week' }, { image: 'photo-1523580494863-6f3031224c94', label: 'Campus community' }]
  return <><PageIntro eyebrow="LIFE AT TATU" title="Campus Gallery" description="A glimpse of the people, places and moments that make TATU special." /><section className="content-section site-container"><div className="gallery-page-grid">{gallery.map((photo) => <figure key={photo.label}><img src={imageUrl(photo.image, 800)} alt={photo.label} /><figcaption>{photo.label}</figcaption></figure>)}</div></section></>
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  return <><PageIntro eyebrow="WE'RE HERE TO HELP" title="Contact Us" description="Questions about studying at TATU? Our team would be glad to help." /><section className="content-section site-container contact-page-grid"><div className="contact-info-card"><h2>Get in touch</h2><p>Reach out to us by phone, email or visit our campus.</p><a href="tel:+254700123456">☎ <span><small>Call us</small>+254 700 123 456</span></a><a href="mailto:info@tatu.ac.ke">✉ <span><small>Email us</small>info@tatu.ac.ke</span></a><span>♦ <span><small>Visit us</small>TATU Campus, Kenya</span></span><div className="contact-map"><div className="map-pin">● <strong>TATU University</strong></div></div></div><form className="application-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><h2>Send us a message</h2>{sent && <p className="form-success">Thanks for reaching out. Your message has been recorded in this demo.</p>}<label>Your name *<input required placeholder="Your name" /></label><label>Email address *<input type="email" required placeholder="you@example.com" /></label><label>Subject<input placeholder="How can we help?" /></label><label>Message *<textarea required rows="5" placeholder="Write your message" /></label><button className="button button--gold" type="submit">Send Enquiry →</button></form></section></>
}

export default function SchoolWebsite() {
  const { pathname } = useLocation()
  let page
  switch (pathname) {
    case '/about': page = <AboutPage />; break
    case '/departments': page = <DepartmentsPage />; break
    case '/programmes': page = <ProgrammesPage />; break
    case '/admissions': page = <AdmissionsPage />; break
    case '/apply': page = <ApplicationPage />; break
    case '/track': page = <TrackingPage />; break
    case '/news': page = <NewsPage />; break
    case '/announcements': page = <NewsPage announcements />; break
    case '/events': page = <EventsPage />; break
    case '/gallery': page = <GalleryPage />; break
    case '/contact': page = <ContactPage />; break
    default: page = <HomePage />
  }
  return <div className="school-site"><Header /><main>{page}</main><Footer /></div>
}

import { useEffect, useState } from 'react'
import { clinic, departments, doctors, faqs } from './data.js'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const hour = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`
const dayList = (d) => (d.length === 7 ? 'Daily' : d.map((i) => DAYS[i]).join(', '))
const deptName = (id) => departments.find((d) => d.id === id).name
const pad = (n) => String(n).padStart(2, '0')
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

function status(d, now) {
  if (!d.days.includes(now.getDay())) return ['off', 'Not today']
  const h = now.getHours()
  if (h < d.open) return ['later', `Opens ${hour(d.open)}`]
  if (h >= d.close) return ['off', 'Closed']
  return ['open', `Open till ${hour(d.close)}`]
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function Header() {
  const [menu, setMenu] = useState(false)
  const links = [['services', 'Services'], ['doctors', 'Doctors'], ['faq', 'FAQ'], ['contact', 'Contact']]
  const jump = (id) => { setMenu(false); go(id) }
  return (
    <header>
      <div className="wrap bar">
        <button className="brand" onClick={() => jump('top')}><span aria-hidden="true">+</span>{clinic.name}</button>
        <button className="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <nav className={menu ? 'show' : ''}>
          {links.map(([id, label]) => <button key={id} onClick={() => jump(id)}>{label}</button>)}
          <button className="btn" onClick={() => jump('book')}>Book a visit</button>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero" id="top">
      <div className="wrap split">
        <div>
          <h1>Care for your whole family, close to home.</h1>
          <p className="lead">Consultations, specialist clinics and lab tests under one roof. See who is in today, then book a time.</p>
          <div className="row">
            <button className="btn" onClick={() => go('book')}>Book a visit</button>
            <button className="btn ghost" onClick={() => go('services')}>See services</button>
          </div>
          <p className="emergency">Medical emergency? Call <strong>112</strong>.</p>
        </div>
        <div className="board">
          <div className="board-head"><h2>OPD today</h2><span>{now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</span></div>
          <ul>
            {departments.map((d) => {
              const [kind, label] = status(d, now)
              return <li key={d.id}><span>{d.name}</span><span className={`pill ${kind}`}>{label}</span></li>
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Services({ onPick }) {
  return (
    <section id="services" className="wrap">
      <h2>Services</h2>
      <div className="grid">
        {departments.map((d) => (
          <article key={d.id}>
            <h3>{d.name}</h3>
            <p>{d.text}</p>
            <p className="meta">{dayList(d.days)}<br />{hour(d.open)} to {hour(d.close)}</p>
            <button className="link" onClick={() => onPick(d.id)}>Book {d.name}</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function Doctors() {
  const [filter, setFilter] = useState('all')
  const ids = ['all', ...new Set(doctors.map((d) => d.dept))]
  return (
    <section id="doctors" className="wrap">
      <h2>Our doctors</h2>
      <div className="row chips">
        {ids.map((id) => (
          <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {id === 'all' ? 'All' : deptName(id)}
          </button>
        ))}
      </div>
      <div className="grid">
        {doctors.filter((d) => filter === 'all' || d.dept === filter).map((d) => (
          <article key={d.name} className="doctor">
            <div className="avatar" aria-hidden="true">{d.name.split(' ').slice(1).map((w) => w[0]).join('')}</div>
            <div><h3>{d.name}</h3><p>{d.role}</p><p className="meta">{deptName(d.dept)}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Booking({ dept, setDept }) {
  const empty = { name: '', phone: '', date: '', notes: '' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setDone(null) }

  function submit(e) {
    e.preventDefault()
    const err = {}
    const d = departments.find((x) => x.id === dept)
    if (!form.name.trim()) err.name = 'Enter the patient’s name.'
    if (!/^\+?[\d\s-]{10,15}$/.test(form.phone.trim())) err.phone = 'Enter a phone number with at least 10 digits.'
    if (!form.date) err.date = 'Choose a date.'
    else if (form.date < isoDate(new Date())) err.date = 'Choose today or a later date.'
    else if (!d.days.includes(new Date(form.date + 'T12:00').getDay())) err.date = `${d.name} runs on ${dayList(d.days)}.`
    setErrors(err)
    if (Object.keys(err).length === 0) {
      setDone(`Demo only: nothing was sent. ${form.name.trim()}, ${d.name}, ${form.date}.`)
      setForm(empty)
    }
  }

  const field = (name, label, props) => (
    <label htmlFor={name}>{label}
      <input id={name} name={name} value={form[name]} onChange={change} aria-invalid={!!errors[name]} {...props} />
      {errors[name] && <small role="alert">{errors[name]}</small>}
    </label>
  )

  return (
    <section id="book" className="band">
      <div className="wrap split">
        <div>
          <h2>Book a visit</h2>
          <p>Pick a department and a day. This sample form checks your entries but does not send them anywhere yet.</p>
        </div>
        <form onSubmit={submit} noValidate>
          {field('name', 'Patient name', { autoComplete: 'name' })}
          {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
          <label htmlFor="dept">Department
            <select id="dept" value={dept} onChange={(e) => { setDept(e.target.value); setDone(null); setErrors({}) }}>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </label>
          {field('date', 'Date', { type: 'date', min: isoDate(new Date()) })}
          <label htmlFor="notes">Reason for visit (optional)
            <textarea id="notes" name="notes" rows="3" value={form.notes} onChange={change} />
          </label>
          <button className="btn" type="submit">Request appointment</button>
          {done && <p className="done" role="status">{done}</p>}
        </form>
      </div>
    </section>
  )
}

export default function App() {
  const [dept, setDept] = useState('general')
  const pick = (id) => { setDept(id); go('book') }
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services onPick={pick} />
        <Doctors />
        <Booking dept={dept} setDept={setDept} />
        <section id="faq" className="wrap">
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>{clinic.name}</h2>
          <p>{clinic.address}<br />Phone: {clinic.phone}<br />Email: {clinic.email}</p>
          <p className="meta">Sample website. The clinic, doctors and contact details are fictional.</p>
        </div>
      </footer>
    </>
  )
}

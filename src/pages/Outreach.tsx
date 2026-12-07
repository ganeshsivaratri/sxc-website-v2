import { Link } from 'react-router-dom'
import './Outreach.css'
import visitImg from '../assets/images/outreach/visit.webp'
import classroomImg from '../assets/images/outreach/classroom.webp'
import meetingImg from '../assets/images/outreach/meeting.webp'
import planningImg from '../assets/images/outreach/planning.webp'
import oneToOneImg from '../assets/images/journey-join.webp'
import sessionImg from '../assets/images/benefits-team.webp'

const moments = [
  { img: visitImg, caption: 'College Visits', text: 'We walk into colleges ourselves — no waiting for students to find us.' },
  { img: classroomImg, caption: 'Classroom Talks', text: 'Short, clear talks inside real classrooms, in simple words.' },
  { img: meetingImg, caption: 'Meeting Students', text: 'Canteen, corridor, campus — we meet students where they are.' },
  { img: oneToOneImg, caption: 'One-to-One Talks', text: 'Every doubt answered personally, before anyone decides.' },
  { img: sessionImg, caption: 'Student Sessions', text: 'Open sessions where students ask anything about building real projects.' },
  { img: planningImg, caption: 'Planning With CRs', text: 'Class representatives help us reach every section, fairly.' },
]

const steps = [
  { n: '01', title: 'Visit the College', text: 'We come to the campus and meet the class directly.' },
  { n: '02', title: 'Explain in 2 Minutes', text: 'What SXC is, what students build, what they walk away with — plain and simple.' },
  { n: '03', title: 'Talk to CRs', text: 'We connect with class representatives so no interested student is missed.' },
  { n: '04', title: 'One-to-One on Call', text: 'Interested students get a personal call. Questions first, decision after.' },
]

export default function Outreach() {
  return (
    <main className="outreach-page">
      {/* HERO */}
      <section className="outreach-hero">
        <span className="outreach-pill">● On The Ground</span>
        <h1>
          We Don't Wait For Students.
          <span> We Go And Meet Them.</span>
        </h1>
        <p className="outreach-sub">
          College to college, classroom to classroom — SintraX Creations reaches
          students personally and explains everything face to face.
        </p>
        <img className="outreach-hero-img" src={visitImg} alt="Students on a college campus" />
      </section>

      {/* STRIP */}
      <div className="outreach-strip">
        <span>College Visits</span><i>•</i>
        <span>Classroom Talks</span><i>•</i>
        <span>CR Meetings</span><i>•</i>
        <span>One-to-One Calls</span>
      </div>

      {/* MOMENTS */}
      <section className="outreach-moments">
        <h2>Outreach <span>Moments</span></h2>
        <div className="outreach-grid">
          {moments.map((m) => (
            <figure className="outreach-card" key={m.caption}>
              <img src={m.img} alt={m.caption} loading="lazy" />
              <figcaption>
                <strong>{m.caption}</strong>
                <p>{m.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* HOW WE REACH */}
      <section className="outreach-steps">
        <h2>How We <span>Reach Students</span></h2>
        <div className="outreach-steps-grid">
          {steps.map((s) => (
            <article className="outreach-step" key={s.n}>
              <span className="outreach-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="outreach-cta">
        <h2>Want SXC at <span>Your College?</span></h2>
        <p>We will come and explain in person — to your class, your CR, or just you.</p>
        <div className="outreach-cta-btns">
          <a
            className="outreach-btn outreach-btn--lime"
            href="https://wa.me/919490354451?text=Hi%2C%20I%20want%20SXC%20to%20visit%20my%20college"
            target="_blank"
            rel="noreferrer"
          >
            Invite SXC on WhatsApp
          </a>
          <Link className="outreach-btn outreach-btn--ghost" to="/join-now">
            Join Batch 1 →
          </Link>
        </div>
      </section>
    </main>
  )
}

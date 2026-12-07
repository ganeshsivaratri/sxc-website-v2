import { Link } from 'react-router-dom'
import './Outreach.css'
import heroImg from '../assets/images/outreach/real-hero.webp'
import real1 from '../assets/images/outreach/real-1.webp'
import real2 from '../assets/images/outreach/real-2.webp'
import real3 from '../assets/images/outreach/real-3.webp'
import real4 from '../assets/images/outreach/real-4.webp'
import real5 from '../assets/images/outreach/real-5.webp'
import real6 from '../assets/images/outreach/real-6.webp'
import real7 from '../assets/images/outreach/real-7.webp'
import real8 from '../assets/images/outreach/real-8.webp'
import real9 from '../assets/images/outreach/real-9.webp'
import real10 from '../assets/images/outreach/real-10.webp'
import real11 from '../assets/images/outreach/real-11.webp'
import real12 from '../assets/images/outreach/real-12.webp'
import real13 from '../assets/images/outreach/real-13.webp'
import real14 from '../assets/images/outreach/real-14.webp'
import bandImg from '../assets/images/outreach/real-band.webp'

const marqueePhotos = [
  heroImg, real1, real2, real3, real4, real5, real6, real7, real8, real9,
  real10, real11, real12, real13, real14, bandImg,
]

const moments = [
  { img: real3, caption: 'Showing Real Projects', text: 'The SXC website and live projects, shown on the classroom projector itself.' },
  { img: real4, caption: 'Classroom Talks', text: 'Short, clear talks inside real classrooms, in simple words.' },
  { img: real6, caption: 'Full-Class Sessions', text: 'Whole sections at once — every student hears it directly from us.' },
  { img: real2, caption: 'Questions, Answered Live', text: 'Students stand up and ask. We answer there itself, no scripts.' },
  { img: real1, caption: 'Students Speak Too', text: 'Student volunteers join us at the front and share their side.' },
  { img: real7, caption: 'Face to Face', text: 'No stage, no distance — we stand in the classroom aisle and talk.' },
  { img: real5, caption: 'Explaining SXC', text: 'What students build, how teams work, what they walk away with.' },
  { img: real8, caption: 'Every Doubt, Answered', text: 'Fees, time, laptops, teams — every doubt cleared before any decision.' },
  { img: real9, caption: 'Open Discussion', text: 'We stay back after the talk for one-to-one questions.' },
  { img: real10, caption: 'With Faculty Around', text: 'Sessions happen in real class hours, with faculty present in the room.' },
  { img: real11, caption: 'Listening First', text: 'Before we explain anything, we listen to what students actually want.' },
  { img: real12, caption: 'Her Turn to Speak', text: 'Our student volunteer presents SXC to the class in her own words.' },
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
      <section className="outreach-hero2">
        <div className="outreach-hero2-inner">
          <span className="outreach-pill">● On The Ground</span>
          <h1>
            We Don't Wait For Students.
            <span> We Go And Meet Them.</span>
          </h1>
          <p className="outreach-sub2">
            College to college, classroom to classroom — SintraX Creations reaches
            students personally and explains everything face to face.
          </p>
          <div className="outreach-hero-photo">
            <img src={heroImg} alt="SXC classroom session in progress" />
            <span className="outreach-chip outreach-chip--left">Live Classroom Session</span>
            <span className="outreach-chip outreach-chip--right">Sir C R Reddy College · Eluru</span>
          </div>
        </div>
      </section>

      {/* PHOTO MARQUEE — two rows, opposite directions */}
      <div className="outreach-marquee" aria-hidden="true">
        <div className="outreach-marquee-track">
          {[...marqueePhotos.slice(0, 8), ...marqueePhotos.slice(0, 8)].map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
        <div className="outreach-marquee-track outreach-marquee-track--reverse">
          {[...marqueePhotos.slice(8), ...marqueePhotos.slice(8)].map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
      </div>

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

      {/* QUOTE BAND */}
      <section
        className="outreach-band"
        style={{ backgroundImage: `url(${bandImg})` }}
      >
        <div className="outreach-band-inner">
          <p className="outreach-band-quote">
            "We explain face to face.
            <span> That's how trust starts."</span>
          </p>
          <p className="outreach-band-sign">— Ganesh, Founder, SintraX Creations</p>
        </div>
      </section>

      {/* MORE MOMENTS */}
      <section className="outreach-moments">
        <h2>More <span>Moments</span></h2>
        <div className="outreach-wide-grid">
          <img src={real13} alt="Explaining SXC to a classroom" loading="lazy" />
          <img src={real14} alt="Answering student questions in class" loading="lazy" />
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

import { Link } from 'react-router-dom'
import studentImage from '../../assets/images/sxc-student.webp'
import './WhatIsSXC.css'

function WebsiteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 7-4.5 5L8 17" />
      <path d="m16 7 4.5 5L16 17" />
    </svg>
  )
}

function MobileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.8 18.8h2.4" />
    </svg>
  )
}

function LaunchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4.5 12.6 5 5L19.5 7" />
    </svg>
  )
}

const benefits = [
  {
    number: '01',
    title: 'You actually finish',
    description:
      'Team + deadline + mentor. Courses can be completed alone; real builds get finished together.',
  },
  {
    number: '02',
    title: 'Proof, not just paper',
    description:
      'Live project + portfolio + certificate + your own project journey book.',
  },
  {
    number: '03',
    title: 'Your laptop, your build',
    description:
      'A laptop is a must — every member builds on their own machine from Day 1. No sharing, no waiting.',
  },
]

const projectTypes = [
  {
    icon: <WebsiteIcon />,
    title: 'Websites',
    description: 'Build and launch real websites.',
  },
  {
    icon: <MobileIcon />,
    title: 'Mobile Apps',
    description: 'Turn ideas into working apps.',
  },
  {
    icon: <LaunchIcon />,
    title: 'Live Deployment',
    description: 'Deploy projects people can access.',
  },
]

function WhatIsSXC() {
  return (
    <section className="sxc-about" id="what-is-sxc">
      <div className="sxc-about__container">

        {/* Compact hero */}
        <div className="sxc-about__hero">
          <header className="sxc-about__intro">
            <span className="sxc-about__eyebrow">
              <span className="sxc-about__eyebrow-dot" />
              WHAT IS SXC?
            </span>

            <h2 className="sxc-about__headline">
              NOT A
              <br />
              <span className="sxc-about__crossed">COURSE.</span>
              <br />
              <span className="sxc-about__lime">A 45-DAY</span>
              <br />
              BUILD.
            </h2>
          </header>

          <div className="sxc-about__visual">
            <div className="sxc-about__visual-circle" aria-hidden="true" />

            <img
              src={studentImage}
              alt="Student thinking about ideas while holding a laptop"
              className="sxc-about__student"
            />

            <div className="sxc-about__visual-label">
              <span>HAVE AN IDEA?</span>
              <strong>Let's build it.</strong>
            </div>
          </div>
        </div>

        <p className="sxc-about__description">
          You join a team of 3–4, build ONE real project with a mentor,
          deploy it live — and walk out with proof you can show anyone.
        </p>

        {/* Project types */}
        <div className="sxc-about__projects">
          <div className="sxc-about__section-heading">
            <span>WHAT WILL YOU BUILD?</span>
            <p>Ideas become real, working projects.</p>
          </div>

          <div className="sxc-about__project-grid">
            {projectTypes.map((project) => (
              <article className="sxc-about__project" key={project.title}>
                <span className="sxc-about__project-icon">
                  {project.icon}
                </span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Why SXC */}
        <div className="sxc-about__benefits">
          <h3 className="sxc-about__benefits-title">WHY SXC?</h3>

          <div className="sxc-about__benefit-list">
            {benefits.map((benefit) => (
              <article className="sxc-about__benefit" key={benefit.number}>
                <span className="sxc-about__check">
                  <CheckIcon />
                </span>

                <div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Promise */}
        <div className="sxc-about__promise">
          <p>
            We don't promise placements.
            <br />
            <strong>
              We promise a finished project you can explain.
            </strong>
          </p>
        </div>

        {/* Buttons */}
        <div className="sxc-about__actions">
          <Link
            to="/student-journey"
            className="sxc-about__button sxc-about__button--primary"
          >
            See how the 45 days go <span>→</span>
          </Link>

          <Link
            to="/projects"
            className="sxc-about__button sxc-about__button--secondary"
          >
            Projects <span>↗</span>
          </Link>
        </div>

      </div>
    </section>
  )
}

export default WhatIsSXC

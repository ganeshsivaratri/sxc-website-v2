import heroImage from '../../assets/images/sxc-pointingdown.webp'
import './ProjectsHero.css'

export default function ProjectsHero() {
  return (
    <section className="projects-hero">
      <div className="projects-hero-inner">
        <div className="projects-hero-content">
          <div className="projects-label">
            <span className="projects-label-dot" />
            PROJECTS
          </div>

          <h1>
            Companies Need
            <br />
            Experience.
            <br />
            Build It Through
            <br />
            <span>Real Projects.</span>
          </h1>

          <p className="projects-hero-description">
            Experience doesn’t come from certificates alone.
            It comes from building real projects, solving
            problems and creating work you can demonstrate.
          </p>

          <div className="projects-hero-actions">
            <a href="#current-projects" className="projects-primary-btn">
              Explore Projects <span>↗</span>
            </a>
          </div>
        </div>

        <div className="projects-hero-visual">
          <div className="projects-hero-circle" />

          <img
            src={heroImage}
            alt="SXC student holding a laptop"
            className="projects-hero-character"
          />

          <div className="projects-question-mark">?</div>
          <div className="projects-question-marks">???</div>
        </div>
      </div>

      <ProjectsGoals />
    </section>
  )
}

function ProjectsGoals() {
  return (
    <section className="projects-goals" id="projects">
      <div className="projects-goals-heading">
        <span className="projects-goals-label">WHY WE BUILD</span>

        <h2>
          Our Projects <span>Goal.</span>
        </h2>

        <p>
          We don't just build projects. We build solutions that
          create real value, real experience and real opportunities.
        </p>
      </div>

      <div className="projects-goals-track">
        <article className="projects-goal-card">
          <span className="projects-goal-number">01</span>
          <div className="projects-goal-icon">💰</div>
          <h3>Revenue-Generating Projects</h3>
          <p>
            Build projects that can generate income, attract
            customers and create real business opportunities.
          </p>
          <span className="projects-goal-tag">CREATE VALUE</span>
        </article>

        <article className="projects-goal-card">
          <span className="projects-goal-number">02</span>
          <div className="projects-goal-icon">📱</div>
          <h3>Real Users, Real Usage</h3>
          <p>
            Create products and applications that people
            can actually use in their everyday lives.
          </p>
          <span className="projects-goal-tag">BUILD FOR PEOPLE</span>
        </article>

        <article className="projects-goal-card">
          <span className="projects-goal-number">03</span>
          <div className="projects-goal-icon">💡</div>
          <h3>Solve Real Problems</h3>
          <p>
            Identify practical problems and build useful
            solutions instead of creating demo-only projects.
          </p>
          <span className="projects-goal-tag">SOLVE PROBLEMS</span>
        </article>

        <article className="projects-goal-card">
          <span className="projects-goal-number">04</span>
          <div className="projects-goal-icon">🚀</div>
          <h3>Build Your Portfolio</h3>
          <p>
            Create impressive projects that demonstrate
            your actual skills, creativity and capabilities.
          </p>
          <span className="projects-goal-tag">SHOW YOUR SKILLS</span>
        </article>

        <article className="projects-goal-card">
          <span className="projects-goal-number">05</span>
          <div className="projects-goal-icon">🎯</div>
          <h3>Industry-Ready Experience</h3>
          <p>
            Gain practical experience, improve your technical
            skills and prepare for real-world opportunities.
          </p>
          <span className="projects-goal-tag">BE INDUSTRY READY</span>
        </article>
      </div>
    </section>
  )
}

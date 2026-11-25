const skills = [
  { name: "Programming languages", detail: "JavaScript · TypeScript · C# · C++ · C · Python · SQL", level: "01" },
  { name: "Frontend development", detail: "React.js · Next.js · HTML · CSS", level: "02" },
  { name: "Backend development", detail: "NestJS · ASP.NET Core · JWT · CRUD · API design", level: "03" },
  { name: "Databases & practice", detail: "PostgreSQL · MySQL · Software testing · Project management", level: "04" },
];

const projects = [
  { number: "01", title: "AI-Powered Study Planner", type: "IN DEVELOPMENT", description: "A study planning web app with user and subject management, with AI-assisted scheduling planned.", tags: ["Next.js", "NestJS", "PostgreSQL"], className: "project-art--campus", mark: "study\nsmart." },
  { number: "02", title: "Pharmacare", type: "ACADEMIC PROJECT", description: "A C# pharmacy management system developed as an academic project, with organized features and project structure.", tags: ["C#", "Management system", "Academic"], className: "project-art--journal", mark: "pharma\ncare" },
  { number: "03", title: "Web Development Projects", type: "WEB DEVELOPMENT", description: "Web application work with hands-on experience across frontend, backend APIs, and database integration.", tags: ["React.js", "Next.js", "JavaScript"], className: "project-art--habit", mark: "web\nworks." },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow-icon">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark wordmark-full" href="#home" aria-label="Sadia Khandaker Moumita, back to top">SADIA MOUMITA<span>.</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a>
        </nav>
        <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowIcon diagonal /></a>
      </header>

      <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES <span className="eyebrow-line" /></p>
          <p className="hero-intro">Hello, I&apos;m Sadia Khandaker Moumita.</p>
          <h1 id="hero-title">Software<br />with <span>purpose</span><br />and care<span className="accent-period">.</span></h1>
          <p className="hero-description">Computer Science &amp; Engineering student at AIUB and aspiring software engineer, building useful solutions with web technologies.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a><a className="text-link" href="#about">A little about me <span aria-hidden="true">↓</span></a></div>
          <div className="hero-footnote"><span>BASED IN</span><span>Dhaka, Bangladesh</span></div>
        </div>
        <div className="hero-visual">
          <div className="code-window" role="img" aria-label="Code editor card showing Moumita's software skills">
            <div className="code-window-bar"><div className="window-dots"><i /><i /><i /></div><span>moumita.ts</span><span className="window-menu">•••</span></div>
            <div className="code-window-body"><span className="line-numbers" aria-hidden="true">01<br />02<br />03<br />04<br />05<br />06<br />07<br />08<br />09</span><pre><code><span className="code-pink">const</span> <span className="code-green">moumita</span> = {'{'}<br />  role: <span className="code-yellow">&quot;CSE Student&quot;</span>,<br />  focus: [<span className="code-yellow">&quot;Next.js&quot;</span>, <span className="code-yellow">&quot;NestJS&quot;</span>],<br />  languages: [<span className="code-yellow">&quot;TypeScript&quot;</span>,<br />    <span className="code-yellow">&quot;C#&quot;</span>, <span className="code-yellow">&quot;Python&quot;</span>],<br />  database: <span className="code-yellow">&quot;PostgreSQL&quot;</span>,<br />  openTo: <span className="code-yellow">&quot;internship&quot;</span>,<br />  learning: <span className="code-mint">true</span>,<br />{'}'};</code></pre></div>
            <div className="code-window-footer"><span><i /> AVAILABLE FOR INTERNSHIPS</span><span>DHAKA, BD</span></div>
          </div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><span className="visual-star">✳</span>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO DISCOVER</a>
      </section>

      <section className="about-section section-wrap section-pad" id="about">
        <div className="section-heading"><p className="eyebrow">01 / A LITTLE INTRODUCTION</p><span className="heading-rule" /></div>
        <div className="about-grid">
          <h2>Learning by building.<br /><span>Growing through code.</span></h2>
          <div className="about-copy">
            <p className="lead-copy">I&apos;m a Computer Science and Engineering student at American International University-Bangladesh, interested in software development, databases, and web technologies.</p>
            <p>I&apos;ve worked with React.js, Next.js, NestJS, and ASP.NET Core, and explored software testing, project management, computer vision, and pattern recognition. I&apos;m eager to contribute my skills and keep learning through an internship.</p>
            <a className="text-link accent-link" href="#experience">Explore my experience <ArrowIcon diagonal /></a>
          </div>
        </div>
        <div className="stat-row"><div className="stat"><span className="stat-number">CSE</span><span className="stat-label">COMPUTER SCIENCE<br />&amp; ENGINEERING</span></div><div className="stat"><span className="stat-number">7</span><span className="stat-label">PROGRAMMING<br />LANGUAGES</span></div><div className="stat"><span className="stat-number">3</span><span className="stat-label">PROJECT<br />HIGHLIGHTS</span></div><p className="stat-note">Learning, building,<br />and ready for what&apos;s next.</p></div>
      </section>

      <section className="education-section section-wrap section-pad" id="education">
        <div className="section-heading"><p className="eyebrow">02 / THE LEARNING CHAPTER</p><span className="heading-rule" /></div>
        <div className="section-title-row"><h2>Education<span className="accent-period">.</span></h2><p>Computer science, built on strong foundations.</p></div>
        <div className="education-card"><span className="education-year">JUN 2023 — JAN 2027</span><div className="education-main"><h3>B.Sc. in Computer Science and Engineering <span>·</span> CSE</h3><p>American International University-Bangladesh (AIUB)</p></div><span className="education-status"><i /> IN PROGRESS</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">DEC 2021</span><div className="education-main"><h3>Higher Secondary Certificate <span>·</span> HSC</h3><p>Cantonment Public School and College, Bir Uttom Shaheed Mahbub Senanibas</p></div><span className="education-status education-complete"><i /> COMPLETED</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">FEB 2019</span><div className="education-main"><h3>Secondary School Certificate <span>·</span> SSC</h3><p>Raniganj Government 2nd B.L. High School and College</p></div><span className="education-status education-complete"><i /> COMPLETED</span></div>
      </section>

      <section className="skills-section section-wrap section-pad" id="skills">
        <div className="section-heading"><p className="eyebrow">03 / THINGS I WORK WITH</p><span className="heading-rule" /></div>
        <div className="skills-layout"><div><h2>A growing<br /><span>toolkit.</span></h2><p className="skills-intro">Languages and technologies I&apos;ve studied and used across coursework and projects.</p><div className="skills-decoration"><span>✳</span><span>LEARN · BUILD · IMPROVE</span></div></div>
          <div className="skills-list">{skills.map((skill) => <div className="skill-row" key={skill.level}><span className="skill-number">{skill.level}</span><div className="skill-copy"><h3>{skill.name}</h3><p>{skill.detail}</p></div><ArrowIcon diagonal /></div>)}</div>
        </div>
        <div className="tool-strip"><span>LANGUAGES</span><p>Bengali — Native <i>✳</i> English — Working proficiency <i>✳</i> Hindi — Intermediate</p></div>
      </section>

      <section className="projects-section section-wrap section-pad" id="projects">
        <div className="section-heading"><p className="eyebrow">04 / SELECTED WORK</p><span className="heading-rule" /></div>
        <div className="section-title-row"><h2>Made with<br />intention<span className="accent-period">.</span></h2><p>Coursework, active builds,<br />and web development practice.</p></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-art ${project.className}`}><span className="project-art-label">PROJECT HIGHLIGHT <i>✳</i></span><span className="project-art-mark">{project.mark}</span><span className="project-art-corner">↗</span><span className="project-art-lines" /></div><div className="project-meta"><span>{project.type}</span><span>/{project.number}</span></div><h3>{project.title}<ArrowIcon diagonal /></h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        <p className="editable-note project-note">The study planner is in development. The CV doesn&apos;t include links or additional names for the web development projects.</p>
      </section>

      <section className="experience-section section-wrap section-pad" id="experience">
        <div className="section-heading"><p className="eyebrow">05 / EXPERIENCE &amp; SERVICE</p><span className="heading-rule" /></div>
        <div className="section-title-row"><h2>Beyond the<br />classroom<span className="accent-period">.</span></h2><p>Teaching, teamwork,<br />and showing up to help.</p></div>
        <div className="education-card"><span className="education-year">APR — JUN 2022</span><div className="education-main"><h3>Private Tutor <span>·</span> Mathematics &amp; Science</h3><p>Created tailored study plans and practice exercises, tracked student progress, and adjusted teaching to support learning.</p></div><span className="education-status education-complete"><i /> EXPERIENCE</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">MAR 2018</span><div className="education-main"><h3>Volunteer <span>·</span> Annual Sports Event</h3><p>Helped prepare facilities and equipment, guide participants, distribute refreshments, and support awards and certificates.</p></div><span className="education-status education-complete"><i /> VOLUNTEER</span></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner">
        <div className="section-heading"><p className="eyebrow">06 / YOUR NEXT IDEA STARTS HERE</p><span className="heading-rule" /></div>
        <div className="contact-grid"><div><p className="contact-pretitle">OPEN TO INTERNSHIP OPPORTUNITIES</p><h2>Let&apos;s build<br />something <span>useful.</span></h2><p className="contact-blurb">I&apos;m happy to connect about software engineering internships, projects, or a chance to learn from your team.</p></div>
          <div className="contact-details"><span className="contact-caption">SAY HELLO</span><a className="email-link" href="mailto:sadiakhandakar685@gmail.com">sadiakhandakar685@gmail.com <ArrowIcon diagonal /></a><a className="email-link phone-link" href="tel:+8801929104088">+880 1929-104088 <ArrowIcon diagonal /></a><div className="social-links"><span>Dhaka, Bangladesh</span><a href="#home">Back to top ↑</a></div></div>
        </div>
        <footer className="footer"><a className="wordmark" href="#home">sm<span>.</span></a><span>DESIGNED &amp; BUILT WITH CURIOSITY <i>✳</i></span><span>© 2026 SADIA K. MOUMITA</span></footer>
      </div></section>
    </main>
  );
}

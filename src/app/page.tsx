import Image from "next/image";

const skills = [
  { name: "Programming languages", detail: "JavaScript · TypeScript · C# · C++ · C · Python · SQL", level: "01" },
  { name: "Frontend development", detail: "React.js · Next.js · HTML · CSS", level: "02" },
  { name: "Backend development", detail: "NestJS · ASP.NET Core · JWT · CRUD · API design", level: "03" },
  { name: "Databases & testing", detail: "PostgreSQL · MySQL · Software testing", level: "04" },
  { name: "Project management", detail: "Project management course completed", level: "05" },
];

const projects = [
  { number: "01", title: "Study Planner", type: "IN DEVELOPMENT", overview: "A web app for organizing study plans and academic work.", role: "Building user and subject management for the application.", features: "User management and subject management; study scheduling is planned.", tags: ["Next.js", "NestJS", "PostgreSQL"], className: "project-art--campus", mark: "study\nplanner", repository: "https://github.com/mou-sadia/study-planner" },
  { number: "02", title: "Pharmacare", type: "ACADEMIC PROJECT", overview: "A C# pharmacy management project developed for coursework.", role: "Coursework project contributor.", features: "Pharmacy management application.", tags: ["C#", "Pharmacy management"], className: "project-art--journal", mark: "pharma\ncare", repository: "https://github.com/mou-sadia/C-Sharp-Projects/tree/main/PharmaCare" },
  { number: "03", title: "Online Quiz and Exam Platform", type: "WEB DEVELOPMENT", overview: "A collaborative web project for online quizzes and exams.", role: "Project contributor.", features: "The shared repository contains API and result components.", tags: ["PHP", "JavaScript", "CSS"], className: "project-art--habit", mark: "quiz\n& exams", repository: "https://github.com/mou-sadia/Online-Quiz-and-Exam-Platform" },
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
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a><a className="button button-outline" href="/Moumita-CV.docx" download>Download CV <ArrowIcon diagonal /></a><a className="text-link" href="#about">About me <span aria-hidden="true">↓</span></a></div>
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
        <div className="section-heading"><p className="eyebrow">About Me</p><span className="heading-rule" /></div>
        <div className="about-grid">
          <div className="about-text">
            
            <div className="about-copy">
              <p className="lead-copy">I&apos;m a Computer Science and Engineering student at American International University-Bangladesh, interested in software development, databases, and web technologies.</p>
              <p>I&apos;ve worked with React.js, Next.js, NestJS, and ASP.NET Core, and explored software testing, project management, computer vision, and pattern recognition. I&apos;m eager to contribute my skills and keep learning through an internship.</p>
              <a className="text-link accent-link" href="#experience">Explore my experience <ArrowIcon diagonal /></a>
            </div>
          </div>
          <div className="about-portrait"><Image src="/moumita-portrait.png" alt="Sadia Khandaker Moumita" width={600} height={600} priority /></div>
        </div>
        <div className="stat-row"><div className="stat"><span className="stat-number">CSE</span><span className="stat-label">COMPUTER SCIENCE<br />&amp; ENGINEERING</span></div><div className="stat"><span className="stat-number">7</span><span className="stat-label">PROGRAMMING<br />LANGUAGES</span></div><div className="stat"><span className="stat-number">3</span><span className="stat-label">PROJECT<br />HIGHLIGHTS</span></div><p className="stat-note">Learning, building,<br />and ready for what&apos;s next.</p></div>
      </section>

      <section className="education-section section-wrap section-pad" id="education">
        <div className="section-heading"><p className="eyebrow">Education</p><span className="heading-rule" /></div>
        <div className="section-title-row education-title-row"><div className="education-heading"><span className="education-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M7 14.5 24 7l17 7.5-17 7.8L7 14.5Z"/><path d="M13 18v11c6.4 5 15.6 5 22 0V18M41 15v12"/><path d="M17 37h14"/></svg></span><h2>Education<span className="accent-period">.</span></h2></div><p>Computer science, built on strong foundations.</p></div>
        <div className="education-card"><span className="education-year">JUN 2023 — DEC 2026</span><div className="education-main"><h3>B.Sc. in Computer Science and Engineering <span>·</span> CSE</h3><p>American International University-Bangladesh (AIUB)</p></div><span className="education-status"><i /> IN PROGRESS</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">DEC 2021</span><div className="education-main"><h3>Higher Secondary Certificate <span>·</span> HSC</h3><p>Cantonment Public School and College, Bir Uttom Shaheed Mahbub Senanibas</p></div><span className="education-status education-complete"><i /> COMPLETED</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">FEB 2019</span><div className="education-main"><h3>Secondary School Certificate <span>·</span> SSC</h3><p>Raniganj Government 2nd B.L. High School and College</p></div><span className="education-status education-complete"><i /> COMPLETED</span></div>
      </section>

      <section className="skills-section section-wrap section-pad" id="skills">
        <div className="section-heading"><p className="eyebrow">Skills</p><span className="heading-rule" /></div>
        <div className="skills-layout"><div><h2>A growing<br /><span>toolkit.</span></h2><p className="skills-intro">Languages and technologies I&apos;ve studied and used across coursework and projects.</p><div className="skills-decoration"><span>✳</span><span>LEARN · BUILD · IMPROVE</span></div></div>
          <div className="skills-list">{skills.map((skill) => <div className="skill-row" key={skill.level}><span className="skill-number">{skill.level}</span><div className="skill-copy"><h3>{skill.name}</h3><p>{skill.detail}</p></div><ArrowIcon diagonal /></div>)}</div>
        </div>
        <div className="tool-strip"><span>LANGUAGES</span><p>Bengali — Native <i>✳</i> English — Working proficiency <i>✳</i> Hindi — Intermediate</p></div>
      </section>

      <section className="projects-section section-wrap section-pad" id="projects">
        <div className="section-heading"><p className="eyebrow">Projects</p><span className="heading-rule" /></div>
        <div className="section-title-row"><h2>Made with<br />intention<span className="accent-period">.</span></h2><p>Coursework, active builds,<br />and web development practice.</p></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-art ${project.className}`}><span className="project-art-label">PROJECT HIGHLIGHT <i>✳</i></span><span className="project-art-mark">{project.mark}</span><span className="project-art-corner">↗</span><span className="project-art-lines" /></div><div className="project-meta"><span>{project.type}</span><span>/{project.number}</span></div><h3>{project.title}<ArrowIcon diagonal /></h3><dl className="project-details"><div><dt>Overview</dt><dd>{project.overview}</dd></div><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Key features</dt><dd>{project.features}</dd></div></dl><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.repository && <div className="project-actions"><a className="project-link" href={project.repository} target="_blank" rel="noreferrer">GitHub repository <ArrowIcon diagonal /></a></div>}</article>)}</div>
      </section>

      <section className="experience-section section-wrap section-pad" id="experience">
        <div className="section-heading"><p className="eyebrow">Experience</p><span className="heading-rule" /></div>
        <div className="section-title-row experience-title-row"><div className="experience-heading"><span className="experience-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="7" y="15" width="34" height="25" rx="4"/><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M7 25h34M20 24v4h8v-4"/></svg></span><h2>Beyond the<br />classroom<span className="accent-period">.</span></h2></div><p>Teaching, teamwork,<br />and showing up to help.</p></div>
        <div className="education-card"><span className="education-year">APR — JUN 2022</span><div className="education-main"><h3>Private Tutor <span>·</span> Mathematics &amp; Science</h3><p>Created tailored study plans and practice exercises, tracked student progress, and adjusted teaching to support learning.</p></div><span className="education-status education-complete"><i /> EXPERIENCE</span></div>
        <div className="education-card education-card-secondary"><span className="education-year">MAR 2018</span><div className="education-main"><h3>Volunteer <span>·</span> Annual Sports Event</h3><p>Helped prepare facilities and equipment, guide participants, distribute refreshments, and support awards and certificates.</p></div><span className="education-status education-complete"><i /> VOLUNTEER</span></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner">
        <div className="section-heading"><p className="eyebrow">Contact</p><span className="heading-rule" /></div>
        <div className="contact-grid"><div><p className="contact-pretitle">OPEN TO INTERNSHIP OPPORTUNITIES</p><h2>Let&apos;s build<br />something <span>useful.</span></h2><p className="contact-blurb">I&apos;m happy to connect about software engineering internships, projects, or a chance to learn from your team.</p></div>
          <div className="contact-details"><span className="contact-caption">SAY HELLO</span>
            <a className="contact-item" href="mailto:sadiakhandakar685@gmail.com"><span className="contact-item-icon" aria-hidden="true">✉</span><span><small>EMAIL</small>sadiakhandakar685@gmail.com</span><ArrowIcon diagonal /></a>
            <a className="contact-item" href="tel:+8801929104088"><span className="contact-item-icon" aria-hidden="true">☎</span><span><small>PHONE</small>+880 1929-104088</span><ArrowIcon diagonal /></a>
            <a className="contact-item cv-item" href="/Moumita-CV.docx" download><span className="contact-item-icon" aria-hidden="true">↓</span><span><small>RESUME</small>Download CV</span><ArrowIcon diagonal /></a>
            <div className="social-links"><span>Dhaka, Bangladesh</span><a className="social-icon-link" href="https://github.com/mou-sadia" target="_blank" rel="noreferrer"><span className="brand-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.73.39-1.22.71-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.34.75 1 .75 2.02V22c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></span>GitHub <ArrowIcon diagonal /></a><a className="social-icon-link" href="https://www.linkedin.com/in/sadia-khandakar-35263a390" target="_blank" rel="noreferrer"><span className="brand-icon linkedin-icon" aria-hidden="true">in</span>LinkedIn <ArrowIcon diagonal /></a></div>
          </div>
        </div>
        <footer className="footer"><a className="wordmark" href="#home">sm<span>.</span></a><span>DESIGNED &amp; BUILT WITH CURIOSITY <i>✳</i></span><span>© 2026 SADIA K. MOUMITA</span></footer>
      </div></section>
    </main>
  );
}

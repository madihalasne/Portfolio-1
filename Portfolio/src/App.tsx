import { useEffect, useState } from "react";

const A = "/assets";

const icons = {
  sparkle: `${A}/8578c95d4191df5c.svg`,
  flourish: `${A}/b4083e8dba5397bb.svg`,
  arrow: `${A}/85feb62561405064.svg`,
  about: `${A}/5781a426e5d541f4.svg`,
  github: `${A}/eb4b06d56de6a0e6.svg`,
  linkedin: `${A}/d354356900502a9f.svg`,
  instagram: `${A}/45b2d21350a329f8.svg`,
  email: `${A}/2efd93fabf3d1de8.svg`,
  school: `${A}/5b788ae6707f654a.svg`,
  higher: `${A}/c7bff34cbb0b63f9.svg`,
  college: `${A}/c874e3d37a8c908a.svg`,
  skills: `${A}/c685badea7b1a838.svg`,
  frontend: `${A}/020796529b07f83c.svg`,
  python: `${A}/763b91338f44730a.svg`,
  design: `${A}/fa9a793f42b2e95d.svg`,
  video: `${A}/2de4909c76677a94.svg`,
  photo: `${A}/1175c19c22bc1f14.svg`,
  phoneTop: `${A}/4cee3cb7d34b7ca7.svg`,
  phoneBottom: `${A}/02d338716817627c.svg`,
  experience: `${A}/6626f7d27d2d546a.svg`,
  internship: `${A}/e05c8d3bc42373ae.svg`,
  hackathon: `${A}/bbede24b83fadcc3.svg`,
  work: `${A}/151beaf34371374f.svg`,
  hobbies: `${A}/320492ae5b0fd3ef.svg`,
  send: `${A}/f8db97d784447d32.svg`,
};

type Detail = { title: string; label: string; body: string } | null;

const education = [
  {
    label: "School",
    icon: icons.school,
    title: "Secondary School",
    date: "Class of 2020",
    body: "Built my foundation in mathematics, science, and visual arts while leading the school’s digital media club.",
    tags: ["Honor Roll"],
    color: "pink",
  },
  {
    label: "Higher School",
    icon: icons.higher,
    title: "Higher Secondary (PCM + CS)",
    date: "2020 – 2022",
    body: "Specialized in Physics, Chemistry, Mathematics, and Computer Science—writing my first Python and web projects.",
    tags: ["Computer Science"],
    color: "yellow",
  },
  {
    label: "College",
    icon: icons.college,
    title: "B.Tech / B.E. Computer Science",
    date: "2022 – 2026",
    body: "Majoring in Computer Science Engineering—focusing on data structures, full-stack web systems, and human-computer interaction.",
    tags: ["CS Engineering", "HCI & Web"],
    color: "rose",
  },
];

const skills = [
  [
    "Frontend & TypeScript",
    "React • Tailwind • HTML/CSS",
    icons.frontend,
    "Built responsive web apps during hackathons, CS coursework, and my frontend engineering internship.",
    "merlot",
  ],
  [
    "Python & CS Core",
    "Algorithms • APIs • Git",
    icons.python,
    "Practiced data structures and backend scripts through college labs, GitHub projects, and collaborative sprints.",
    "yellow",
  ],
  [
    "UI/UX & Figma",
    "Design Systems • Prototyping",
    icons.design,
    "Self-taught by recreating editorial websites, mentoring peers, and turning moodboards into token systems.",
    "rose",
  ],
  [
    "Video & Reels Editing",
    "Storyboarding • Pacing",
    icons.video,
    "Experimented with transitions, sound design, and short-form storytelling for lifestyle and brand shoots.",
    "red",
  ],
  [
    "Photoshop & Illustrator",
    "Canva • Brand Graphics",
    "",
    "Designed social carousels, custom monograms, and poster layouts for student clubs and creative brands.",
    "blush",
  ],
  [
    "Photography & Content",
    "35mm Film • Campaigns",
    icons.photo,
    "Shooting 35mm film on weekends and planning cohesive visual feeds for partner campaigns.",
    "merlot",
  ],
];

const projects = [
  {
    label: "Hackathon 1st",
    year: "2025",
    title: "PetalSync Canvas",
    body: "Real-time multiplayer moodboard built with WebSockets and Canvas API in 36 hours.",
    color: "pink",
  },
  {
    label: "Full-Stack",
    year: "2025",
    title: "Velvet Notes",
    body: "Local-first markdown journal with offline sync, keyboard shortcuts, and warm typography.",
    color: "yellow",
  },
  {
    label: "Design System",
    year: "2026",
    title: "Atelier Token Kit",
    body: "Figma-to-Tailwind token pipeline keeping colors, typography, and components in sync.",
    color: "blush",
  },
];

const experiences = [
  {
    category: "Internships",
    label: "Internship",
    icon: icons.internship,
    title: "Frontend Engineering Intern",
    subtitle: "Bloom Studio • Summer 2025",
    bullets: [
      "Built 14 accessible React & Tailwind UI components for the merchant dashboard.",
      "Cut bundle size by 22% and shipped micro-interactions for onboarding.",
    ],
    tags: ["React", "TypeScript"],
  },
  {
    category: "Hackathons",
    label: "Hackathon Winner",
    icon: icons.hackathon,
    title: "1st Place, TreeHacks",
    subtitle: "PetalSync • Feb 2025 (36 hrs)",
    bullets: [
      "Designed and coded a multiplayer moodboard canvas with live cursor reactions.",
      "Won Best Design Craft out of 240+ student teams.",
    ],
    tags: ["WebSockets", "Canvas API"],
  },
  {
    category: "Working Exp",
    label: "Working Exp",
    icon: icons.work,
    title: "Content Creation & Video",
    subtitle: "2025 – Present",
    bullets: [
      "Content Creator & Photographer producing lifestyle and beauty stories.",
      "Video Editor & Brand Ambassador crafting promotional short-form reels.",
    ],
    tags: ["Photography", "Video Edit"],
  },
];

const stories = [
  [
    "Analog Photo",
    "4 min read",
    "Why I Still Shoot 35mm Film",
    "Slowing down to 36 frames per roll changed how I compose digital reels and notice warm afternoon light.",
    "pink",
  ],
  [
    "Rituals",
    "3 min read",
    "Matcha & Analog Notes",
    "My weekend ritual of cafe hopping with a fountain pen to sketch UI ideas and script upcoming videos.",
    "yellow",
  ],
  [
    "Creative Code",
    "5 min read",
    "Floral Shaders & Code",
    "How I use math, Canvas API, and tiny weekend experiments to turn botanical shapes into interactive art.",
    "blush",
  ],
];

function Icon({ src, className = "" }: { src: string; className?: string }) {
  return <img alt="" aria-hidden="true" className={className} src={src} />;
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`official-logo ${className}`}>
      <img src="/assets/madiha-logo.png" alt="" aria-hidden="true" />
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  script,
  description,
}: {
  eyebrow: string;
  title: string;
  script?: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {title} {script && <span className="script">{script}</span>}
        </h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All (3)");
  const [detail, setDetail] = useState<Detail>(null);

  useEffect(() => {
    document.body.style.overflow = detail ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [detail]);

  useEffect(() => {
    const animatedElements = document.querySelectorAll(
      ".section-heading, .about-grid > *, .card, .skill-card, .phone, .story-card, .contact > *, footer > *",
    );
    animatedElements.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    animatedElements.forEach((element, index) => {
      (element as HTMLElement).style.setProperty("--reveal-delay", `${(index % 3) * 80}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const nav = [
    ["About", "about"],
    ["Education", "education"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Hobbies", "hobbies"],
  ];

  const openDetail = (title: string, label: string, body: string) =>
    setDetail({ title, label, body });

  return (
    <div className="site-shell">
      <header className="topbar">
        <a href="#top" className="brand" aria-label="Madiha Lasne home">
          <Logo />
          <span>Madiha Lasne</span>
        </a>
        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button outline desktop-talk" href="#contact">
          Let’s Talk
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <span className="pill outlined">
              <Icon src={icons.sparkle} /> CS ENGINEERING • CREATIVE TECH • STORYTELLING
            </span>
            <div className="hero-name">
              <h1>Madiha Lasne</h1>
              <Icon src={icons.flourish} />
            </div>
            <p>
              Computer Science Engineering student & creative storyteller building thoughtful
              software, mobile experiences, and playful visual narratives.
            </p>
            <div className="button-row">
              <a className="button primary" href="#projects">
                Explore My Projects <Icon src={icons.arrow} />
              </a>
              <a className="button secondary" href="#about">
                About Madiha
              </a>
            </div>
          </div>
        </section>

        <div className="ribbon">
          <span>COMPUTER SCIENCE ENGINEERING</span>
          <b>✦</b>
          <span>UI/UX & MOBILE CRAFT</span>
          <b>✦</b>
          <span>CONTENT & VISUALS</span>
          <b>✦</b>
          <span>MADIHA LASNE</span>
        </div>

        <section className="section beige" id="about">
          <div className="about-grid">
            <div>
              <span className="pill yellow">
                <Icon src={icons.about} /> ABOUT ME
              </span>
              <h2>
                hi, i’m <span className="script red">Madiha Lasne</span>
              </h2>
              <p className="lead">
                I’m a Computer Science Engineering student who loves building clean, expressive
                software and sharing stories through photography, video, and thoughtful design.
                Whether I’m debugging full-stack code or framing a reel, I care about making
                technology feel warm and human.
              </p>
              <div className="social-row">
                <a
                  className="mini-button dark"
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon src={icons.github} /> GitHub
                </a>
                <a
                  className="mini-button rose"
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon src={icons.linkedin} /> LinkedIn
                </a>
                <a
                  className="mini-button yellow"
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon src={icons.instagram} /> Instagram
                </a>
                <a className="mini-button outline" href="mailto:madiha.lasne@gmail.com">
                  <Icon src={icons.email} /> Email
                </a>
              </div>
            </div>
            <div className="portrait-collage">
              <div
                className="portrait-placeholder"
                role="img"
                aria-label="Portrait of Madiha Lasne"
              >
                <span>ML</span>
              </div>
              <div className="desk-placeholder" role="img" aria-label="Minimalist desk flatlay" />
              <blockquote>
                <span className="script">Madiha Lasne</span>
                <br />
                Engineering student turning curiosity into interactive products.
              </blockquote>
              <span className="portrait-label">CS Engineer & Creator</span>
            </div>
          </div>
        </section>

        <section className="section blush" id="education">
          <SectionTitle
            eyebrow="ACADEMIC JOURNEY"
            title="Educational background"
            description="From early curiosity in math and art to studying Computer Science Engineering."
          />
          <div className="card-grid three">
            {education.map((item) => (
              <article className="card education-card" key={item.label}>
                <div className="card-top">
                  <span className={`tag ${item.color}`}>{item.label}</span>
                  <Icon src={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p className="accent">{item.date}</p>
                <p>{item.body}</p>
                <div className="tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section ivory" id="skills">
          <div className="pill outlined">
            <Icon src={icons.skills} /> SKILLS & EXPERTISE
          </div>
          <SectionTitle
            eyebrow=""
            title="what i know &"
            script="how i learned it"
            description="A blend of engineering fundamentals and creative tools picked up through classes, hackathons, and late-night builds."
          />
          <div className="card-grid three skills-grid">
            {skills.map(([title, sub, icon, body, color]) => (
              <article className="skill-card" key={title}>
                <div className={`skill-icon ${color}`}>
                  {icon ? <Icon src={icon} /> : <b>Ps</b>}
                </div>
                <div>
                  <h3>{title}</h3>
                  <p className="accent tiny">{sub}</p>
                </div>
                <p>
                  <strong>How I learned:</strong> {body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <SectionTitle
            eyebrow="SELECTED BUILDS"
            title="Projects in mobile view"
            description="Tap any mobile screen below to preview its story—dedicated project deep-dive pages coming next."
          />
          <div className="phones">
            {projects.map((project) => (
              <button
                className="phone"
                key={project.title}
                onClick={() => openDetail(project.title, project.label, project.body)}
              >
                <div className="phone-status">
                  <span>9:41</span>
                  <Icon src={icons.phoneTop} />
                </div>
                <div className="phone-screen">
                  <div className="phone-art">
                    <span>{project.title.charAt(0)}</span>
                  </div>
                  <div className="card-top">
                    <span className={`tag ${project.color}`}>{project.label}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.body}</p>
                  <span className="project-link">Open Project Details</span>
                </div>
                <Icon src={icons.phoneBottom} className="phone-bottom" />
              </button>
            ))}
          </div>
        </section>

        <section className="section beige" id="experience">
          <div className="pill outlined">
            <Icon src={icons.experience} /> EXPERIENCE & MILESTONES
          </div>
          <SectionTitle eyebrow="" title="where i learned" script="& shipped" />
          <div className="filters" role="group" aria-label="Filter experience">
            {["All (3)", "Internships", "Hackathons", "Working Exp"].map((option) => (
              <button
                className={filter === option ? "active" : ""}
                key={option}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="card-grid three experience-grid">
            {experiences
              .filter((item) => filter === "All (3)" || item.category === filter)
              .map((item) => (
                <article className="card experience-card" key={item.title}>
                  <div className="card-top">
                    <span className="tag pink">{item.label}</span>
                    <Icon src={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="accent">{item.subtitle}</p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
          </div>
        </section>

        <section className="section blush" id="hobbies">
          <div className="pill outlined">
            <Icon src={icons.hobbies} /> OFF THE CLOCK • HOBBIES & ESSAYS
          </div>
          <SectionTitle eyebrow="" title="stories from my" script="hobbies" />
          <div className="story-grid">
            {stories.map(([label, time, title, body, color]) => (
              <article className="story-card" key={title}>
                <div className="story-art" aria-hidden="true">
                  <span>{title.charAt(0)}</span>
                </div>
                <div className="card-top">
                  <span className={`tag ${color}`}>{label}</span>
                  <span>{time}</span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
                <button onClick={() => openDetail(title, label, body)}>
                  Read Article <Icon src={icons.phoneBottom} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div>
            <p className="eyebrow">LET’S WORK TOGETHER</p>
            <h2>
              let’s create something <span className="script red">great.</span>
            </h2>
            <p className="lead">
              Whether you’re looking for a Computer Science Engineer to ship thoughtful web
              experiences or a creative partner for visual storytelling, I’d love to connect.
            </p>
            <a className="button primary" href="mailto:madiha.lasne@gmail.com">
              madiha.lasne@gmail.com <Icon src={icons.send} />
            </a>
          </div>
          <div className="contact-card">
            <span className="tag yellow">AVAILABLE FOR PROJECTS</span>
            <span className="script">Madiha Lasne</span>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <div>
            <strong>Madiha Lasne</strong>
            <p>
              Computer Science Engineering student & creative storyteller crafting thoughtful
              software, mobile interfaces, and visual narratives.
            </p>
          </div>
        </div>
        <div>
          <strong>Portfolio</strong>
          <a href="#about">About Me</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills & Tools</a>
          <a href="#experience">Experience</a>
        </div>
        <div>
          <strong>Projects</strong>
          <a href="#projects">All Projects</a>
          <a href="#projects">PetalSync Canvas</a>
          <a href="#projects">Velvet Notes</a>
          <a href="#hobbies">Hobby Stories</a>
        </div>
        <div>
          <strong>Connect</strong>
          <a href="https://github.com/">GitHub</a>
          <a href="https://linkedin.com/">LinkedIn</a>
          <a href="https://instagram.com/">Instagram</a>
          <a href="mailto:madiha.lasne@gmail.com">Email Madiha</a>
        </div>
        <p className="copyright">© 2026 Madiha Lasne. All rights reserved.</p>
      </footer>

      {detail && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDetail(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close details"
              onClick={() => setDetail(null)}
            >
              ×
            </button>
            <span className="tag pink">{detail.label}</span>
            <h2 id="modal-title">{detail.title}</h2>
            <p>{detail.body}</p>
            <p className="modal-note">
              A full case study is coming soon. In the meantime, let’s talk about the process,
              craft, and lessons behind this piece.
            </p>
            <a className="button primary" href="mailto:madiha.lasne@gmail.com">
              Ask me about it <Icon src={icons.send} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";
import myFace from "./assets/myFace.jpeg";
import brunsjDesktop from "./assets/work/brunsj-desktop.png";
import brunsjMobile from "./assets/work/brunsj-mobile.png";
import kleaDesktop from "./assets/work/klea-desktop.png";
import kleaMobile from "./assets/work/klea-mobile.png";
import shuttlDesktop from "./assets/work/myshuttl-desktop.png";
import shuttlMobile from "./assets/work/myshuttl-mobile.png";
import utDesktop from "./assets/work/utadmin-desktop.png";
import utMobile from "./assets/work/utadmin-mobile.png";
import { Tile } from "./tiles.jsx";
import { C, stripBackground } from "./tileTokens.js";

// ─── ICONS ───────────────────────────────────────────────────────────────────

const Arrow = ({ up }) => (
  <svg className="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
    {up ? <path d="M6 14L14 6M7 6h7v7" /> : <path d="M3 10h13M11 5l5 5-5 5" />}
  </svg>
);

const Strip = ({ motif = "star", ground = C.teal, figure = C.ochre, dot = C.bone, className = "" }) => (
  <div className={`strip ${className}`} style={{ backgroundImage: stripBackground({ motif, ground, figure, dot }) }} aria-hidden="true" />
);

// ─── NAV ─────────────────────────────────────────────────────────────────────

const NAV = [["Work", "work"], ["Services", "services"], ["About", "about"], ["Experience", "experience"]];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = e => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 880 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-bar">
        <a href="#top" className="brand" onClick={close} aria-label="Teja, back to top">
          <Tile motif="star" className="brand-tile" />
          <span>Teja<i>.</i></span>
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {NAV.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>
        <a href="#contact" className="btn btn--red nav-cta" onClick={close}>Hire me</a>
        <button
          type="button" className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(o => !o)}
        >
          <span /><span />
        </button>
      </div>

      <div id="menu" className="menu" hidden={!open}>
        <ul>
          {[...NAV, ["Contact", "contact"]].map(([label, id], i) => (
            <li key={id} style={{ "--i": i }}>
              <a href={`#${id}`} onClick={close}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="https://wa.me/6281335345484" className="btn btn--red menu-cta" target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp <Arrow up />
        </a>
      </div>
    </header>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

// 4×4 floor; the portrait takes a 3×3 block and flat geometric pieces wrap it
// in an L. Each piece is asymmetric, so a quarter turn always shows.
// [row, col, rotation, motif, ground, figure, dot]
const FLOOR = [
  [0, 0, 0, "quarter", C.teal, C.ochre],
  [1, 0, 90, "semi", C.ink, C.boneLight],
  [2, 0, 0, "diag", C.ochre, C.tealDeep],
  [3, 0, 180, "quarter", C.boneLight, C.teal],
  [3, 1, 0, "arch", C.tealDeep, C.ochre, C.boneLight],
  [3, 2, 270, "semi", C.ochre, C.ink],
  [3, 3, 90, "diag", C.teal, C.boneLight],
];

function Floor() {
  const [turns, setTurns] = useState(() => FLOOR.map(([, , r]) => r));
  const [active, setActive] = useState(0);
  const turn = i => setTurns(t => t.map((v, j) => (j === i ? v + 90 : v)));

  // One tab stop for the whole floor; arrow keys walk between tiles.
  const STEP = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] };
  const onKey = (e, i) => {
    const d = STEP[e.key];
    if (!d) return;
    e.preventDefault();
    let [r, c] = FLOOR[i];
    for (let n = 0; n < 4; n++) {
      r = (r + d[0] + 4) % 4; c = (c + d[1] + 4) % 4;
      const j = FLOOR.findIndex(([rr, cc]) => rr === r && cc === c);
      if (j !== -1) {
        setActive(j);
        e.currentTarget.parentElement.querySelectorAll(".floor-tile")[j].focus();
        return;
      }
    }
  };

  return (
    <div className="floor-wrap">
      <div className="floor" role="group" aria-label="Tile floor: use arrow keys to move, Enter to turn a tile">
        {FLOOR.map(([row, col], i) => (
          <button
            key={`${row}-${col}`}
            type="button"
            className="floor-tile"
            style={{ gridRow: row + 1, gridColumn: col + 1, "--i": i }}
            onClick={() => { setActive(i); turn(i); }}
            onKeyDown={e => onKey(e, i)}
            tabIndex={i === active ? 0 : -1}
            aria-label={`Turn tile, row ${row + 1}, column ${col + 1}`}
          >
            <span className="floor-turn" style={{ transform: `rotate(${turns[i]}deg)` }}>
              <Tile motif={FLOOR[i][3]} ground={FLOOR[i][4]} figure={FLOOR[i][5]} dot={FLOOR[i][6]} />
            </span>
          </button>
        ))}
        <figure className="floor-portrait">
          <img src={myFace} alt="Christian Teja Pranata" width="600" height="600" decoding="async" fetchPriority="high" />
        </figure>
      </div>
      <p className="floor-note">Tap a tile to turn it.</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1><span>Websites</span> <span>built by hand,</span> <span>piece by piece.</span></h1>
          <p className="hero-lead">
            I'm <strong>Christian Teja Pranata</strong>, a web developer in Surabaya. I design and
            hand-code landing pages that load fast, look right on every phone, and get people to message you.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn--red btn--lg">Start a project <Arrow /></a>
            <a href="#work" className="btn btn--line btn--lg">See my work</a>
          </div>
          <ul className="hero-facts">
            <li><span className="dot dot--live" />Open for freelance</li>
            <li>Based in Surabaya</li>
            <li>Studying at <a href="https://istts.ac.id" target="_blank" rel="noopener noreferrer">iSTTS</a></li>
          </ul>
        </div>
        <Floor />
      </div>
    </section>
  );
}

// ─── WORK ────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: "myshuttl",
    title: "myshuttl",
    kind: "Web app · Badminton session host",
    link: "https://myshuttl.vercel.app",
    desc: "A web app for badminton groups. Hosts set up their weekly sessions, players join with a four-digit code, and the app keeps games fair while tracking each player's matches, wins and play time. Play more, wait less.",
    tags: ["Next.js", "React", "Web app"],
    desktop: shuttlDesktop,
    mobile: shuttlMobile,
  },
  {
    id: "brunsj",
    title: "Brunsj Bake House",
    kind: "Bakery storefront · Surabaya",
    link: "https://brunsj-site.vercel.app",
    desc: "A warm storefront for a local cheesecake bakery: menu, daily specials, opening hours for both outlets, and the brand story, designed to make people visit the shop.",
    tags: ["React", "CSS animation", "Responsive"],
    desktop: brunsjDesktop,
    mobile: brunsjMobile,
  },
  {
    id: "klea",
    title: "Flovia Klea",
    kind: "Model & actress portfolio",
    link: "https://porto-klea.vercel.app",
    desc: "An editorial portfolio for a model and performer, with full-bleed photography, a lookbook grid and quiet typography that lets the pictures lead.",
    tags: ["HTML", "CSS", "JavaScript"],
    desktop: kleaDesktop,
    mobile: kleaMobile,
  },
  {
    id: "ut",
    title: "UT Admin",
    kind: "Lecturer dashboard · Universitas Terbuka",
    link: "",
    desc: "An admin dashboard for managing faculty: search and filter lecturers by department and status, see their courses and class assignments at a glance, and add new lecturers. The table turns into a card list on phones.",
    tags: ["React", "Tailwind CSS", "Dashboard"],
    desktop: utDesktop,
    mobile: utMobile,
  },
];

function Project({ p, flip }) {
  return (
    <article className={`project${flip ? " project--flip" : ""}`} data-wipe>
      <div className="project-media">
        <div className="frame">
          {["tl", "tr", "bl", "br"].map(k => <Tile key={k} motif="star" className={`frame-corner frame-corner--${k}`} />)}
          <img className="shot-desktop" src={p.desktop} alt={`${p.title} on desktop`} width="1440" height="900" loading="lazy" decoding="async" />
          <img className="shot-mobile" src={p.mobile} alt={`${p.title} on a phone`} width="390" height="844" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p className="project-kind">{p.kind}</p>
        <p>{p.desc}</p>
        <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
        {p.link ? (
          <a className="link-arrow" href={p.link} target="_blank" rel="noopener noreferrer">
            Visit the live site <Arrow up />
          </a>
        ) : (
          <p className="private-note">Private client project, so there's no public link. Screenshots use sample data.</p>
        )}
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <header className="section-head">
          <h2>Selected work</h2>
          <p>Real sites for real people. Each one designed and written line by line, then tested on phones first.</p>
        </header>
        <div className="projects">
          {PROJECTS.map((p, i) => <Project key={p.id} p={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES ────────────────────────────────────────────────────────────────

const SERVICES = [
  { title: "Landing page design & build", desc: "A page that explains what you sell in seconds and looks good on every device. Designed and coded from scratch.", tag: "HTML · CSS · React", motif: "star" },
  { title: "Mobile-first layouts", desc: "Most of your visitors are on a phone. I build for the small screen first, then let it grow to tablet and desktop.", tag: "Responsive · Fluid", motif: "band" },
  { title: "Fast, light pages", desc: "Clean code with nothing extra, so pages open quickly on mobile data and rank better in search.", tag: "Performance · SEO", motif: "half" },
  { title: "Custom React components", desc: "Menus, galleries, sliders, booking or contact forms, built to fit your page rather than bolted on.", tag: "React · Hooks", motif: "petal" },
  { title: "Layouts that lead to action", desc: "Clear order and hierarchy that walks visitors toward the one thing you want them to do: call, order, or book.", tag: "UX · Conversion", motif: "ring" },
  { title: "Revisions & support", desc: "Revision rounds are included, and I stay reachable after launch to fix and update things.", tag: "Revisions · Aftercare", motif: "star" },
];

function Services() {
  return (
    <section id="services" className="section section--teal">
      <Strip ground={C.tealDeep} figure={C.ochre} dot={C.bone} />
      <div className="wrap">
        <header className="section-head">
          <h2>What I can build for you</h2>
          <p>Everything you need to get a small business online properly, from the first sketch to the last fix.</p>
        </header>
        <ul className="services">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="service">
              <Tile motif={s.motif} className="service-tile" ground={C.tealDeep} figure={i % 2 ? C.bone : C.ochre} dot={i % 2 ? C.ochre : C.bone} />
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <small>{s.tag}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ─── PROCESS ─────────────────────────────────────────────────────────────────

const STEPS = [
  { title: "Discovery", body: "A short chat about your business, your customers, and what the page needs to do." },
  { title: "Build & refine", body: "I design and code the page and send you a live preview link. You give feedback, I refine it until it feels right." },
  { title: "Delivery", body: "You get a live site and clean, organised source files, with notes on how to update it." },
];

function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap process">
        <header className="section-head process-head">
          <h2>How we'll work together</h2>
          <p>Three steps, no surprises. You see a live preview the whole way through.</p>
          <a href="#contact" className="btn btn--red">Start with step one <Arrow /></a>
        </header>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step">
              <div className="step-tile" aria-hidden="true">
                <Tile motif="band" ground={C.teal} figure={C.ochre} dot={C.bone} style={{ transform: `rotate(${i % 2 ? 90 : 0}deg)` }} />
                <span>{i + 1}</span>
              </div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

const STACK = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Vite", "Figma", "Git", "Responsive design", "EmailJS"];

function About() {
  return (
    <section id="about" className="section section--ochre">
      <Strip motif="band" ground={C.ochre} figure={C.teal} />
      <div className="wrap about">
        <div className="about-text">
          <h2>Hi, I'm Teja.</h2>
          <p className="about-lead">
            I build landing pages for small businesses and founders who need more than a page that looks decent.
            They need a page that gets people to act.
          </p>
          <p>
            I'm a student at{" "}
            <a href="https://istts.ac.id" target="_blank" rel="noopener noreferrer">Institut Sains dan Teknologi Terpadu Surabaya</a>,
            sharpening my craft in class while building real projects for real clients outside of it.
            Every project is hand-coded with HTML, CSS and React. No page builders, no templates, just lean code
            built around one goal: turning visitors into enquiries. So far I've completed more than five projects this way.
          </p>
        </div>
        <div className="about-stack">
          <h3>Tools I use every day</h3>
          <ul className="stack">
            {STACK.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <header className="section-head">
          <h2>Experience & education</h2>
        </header>
        <ol className="timeline">
          <li className="entry">
            <div className="entry-when">
              <span className="now"><span className="dot dot--live" />Now</span>
              <span>Feb 2026 – Present</span>
              <span>Contract · On site</span>
            </div>
            <div className="entry-body">
              <h3>Assistant to Vice Rector</h3>
              <p className="entry-org">
                <a href="https://istts.ac.id" target="_blank" rel="noopener noreferrer">Institut Sains dan Teknologi Terpadu Surabaya (iSTTS)</a> · Surabaya
              </p>
              <p>
                I assist the Vice Rector with academic, administrative and strategic initiatives that support
                the university's development and day-to-day operations.
              </p>
              <ul className="bullets">
                <li>Produce promotional videos and digital content for university branding and outreach.</li>
                <li>Coordinate with internal departments and external stakeholders so projects run smoothly.</li>
                <li>Help plan and carry out academic, promotional and special projects for the Office of the Vice Rector.</li>
              </ul>
            </div>
          </li>
          <li className="entry">
            <div className="entry-when">
              <span>Currently enrolled</span>
              <span>Education</span>
            </div>
            <div className="entry-body">
              <h3>College student</h3>
              <p className="entry-org">
                <a href="https://istts.ac.id" target="_blank" rel="noopener noreferrer">Institut Sains dan Teknologi Terpadu Surabaya (iSTTS)</a> · Surabaya
              </p>
              <p>Studying while taking on freelance web projects for local businesses and individuals.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

const LINKS = [
  { kind: "WhatsApp", label: "+62 813-3534-5484", href: "https://wa.me/6281335345484" },
  { kind: "Email", label: "xtian120907@gmail.com", href: "mailto:xtian120907@gmail.com" },
  { kind: "LinkedIn", label: "Christian Teja Pranata", href: "https://www.linkedin.com/in/christian-teja-pranata-014316382" },
  { kind: "Threads", label: "@c.teja08", href: "https://www.threads.com/@c.teja08" },
  { kind: "GitHub", label: "kaidennxyz", href: "https://github.com/kaidennxyz" },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message || status === "sending") return;
    setStatus("sending");
    emailjs
      .send("service_ujet3qw", "template_z7ohboc", { name: form.name, email: form.email, message: form.message }, "zgOoGWq3XjT0aKHtv")
      .then(() => setStatus("sent"))
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="section section--ink">
      <Strip ground={C.ink} figure={C.teal} dot={C.ochre} />
      <div className="wrap contact">
        <div className="contact-intro">
          <h2>Let's build your page.</h2>
          <p>
            Tell me about your business and what you need. I usually reply within one to two days,
            or message me on WhatsApp for a faster answer.
          </p>
          <ul className="contact-links">
            {LINKS.map(({ kind, label, href }) => (
              <li key={kind}>
                <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <small>{kind}</small>
                  <span>{label}</span>
                  <Arrow up />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {status === "sent" ? (
          <div className="sent" role="status">
            <Tile motif="petal" className="sent-tile" ground={C.teal} figure={C.ochre} dot={C.bone} />
            <h3>Message sent.</h3>
            <p>Thanks for reaching out. I'll get back to you within one to two business days.</p>
            <button type="button" className="btn btn--line-light" onClick={() => { setForm({ name: "", email: "", message: "" }); setStatus("idle"); }}>
              Send another message
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} aria-busy={status === "sending"}>
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Budi Santoso" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email address</label>
              <input id="f-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@yourbusiness.com" autoComplete="email" inputMode="email" required />
            </div>
            <div className="field">
              <label htmlFor="f-message">About your project</label>
              <textarea id="f-message" name="message" value={form.message} onChange={handleChange} rows={5} required
                placeholder="I run a coffee shop in Surabaya and need a landing page with our menu and location…" />
            </div>
            {status === "error" && (
              <p className="form-error" role="alert">
                The message didn't send. Check your connection and try again, or reach me on WhatsApp.
              </p>
            )}
            <button type="submit" className="btn btn--red btn--lg btn--block" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : <>Send message <Arrow /></>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-word" aria-hidden="true">Teja<i>.</i></p>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} Christian Teja Pranata. Designed and hand-coded in Surabaya.</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────────────

// Project frames wipe open once as they enter the viewport.
function useWipe() {
  useEffect(() => {
    // Automated browsers (link previews, crawlers, screenshot tools) get the
    // finished page: no scroll happens there, so nothing should wait for one.
    if (navigator.webdriver) {
      document.documentElement.classList.add("still");
      document.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = "eager"; });
      return;
    }
    const els = document.querySelectorAll("[data-wipe]");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("can-wipe");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Portfolio() {
  useWipe();
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

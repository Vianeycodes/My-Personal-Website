import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Code2, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const projects = [
  { name: "EchoRep", tag: "AI · Hackathon", description: "A Gemini-powered simulation platform for practicing high-pressure emergency-service calls.", href: "https://github.com/kevin1015wang/echoRep" },
  { name: "Here to Help", tag: "Independent · Web", description: "A support-focused resource site for people affected by a loved one’s alcoholism.", href: "https://vianeycodes.github.io/Alcoholic-loved-one/" },
  { name: "SMC Grade Predictor", tag: "Team · Full stack", description: "A student tool that estimates grades using transcript and professor information.", href: "https://smc-grade-predictor-test.onrender.com/" }
];

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> Available for internships & select freelance projects</div>
          <h1>Turning ideas into <span className="gradient-text">software that matters.</span></h1>
          <p className="hero-lede">I’m Vianey Jimenez—a Computer Science student, AI builder, and full-stack web developer creating thoughtful digital products for real people.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects">View my work <ArrowRight size={17}/></Link>
            <Link className="button secondary" href="/contact">Let’s build together</Link>
            <a className="button ghost" href="/Vianey-Jimenez-Resume.pdf" download><Download size={17}/> Resume</a>
          </div>
          <div className="social-row"><a href="https://github.com/VianeyCodes"><Github size={19}/> GitHub</a><a href="https://linkedin.com/in/VianeyCodes"><Linkedin size={19}/> LinkedIn</a></div>
        </div>
        <div className="code-window" aria-label="Animated code preview">
          <div className="window-bar"><span/><span/><span/><small>vianey.ts</small></div>
          <pre><code>{`const vianey = {\n  role: "Software Engineer",\n  focus: ["AI", "Web", "Impact"],\n  currentlyBuilding: () => {\n    return ideas.map(idea =>\n      ship(idea, { empathy: true })\n    );\n  }\n};\n\n// Create more. Consume less.`}</code></pre>
          <div className="terminal-line"><span>➜</span> portfolio git:(main) <b>npm run build</b><i>✓ ready to ship</i></div>
        </div>
      </section>

      <section className="stats-strip"><div className="container stats-grid"><div><strong>5+</strong><span>Projects shipped</span></div><div><strong>48h</strong><span>Hackathon prototype</span></div><div><strong>3</strong><span>Leadership roles</span></div><div><strong>2028</strong><span>CS degree target</span></div></div></section>

      <section className="section container">
        <Reveal><div className="section-heading"><span>01 / Selected work</span><h2>Projects grounded in real problems.</h2><p>I build to learn, but also to support people, strengthen communities, and make complicated experiences easier.</p></div></Reveal>
        <div className="project-grid">{projects.map((project, index) => <Reveal key={project.name} delay={index*.08}><a className="project-card" href={project.href} target="_blank" rel="noreferrer"><span>{project.tag}</span><h3>{project.name}</h3><p>{project.description}</p><b>Explore project <ArrowRight size={16}/></b></a></Reveal>)}</div>
        <Link href="/projects" className="text-link">See all projects <ArrowRight size={16}/></Link>
      </section>

      <section className="section container split-section">
        <Reveal><div><span className="kicker">About</span><h2>Software shaped by lived experience.</h2></div></Reveal>
        <Reveal delay={.1}><div className="bio-copy"><p>I’m a Computer Science student at California State University, Bakersfield with associate degrees in Computer Science and General Science from Santa Monica College. I’m especially drawn to AI, full-stack development, and software that improves access to information and support.</p><p>My work is personal. I built a resource site for families affected by alcoholism, and I’m developing ideas inspired by my experience as a mother—including tools for children with speech delays and a low-cost marketplace for parents.</p><p>My goal is not to collect projects. It is to become the kind of engineer who listens closely, works well with others, and turns meaningful ideas into dependable products.</p></div></Reveal>
      </section>

      <section className="section container">
        <Reveal><div className="section-heading"><span>02 / What I do</span><h2>Engineering, design, and practical execution.</h2></div></Reveal>
        <div className="service-grid"><article><Code2/><h3>Software Engineering</h3><p>Accessible, responsive interfaces and thoughtfully structured applications.</p></article><article><Sparkles/><h3>AI Prototyping</h3><p>LLM-powered experiences, agent workflows, and rapid proof-of-concept development.</p></article><article><BriefcaseBusiness/><h3>Business Websites</h3><p>Modern websites that clearly communicate value and turn visitors into inquiries.</p></article></div>
      </section>

      <section className="section container github-panel">
        <div><span className="kicker">Open source activity</span><h2>Building in public on GitHub.</h2><p>Explore my repositories, class work, experiments, and projects as they evolve.</p><a className="button secondary" href="https://github.com/VianeyCodes" target="_blank" rel="noreferrer"><Github size={17}/> View GitHub</a></div>
        <img src="https://ghchart.rshah.org/e879b9/VianeyCodes" alt="VianeyCodes GitHub contribution chart" />
      </section>

      <section className="cta-section container"><div><span>Have a project or opportunity?</span><h2>Let’s build something useful.</h2></div><Link className="button primary" href="/contact">Start a conversation <ArrowRight size={17}/></Link></section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Briefcase, Code2, Layout, RefreshCcw, Rocket } from "lucide-react";
export const metadata: Metadata = { title: "Services" };
const services = [
  [Layout, "Business Websites", "Clear, mobile-friendly websites for small businesses that need a professional home online."],
  [Briefcase, "Portfolio Websites", "Personal brands and portfolios designed to help students, creators, and professionals stand out."],
  [Rocket, "Landing Pages", "Focused pages for launches, services, waitlists, and campaigns that guide visitors toward one action."],
  [Code2, "Web Applications", "Custom interactive experiences and lightweight internal tools built around a defined workflow."],
  [Bot, "AI Integrations", "Practical AI features such as guided assistants, content workflows, and prototype experiences."],
  [RefreshCcw, "Maintenance", "Ongoing content updates, bug fixes, and small improvements for existing websites."]
];
export default function ServicesPage(){return <div className="page container"><header className="page-header"><span className="kicker">Freelance services</span><h1>Modern websites without the agency-sized complexity.</h1><p>I work with small businesses and individuals who need a clear, polished digital presence and a developer who explains the process.</p></header><div className="service-page-grid">{services.map(([Icon,title,copy]: any)=><article key={title}><Icon/><h2>{title}</h2><p>{copy}</p></article>)}</div><section className="process"><span className="kicker">Simple process</span><div className="process-grid"><article><b>01</b><h3>Discover</h3><p>We define the audience, goal, content, budget, and timeline.</p></article><article><b>02</b><h3>Design & build</h3><p>I create the experience, share progress, and refine it with your feedback.</p></article><article><b>03</b><h3>Launch</h3><p>Your site is deployed, connected to your accounts, and ready for visitors.</p></article></div></section><section className="cta-section"><div><span>Ready to discuss your website?</span><h2>Tell me what you’re building.</h2></div><Link className="button primary" href="/contact">Request a project <ArrowRight size={17}/></Link></section></div>}

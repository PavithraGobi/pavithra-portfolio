import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Github, Linkedin, Mail, Download, MapPin, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import Nav from "@/components/Nav";
import CopyEmail from "@/components/CopyEmail";
import Extras from "@/components/Extras";
import Count from "@/components/Count";
import Fx from "@/components/Fx";
import CaseStudy from "@/components/CaseStudy";
import { site, projects, skills, experience, topSkills } from "@/data/portfolio";

async function repoInfo(repo?: string) {
  if (!repo) return null;
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(`https://api.github.com/repos/${new URL(repo).pathname.slice(1)}`, {
      next: { revalidate: 3600 }, headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) return null;
    const d = await res.json();
    if (d.private) return null;
    return [d.language, d.stargazers_count > 0 && `${d.stargazers_count} stars`, `updated ${new Date(d.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}`].filter(Boolean).join(", ");
  } catch { return null; }
}

export default async function Home() {
  const info = await Promise.all(projects.map((p) => repoInfo(p.repo)));
  const hasResume = existsSync(path.join(process.cwd(), "public/resume.pdf"));
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: site.role, url: site.url, sameAs: [site.github, site.linkedin] };
  return (
    <>
      <Fx />
      <Extras />
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <Nav name={site.name} hasResume={hasResume} />
      <main id="main" className="wrap">
        <section id="signal" className="grid items-center gap-10 py-20 lg:grid-cols-2">
          <div className="stagger">
            <p className="eyebrow">01 / Signal</p>
            <p className="accent">Open to AI / Full-Stack opportunities</p>
            <h1>{site.name}</h1>
            <p className="text-xl">{site.role}</p>
            <p className="my-5 text-2xl font-semibold">I build practical AI products for real student and language problems.</p>
            <p className="muted">Final-year CSE student working across React, FastAPI and Supabase, with retrieval and NLP features.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn primary" data-magnetic href="#work">View Projects</a>
              {hasResume && <a className="btn" data-magnetic href="/resume.pdf" download><Download size={18} />Download Resume</a>}
              <a className="btn" href={site.github} rel="noopener noreferrer"><Github size={18} />GitHub</a>
              <a className="btn" href={site.linkedin} rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
            </div>
          </div>
          <svg className="wave lg:col-span-2" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden>
            <path className="noisy" pathLength={1} d="M0 30 L15 8 L28 52 L40 18 L55 47 L68 5 L82 40 L98 16 L112 50 L128 22 L145 42 L162 20 L180 36 C210 8 240 8 270 30 S330 52 360 30 S420 8 450 30 S510 52 540 30 S580 20 600 30" />
            <path className="clean" d="M0 30 C50 8 100 8 150 30 S250 52 300 30 S400 8 450 30 S550 52 600 30" />
          </svg>
          <figure className="panel lg:col-start-2 lg:row-start-1">
            <figcaption className="eyebrow">Quick facts</figcaption>
            <ul className="contacts">
              {["B.Tech CSE, graduating 2027", "CGPA 7.86/10 (up to 6th semester)", `${experience.length} internships`, site.availability].map((f) => <li key={f}>{f}</li>)}
            </ul>
          </figure>
        </section>

        <div className="bento md:grid-cols-3">
          <p><Count to={projects.filter((p) => p.live).length} />live projects</p>
          <p><Count to={0.933} decimals={3} />best F1 in CyberShield evaluation, not a production measure</p>
          <p><Count to={experience.length} />internships</p>
        </div>

        <section id="work">
          <p className="eyebrow">02 / Work</p>
          <h2>Selected work</h2>
          {projects.map((p, i) => {
            const shot = existsSync(path.join(process.cwd(), "public/projects", p.image));
            return (
              <Reveal key={p.name}>
                <article className="project" data-tilt>
                  <div className="shot">
                    {shot ? <Image src={`/projects/${p.image}`} alt={`${p.name} screenshot`} fill sizes="(min-width:1024px) 500px, 100vw" className="object-cover object-top" /> : <span className="muted">{p.name} screenshot coming soon</span>}
                  </div>
                  <div>
                    <p className="eyebrow">Fig. 0{i + 1}</p>
                    <h3>{p.name}</h3>
                    {info[i] && <p className="muted text-sm">{info[i]}</p>}
                    <p>{p.built}</p>
                    <ul className="pills">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                    <CaseStudy name={p.name}>
                      <p className="mt-3"><strong>Problem: </strong>{p.problem}</p>
                      <p><strong>What I built: </strong>{p.built}</p>
                      {p.challenge && <p><strong>Challenge and fix: </strong>{p.challenge}</p>}
                      <p><strong>Tech: </strong>{p.stack.join(", ")}</p>
                      <p className="accent"><strong>What this proves: </strong>{p.proves}</p>
                    </CaseStudy>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {p.live && <a className="btn primary" href={p.live} rel="noopener noreferrer">{p.liveLabel ?? "Live demo"}</a>}
                      {p.repo ? <a className="btn" href={p.repo} rel="noopener noreferrer">GitHub code</a> : <span className="muted">Private repository — demo available on request.</span>}
                    </div>
                    {p.note && <p className="muted mt-2 text-sm">{p.note}</p>}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </section>

        <section id="about">
          <p className="eyebrow">Who I am</p>
          <h2>About</h2>
          <p>I am a final-year CSE student who builds and deploys AI and full-stack products. I am looking for a startup or product team where I can ship real work and keep growing.</p>
        </section>

        <section id="experience">
          <p className="eyebrow">03 / Trace</p>
          <h2>Experience and education</h2>
          <ol className="timeline">
            {[...experience.map((e) => ({ title: `${e.role}, ${e.org}`, when: e.when, text: e.text })),
              { title: "BTech CSE, Women’s Engineering College, Puducherry", when: "Graduating 2027", text: "CGPA 7.86/10 (up to 6th semester)." }].map((t) => (
              <li key={t.title}><Reveal><p className="muted">{t.when}</p><h3>{t.title}</h3><p>{t.text}</p></Reveal></li>
            ))}
          </ol>
        </section>

        <section id="skills">
          <p className="eyebrow">04 / Stack</p>
          <h2>Skills</h2>
          {topSkills.map((row, n) => (
            <div key={n} className={n ? "marquee reverse" : "marquee"} aria-hidden>
              <div>{[0, 1].map((c) => row.map((t) => <span key={`${c}${t}`}>{t}</span>))}</div>
            </div>
          ))}
          <dl>{Object.entries(skills).map(([k, v]) => <div key={k} className="row"><dt>{k}</dt><dd><ul className="pills">{v.split(", ").map((t) => <li key={t}>{t}</li>)}</ul></dd></div>)}</dl>
        </section>

        <section id="certifications">
          <h2>Certifications</h2>
          <ul className="contacts">
            {["NPTEL Elite: Internet Crime and Cybersecurity (2026)", "NPTEL Elite: Cloud Computing (2025)", "NPTEL Elite: Soft Skill Development (2026)", "Kaggle: Feature Engineering", "Microsoft and LinkedIn Learning: Career Essentials in Generative AI", "Forage job simulation: Tata GenAI Data Analytics", "Forage job simulation: Deloitte Data Analytics"].map((c) => {
              const id = c.includes("Cybersecurity") ? "NOC26LW01S16370122604744728" : c.includes("Soft Skill") ? "NOC26HS54S66600055603282482" : c.includes("Cloud") ? "NPTEL25CS107S36670082310712470" : "";
              const url = id ? `https://nptel.ac.in/noc/E_Certificate/${id}`
                : c.startsWith("Kaggle") ? "https://www.kaggle.com/learn/certification/pavithragobi/feature-engineering"
                : c.startsWith("Microsoft") ? "https://www.linkedin.com/learning/certificates/669f0734321180c0bd95753f9dd0fe03e73ceaefd2df89948eb8a8bf73406fed" : "";
              return <li key={c}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{c}<ExternalLink size={16} aria-hidden className="ml-2 inline" /><span className="sr-only"> (verify certificate, opens in a new tab)</span></a> : c}</li>;
            })}
          </ul>
        </section>

        <section id="contact">
          <div>
            <p className="eyebrow">05 / Contact</p>
            <h2>Let’s talk</h2>
            <p>{site.availability}.</p>
            {site.email && <div className="flex gap-3"><a className="btn primary" href={`mailto:${site.email}`}>Email me</a><CopyEmail email={site.email} /></div>}
            {hasResume && <p className="mt-3"><a className="btn" href="/resume.pdf" download>Resume</a></p>}
            <ul className="contacts">
              <li><MapPin size={18} />{site.location}</li>
              <li><Linkedin size={18} /><a href={site.linkedin} rel="noopener noreferrer">LinkedIn</a></li>
              <li><Github size={18} /><a href={site.github} rel="noopener noreferrer">GitHub</a></li>
              {site.email && <li><Mail size={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            </ul>
          </div>
        </section>
      </main>
      <footer className="wrap py-8 muted">© {new Date().getFullYear()} {site.name}. Built with Next.js.</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

import { useEffect, useState } from "react";
import { me, experience, projects, skills, certs, education } from "./data";

const Card = ({ title, sub, children }) => (
  <article className="card"><h2>{title}</h2><p>{sub}</p>{children}</article>
);
const Tags = ({ list }) => <p className="tags">{list.map(t => <span key={t}>{t}</span>)}</p>;

const pages = {
  About: () => <><h1>{me.role}</h1><p>{me.intro}</p></>,
  Experience: () => experience.map(j => (
    <Card key={j.company} title={j.role} sub={`${j.company}, ${j.dates}`}>
      <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
    </Card>)),
  Projects: () => projects.map(p => (
    <Card key={p.title} title={p.title} sub={p.text}>
      <Tags list={p.tags} /><a href={p.link}>GitHub profile</a>
    </Card>)),
  Skills: () => Object.entries(skills).map(([name, list]) => (
    <Card key={name} title={name}><Tags list={list} /></Card>)),
  Training: () => certs.map(c => <Card key={c.name} title={c.name} sub={`${c.by}, ${c.year}`} />),
  Education: () => education.map(e => <Card key={e.degree} title={e.degree} sub={`${e.college}, ${e.dates}`} />),
  Contact: () => <><h1>Let's connect.</h1>
    <p><a href={`mailto:${me.email}`}>{me.email}</a></p>
    <p><a href={me.linkedin}>LinkedIn</a></p><p><a href={me.github}>GitHub</a></p></>
};

const current = () => pages[location.hash.slice(1)] ? location.hash.slice(1) : "About";

export default function App() {
  const [page, setPage] = useState(current);
  useEffect(() => {
    const change = () => setPage(current());
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);
  const View = pages[page];
  return (<>
    <header><b>{me.name}</b>
      <nav>{Object.keys(pages).map(p => <a key={p} href={`#${p}`}>{p}</a>)}
        <a href={me.resume} target="_blank">Resume</a></nav>
    </header>
    <main><View /></main>
  </>);
}

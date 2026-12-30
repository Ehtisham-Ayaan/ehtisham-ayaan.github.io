// Turns content.mjs into the designed two-page CV.
import { cv } from "./content.mjs";

const e = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/AI-generated/g, "<span style=\"white-space:nowrap\">$&</span>");
const each = (list, fn) => list.map(fn).join("\n");
const bullets = (points) => `<ul>${each(points, (p) => `<li class="b">${e(p)}</li>`)}</ul>`;
const link = (l) => (l ? `<a class="link" href="${l.href}">${l.text}</a>` : "");

const project = (p) => p.line
  ? `<p class="line"><b>${e(p.name)}</b> ${e(p.line)}</p>`
  : `<div class="project"><h4>${e(p.name)} <span>${e(p.kind)}</span></h4>${bullets(p.points)}</div>`;

const job = (j) => `<div class="job">
  <div class="row"><h3>${e(j.company)}</h3><span class="when">${j.when}</span></div>
  <p class="title">${e(j.title)}</p>
  ${bullets(j.points)}
  ${j.projects ? (j.projects[0].line ? `<div class="project">${each(j.projects, project)}</div>` : each(j.projects, project)) : ""}
</div>`;

const css = `
/* Fixed-weight cuts of fonts/archivo.woff2, so the PDF embeds real, selectable text */
@font-face{font-family:Body;src:url(archivo-regular.woff2);font-weight:400}
@font-face{font-family:Body;src:url(archivo-semibold.woff2);font-weight:600}
@font-face{font-family:Heading;src:url(archivo-heading.woff2)}
@font-face{font-family:Display;src:url(archivo-display.woff2)}
@page{size:210mm 297mm;margin:0}
:root{--navy:#0e1726;--panel:#16233a;--blue:#8fa6c4;--cyan:#5cc8dd;--rail-bg:#e9eff6;--ink:#131c2b;--soft:#4b5b72;--rail:67mm;--edge:14mm}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{width:210mm;color:var(--ink);font:400 9.2pt/1.46 Body,sans-serif}
.page{width:210mm;height:297mm;overflow:hidden;background:#fff;display:grid;grid-template:auto 1fr / 1fr var(--rail)}
.page+.page{break-before:page}
a{color:inherit;text-decoration:none}
b{font-weight:600}
ul{list-style:none}
.icon{width:1.2em;height:1.2em;flex:none;color:var(--cyan)}

.top{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) var(--rail);height:103mm;color:#e6edf6}
.top>div{display:grid;grid-template-rows:1fr auto}
.photo{width:100%;height:103mm;object-fit:cover;object-position:50% 0}
header{background:var(--navy);padding:0 var(--edge);display:flex;flex-direction:column;justify-content:center}
h1{font:400 27.5pt/1 Display;letter-spacing:-.03em;white-space:nowrap}
.role{color:var(--cyan);font-weight:600;font-size:12.5pt;line-height:1.3;margin-top:3.2mm}
.fields{color:#b5c5da;font-size:8.6pt;margin-top:.8mm;white-space:nowrap}
.contact{display:grid;grid-template-columns:auto auto;justify-content:start;gap:1.1mm 7mm;margin-top:5mm;font-size:8.8pt;font-style:normal}
.contact>*{display:flex;align-items:center;gap:2mm}
.summary{background:var(--panel);padding:4.6mm 4.5mm 4.6mm var(--edge);font-size:8.9pt;line-height:1.44}
.strip{grid-column:1/-1;background:var(--navy);color:#e6edf6;display:flex;justify-content:space-between;align-items:center;padding:0 8mm 0 var(--edge);height:15mm;font-size:8.8pt}
.strip b{font:400 12pt Heading;letter-spacing:-.02em}
.strip span{color:#b5c5da}

h2{font:400 14pt/1.1 Heading;letter-spacing:-.02em;margin-bottom:3mm}
h3{font:600 10.4pt/1.3 Body}
h4{font:600 9.6pt/1.3 Body}
h4 span{color:var(--soft);font-weight:400;margin-left:1.5mm}
main{padding:7.5mm 8mm 0 var(--edge)}
aside{background:var(--rail-bg);padding:7.5mm 8mm 0}
section+section{margin-top:10mm}
.job+.job{margin-top:4.6mm}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:4mm}
.when,.tag{color:var(--soft);font-size:8.8pt;white-space:nowrap}
.title{color:var(--soft)}
.job ul{margin-top:.8mm}
/* Bullets are a background, not a positioned box: positioned items paint last, which puts them out of order for CV scanners */
li.b{padding-left:4mm;margin-top:.8mm;background:linear-gradient(var(--blue),var(--blue)) 0 .52em/1.6mm 1.6mm no-repeat}
.project{margin-top:2.6mm;padding-left:4mm;border-left:.7mm solid var(--cyan)}
.line+.line{margin-top:1mm}
.line b{margin-right:1mm}
.link{font-size:8.8pt;font-weight:600;text-decoration:underline;text-underline-offset:.2em;white-space:nowrap}
.lead{margin-bottom:3.4mm}
.item+.item{margin-top:4.4mm}
.item .tag{margin-left:2mm}
.group+.group{margin-top:5mm}
.group h3{font-size:9.6pt;margin-bottom:.5mm}
.learn{border:solid var(--cyan);border-width:.5mm 0;padding:5mm 0}
.learn .note{color:var(--soft);font-size:8.8pt;margin-bottom:1.6mm}
aside .item p{color:var(--soft)}
`;

export const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${cv.name} - ${cv.headline}</title><style>${css}</style></head>
<body>
<div class="page">
  <div class="top">
    <div>
      <header>
        <h1>${cv.name}</h1>
        <p class="role">${cv.headline}</p>
        <p class="fields">${cv.subtitle}</p>
        <address class="contact">${each(cv.contact, (c) => {
          const inner = `<svg class="icon" aria-hidden="true"><use href="#${c.icon}"/></svg>${c.text}`;
          return c.href ? `<a href="${c.href}">${inner}</a>` : `<span>${inner}</span>`;
        })}</address>
      </header>
      <p class="summary">${e(cv.summary)}</p>
    </div>
    <img class="photo" src="portrait.jpg" alt="Portrait of ${cv.name}">
  </div>
  <main><section><h2>Experience</h2>${each(cv.jobs.slice(0, 2), job)}</section></main>
  <aside>
    <section><h2>Technical Skills</h2>${each(cv.skills, ([n, t]) => `<div class="group"><h3>${n}</h3><p>${t}</p></div>`)}</section>
  </aside>
</div>

<div class="page">
  <div class="strip"><b>${cv.name}</b><span>${cv.headline}</span></div>
  <main>
    <section><h2>Earlier Experience</h2>${each(cv.jobs.slice(2), job)}</section>
    <section><h2>Technical Training and Teaching</h2><p class="lead">${cv.teaching.intro}</p>
      ${each(cv.teaching.items, (t) => `<div class="item"><h3>${t.name}</h3><p>${t.text}</p></div>`)}</section>
    <section><h2>Security Research</h2>
      ${each(cv.research, (r) => `<div class="item"><div class="row"><h3>${r.name}</h3><span class="tag">${r.status}${r.link ? " &nbsp; " + link(r.link) : ""}</span></div><p>${e(r.text)}</p></div>`)}</section>
    <section><h2>Independent AI Product</h2>
      <div class="item"><div class="row"><h3>${cv.product.name}</h3><span class="tag">${cv.product.kind} &nbsp; ${link(cv.product.link)}</span></div><p>${e(cv.product.text)}</p></div></section>
  </main>
  <aside>
    <section><h2>Education</h2>${each(cv.education, (d) => `<div class="item"><h3>${d.name}</h3><p>${d.school}<br>${d.when}</p></div>`)}</section>
    <section class="learn"><h2>Currently Learning</h2><p class="note">${cv.learning.note}</p><ul>${each(cv.learning.text.split(", "), (t) => `<li class="b">${t}</li>`)}</ul></section>
    <section><h2>Recognition</h2><div class="item"><h3>${cv.recognition.name}</h3><p>${cv.recognition.text}</p></div></section>
  </aside>
</div>
<svg style="display:none">
<symbol id="mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /></symbol>
<symbol id="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" /></symbol>
<symbol id="phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></symbol>
<symbol id="github" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></symbol>
<symbol id="map-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" /></symbol>
<symbol id="linkedin" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></symbol>
</svg>
</body></html>`;

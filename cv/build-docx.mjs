// Builds the editable Word versions from content.mjs: the designed CV and the plain one for applicant tracking systems (ATS).
// Needs the "docx" package. Run from the repository root: node cv/build-docx.mjs <output folder>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { cv } from "./content.mjs";

const {
  AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, HeightRule, ImageRun, LevelFormat, Packer, Paragraph,
  ShadingType, Table, TableCell, TableLayoutType, TableRow, TabStopType, TextRun, VerticalAlign, WidthType,
} = createRequire(import.meta.url)("docx");
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.argv[2] ?? ".";

const mm = (n) => Math.round(n * 56.693); // Word measures in twentieths of a point
const NAVY = "0E1726", PANEL = "16233A", BLUE = "8FA6C4", CYAN = "5CC8DD", RAIL = "E9EFF6", INK = "131C2B", SOFT = "4B5B72", LIGHT = "E6EDF6";
const FONT = "Arial"; // on every computer, so the layout stays the same for whoever opens the file

const run = (text, o = {}) => new TextRun({ text, font: FONT, ...o });
const linked = (text, href, o = {}) => new ExternalHyperlink({ link: href, children: [run(text, { underline: {}, ...o })] });
// keepNext stays off inside the designed layout: Word applies it to whole table rows there and would push them to the next page
const heading = (size, before, after, color = INK, keepNext = true) => ({ run: { font: FONT, size, bold: true, color }, paragraph: { spacing: { before, after }, keepNext } });
const bulletList = (reference, left, color) => ({ reference, levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
  style: { run: { font: FONT, color }, paragraph: { indent: { left, hanging: mm(3.6) } } } }] });
const save = async (name, options) => writeFileSync(path.join(outDir, name), await Packer.toBuffer(new Document({
  creator: cv.name, lastModifiedBy: cv.name, title: `${cv.name} - ${cv.headline}`, ...options })));

/* ---------- Designed version ---------- */
{
  const S = 19; // 9.5 pt text
  const railW = mm(67), mainW = 11906 - railW;
  const tab = [{ type: TabStopType.RIGHT, position: mainW - mm(14) - mm(8) }];
  const none = { style: BorderStyle.NONE, size: 0, color: "auto" };
  const borders = { top: none, bottom: none, left: none, right: none };
  const bar = { left: { style: BorderStyle.SINGLE, size: 16, color: CYAN, space: 8 } };
  const inset = { indent: { left: mm(4) }, border: bar };

  const p = (children, o = {}) => new Paragraph({ spacing: { after: 0, line: 259 }, ...o, children: typeof children === "string" ? [run(children, { size: S })] : children });
  const h = (text, level, o = {}) => new Paragraph({ heading: level, ...o, children: [run(text)] });
  const h2 = (text, first) => h(text, HeadingLevel.HEADING_1, first ? { spacing: { before: 0, after: 130 } } : {});
  const b = (text) => p(text, { numbering: { reference: "dots", level: 0 }, spacing: { before: 40, after: 0, line: 252 } });
  const titled = (left, right, o = {}) => new Paragraph({ heading: HeadingLevel.HEADING_2, tabStops: tab, ...o, children: [run(left), ...(right.length ? [run("\t"), ...right] : [])] });
  const quiet = (text) => run(text, { size: 17, bold: false, color: SOFT });
  const cell = (children, width, fill, margins, o = {}) => new TableCell({ children, borders, width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill, color: "auto" }, margins, ...o });
  const row = (height, children) => new TableRow({ children, cantSplit: true, height: { value: mm(height), rule: HeightRule.EXACT } });
  const bodyRow = (height, children) => new TableRow({ children, height: { value: mm(height), rule: HeightRule.ATLEAST } }); // can grow when text is added
  const mainPad = { left: mm(14), right: mm(8), top: mm(7.5), bottom: 0 }, railPad = { left: mm(8), right: mm(7), top: mm(7.5), bottom: 0 };

  const job = (j, i) => [
    titled(j.company, j.when ? [quiet(j.when)] : [], i ? { spacing: { before: 200, after: 0 } } : { spacing: { before: 0, after: 0 } }),
    p([run(j.title, { size: S, color: SOFT })]),
    ...j.points.map(b),
    ...(j.projects ?? []).flatMap((x, k) => x.line
      ? [p([run(`${x.name}  `, { size: S, bold: true }), run(x.line, { size: S })], { ...inset, spacing: { before: k ? 0 : 110, after: 0, line: 270 } })]
      : [p([run(x.name, { size: S, bold: true }), run(`   ${x.kind}`, { size: S, color: SOFT })], { ...inset, spacing: { before: 110, after: 0 } }),
         ...x.points.map((t) => p(t, { numbering: { reference: "inner", level: 0 }, border: bar, spacing: { before: 0, after: 0, line: 252 } }))]),
  ];
  const contactRow = (a, c) => p([a, c].flatMap((x, i) => [
    ...(i ? [run("\t", { size: 17 })] : []), run(`${x.label}  `, { size: 17, color: CYAN }),
    x.href ? linked(x.text, x.href, { size: 17, color: LIGHT, underline: undefined }) : run(x.text, { size: 17, color: LIGHT }),
  ]), { tabStops: [{ type: TabStopType.LEFT, position: mm(58) }], spacing: { before: 50, after: 0 } });
  const [mail, site, phone, github, place, linkedin] = cv.contact;

  const pad = { left: mm(14), right: mm(7), top: 0, bottom: 0 };
  const table = new Table({
    width: { size: 11906, type: WidthType.DXA }, columnWidths: [mainW, railW], layout: TableLayoutType.FIXED,
    borders: { ...borders, insideHorizontal: none, insideVertical: none },
    rows: [
      row(66, [
        cell([
          new Paragraph({ heading: HeadingLevel.TITLE, children: [run(cv.name)] }),
          p([run(cv.headline, { size: 26, bold: true, color: CYAN })], { spacing: { before: 60, after: 40 } }),
          p([run(cv.subtitle, { size: 16, color: "B5C5DA" })], { spacing: { before: 0, after: 200 } }),
          contactRow(mail, site), contactRow(phone, github), contactRow(place, linkedin),
        ], mainW, NAVY, pad, { verticalAlign: VerticalAlign.CENTER }),
        cell([new Paragraph({ spacing: { before: 0, after: 0 }, children: [new ImageRun({ type: "jpg", data: readFileSync(path.join(here, "portrait-docx.jpg")),
          transformation: { width: 67 * 96 / 25.4, height: 103 * 96 / 25.4 }, altText: { name: "Portrait", title: "Portrait", description: `Portrait of ${cv.name}` } })] })],
          railW, NAVY, { left: 0, right: 0, top: 0, bottom: 0 }, { rowSpan: 2 }),
      ]),
      row(37, [cell([p([run(cv.summary, { size: 17, color: LIGHT })], { spacing: { after: 0, line: 250 } })], mainW, PANEL, pad, { verticalAlign: VerticalAlign.CENTER })]),
      bodyRow(193.5, [
        cell([h2("Experience", true), ...cv.jobs.slice(0, 2).flatMap(job)], mainW, "FFFFFF", mainPad),
        cell([h2("Technical Skills", true), ...cv.skills.flatMap(([n, t], i) => [h(n, HeadingLevel.HEADING_2, { spacing: { before: i ? 200 : 0, after: 30 } }), p(t)])], railW, RAIL, railPad),
      ]),
      row(15, [
        cell([p([run(cv.name, { size: 24, bold: true, color: LIGHT })])], mainW, NAVY, pad, { verticalAlign: VerticalAlign.CENTER }),
        cell([p([run(cv.headline, { size: 17, color: "B5C5DA" })], { alignment: AlignmentType.RIGHT })], railW, NAVY, { left: 0, right: mm(8), top: 0, bottom: 0 }, { verticalAlign: VerticalAlign.CENTER }),
      ]),
      bodyRow(280, [
        cell([
          h2("Earlier Experience", true), ...cv.jobs.slice(2).flatMap(job),
          h2("Technical Training and Teaching"), p(cv.teaching.intro),
          ...cv.teaching.items.flatMap((t) => [titled(t.name, []), p(t.text)]),
          h2("Security Research"),
          ...cv.research.flatMap((r, i) => [titled(r.name, [quiet(r.status), ...(r.link ? [quiet("   "), linked(r.link.text, r.link.href, { size: 17, bold: true, color: SOFT })] : [])], i ? {} : { spacing: { before: 0, after: 20 } }), p(r.text)]),
          h2("Independent AI Product"),
          titled(cv.product.name, [quiet(`${cv.product.kind}   `), linked(cv.product.link.text, cv.product.link.href, { size: 17, bold: true, color: SOFT })], { spacing: { before: 0, after: 20 } }), p(cv.product.text),
        ], mainW, "FFFFFF", mainPad),
        cell([
          h2("Education", true),
          ...cv.education.flatMap((d, i) => [h(d.name, HeadingLevel.HEADING_2, i ? {} : { spacing: { before: 0, after: 20 } }), p(d.school), p(d.when)]),
          h2("Currently Learning"), p([run(cv.learning.note, { size: 17, color: SOFT })], { spacing: { after: 60 } }), ...cv.learning.text.split(", ").map(b),
          h2("Recognition"), h(cv.recognition.name, HeadingLevel.HEADING_2, { spacing: { before: 0, after: 20 } }), p(cv.recognition.text),
        ], railW, RAIL, railPad),
      ]),
    ],
  });
  await save("Ehtisham_ur_Rehman_CV.docx", {
    styles: { default: { document: { run: { font: FONT, size: S, color: INK } }, title: heading(56, 0, 0, LIGHT, false), heading1: heading(27, 400, 130, INK, false), heading2: heading(20, 170, 20, INK, false) } },
    numbering: { config: [bulletList("dots", mm(3.6), BLUE), bulletList("inner", mm(7.6), BLUE)] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0, gutter: 0 } } },
      children: [table, new Paragraph({ spacing: { before: 0, after: 0, line: 20, lineRule: "exact" }, children: [run("", { size: 2 })] })], // Word needs a paragraph after a table
    }],
  });
}

/* ---------- ATS version: one column, no photo, no icons, black text ---------- */
{
  const p = (children, o = {}) => new Paragraph({ spacing: { after: 60, line: 264 }, ...o, children: typeof children === "string" ? [run(children)] : children });
  const h1 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "808080", space: 2 } }, children: [run(text)] });
  const h2 = (...parts) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [run(parts.filter(Boolean).join(" | "))] });
  const h3 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [run(text)] });
  const b = (text) => new Paragraph({ numbering: { reference: "dots", level: 0 }, spacing: { after: 30, line: 259 }, children: [run(text)] });
  const contact = (list) => p(list.flatMap((c, i) => [
    run(`${i ? " | " : ""}${c.label}: `), c.href ? linked(c.full ?? c.text, c.href) : run(c.text)]), { spacing: { after: 20 } });
  const [mail, site, phone, github, place, linkedin] = cv.contact;

  await save("Ehtisham_ur_Rehman_CV_ATS.docx", {
    styles: { default: { document: { run: { font: FONT, size: 21 } }, title: heading(36, 0, 40, "000000"), heading1: heading(24, 240, 100, "000000"), heading2: heading(21, 140, 40, "000000"), heading3: heading(21, 80, 30, "000000") } },
    numbering: { config: [bulletList("dots", mm(6), "000000")] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: mm(14), bottom: mm(13), left: mm(19), right: mm(19) } } },
      children: [
        new Paragraph({ heading: HeadingLevel.TITLE, children: [run(cv.name)] }),
        p([run(cv.headline, { bold: true, size: 24 })], { spacing: { after: 20 } }), p(cv.subtitle),
        contact([mail, phone, place]), contact([linkedin]), contact([github, site]),
        h1("Professional Summary"), p(cv.summary),
        h1("Technical Skills"), ...cv.skills.map(([n, t]) => p([run(`${n}: `, { bold: true }), run(t)], { spacing: { after: 30, line: 259 } })),
        h1("Professional Experience"),
        ...cv.jobs.flatMap((j) => [h2(j.title, j.company, j.when), ...j.points.map(b),
          ...(j.projects ?? []).flatMap((x) => x.line ? [b(`${x.name}: ${x.line}`)] : [h3(`Project: ${x.name} – ${x.kind}`), ...x.points.map(b)])]),
        h1("Education"), ...cv.education.flatMap((d) => [h2(d.name, d.when), p(d.school)]),
        h1("Technical Training and Teaching"), p(cv.teaching.intro), ...cv.teaching.items.map((t) => b(`${t.name}: ${t.text}`)),
        h1("Security Research"), ...cv.research.flatMap((r) => [h2(r.name, r.status), p([run(r.text), ...(r.link ? [run(" Repository: "), linked(r.link.href.replace("https://", ""), r.link.href)] : [])])]),
        h1("Independent AI Product"), h2(cv.product.name, cv.product.kind), p([run(cv.product.text), run(" Tool model: "), linked(cv.product.link.href.replace("https://", ""), cv.product.link.href)]),
        h1("Currently Learning"), p(`${cv.learning.text}. ${cv.learning.note}.`),
        h1("Awards"), p(`${cv.recognition.name}, ${cv.recognition.text}`),
      ],
    }],
  });
}

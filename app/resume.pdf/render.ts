import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import PDFDocument from 'pdfkit';
import type { Calendar } from '../resume/calendar';
import {
  calendarLayout,
  cell,
  emptyDay,
  maxRadius,
} from '../resume/calendar-layout';
import { profile } from '../resume/profile';
import { projects } from '../ui/projects';
import { roles } from '../ui/experience';
import { talk } from '../ui/talk';
import { email, phone } from './contact';

// Use the same typefaces as the website, including in offline builds.
const fonts = {
  serif: readFileSync(
    join(
      process.cwd(),
      'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff',
    ),
  ),
  sans: readFileSync(
    join(
      process.cwd(),
      'node_modules/geist/dist/fonts/geist-sans/Geist-Regular.woff2',
    ),
  ),
  bold: readFileSync(
    join(
      process.cwd(),
      'node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.woff2',
    ),
  ),
  mono: readFileSync(
    join(
      process.cwd(),
      'node_modules/geist/dist/fonts/geist-mono/GeistMono-Medium.woff2',
    ),
  ),
};
const green = '#184538',
  ink = '#26231e',
  rust = '#913824';
const left = 36,
  right = 576,
  column = 187;
const width = right - left;

export function renderResume(calendar: Calendar): Promise<Buffer> {
  const doc = new PDFDocument({
    size: 'LETTER',
    margin: 0,
    bufferPages: true,
    info: { Title: profile.name + ' | Résumé', Author: profile.name },
    lang: 'en-US',
  });
  const chunks: Buffer[] = [];
  const result = new Promise<Buffer>((resolve, reject) => {
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('error', reject);
    doc.on('end', () => resolve(Buffer.concat(chunks)));
  });
  for (const [name, buffer] of Object.entries(fonts))
    doc.registerFont(name, buffer);
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    font: keyof typeof fonts = 'sans',
    color = ink,
    options: PDFKit.Mixins.TextOptions = {},
  ) {
    doc.font(font).fontSize(size).fillColor(color);
    doc.text(value, x, y, {
      width: right - x,
      lineGap: 0,
      characterSpacing: font === 'mono' ? -0.12 : -0.1,
      ...options,
    });
    return doc.y;
  }
  function rule(y: number, color: string, weight = 0.6) {
    doc.lineWidth(weight).moveTo(left, y).lineTo(right, y).stroke(color);
  }
  function heading(title: string, y: number) {
    text(title, left, y, 20, 'serif', green);
    rule(y + 25, green);
    return y + 31;
  }
  function contactRow(links: string[][], x: number, y: number) {
    for (const [label, link] of links) {
      text(label, x, y, 8.8, 'bold', rust, { link });
      x += doc.widthOfString(label) + 13;
    }
  }
  function header() {
    rule(32, green, 3);
    text(profile.name, left, 31, 46, 'serif', green, {
      characterSpacing: -1.65,
    });
    text(profile.title + ' & entrepreneur', left, 92, 11, 'bold');
    contactRow(
      [
        [email, 'mailto:' + email],
        [phone, 'tel:' + phone.replaceAll('-', '')],
      ],
      left,
      111,
    );
    const end = text(profile.summary, 327, 54, 9.6);
    contactRow(
      profile.links.map(([label, href]) => [label + ' ↗', href]),
      327,
      end + 7,
    );
  }
  function graph(y: number) {
    const { dots, weeks, date, last, total, labels } = calendarLayout(calendar);
    const step = (right - column - 16) / weeks;
    const height = 7 * step + 22;
    doc.rect(left, y, width, height).fill('#eaf0e5');
    text(
      total.toLocaleString('en-US'),
      left + 10,
      y + 11,
      16,
      'bold',
      '#0a432e',
    );
    text('GitHub contributions', left + 10, y + 31, 10, 'bold', green);
    text(
      date(0) + ' - ' + date(last),
      left + 10,
      y + 49,
      7.35,
      'mono',
      '#384d40',
    );
    for (const { week, name } of labels) {
      text(name, column + week * step, y + 5, 7.25, 'mono', '#42564b');
    }
    dots.forEach(({ radius, fill }, i) => {
      const x = column + (Math.floor(i / 7) + 0.5) * step;
      const cy = y + 16 + ((i % 7) + 0.5) * step;
      doc.circle(x, cy, (maxRadius * step) / cell).fill(emptyDay);
      if (radius) doc.circle(x, cy, (radius * step) / cell).fill(fill);
    });
    return y + height;
  }
  function speaking(y: number) {
    const date = new Date(talk.date).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    text(date, left, y, 8, 'mono', rust);
    text(talk.event, left, y + 12, 11, 'bold');
    y = text(talk.title + ' ↗', column, y, 10.5, 'bold', ink, {
      link: talk.url,
      width: 300,
    });
    y = text(talk.description, column, y + 2, 9.6);
    return text(
      'Watch on GitNation · ' + talk.duration + ' ↗',
      column,
      y + 3,
      8.6,
      'bold',
      rust,
      { link: talk.url },
    );
  }
  function projectRows(y: number) {
    for (const project of projects) {
      if (project !== projects[0]) {
        rule(y + 5, '#bcae97');
        y += 10;
      }
      text(project.name + ' ↗', left, y, 11, 'bold', ink, {
        link: profile.site + '/#' + project.id,
      });
      text(project.role, left, y + 15, 8.6, 'sans', '#665e4d', {
        width: column - left - 8,
      });
      y = text(project.resume ?? project.summary, column, y, 9.6);
      y = text(project.stack, column, y + 2, 8.6, 'bold', green);
    }
    return y;
  }
  function role(job: (typeof roles)[number], y: number) {
    text(job.dates.replace('–', '-'), left, y, 8, 'mono', rust);
    text(job.company, left, y + 12, 11, 'bold', ink, {
      width: column - left - 7,
    });
    y = text(job.title, column, y, 10.5, 'bold');
    for (const paragraph of job.paragraphs)
      y = text(paragraph, column, y + 2, 9.6);
    return text(job.stack, column, y + 2, 8.6, 'bold', green);
  }

  header();
  let y = graph(134);
  y = speaking(heading('Speaking', y + 7));
  y = projectRows(heading('Recent projects', y + 7));
  y = role(roles[0], heading('Experience', y + 7));

  doc.addPage();
  y = heading('Experience continued', 30);
  for (const job of roles.slice(1)) {
    if (job !== roles[1]) {
      rule(y + 6, '#bcae97');
      y += 12;
    }
    y = role(job, y);
  }
  y = heading('Education', y + 8);
  text(profile.education.year, left, y, 8, 'mono', rust);
  y = text(profile.education.school, column, y, 10.5, 'bold');
  text(profile.education.degree, column, y + 2, 9.6);

  const { count } = doc.bufferedPageRange();
  for (let i = 0; i < count; i++) {
    doc.switchToPage(i);
    text(
      profile.name.toUpperCase() + '   /   JAAYDEN.COM',
      left,
      769,
      8,
      'mono',
      green,
      { link: profile.site },
    );
    text(i + 1 + '  /  ' + count, right - 60, 769, 8, 'mono', rust, {
      align: 'right',
    });
  }
  doc.end();
  return result;
}

import { contributionCalendar } from '../resume/calendar';
import { renderResume } from './render';

// Match the résumé page. Next revalidates the cached file on demand.
export const revalidate = 3600;

export async function GET() {
  const calendar = await contributionCalendar();
  const pdf = await renderResume(calendar);
  return new Response(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="Jaayden-Halko-Resume.pdf"',
    },
  });
}

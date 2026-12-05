import FrenchCourse from '../../components/french-course';
import AppShell from '../../components/app-shell';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'Tiếng Pháp A1–A2 — Kotoba Lab' };
export default function FrenchPage() {
  return (
    <AppShell currentTab="french">
      <FrenchCourse embedded />
    </AppShell>
  );
}

import FrenchTaxiCourse from '../../components/french-taxi-course';
import AppShell from '../../components/app-shell';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'Le Nouveau Taxi 1 · 24 bài — Kotoba Lab' };
export default function FrenchTaxiPage() {
  return (
    <AppShell currentTab="french-taxi">
      <FrenchTaxiCourse embedded />
    </AppShell>
  );
}

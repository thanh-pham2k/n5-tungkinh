import AppShell from '../../components/app-shell';
import ReadingPractice from '../../components/reading-practice';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'Reading Practice — Kotoba Lab' };
export default function ReadingPracticePage() {
  return (
    <AppShell currentTab="reading">
      <ReadingPractice />
    </AppShell>
  );
}

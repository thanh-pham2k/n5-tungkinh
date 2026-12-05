import ToeicCourse from '../../components/toeic-course';
import AppShell from '../../components/app-shell';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: '600 từ vựng TOEIC — Kotoba Lab' };
export default function ToeicPage() {
  return (
    <AppShell currentTab="toeic">
      <ToeicCourse embedded />
    </AppShell>
  );
}

import AppShell from '../../components/app-shell';
import DlnnCourse from '../../components/dlnn-course';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'Dẫn luận ngôn ngữ — Kotoba Lab' };
export default function DlnnPage() {
  return (
    <AppShell currentTab="dlnn">
      <DlnnCourse />
    </AppShell>
  );
}

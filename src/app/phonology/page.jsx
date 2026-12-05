import PhonologyCourse from '../../components/phonology-course';
import AppShell from '../../components/app-shell';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'Âm vị học — Kotoba Lab' };
export default function PhonologyPage() {
  return (
    <AppShell currentTab="phonology">
      <PhonologyCourse embedded />
    </AppShell>
  );
}

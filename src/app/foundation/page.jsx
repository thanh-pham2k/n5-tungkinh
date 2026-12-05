import AppShell from '../../components/app-shell';
import Foundation from '../../components/foundation';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'English Foundation — Kotoba Lab' };
export default function FoundationPage() {
  return (
    <AppShell currentTab="foundation">
      <Foundation />
    </AppShell>
  );
}

import AppShell from '../../components/app-shell';
import Foundation from '../../components/foundation';
import '../../styles/markdown.css';
import '../../styles/foundation.css';

export const metadata = { title: 'EVIU — Kotoba Lab' };
export default function EviuPage() {
  return (
    <AppShell currentTab="eviu">
      <Foundation eviu />
    </AppShell>
  );
}

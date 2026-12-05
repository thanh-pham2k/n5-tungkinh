import AppShell from '../../components/app-shell';
import EnglishSkills from '../../components/english-skills';
import '../../styles/english-skills.css';

export const metadata = { title: 'English Skills — Kotoba Lab' };
export default function EnglishSkillsPage() {
  return (
    <AppShell currentTab="skills">
      <EnglishSkills />
    </AppShell>
  );
}

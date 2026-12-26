import { AfterscrollDemoStage } from './AfterscrollDemoStage';

interface SelectedWorkSectionProps {
  onOpenAllDemos: () => void;
}

export function SelectedWorkSection({
  onOpenAllDemos,
}: SelectedWorkSectionProps) {
  return (
    <section
      id="work"
      className="relative bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AfterscrollDemoStage onOpenAllDemos={onOpenAllDemos} />
      </div>
    </section>
  );
}

import { AfterscrollDemoStage } from './AfterscrollDemoStage';
import { AmbientGlassBubbles } from './MotionPrimitives';

interface SelectedWorkSectionProps {
  onOpenAllDemos: () => void;
}

export function SelectedWorkSection({
  onOpenAllDemos,
}: SelectedWorkSectionProps) {
  return (
    <section
      id="work"
      className="relative bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pt-20 pb-16 sm:pt-28 sm:pb-24"
    >
      <AmbientGlassBubbles variant="carousel" />
      <div className="relative z-10">
        <AfterscrollDemoStage onOpenAllDemos={onOpenAllDemos} />
      </div>
    </section>
  );
}

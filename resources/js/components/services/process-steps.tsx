import { Reveal } from '@/components/content/reveal';
import type { TitledItem } from '@/types';

/** Numbered process (Discovery call → Proposal → Build → Handover), horizontal on wide screens. */
export function ProcessSteps({ steps }: { steps: TitledItem[] }) {
    return (
        <Reveal>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <li key={step.title} className="space-y-2 border border-border bg-card p-5">
                        <p className="font-mono text-xs tracking-[0.08em] text-primary">
                            STEP {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="font-display text-lg leading-tight text-foreground">{step.title}</h3>
                        {step.description && <p className="text-sm leading-relaxed">{step.description}</p>}
                    </li>
                ))}
            </ol>
        </Reveal>
    );
}

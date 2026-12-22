import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SpecRow = { term: string; value: ReactNode };

/** A datasheet table: mono caps keys in a ruled left column, values on the right. Rows without a value are skipped. */
export function SpecList({ rows, className }: { rows: SpecRow[]; className?: string }) {
    const filled = rows.filter(
        (row) => row.value !== null && row.value !== undefined && row.value !== false && row.value !== '',
    );

    if (filled.length === 0) {
        return null;
    }

    return (
        <dl className={cn('border border-border bg-card', className)}>
            {filled.map((row) => (
                <div
                    key={row.term}
                    className="grid grid-cols-[6rem_minmax(0,1fr)] border-b border-border last:border-b-0"
                >
                    <dt className="border-r border-border px-3 py-2.5 font-mono text-[11px] leading-5 tracking-[0.08em] text-muted-foreground uppercase">
                        {row.term}
                    </dt>
                    <dd className="min-w-0 px-3 py-2.5 text-sm leading-5 text-foreground">{row.value}</dd>
                </div>
            ))}
        </dl>
    );
}

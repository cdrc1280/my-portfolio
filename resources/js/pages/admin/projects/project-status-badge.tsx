import { Badge } from '@/components/custom/ui/badge';
import type { ProjectStatus } from '@/types/domains/projects';

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
    return status === 'published' ? (
        <Badge variant="secondary">Published</Badge>
    ) : (
        <Badge variant="outline" className="text-muted-foreground">
            Draft
        </Badge>
    );
}

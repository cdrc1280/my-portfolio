import { Head, Link } from '@inertiajs/react';
import { FolderKanban, Plus } from 'lucide-react';
import { PageHeader } from '@/components/admin/page-header';
import { EmptyState } from '@/components/feedback/empty-state';
import { Button } from '@/components/ui/button';
import { create, index } from '@/routes/admin/projects';
import type { AdminProject } from '@/types/domains/projects';
import { AdminProjectList } from './admin-project-list';

type Props = {
    projects: AdminProject[];
};

export default function ProjectsIndex({ projects }: Props) {
    const newButton = (
        <Button asChild>
            <Link href={create()}>
                <Plus aria-hidden /> New project
            </Link>
        </Button>
    );

    return (
        <>
            <Head title="Projects" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Projects"
                    description="Drag to reorder. The order here is the order on the site."
                    actions={newButton}
                />
                {projects.length > 0 ? (
                    <AdminProjectList projects={projects} />
                ) : (
                    <EmptyState icon={FolderKanban} title="No projects yet" action={newButton} />
                )}
            </div>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs: [{ title: 'Projects', href: index() }],
};

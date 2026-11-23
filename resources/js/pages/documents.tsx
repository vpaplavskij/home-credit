import { Form, Head, Link } from '@inertiajs/react';
import { Pencil, UploadCloud } from 'lucide-react';
import DocumentController from '@/actions/App/Http/Controllers/DocumentController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatBytes, uploadedOn } from '@/lib/format';
import { edit, index } from '@/routes/documents';
import type { Document } from '@/types';

export default function Documents({ documents }: { documents: Document[] }) {
    const count = documents.length;

    return (
        <>
            <Head title="Documents" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Bank cost-estimate hero */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <CardTitle>Your credit file</CardTitle>
                                <CardDescription className="mt-1">
                                    {count === 0
                                        ? 'Nothing on file yet. Add your bank cost estimates to speed up approval.'
                                        : `${count} document${count === 1 ? '' : 's'} on file. Keep this list complete to speed up approval.`}
                                </CardDescription>
                            </div>
                            <Badge
                                variant="secondary"
                                className="hidden font-mono text-[11px] sm:inline-flex"
                            >
                                FILE #DF-0042
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...DocumentController.storeExample.form()}
                            options={{ preserveScroll: true }}
                            className="flex flex-wrap items-center gap-3"
                        >
                            <Button size="sm" type="submit">
                                <UploadCloud />
                                Add Swedbank cost estimate
                            </Button>
                        </Form>
                    </CardContent>
                </Card>

                {/* Document list */}
                <Card className="gap-0 py-5">
                    <CardHeader className="px-5">
                        <CardTitle className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                            Required documents
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 px-3 pt-2">
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className="flex items-center gap-4 rounded-md px-2 py-3 transition-colors hover:bg-muted/40"
                            >
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border/60 bg-muted/40">
                                    <UploadCloud className="size-4 text-muted-foreground" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium">
                                        {doc.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatBytes(doc.size)} ·{' '}
                                        {uploadedOn(doc.created_at)}
                                    </p>
                                </div>
                                <Badge
                                    variant="secondary"
                                    className="hidden w-32 justify-center sm:inline-flex"
                                >
                                    Pending review
                                </Badge>
                                <Button asChild size="sm" variant="ghost">
                                    <Link href={edit.url(doc.id)} prefetch>
                                        <Pencil className="size-3.5" />
                                        Edit
                                    </Link>
                                </Button>
                                <Form
                                    {...DocumentController.destroy.form({
                                        document: doc.id,
                                    })}
                                    options={{ preserveScroll: true }}
                                >
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        type="submit"
                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                    >
                                        Delete
                                    </Button>
                                </Form>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Documents.layout = {
    breadcrumbs: [
        {
            title: 'Documents',
            href: index.url(),
        },
    ],
};

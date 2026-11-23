import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, UploadCloud } from 'lucide-react';
import DocumentController from '@/actions/App/Http/Controllers/DocumentController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatBytes, uploadedOn } from '@/lib/format';
import { edit, index } from '@/routes/documents';
import type { Document } from '@/types';

export default function EditDocument({ document }: { document: Document }) {
    return (
        <>
            <Head title={`Edit ${document.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card className="gap-0 py-5">
                    <CardHeader className="px-5">
                        <CardTitle className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                            Editing document
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-3 pt-2">
                        <div className="flex items-center gap-4 rounded-md px-2 py-3">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border/60 bg-muted/40">
                                <UploadCloud className="size-4 text-muted-foreground" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium">
                                    {document.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {formatBytes(document.size)} ·{' '}
                                    {uploadedOn(document.created_at)}
                                </p>
                            </div>
                            <Badge
                                variant="secondary"
                                className="hidden w-32 justify-center sm:inline-flex"
                            >
                                Pending review
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Edit document</CardTitle>
                        <CardDescription className="mt-1">
                            Rename the document.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...DocumentController.update.form({
                                document: document.id,
                            })}
                            options={{ preserveScroll: true }}
                            className="grid gap-5"
                        >
                            {({ errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            defaultValue={document.name}
                                            required
                                            maxLength={255}
                                            aria-invalid={!!errors.name}
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Button type="submit">
                                            Save changes
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            asChild
                                        >
                                            <Link href={index.url()} prefetch>
                                                <ArrowLeft />
                                                Back to documents
                                            </Link>
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

EditDocument.layout = ({ document }: { document: Document }) => ({
    breadcrumbs: [
        {
            title: 'Documents',
            href: index.url(),
        },
        {
            title: 'Edit document',
            href: edit.url(document.id),
        },
    ],
});

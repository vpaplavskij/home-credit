import type { ComponentProps, ReactNode } from 'react';
import { SidebarInset } from '@/components/ui/sidebar';

export function AppContent({
    children,
    ...props
}: ComponentProps<'main'> & { children?: ReactNode }) {
    return (
        <SidebarInset {...props}>
            <div className="flex h-full min-h-0 flex-col">{children}</div>
        </SidebarInset>
    );
}

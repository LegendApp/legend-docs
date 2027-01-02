import type { ReactNode } from 'react';
import { LibraryDocsLayout } from '@/components/library-docs-layout';
import { source } from '@/lib/sources/reactive';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <LibraryDocsLayout
            tree={source.pageTree}
            title="Legend Reactive"
            libraryBase="reactive"
            versions={{
                stableVersion: 0,
            }}
        >
            {children}
        </LibraryDocsLayout>
    );
}

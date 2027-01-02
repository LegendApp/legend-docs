import { appHomepages } from './projects';

export function getFirstDocsPath(docType: 'list' | 'list4' | 'list1' | 'list2' | 'state' | 'motion' | 'reactive' | 'state2'): string {
    if (docType === 'list') {
        return '/list/v3/overview';
    } else if (docType === 'list4') {
        return '/list/v4/overview';
    } else if (docType === 'list2') {
        return '/list/v2/getting-started';
    } else if (docType === 'list1') {
        return '/list/v1/getting-started';
    } else if (docType === 'state') {
        return '/state/v3/intro/introduction';
    } else if (docType === 'state2') {
        return '/state/v2/intro/introduction';
    } else if (docType === 'motion') {
        return '/motion/v2/getting-started/introduction';
    }
    if (docType === 'reactive') return '/reactive/v0/overview';
    return '/';
}

export function getDocumentationRedirect(pathname: string): string | undefined {
    const redirects: Record<string, Parameters<typeof getFirstDocsPath>[0]> = {
        '/list': 'list', '/list/v4': 'list4', '/list/v3': 'list', '/list/v2': 'list2', '/list/v1': 'list1',
        '/reactive': 'reactive', '/reactive/v0': 'reactive',
        '/state/v3': 'state', '/state/v2': 'state2', '/motion': 'motion', '/motion/v2': 'motion',
    };
    const target = redirects[pathname.replace(/\/$/, '')];
    return target ? getFirstDocsPath(target) : undefined;
}

// Removed app pages, including their old subpages, redirect to the site homepage.
export const removedAppSlugs = ['hello-world'];

export function getAppHomepageRedirect(pathname: string): string | undefined {
    const [project, page, ...rest] = pathname.replace(/\/$/, '').split('/').slice(1);
    if (removedAppSlugs.includes(project)) return '/';
    if (rest.length === 0 && (page === 'availability' || page === 'reference') && appHomepages.some((app) => app.slug === project)) {
        return `/${project}/`;
    }
}

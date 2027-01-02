import { reactiveDocs } from '@/.source';
import { loader } from 'fumadocs-core/source';

export const source = loader({
    baseUrl: '/reactive',
    source: reactiveDocs.toFumadocsSource(),
});

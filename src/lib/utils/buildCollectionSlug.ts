/** Helper to build an entry slug based on collection type. */
export const buildCollectionSlug = (
    collection: 'events' | 'posts',
    slug: string,
): string => {
    let prefix = '/';
    switch (collection) {
        case 'events':
            prefix += 'events';
            break;
        case 'posts':
            prefix += 'news';
            break;
    }

    // clean any leading `/` that might exist on slug
    return `${prefix}/${slug.startsWith('/') ? slug.slice(1) : slug}`;
};

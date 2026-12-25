const files = import.meta.glob('../content/*.json', { eager: true, import: 'default' });
/** Hand-written rounds for "Tell them apart". A set may have none. */
export const mixups: unknown[] = Object.values(import.meta.glob('../content/mixups/*.json', { eager: true, import: 'default' }));
export default Object.values(files);
